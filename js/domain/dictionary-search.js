/** Logic tìm kiếm của trang Từ điển, tách khỏi DOM để kiểm thử bằng Node.
 * Luồng: input -> validateQuery -> searchEntries (lọc loại từ/cấp độ, xếp hạng) -> UI.
 * Lịch sử tra là dữ liệu giao diện (không phải 10 thực thể học tập) nên lưu ở
 * khóa LocalStorage riêng, qua các hàm bên dưới; UI không gọi localStorage trực tiếp. */

export const WORD_TYPES = {
  noun: "Danh từ",
  verb: "Động từ",
  adj: "Tính từ",
  adv: "Trạng từ",
  phrase: "Cụm từ",
};
export const LEVELS = ["A2", "B1", "B2", "C1"];
// adaptCurriculum lưu "adjective"/"adverb"; seed cũ dùng "adj"/"adv". Quy về một khóa.
const TYPE_ALIASES = { adjective: "adj", adverb: "adv" };
export function normalizeType(type) {
  const value = String(type || "").toLowerCase();
  return TYPE_ALIASES[value] || value;
}
export const MAX_QUERY_LENGTH = 60;
export const HISTORY_KEY = "linguaflow.dictionaryHistory.v1";
export const HISTORY_LIMIT = 8;

/** Chữ thường, gộp khoảng trắng, đổi dấu nháy cong thành nháy thẳng. */
export function normalizeQuery(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ");
}

/** Bỏ dấu tiếng Việt để "bang chung" vẫn khớp "bằng chứng". */
export function foldVietnamese(value) {
  return normalizeQuery(value)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d");
}

/**
 * Kiểm tra ô tìm kiếm. Trả về object thay vì ném lỗi để UI chọn cách hiển thị:
 * khi đang gõ thì ô rỗng chỉ quay về màn chào, khi bấm Tra từ thì là lỗi.
 */
