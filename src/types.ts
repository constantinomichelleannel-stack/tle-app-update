export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  category: string;
  content: string;
  icon: string;
}

export interface Lecture {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  thumbnail: string;
  description: string;
  category: string;
}

export interface UserProgress {
  completedQuizzes: string[];
  completedStudyMaterials: string[];
  scores: Record<string, number>;
  certificates: { quizId: string; date: string; score: number }[];
  lastStudyDate: string;
}

export interface ReviewMaterial {
  id: string;
  title: string;
  specialization: string;
  description: string;
  link: string;
  icon: string;
}

export type AppView = 'dashboard' | 'study' | 'quiz' | 'lectures' | 'materials' | 'games' | 'teacher-dashboard';
