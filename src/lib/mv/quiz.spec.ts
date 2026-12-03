import { describe, expect, test } from "vitest";
import { QUIZ } from "../../content/mv/quiz";
import { initQuiz, quizReducer, quizScore } from "./quiz";

describe("quiz", () => {
  test("responder duas vezes conta uma só e não troca a resposta", () => {
    let s = initQuiz(6);
    s = quizReducer(s, { type: "answer", option: QUIZ[0].correctIndex });
    s = quizReducer(s, { type: "answer", option: 0 });
    expect(s.answers[0]).toBe(QUIZ[0].correctIndex);
    expect(quizScore(s, QUIZ)).toBe(1);
  });
  test("não avança sem responder; termina na última", () => {
    let s = quizReducer(initQuiz(2), { type: "next" });
    expect(s.index).toBe(0);
    s = quizReducer(quizReducer(s, { type: "answer", option: 1 }), {
      type: "next",
    });
    s = quizReducer(quizReducer(s, { type: "answer", option: 1 }), {
      type: "next",
    });
    expect(s.finished).toBe(true);
    expect(quizReducer(s, { type: "restart" })).toEqual(initQuiz(2));
  });
});
