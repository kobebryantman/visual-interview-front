export interface StatsOverview {
  totalInterviews: number;
  averageScore: number;
  studyHours: number;
  totalQuestions: number;
}

export interface Ability {
  name: string;
  score: number;
  category: string;
}

export interface TrendData {
  day: string;
  value: number;
  date: string;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  unlocked: boolean;
  icon?: string;
  unlockedAt?: string;
}

export interface Activity {
  id: number;
  type: 'interview' | 'practice' | 'review' | 'achievement';
  title: string;
  description: string;
  time: string;
  timestamp?: string;
}

export interface PersonalStatsResponse {
  stats: StatsOverview;
  abilities: Ability[];
  trends: TrendData[];
  achievements: Achievement[];
  activities: Activity[];
}
