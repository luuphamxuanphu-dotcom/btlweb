import { test } from "node:test";
import assert from "node:assert/strict";
import { getHomeLessons } from "../js/modules/public-home.js";

test("trang khách chỉ giới thiệu học liệu đã công bố ở đúng cấp độ", () => {
  const db = {
    vocabSets: [
      { title: "Private draft", level: "A2", status: "draft" },
      { title: "Campus words", level: "A2", status: "active" },
    ],
    listeningLessons: [{ title: "B1 only", level: "B1", status: "active" }],
    quizzes: [{ title: "Quick quiz", level: "A2", status: "published" }],
  };
  assert.deepEqual(getHomeLessons(db, "A2").map(([, lesson]) => lesson?.title),
    ["Campus words", undefined, "Quick quiz"]);
  assert.ok(getHomeLessons(db, "C1").every(([, lesson]) => !lesson));
});
