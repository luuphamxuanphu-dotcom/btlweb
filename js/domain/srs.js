/** Bộ lập lịch dễ giải thích (không tuyên bố là SM-2 chuẩn).
 * Again: 10 phút; Hard: tối thiểu 1 ngày; Good: nhân hệ số;
 * Easy: tối thiểu 4 ngày. Tính từ thời điểm đánh giá thực tế. */
export const RATINGS = ["again", "hard", "good", "easy"];
export function schedule(previous = {}, rating, now = new Date()) {
  if (!RATINGS.includes(rating)) throw Error("Mức ghi nhớ không hợp lệ.");
  const old = Number(previous.intervalDays) || 0;
  let ease = Number(previous.ease) || 2.5;
  const intervals = {
    again: 10 / 1440,
    hard: Math.max(1, old * 1.2),
    good: old < 1 ? 1 : old * ease,
    easy: Math.max(4, old * ease * 1.3),
  };
  if (rating === "hard") ease = Math.max(1.3, ease - 0.15);
  if (rating === "easy") ease = Math.min(3.2, ease + 0.15);
  const intervalDays =
    rating === "again"
      ? intervals.again
      : Math.round(intervals[rating] * 10) / 10;
  return {
    rating,
    ease,
    intervalDays,
    repetitions: (previous.repetitions || 0) + 1,
    lapses: (previous.lapses || 0) + (rating === "again" ? 1 : 0),
    status: ["again", "hard"].includes(rating) ? "review" : "remembered",
    reviewedAt: now.toISOString(),
    nextReviewAt: new Date(+now + intervalDays * 86400000).toISOString(),
  };
}
export function reviewQueue(
  cards,
  reviews,
  studentId,
  now = new Date(),
  dueOnly = false,
) {
  const own = reviews.filter((r) => r.studentId === studentId);
  const info = (card) => own.find((r) => r.cardId === card.id);
  return cards
    .filter(
      (card) =>
        !dueOnly ||
        !info(card)?.nextReviewAt ||
        new Date(info(card).nextReviewAt) <= now,
    )
    .sort((a, b) => {
      const ra = info(a),
        rb = info(b);
      const priority = (r) =>
        r?.status === "review"
          ? 0
          : !r || !r.nextReviewAt || new Date(r.nextReviewAt) <= now
            ? 1
            : 2;
      return (
        priority(ra) - priority(rb) ||
        new Date(ra?.nextReviewAt || 0) - new Date(rb?.nextReviewAt || 0) ||
        a.id - b.id
      );
    });
}
