// Quiz questions live in the repo, typed and versioned with the rest of the material.
// The slides app only displays them; the interactive layer is added separately.

export type QuizQuestion = {
  id: string;
  /** The question, one sentence. */
  prompt: string;
  /** Optional code shown with the question. */
  code?: string;
  lang?: 'js' | 'ts' | 'tsx' | 'css';
  /** 2 to 4 options. */
  options: string[];
  /** Index of the correct option. */
  answer: number;
  /** Shown after the answer is revealed: why the answer is what it is. */
  explanation: string;
};

export type Quiz = {
  id: string;
  title: string;
  questions: QuizQuestion[];
};
