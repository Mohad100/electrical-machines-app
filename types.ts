export interface QuizQuestion {
  type: 'multiple-choice' | 'calculation';
  question: string;
  options?: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: string; // 'A', 'B', 'C', 'D' for MC, or a number as a string for calculation
  unit?: string; // Optional for MC
  explanation: string;
}

export interface Topic {
  name: string;
  description: string;
  icon: JSX.Element;
  explanationContent: string;
}

export type View = 'topicSelector' | 'explanation' | 'quiz' | 'problemSolver';

export interface ViewState {
    view: View;
    topic: Topic | null;
}