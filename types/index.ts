export type QuizEntity = {
  id: string;
  checkId: string | null;
  question: string;
  options: string[];
  correct: number;
};

export type Favorite = {
  id: string;
  createdAt: string;
};

export type HelpImage = {
  id: string;
  question: string;
};
