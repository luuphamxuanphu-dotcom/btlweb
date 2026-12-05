import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  validateQuery,
  validateEntries,
  searchEntries,
  debounce,
  readHistory,
  addHistory,
  clearHistory,
  HISTORY_KEY,
  HISTORY_LIMIT,
} from "../js/domain/dictionary-search.js";

const db = JSON.parse(readFileSync(new URL("../assets/data/db.json", import.meta.url)));
const { entries } = validateEntries(db.flashcards);

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = String(value);
    },
    data,
  };
}

test("ô rỗng, quá dài và ký tự lạ bị từ chối kèm thông báo tiếng Việt", () => {
  assert.equal(validateQuery("   ").code, "EMPTY");
  assert.equal(validateQuery("a".repeat(61)).code, "TOO_LONG");
  assert.equal(validateQuery("deadline2").code, "INVALID");
  assert.match(validateQuery("").message, /chưa nhập/);
});

test("từ đơn tiếng Anh tra trực tuyến được, cụm từ và tiếng Việt thì không", () => {
  assert.deepEqual(
    [validateQuery("Evidence").canLookupOnline, validateQuery("on time").canLookupOnline, validateQuery("bằng chứng").canLookupOnline],
    [true, false, false],
  );
  assert.equal(validateQuery("on   time").value, "on time");
  assert.equal(validateQuery("trade-off").ok, true);
});

test("tìm cụm từ, tiền tố, nghĩa tiếng Việt không dấu và từ gần nghĩa", () => {
  assert.equal(searchEntries(entries, { query: "on time" })[0].entry.word, "on time");
  assert.equal(searchEntries(entries, { query: "dead" })[0].entry.word, "deadline");
  assert.equal(searchEntries(entries, { query: "bang chung" })[0].entry.word, "evidence");
  const synonym = searchEntries(entries, { query: "habit" }).find((r) => r.entry.word === "routine");
  assert.equal(synonym.matchedBy, "synonym");
});

test("bộ lọc loại từ và cấp độ áp dụng cả khi không có từ khóa", () => {
  const verbsB2 = searchEntries(entries, { type: "verb", level: "B2" });
  assert.ok(verbsB2.length > 0);
  assert.ok(verbsB2.every((r) => r.entry.type === "verb" && r.entry.level === "B2"));
  assert.equal(searchEntries(entries, { query: "deadline", level: "C1" }).length, 0);
});

test("dữ liệu sai kiểu ném lỗi; mục thiếu trường bị bỏ qua và đếm", () => {
  assert.throws(() => validateEntries(null), /không đúng định dạng/);
  assert.throws(() => validateEntries([{ word: "x" }]), /thiếu trường/);
  const mixed = validateEntries([entries[0], { word: "broken" }]);
  assert.equal(mixed.entries.length, 1);
  assert.equal(mixed.skipped, 1);
});

test("debounce chỉ gọi một lần sau khi ngừng gõ và hủy được", async () => {
  const calls = [];
  const run = debounce((value) => calls.push(value), 20);
  run("e");
  run("ev");
  run("evi");
  await new Promise((resolve) => setTimeout(resolve, 40));
  assert.deepEqual(calls, ["evi"]);
  run("x");
  run.cancel();
  await new Promise((resolve) => setTimeout(resolve, 40));
  assert.deepEqual(calls, ["evi"]);
});

test("lịch sử theo từng người dùng: mới nhất trước, bỏ trùng, giới hạn và xóa được", () => {
  const storage = memoryStorage();
  addHistory(storage, 1, "Deadline");
  addHistory(storage, 1, "evidence");
  addHistory(storage, 1, "deadline");
  addHistory(storage, 2, "bias");
  assert.deepEqual(readHistory(storage, 1).map((h) => h.term), ["deadline", "evidence"]);
  for (let i = 0; i < 12; i++) addHistory(storage, 1, `word${String.fromCharCode(97 + i)}`);
  assert.equal(readHistory(storage, 1).length, HISTORY_LIMIT);
  clearHistory(storage, 1);
  assert.deepEqual(readHistory(storage, 1), []);
  assert.equal(readHistory(storage, 2)[0].term, "bias");
});

test("lịch sử hỏng không làm trang lỗi; bộ nhớ đầy báo lỗi rõ ràng", () => {
  assert.deepEqual(readHistory(memoryStorage({ [HISTORY_KEY]: "{bad json" }), 1), []);
  const full = { getItem: () => null, setItem: () => { throw new Error("QuotaExceededError"); } };
  assert.throws(() => addHistory(full, 1, "deadline"), /Không lưu được lịch sử/);
});

test("loại từ adjective/adverb của curriculum vẫn hợp lệ và lọc được bằng adj/adv", async () => {
  const { adaptCurriculum } = await import("../js/domain/curriculum.js");
  const adapted = adaptCurriculum(structuredClone(db));
  const result = validateEntries(adapted.flashcards);
  assert.equal(result.skipped, 0);
  const adjectives = searchEntries(result.entries, { type: "adj" });
  assert.ok(adjectives.some((r) => r.entry.word === "available"));
});

test("từ khóa ngắn không khớp tràn lan vào nghĩa tiếng Việt", () => {
  const words = searchEntries(entries, { query: "on" }).map((r) => r.entry.word);
  assert.ok(words.includes("on time"));
  assert.ok(words.length <= 3, words.join(", "));
});