export function validateQuery(raw) {
  const value = normalizeQuery(raw);
  if (!value)
    return {
      ok: false,
      code: "EMPTY",
      message:
        "Bạn chưa nhập từ. Gõ một từ hoặc cụm từ tiếng Anh, ví dụ: deadline hoặc on time.",
    };
  if (value.length > MAX_QUERY_LENGTH)
    return {
      ok: false,
      code: "TOO_LONG",
      message: `Từ khóa dài tối đa ${MAX_QUERY_LENGTH} ký tự. Hãy rút gọn cụm từ.`,
    };
  // \p{L}: mọi chữ cái (kể cả tiếng Việt) để tìm ngược theo nghĩa.
  if (!/^\p{L}[\p{L}' -]*$/u.test(value))
    return {
      ok: false,
      code: "INVALID",
      message:
        "Chỉ nhập chữ cái, khoảng trắng, dấu nháy (') hoặc gạch nối (-). Bỏ số và ký tự đặc biệt rồi thử lại.",
    };
  return {
    ok: true,
    value,
    isPhrase: value.includes(" "),
    // Chỉ một từ tiếng Anh không dấu mới gửi được lên Free Dictionary API.
    canLookupOnline: /^[a-z]+(?:['-][a-z]+)*$/.test(value),
  };
}

/**
 * Lọc bản ghi flashcards hỏng trước khi hiển thị. Ném lỗi khi cả nguồn sai
 * kiểu; bản ghi lẻ thiếu trường thì bỏ qua và báo số lượng cho UI.
 */
export function validateEntries(list) {
  if (!Array.isArray(list))
    throw new Error(
      "Dữ liệu từ vựng không đúng định dạng. Hãy khôi phục dữ liệu mẫu.",
    );
  const entries = [];
  let skipped = 0;
  for (const card of list) {
    const ok =
      card &&
      typeof card.word === "string" &&
      card.word.trim() &&
      typeof card.meaning_vi === "string" &&
      WORD_TYPES[normalizeType(card.type)] &&
      LEVELS.includes(card.level);
    if (!ok) skipped++;
    else if ((card.publicationStatus || "active") === "active")
      entries.push(card);
  }
  if (list.length > 0 && entries.length === 0 && skipped > 0)
    throw new Error(
      "Tất cả mục từ đều thiếu trường bắt buộc (từ, nghĩa, loại từ, cấp độ). Hãy khôi phục dữ liệu mẫu.",
    );
  return { entries, skipped };
}

const MATCH_LABELS = {
  word: "Khớp mục từ",
  synonym: "Khớp từ gần nghĩa",
  meaning: "Khớp nghĩa tiếng Việt",
  example: "Có trong câu ví dụ",
};

/**
 * Tìm trong danh sách mục từ. Không có từ khóa thì trả toàn bộ mục theo bộ lọc
 * (chế độ duyệt). Điểm xếp hạng: trùng khớp > bắt đầu bằng > chứa > gần nghĩa > nghĩa Việt > ví dụ.
 */
export function searchEntries(entries, { query = "", type = "", level = "" } = {}) {
  const q = normalizeQuery(query);
  const folded = foldVietnamese(q);
  const pool = entries.filter(
    (card) =>
      (!type || normalizeType(card.type) === type) && (!level || card.level === level),
  );
  if (!q)
    return pool
      .map((entry) => ({ entry, score: 0, matchedBy: "browse", label: "" }))
      .sort((a, b) => a.entry.word.localeCompare(b.entry.word));

  const results = [];
  for (const entry of pool) {
    const word = normalizeQuery(entry.word);
    let score = 0;
    let matchedBy = "";
    if (word === q) [score, matchedBy] = [100, "word"];
    else if (word.startsWith(q)) [score, matchedBy] = [80, "word"];
    // Khớp giữa từ chỉ khi gõ từ 3 ký tự, tránh "on" khớp "qualification".
    else if (q.length >= 3 && word.includes(q)) [score, matchedBy] = [60, "word"];
    else if ((entry.synonyms || []).some((s) => ` ${normalizeQuery(s)}`.includes(` ${q}`)))
      [score, matchedBy] = [45, "synonym"];
    // Nghĩa Việt: khớp từ đầu một chữ (" bang chung"), tối thiểu 3 ký tự để tránh "on" khớp "không".
    else if (folded.length >= 3 && ` ${foldVietnamese(entry.meaning_vi)}`.includes(` ${folded}`))
      [score, matchedBy] = [35, "meaning"];
    else if (
      q.length >= 3 &&
      [entry.example_en, ...(entry.context_examples || []).map((c) => c.example_en)]
        .filter(Boolean)
        .some((text) => normalizeQuery(text).includes(q))
    )
      [score, matchedBy] = [20, "example"];
    if (score)
      results.push({ entry, score, matchedBy, label: MATCH_LABELS[matchedBy] });
  }
  return results.sort(
    (a, b) => b.score - a.score || a.entry.word.localeCompare(b.entry.word),
  );
}

/** Gọi fn sau khi người dùng ngừng gõ `wait` ms; cancel() hủy lượt đang chờ. */
export function debounce(fn, wait = 350) {
  let timer = null;
  const debounced = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      fn(...args);
    }, wait);
  };
  debounced.cancel = () => {
    clearTimeout(timer);
    timer = null;
  };
  debounced.pending = () => timer !== null;
  return debounced;
}

function readAll(storage) {
  try {
    const parsed = JSON.parse(storage.getItem(HISTORY_KEY) || "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {}; // JSON hỏng: coi như chưa có lịch sử, lần ghi sau sẽ thay thế.
  }
}

function writeAll(storage, all) {
  try {
    storage.setItem(HISTORY_KEY, JSON.stringify(all));
  } catch {
    throw new Error(
      "Không lưu được lịch sử tra. Bộ nhớ trình duyệt có thể đã đầy hoặc bị chặn.",
    );
  }
}

/** Lịch sử của một người dùng, mới nhất trước. */
export function readHistory(storage, userId) {
  const list = readAll(storage)[userId];
  if (!Array.isArray(list)) return [];
  return list
    .filter((item) => item && typeof item.term === "string" && item.term.trim())
    .slice(0, HISTORY_LIMIT);
}

/** Thêm từ khóa lên đầu, bỏ bản trùng, giữ tối đa HISTORY_LIMIT mục. */
export function addHistory(storage, userId, term, now = new Date()) {
  const value = normalizeQuery(term);
  if (!value) return readHistory(storage, userId);
  const all = readAll(storage);
  const next = [
    { term: value, at: now.toISOString() },
    ...readHistory(storage, userId).filter((item) => item.term !== value),
  ].slice(0, HISTORY_LIMIT);
  all[userId] = next;
  writeAll(storage, all);
  return next;
}

export function clearHistory(storage, userId) {
  const all = readAll(storage);
  delete all[userId];
  writeAll(storage, all);
  return [];
}
