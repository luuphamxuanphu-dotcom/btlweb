/** Logic trang Luyện phát âm, không phụ thuộc DOM để kiểm thử bằng Node.
 * Đánh giá ở đây là MÔ PHỎNG: không nhận dạng giọng nói, không đo độ chuẩn âm.
 * Điểm = độ dài bản đọc so với độ dài ước lượng (đo được) + tự kiểm của người học. */

export const PASS_SCORE = 50;
export const GOOD_SCORE = 80;
export const MAX_ATTEMPT_MS = 30000;

/** Ba tiêu chí người học tự đánh dấu sau khi nghe lại bản đọc của mình. */
export const SELF_CHECKS = [
  { key: "allWords", label: "Đọc đủ từng từ, không bỏ hoặc thêm từ" },
  { key: "stress", label: "Nhấn đúng âm tiết có trọng âm (in đậm)" },
  { key: "ending", label: "Bật rõ âm cuối, không nuốt âm" },
];

/** Từ một thẻ: 1 mục luyện từ + tối đa 3 câu (câu ví dụ và câu ngữ cảnh, bỏ trùng). */
export function practiceItems(card) {
  if (!card || typeof card.word !== "string" || !card.word.trim())
    throw new Error("Thẻ từ thiếu nội dung để luyện phát âm.");
  const items = [
    { key: "word", kind: "word", text: card.word, ipa: card.phonetic || "", vi: card.meaning_vi || "" },
  ];
  const seen = new Set();
  const sentences = [
    { en: card.example_en, vi: card.example_vi },
    ...(card.context_examples || []).map((c) => ({ en: c.example_en, vi: c.example_vi })),
  ];
  for (const sentence of sentences) {
    const text = String(sentence.en || "").trim();
    if (!text || seen.has(text.toLowerCase())) continue;
    seen.add(text.toLowerCase());
    items.push({ key: `s${items.length}`, kind: "sentence", text, vi: sentence.vi || "" });
    if (items.length === 4) break;
  }
  return items;
}

