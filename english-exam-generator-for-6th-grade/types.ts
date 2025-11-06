
export enum QuestionType {
  MultipleChoice,
  Notice,
  WordForm,
  Dictionary,
}

export interface BaseQuestion {
  id: string;
  type: QuestionType;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: QuestionType.MultipleChoice;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface NoticeQuestion extends BaseQuestion {
  type: QuestionType.Notice;
  question: string;
  sign: 'dog_leash' | 'no_hunting';
  options: string[];
  correctAnswer: number;
}

export interface WordFormQuestion extends BaseQuestion {
  type: QuestionType.WordForm;
  sentence: string;
  word: string;
  correctAnswer: string;
}

export interface DictionaryEntry {
  word: string;
  pronunciationUK: string;
  pronunciationUS: string;
  definition: string;
  examples: string[];
}

export interface DictionaryQuestion extends BaseQuestion {
  type: QuestionType.Dictionary;
  entry: DictionaryEntry;
  questions: {
    id: string;
    sentence: string;
    correctAnswer: string;
  }[];
}


export type AnyQuestion = MultipleChoiceQuestion | NoticeQuestion | WordFormQuestion | DictionaryQuestion;

export interface Section {
  id: string;
  title: string;
  instructions: string;
  points: number;
  questions: AnyQuestion[];
}

export interface Test {
  id: string;
  title: string;
  sections: Section[];
}
