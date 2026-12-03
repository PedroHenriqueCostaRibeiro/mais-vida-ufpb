import type { QuizQuestion } from "../../content/mv/types";

export type QuizState = {
  total: number;
  index: number;
  answers: (number | null)[];
  finished: boolean;
};
export type QuizAction =
  { type: "answer"; option: number } | { type: "next" } | { type: "restart" };

export function initQuiz(total: number): QuizState {
  return {
    total,
    index: 0,
    answers: Array<number | null>(total).fill(null),
    finished: false,
  };
}

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "answer": {
      if (state.finished || state.answers[state.index] !== null) return state;
      const answers = state.answers.slice();
      answers[state.index] = action.option;
      return { ...state, answers };
    }
    case "next": {
      if (state.finished || state.answers[state.index] === null) return state;
      if (state.index >= state.total - 1) return { ...state, finished: true };
      return { ...state, index: state.index + 1 };
    }
    case "restart":
      return initQuiz(state.total);
  }
}

export function quizScore(state: QuizState, questions: QuizQuestion[]): number {
  return state.answers.reduce<number>(
    (n, a, i) => (a !== null && a === questions[i]?.correctIndex ? n + 1 : n),
    0,
  );
}