/** Đếm âm tiết gần đúng bằng nhóm nguyên âm (đủ dùng để ước lượng thời lượng). */
export function countSyllables(text) {
  return String(text || "")
    .toLowerCase()
    .split(/[^a-z']+/)
    .filter(Boolean)
    .reduce((sum, word) => {
      const groups = word.replace(/e$/, "").match(/[aeiouy]+/g);
      return sum + Math.max(1, groups ? groups.length : 0);
    }, 0);
}

/** Người học B1 đọc khoảng 3–4 âm tiết/giây; cộng 0,6 giây lấy hơi đầu câu. */
export function expectedDurationMs(text) {
  return 600 + countSyllables(text) * 300;
}

/**
 * Tách IPA thành âm tiết và đánh dấu trọng âm.
 * Dấu ˈ = trọng âm chính, ˌ = trọng âm phụ, dấu chấm và khoảng trắng = ranh giới.
 * Ví dụ /əˈveɪ.lə.bəl/ -> ə | VEI | lə | bəl
 */
export function syllablesFromIpa(ipa) {
  const clean = String(ipa || "").replace(/[/[\]]/g, "").trim();
  const syllables = [];
  let text = "";
  let stress = null;
  const push = () => {
    if (text) syllables.push({ text, stress });
    text = "";
    stress = null;
  };
  for (const char of clean) {
    if (char === "ˈ" || char === "ˌ") {
      push();
      stress = char === "ˈ" ? "primary" : "secondary";
    } else if (char === "." || char === " ") push();
    else text += char;
  }
  push();
  return syllables;
}

// Mẹo cho các âm người Việt hay gặp khó. Nội dung tham khảo chung, nhóm cần kiểm chứng.
const SOUND_TIPS = [
  { test: /θ/, sound: "/θ/", tip: "Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi nhẹ; không đọc thành /t/ hay “th” tiếng Việt." },
  { test: /ð/, sound: "/ð/", tip: "Giống /θ/ nhưng rung dây thanh; không đọc thành /d/ hay /z/." },
  { test: /æ/, sound: "/æ/", tip: "Mở miệng rộng hơn “e”, kéo khóe môi sang hai bên; âm nằm giữa “e” và “a”." },
  { test: /iː/, sound: "/iː/", tip: "Nguyên âm dài: căng môi như đang cười và giữ âm lâu hơn /ɪ/." },
  { test: /(?<![aeɔəʊ])ɪ(?!ə)/, sound: "/ɪ/", tip: "Nguyên âm ngắn, thả lỏng miệng; không kéo dài thành /iː/." },
  { test: /ɜː/, sound: "/ɜː/", tip: "Giữ lưỡi ở giữa khoang miệng, không tròn môi, kéo dài âm." },
  { test: /ə/, sound: "/ə/", tip: "Âm yếu (schwa): ngắn, miệng thả lỏng; thường rơi vào âm tiết không nhấn." },
  { test: /eɪ|aɪ|ɔɪ|aʊ|əʊ/, sound: "Nguyên âm đôi", tip: "Trượt từ âm đầu sang âm sau (ví dụ /eɪ/: e → ɪ); không đọc thành một nguyên âm ngắn." },
  { test: /ʃ/, sound: "/ʃ/", tip: "Tròn và đẩy môi ra trước, hơi thoát mạnh hơn /s/." },
  { test: /v/, sound: "/v/", tip: "Răng trên chạm nhẹ môi dưới và rung dây thanh; không đọc thành /b/ hay /w/." },
  { test: /z/, sound: "/z/", tip: "Như /s/ nhưng có rung dây thanh; đặt tay lên cổ để cảm nhận độ rung." },
  { test: /r/, sound: "/r/", tip: "Cong đầu lưỡi về phía sau, không chạm vòm miệng và không rung lưỡi." },
];

const FINAL_CONSONANTS = /[tdkɡgpbszfvnmlʃθð]$/;

/** Danh sách mẹo theo IPA của từ; luôn có mẹo trọng âm khi IPA có dấu ˈ. */
export function pronunciationTips(ipa) {
  const clean = String(ipa || "").replace(/[/[\]]/g, "").trim();
  if (!clean) return [];
  const tips = [];
  const syllables = syllablesFromIpa(clean);
  const primary = syllables.findIndex((s) => s.stress === "primary");
  if (syllables.length > 1 && primary >= 0)
    tips.push({
      sound: "Trọng âm",
      tip: `Nhấn âm tiết thứ ${primary + 1}/${syllables.length} (“${syllables[primary].text}”): đọc to hơn, dài hơn và cao giọng hơn các âm tiết còn lại.`,
    });
  for (const rule of SOUND_TIPS)
    if (rule.test.test(clean)) tips.push({ sound: rule.sound, tip: rule.tip });
  const last = clean.replace(/[ˈˌ.\s]/g, "").slice(-1);
  if (FINAL_CONSONANTS.test(last))
    tips.push({
      sound: `Âm cuối /${last}/`,
      tip: "Tiếng Việt hay nuốt âm cuối; hãy bật rõ âm này, nhất là khi từ đứng cuối câu.",
    });
  return tips;
}

/** Mẹo ngữ điệu cho câu, dựa vào dấu câu cuối. */
export function sentenceTip(text) {
  const value = String(text || "").trim();
  if (value.endsWith("?"))
    return /^(what|where|when|why|who|which|how)\b/i.test(value)
      ? "Câu hỏi có từ để hỏi: thường hạ giọng ở cuối câu."
      : "Câu hỏi Có/Không: lên giọng ở từ cuối.";
  return "Câu kể: nhấn vào từ mang nội dung chính, nối âm giữa các từ và hạ giọng ở cuối câu.";
}

/** 0–40 điểm: bản đọc quá ngắn (có thể chưa đọc) hoặc quá dài (ngập ngừng) bị trừ. */
export function durationScore(durationMs, expectedMs) {
  if (durationMs < 300) return 0;
  const ratio = durationMs / expectedMs;
  if (ratio >= 0.6 && ratio <= 2) return 40;
  if (ratio < 0.6) return Math.round((40 * ratio) / 0.6);
  return Math.max(10, Math.round(40 - ((ratio - 2) / 2) * 30));
}

/**
 * Chấm một lượt đọc. Ném lỗi khi thiếu dữ liệu để UI hiện trạng thái lỗi.
 * @param {{text:string, durationMs:number, checks:Object<string,boolean>}} attempt
 */
export function scoreAttempt({ text, durationMs, checks = {} } = {}) {
  if (typeof text !== "string" || !text.trim())
    throw new Error("Câu mẫu chưa có nội dung để chấm.");
  if (!Number.isFinite(durationMs) || durationMs <= 0)
    throw new Error("Chưa có lượt đọc. Hãy ghi âm hoặc luyện đọc trước khi chấm.");
  const expectedMs = expectedDurationMs(text);
  const timing = durationScore(Math.min(durationMs, MAX_ATTEMPT_MS), expectedMs);
  const ticked = SELF_CHECKS.filter((item) => checks[item.key] === true);
  const self = ticked.length * 20;
  const score = timing + self;
  const level = score >= GOOD_SCORE ? "good" : score >= PASS_SCORE ? "pass" : "retry";
  const seconds = (ms) => (ms / 1000).toFixed(1).replace(".", ",");
  return {
    score,
    level,
    passed: score >= PASS_SCORE,
    label: { good: "Hoàn thành tốt", pass: "Đạt", retry: "Cần luyện lại" }[level],
    breakdown: [
      {
        name: "Độ dài bản đọc",
        points: timing,
        max: 40,
        note:
          durationMs < 300
            ? `Bản đọc ${seconds(durationMs)} giây, quá ngắn để tính là đã đọc.`
            : `Bản đọc ${seconds(durationMs)} giây; ước lượng khoảng ${seconds(expectedMs)} giây. Đủ điểm khi nằm trong 0,6–2 lần ước lượng.`,
      },
      ...SELF_CHECKS.map((item) => ({
        name: item.label,
        points: checks[item.key] === true ? 20 : 0,
        max: 20,
        note: checks[item.key] === true ? "Bạn tự xác nhận sau khi nghe lại." : "Chưa đánh dấu.",
      })),
    ],
  };
}

/** Điểm cao nhất của từng mục luyện, gộp từ mọi lượt đã lưu trong progressLogs. */
export function bestScores(logs, studentId, cardId) {
  const best = {};
  for (const log of logs || []) {
    if (log.studentId !== studentId || log.kind !== "pronunciation" || log.resourceId !== cardId)
      continue;
    for (const [key, value] of Object.entries(log.sentenceScores || {}))
      if (Number.isFinite(value)) best[key] = Math.max(best[key] ?? 0, value);
  }
  return best;
}

/** Tóm tắt mức hoàn thành của cả thẻ: số mục đạt / tổng số mục. */
export function completion(items, best) {
  const passed = items.filter((item) => (best[item.key] ?? 0) >= PASS_SCORE).length;
  return {
    passed,
    total: items.length,
    percent: items.length ? Math.round((passed / items.length) * 100) : 0,
    done: items.length > 0 && passed === items.length,
  };
}
