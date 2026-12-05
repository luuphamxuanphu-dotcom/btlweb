import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  practiceItems,
  syllablesFromIpa,
  pronunciationTips,
  sentenceTip,
  durationScore,
  expectedDurationMs,
  scoreAttempt,
  bestScores,
  completion,
} from "../js/domain/pronunciation-coach.js";

const db = JSON.parse(readFileSync(new URL("../assets/data/db.json", import.meta.url)));
const card = db.flashcards.find((c) => c.word === "available");

test("mỗi thẻ có 1 mục từ và tối đa 3 câu, không trùng", () => {
  const items = practiceItems(card);
  assert.equal(items[0].kind, "word");
  assert.ok(items.length >= 2 && items.length <= 4);
  assert.equal(new Set(items.map((i) => i.text)).size, items.length);
  assert.throws(() => practiceItems({ word: " " }), /thiếu nội dung/);
});

test("tách âm tiết và trọng âm từ IPA", () => {
  assert.deepEqual(
    syllablesFromIpa("/əˈveɪ.lə.bəl/").map((s) => [s.text, s.stress]),
    [["ə", null], ["veɪ", "primary"], ["lə", null], ["bəl", null]],
  );
  const q = syllablesFromIpa("/ˌkwɒl.ɪ.fɪˈkeɪ.ʃən/");
  assert.equal(q[0].stress, "secondary");
  assert.equal(q.find((s) => s.stress === "primary").text, "keɪ");
  assert.equal(syllablesFromIpa("/ɒn ˈtaɪm/").length, 2);
});

test("mẹo phát âm dựa trên âm có trong IPA", () => {
  const tips = pronunciationTips("/haɪˈpɒθ.ə.sɪs/").map((t) => t.sound);
  assert.ok(tips.includes("Trọng âm"));
  assert.ok(tips.includes("/θ/"));
  assert.ok(tips.some((s) => s.startsWith("Âm cuối")));
  assert.deepEqual(pronunciationTips(""), []);
  assert.match(sentenceTip("Is the room available?"), /lên giọng/);
  assert.match(sentenceTip("When is the deadline?"), /hạ giọng/);
});

test("điểm độ dài: quá ngắn 0, vừa đủ 40, quá dài bị trừ nhưng không dưới 10", () => {
  const expected = expectedDurationMs("I review five English words.");
  assert.equal(durationScore(200, expected), 0);
  assert.equal(durationScore(expected, expected), 40);
  assert.ok(durationScore(expected * 3, expected) < 40);
  assert.equal(durationScore(expected * 10, expected), 10);
});

test("chấm lượt đọc: tổng 100, phân mức và có giải thích từng phần", () => {
  const text = card.example_en;
  const durationMs = expectedDurationMs(text);
  const all = scoreAttempt({ text, durationMs, checks: { allWords: true, stress: true, ending: true } });
  assert.equal(all.score, 100);
  assert.equal(all.level, "good");
  assert.equal(all.breakdown.length, 4);
  const one = scoreAttempt({ text, durationMs, checks: { allWords: true } });
  assert.deepEqual([one.score, one.level, one.passed], [60, "pass", true]);
  const none = scoreAttempt({ text, durationMs, checks: {} });
  assert.deepEqual([none.score, none.label], [40, "Cần luyện lại"]);
});

test("thiếu lượt đọc hoặc câu mẫu thì báo lỗi thay vì cho điểm", () => {
  assert.throws(() => scoreAttempt({ text: "Hello", durationMs: undefined }), /Chưa có lượt đọc/);
  assert.throws(() => scoreAttempt({ text: " ", durationMs: 1000 }), /chưa có nội dung/);
});

test("gộp điểm cao nhất qua nhiều ngày và tính mức hoàn thành", () => {
  const logs = [
    { studentId: 1, kind: "pronunciation", resourceId: 9, sentenceScores: { word: 40, s1: 90 } },
    { studentId: 1, kind: "pronunciation", resourceId: 9, sentenceScores: { word: 70 } },
    { studentId: 2, kind: "pronunciation", resourceId: 9, sentenceScores: { s2: 100 } },
  ];
  const best = bestScores(logs, 1, 9);
  assert.deepEqual(best, { word: 70, s1: 90 });
  const items = [{ key: "word" }, { key: "s1" }, { key: "s2" }];
  assert.deepEqual(completion(items, best), { passed: 2, total: 3, percent: 67, done: false });
  assert.equal(completion(items, { ...best, s2: 50 }).done, true);
});

test("âm /ɪ/ trong nguyên âm đôi /aɪ/ không bị tính là /ɪ/ đơn", () => {
  const bias = pronunciationTips("/ˈbaɪ.əs/").map((t) => t.sound);
  assert.ok(!bias.includes("/ɪ/"));
  assert.ok(bias.includes("Nguyên âm đôi"));
  assert.ok(pronunciationTips("/ˈev.ɪ.dəns/").some((t) => t.sound === "/ɪ/"));
});
