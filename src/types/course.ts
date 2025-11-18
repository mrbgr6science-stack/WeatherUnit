export interface StudentProgress {
  id?: string;
  student_name: string;
  current_lesson: number;
  completed_lessons: number[];
  lesson_scores: Record<number, number>;
  created_at?: string;
  updated_at?: string;
}

export interface QuizResult {
  id?: string;
  student_name: string;
  lesson_number: number;
  score: number;
  total_questions: number;
  answers: Record<string, string | boolean>;
  completed_at?: string;
}

export interface Lesson {
  id: number;
  title: string;
  subtitle: string;
  vocabulary: string[];
  content: string[];
  activities: Activity[];
  quiz: Question[];
}

export interface Activity {
  type: 'sort-match' | 'text-input' | 'scenario' | 'diagram';
  title: string;
  description: string;
  data?: unknown;
}

export interface Question {
  id: string;
  question: string;
  type: 'multiple-choice' | 'text';
  options?: string[];
  correctAnswer: string | number;
}
