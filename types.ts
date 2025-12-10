export enum View {
  HOME = 'HOME',
  EXPLAINER = 'EXPLAINER',
  FAQ = 'FAQ',
  CHATBOT = 'CHATBOT',
  DASHBOARD = 'DASHBOARD'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface MoodEntry {
  day: string;
  score: number;
  label: string;
}

export interface NavProps {
  currentView: View;
  onNavigate: (view: View) => void;
}