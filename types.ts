
export enum Subject {
  MATHEMATICS = 'Mathematics',
  PHYSICS = 'Physics',
  CHEMISTRY = 'Chemistry',
  BIOLOGY = 'Biology',
  COMPUTER_SCIENCE = 'Computer Science',
  ENGLISH = 'English',
  URDU = 'Urdu',
  ISLAMIYAT = 'Islamiyat',
  PAK_STUDIES = 'Pak Studies'
}

export interface Question {
  id: string;
  text: string;
  marks: number;
}

export interface MCQQuestion extends Question {
  options: string[];
  correctAnswer: string;
}

export interface TestData {
  schoolName: string;
  subject: Subject;
  class: string;
  testType: string;
  totalMarks: number;
  timeAllowed: string;
  date: string;
  sections: {
    objective?: MCQQuestion[];
    shortQuestions?: Question[];
    longQuestions?: Question[];
  };
}

export interface SyllabusConfig {
  subject: Subject;
  chapters: string[];
}
