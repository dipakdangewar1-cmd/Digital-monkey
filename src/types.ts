export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  profession: string;
  message: string;
  createdAt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "General" | "Curriculum" | "AI & Tools" | "Career & Placement";
}

export interface CurriculumWeek {
  weekNumber: number;
  title: string;
  learningObjectives: string[];
  tools: string[];
  assignments: string[];
  projects: string[];
  weekendProject: string;
  estimatedDuration: string;
  iconName: string;
}

export interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}
