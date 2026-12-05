import { analyzeDraft, words } from "./assessment.js";
/** Tất cả đầu ra là quy tắc và từ điển cục bộ, không gọi dịch vụ AI. */
const lexicon = {
  routine: {
    meaning: "thói quen hằng ngày",
    phonetic: "/ruːˈtiːn/",
    type: "noun",
    synonyms: "habit, pattern",
    antonyms: "irregularity",
    confusion: "Routine là danh từ hoặc tính từ; habitual là tính từ.",
    example: "Reading is part of my daily routine.",
  },
  deadline: {
    meaning: "hạn chót",
    phonetic: "/ˈded.laɪn/",
    type: "noun",
    synonyms: "due date, time limit",
    antonyms: "Không có từ trái nghĩa trực tiếp.",
    confusion: "Dùng meet a deadline; không dùng do a deadline.",
    example: "We need to meet the project deadline.",
  },
  collaborate: {
    meaning: "hợp tác",
    phonetic: "/kəˈlæb.ə.reɪt/",
    type: "verb",
    synonyms: "cooperate, work together",
    antonyms: "compete (tùy ngữ cảnh)",
    confusion: "Collaborate with someone on a project.",
    example: "We collaborate on an English project.",
  },
  sustainable: {
    meaning: "bền vững",
    phonetic: "/səˈsteɪ.nə.bəl/",
    type: "adjective",
    synonyms: "viable, long-lasting",
    antonyms: "unsustainable",
    confusion: "Sustainable là tính từ; sustainability là danh từ.",
    example: "Cycling is a sustainable way to travel.",
  },
  destination: {
    meaning: "điểm đến",
    phonetic: "/ˌdes.tɪˈneɪ.ʃən/",
    type: "noun",
    synonyms: "endpoint, arrival point",
    antonyms: "origin, departure point",
    confusion: "Destination là điểm đến; destiny là số phận.",
    example: "London is our next destination.",
  },
  hypothesis: {
    meaning: "giả thuyết",
    phonetic: "/haɪˈpɒθ.ə.sɪs/",
    type: "noun",
    synonyms: "proposition, tentative explanation",
    antonyms: "Không có từ trái nghĩa trực tiếp.",
    confusion: "Số nhiều của hypothesis là hypotheses.",
    example: "Our evidence supports this hypothesis.",
  },
  curious: {
    meaning: "tò mò",
    phonetic: "/ˈkjʊə.ri.əs/",
    type: "adjective",
    synonyms: "inquisitive, interested",
    antonyms: "indifferent",
    confusion: "Dùng curious about, không dùng curious of.",
    example: "Students are curious about the new lesson.",
  },
  habit: {
    meaning: "thói quen",
    phonetic: "/ˈhæb.ɪt/",
    type: "noun",
    synonyms: "routine, practice",
    antonyms: "Không có từ trái nghĩa trực tiếp.",
    confusion: "Dùng form a habit hoặc break a habit.",
    example: "Reading every day is a useful habit.",
  },
  library: {
    meaning: "thư viện",
    phonetic: "/ˈlaɪ.brər.i/",
    type: "noun",
    synonyms: "Không có từ đồng nghĩa hoàn toàn trong từ điển mẫu.",
    antonyms: "Không có từ trái nghĩa trực tiếp.",
    confusion: "Library là thư viện; bookstore là hiệu sách.",
    example: "I study in the library after class.",
  },
  train: {
    meaning: "tàu hỏa; huấn luyện",
    phonetic: "/treɪn/",
    type: "noun",
    synonyms: "rail service (ngữ cảnh giao thông)",
    antonyms: "Không có từ trái nghĩa trực tiếp.",
    confusion: "Travel by train, không thêm a sau by.",
    example: "We travel to London by train.",
  },
};
export function lookupWord(word, db) {
  const key = word
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[^a-z '-]/g, "");
  const card = db?.flashcards.find((c) => c.word.toLowerCase() === key);
  if (card?.context_examples)
    return {
      ...card,
      known: true,
      meaning: card.meaning ?? card.meaning_vi,
      example: card.example ?? card.example_en,
      synonyms: card.synonyms?.length
        ? card.synonyms.join(", ")
        : "Không có đồng nghĩa trực tiếp trong bộ dữ liệu.",
      antonyms: card.antonyms?.length
        ? card.antonyms.join(", ")
        : card.antonym_note || "Không có trái nghĩa trực tiếp.",
      confusion: card.common_mistake,
    };
  return lexicon[key]
    ? { word: key, ...lexicon[key], known: true }
    : card
      ? {
          ...card,
          known: true,
          synonyms: "Chưa có dữ liệu từ đồng nghĩa.",
          antonyms: "Chưa có dữ liệu trái nghĩa.",
          confusion: "Đối chiếu từ điển học thuật trước khi dùng.",
        }
      : {
          word: key,
          known: false,
          meaning: "Chưa có trong từ điển cục bộ. Nhập nghĩa thủ công.",
          phonetic: "",
          type: "noun",
          example: "",
          synonyms: "Chưa có dữ liệu.",
          antonyms: "Chưa có dữ liệu.",
          confusion: "Không tự đoán IPA hoặc nghĩa khi thiếu dữ liệu.",
        };
}
export function draftVocabulary(word, level, context, db) {
  if (!/^[a-zA-Z][a-zA-Z '-]{1,59}$/.test(word.trim()))
    throw Error("Nhập một từ/cụm từ tiếng Anh 2–60 ký tự.");
  const entry = lookupWord(word.trim(), db),
    suffix =
      {
        A2: "",
        B1:
          context === "work"
            ? " It helps us work as a team."
            : " It helps us learn together.",
        B2:
          context === "work"
            ? " This approach is useful when our team works towards a shared goal."
            : " This approach is useful when we study complex topics together.",
        C1:
          context === "work"
            ? " Although collaboration can be challenging, a shared understanding enables the team to achieve more."
            : " Although independent study matters, exchanging ideas helps us develop a deeper understanding.",
      }[level] || "";
  return {
    ...entry,
    example:
      entry.context_examples?.find((e) => e.context === context)?.example_en ||
      (entry.example ? `${entry.example}${suffix}` : ""),
    explanation: entry.context_examples
      ? `Ví dụ ${level} được biên soạn sẵn theo ngữ cảnh ${context === "work" ? "công việc" : "học tập"} trong bộ học liệu. Các từ đồng/trái nghĩa cần xét ngữ cảnh; đây không phải đánh giá CEFR tự động.`
      : `Từ điển cục bộ ${entry.known ? "có" : "chưa có"} mục từ này. Ví dụ ${level} được mở rộng bằng mẫu câu; không phải đánh giá CEFR tự động. Hãy kiểm tra IPA và ngữ nghĩa.`,
  };
}
export function draftFromTranscript(text, kind) {
  if (words(text).length < 5 || text.length > 4000)
    throw Error("Transcript cần 5 từ trở lên và tối đa 4.000 ký tự.");
  const sentences =
    text
      .match(/[^.!?]+[.!?]*/g)
      ?.map((s) => s.trim())
      .filter((s) => words(s).length >= 4) || [];
  const questions = sentences
    .slice(0, 3)
    .map((sentence, i) => {
      const candidates = sentence.match(/\b[A-Za-z]{4,}\b/g) || [];
      const answer = candidates.at(-1);
      if (!answer) return null;
      const prompt = sentence.replace(new RegExp(`\\b${answer}\\b`), "_____");
      return kind === "listeningLessons"
        ? { id: i + 1, prompt, answer }
        : {
            id: i + 1,
            question: `Theo đoạn văn, điền từ gốc: ${prompt}`,
            options: [
              answer,
              "something else",
              "none of these",
              "not stated in this sentence",
            ],
            answer: 0,
            explain: `Transcript gốc là: ${sentence}`,
            optionExplanations: [
              `Đúng: từ gốc trong transcript là “${answer}”.`,
              "Sai: cụm này không khớp từ gốc trong câu.",
              "Sai: transcript có đáp án phù hợp ở lựa chọn đầu.",
              "Sai: từ gốc được nêu trực tiếp trong transcript.",
            ],
          };
    })
    .filter(Boolean);
  if (!questions.length)
    throw Error(
      "Không tìm được từ ít nhất 4 chữ cái để đục lỗ. Hãy sửa transcript hoặc dùng thủ công.",
    );
  return {
    title: "Practice from transcript",
    level: "B1",
    transcript: text.trim(),
    sentences,
    questions,
    explanation:
      "Chọn một từ từ mỗi câu, thay bằng chỗ trống. Quiz là bài truy hồi nội dung transcript; phương án nhiễu cần giảng viên chỉnh trước khi công bố.",
  };
}
export async function simulateAI(factory, { fail = false } = {}) {
  await new Promise((resolve) => setTimeout(resolve, 650));
  if (fail) throw Error("AI mô phỏng tạm lỗi. Hãy thử lại hoặc làm thủ công.");
  return factory();
}
export function preliminaryGrade(text, assignment) {
  if (!words(text).length)
    throw Error(
      "Chưa có kịch bản/nội dung để phân tích. Không suy đoán điểm từ tên audio.",
    );
  const result = analyzeDraft(
    text,
    assignment.keywords || [],
    assignment.targetWords || 80,
  );
  return {
    ...result,
    feedback: `Phân tích tham khảo: ${result.wordCount} từ. ${result.suggestions.join(" ")}`,
    explanation:
      "Điểm quy tắc = độ dài (5) + từ khóa (3, hoặc 2,5 khi không yêu cầu) + nền 2, trừ lỗi mẫu. Không đánh giá phát âm, độ đúng nội dung hay chất lượng lập luận. Giảng viên quyết định điểm chính thức.",
  };
}
