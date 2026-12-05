import { migrateVideos } from "./domain/video.js";
import {
  adaptCurriculum,
  anchorDemoDates,
  mergeCatalog,
  CURRICULUM_VERSION,
} from "./domain/curriculum.js";
/** Mock API: giao diện chỉ gọi lớp này, không ghi LocalStorage trực tiếp.
 * Mọi thay đổi được sao chép rồi lưu thành công trước khi cập nhật bộ nhớ.
 * Đây là mô phỏng frontend, không phải cơ chế xác thực bảo mật thực tế. */
const KEY = "linguaflow.db.v1";
let database;
let failNext = false;
const clone = (value) => structuredClone(value);
export function migrate(db) {
  const next = adaptCurriculum(db);
  // Nâng cấp không xóa dữ liệu người dùng từ bản nguyên mẫu trước.
  for (const name of ["cardReviews", "reviewPlans", "personalWords", "drafts"])
    next[name] ||= [];
  next.extensionVersion = 3;
  next.revision ||= 0;
  for (const a of next.assignments) {
    a.keywords ||= [];
    a.targetWords ||= a.type === "speaking" ? 40 : 80;
    a.allowLate ??= false;
    a.resourceType ||=
      a.type === "listening" ? "listeningLessons" : "vocabSets";
  }
  return migrateVideos(next);
}
function latest() {
  const saved = localStorage.getItem(KEY);
  return saved ? migrate(JSON.parse(saved)) : clone(database);
}
async function locked(task) {
  if (typeof window !== "undefined" && globalThis.navigator?.locks)
    return navigator.locks.request("linguaflow-write", task);
  return task(); // Một event-loop: đọc mới nhất rồi ghi trong cùng một lượt đồng bộ.
}
export const api = {
  async init() {
    const saved = localStorage.getItem(KEY);
    if (saved) {
      try {
        database = JSON.parse(saved);
        if (database.schemaVersion !== 1 || !Array.isArray(database.users))
          throw Error();
      } catch {
        throw new Error(
          "Dữ liệu đã lưu không hợp lệ. Hãy khôi phục dữ liệu mẫu.",
        );
      }
      // Kho cũ chỉ nhập danh mục mới; không trộn thành tích demo vào học thật.
      if (database.curriculumVersion !== CURRICULUM_VERSION) {
        try {
          const response = await fetch(
            new URL("../assets/data/db.json", import.meta.url),
          );
          if (response.ok)
            database = mergeCatalog(database, await response.json());
        } catch (error) {
          // Mất mạng giữ kho cũ. Xung đột ID phải hiện lỗi, không nối nhầm dữ liệu.
          if (error.message?.startsWith("Trùng ID")) throw error;
        }
      }
    } else {
      const response = await fetch(
        new URL("../assets/data/db.json", import.meta.url),
      );
      if (!response.ok)
        throw new Error(
          "Không tải được dữ liệu mẫu. Hãy chạy bằng máy chủ HTTP.",
        );
      database = adaptCurriculum(anchorDemoDates(await response.json()));
      this.persist(database);
    }
    this.persist(migrate(database));
  },
  reload() {
    database = latest();
    return this.snapshot();
  },
  persist(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      throw new Error(
        "Không lưu được dữ liệu. Bộ nhớ trình duyệt có thể đã đầy hoặc bị chặn.",
      );
    }
    database = next;
  },
  async delay() {
    await new Promise((resolve) => setTimeout(resolve, 180));
    if (failNext) {
      failNext = false;
      throw new Error("Kết nối Mock API bị gián đoạn (mô phỏng). Hãy thử lại.");
    }
  },
  simulateError() {
    failNext = true;
  },
  async list(entity) {
    await this.delay();
    return clone(database[entity] || []);
  },
  snapshot() {
    return clone(database);
  },
  async transaction(mutator) {
    await this.delay();
    return locked(() => {
      const next = latest(),
        now = new Date().toISOString();
      const put = (entity, data) => {
        data = clone(data);
        if (entity === "flashcards") {
          if (data.meaning !== undefined) data.meaning_vi = data.meaning;
          if (data.example !== undefined) data.example_en = data.example;
          if (data.status !== undefined) data.publicationStatus = data.status;
        }
        if (entity === "cardReviews") {
          if (data.ease !== undefined) data.easeFactor = data.ease;
          if (data.nextReviewAt !== undefined)
            data.nextReviewDate = data.nextReviewAt;
          if (data.status === "remembered")
            data.learningStatus =
              (data.intervalDays || 0) >= 7 ? "mastered" : "review";
          if (data.status === "review")
            data.learningStatus =
              data.rating === "again" ? "learning" : "review";
        }
        if (entity === "listeningLessons" && data.transcript !== undefined) {
          data.script_text = data.transcript;
          data.sentences ||=
            data.transcript.match(/[^.!?]+[.!?]*/g)?.map((s) => s.trim()) || [];
          data.transcript_segments = data.sentences.map((text, i) => ({
            id: i + 1,
            text,
            speaker: "Speaker",
          }));
          data.dictation_blanks = (data.questions || []).map((q) => ({
            ...q,
            hint: q.answer[0],
            explanation_vi: q.explain || "",
          }));
        }
        if (entity === "quizzes" && data.questions)
          data.questions = data.questions.map((q) => ({
            ...q,
            explain_correct: q.explain || q.explain_correct || "",
            explain_wrong: q.options.map((_, i) =>
              i === q.answer
                ? null
                : q.optionExplanations?.[i] ||
                  q.explain_wrong?.[i] ||
                  q.explain ||
                  "",
            ),
            skill_tag: q.skill_tag || "vocabulary",
          }));
        next[entity] ||= [];
        const natural = {
          cardReviews: ["studentId", "cardId"],
          submissions: ["studentId", "assignmentId"],
          personalWords: ["studentId", "word"],
          drafts: ["studentId", "assignmentId"],
          videoProgress: ["studentId", "lessonId"],
        };
        let index = next[entity].findIndex((r) => r.id === Number(data.id));
        if (index < 0 && natural[entity])
          index = next[entity].findIndex((r) =>
            natural[entity].every((k) => r[k] === data[k]),
          );
        const old = next[entity][index];
        const record = {
          ...old,
          ...clone(data),
          id: old?.id || Math.max(0, ...next[entity].map((r) => r.id)) + 1,
          createdAt: old?.createdAt || now,
          updatedAt: now,
          status: data.status || old?.status || "active",
        };
        if (index >= 0) next[entity][index] = record;
        else next[entity].push(record);
        return clone(record);
      };
      const result = mutator(next, put);
      if (result instanceof Promise)
        throw Error("Transaction phải là hàm đồng bộ.");
      next.revision = (next.revision || 0) + 1;
      this.persist(next);
      return clone(result);
    });
  },
  async save(entity, data) {
    return this.transaction((_db, put) => put(entity, data));
  },
  async remove(entity, id) {
    return this.transaction((next) => {
      // Không xóa bản ghi đang được tham chiếu: giữ nguyên lịch sử học tập.
      const refs = {
        topics: [
          ["vocabSets", "topicId"],
          ["videoLessons", "topicId"],
        ],
        vocabSets: [
          ["flashcards", "setId"],
          ["assignments", "resourceId"],
        ],
        flashcards: [["cardReviews", "cardId"]],
        quizzes: [["quizResults", "quizId"]],
        videoLessons: [["videoProgress", "lessonId"]],
      };
      if (
        (entity === "listeningLessons" &&
          next.assignments.some(
            (a) => a.resourceType === "listeningLessons" && a.resourceId === id,
          )) ||
        (entity === "listeningLessons" &&
          next.progressLogs.some(
            (r) => r.kind === "listening" && r.resourceId === id,
          )) ||
        (entity === "flashcards" &&
          next.progressLogs.some(
            (r) =>
              r.kind === "flashcard" &&
              (r.resourceId === id || r.learnedCardIds?.includes(id)),
          )) ||
        (refs[entity] || []).some(([table, field]) =>
          next[table].some((row) => row[field] === id),
        )
      )
        throw new Error("Bản ghi đang được sử dụng. Hãy lưu trữ thay vì xóa.");
      next[entity] = next[entity].filter((row) => row.id !== id);
    });
  },
  async reset() {
    localStorage.removeItem(KEY);
    await this.init();
  },
};
