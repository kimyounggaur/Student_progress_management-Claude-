export type Instrument =
  | 'ukulele'
  | 'kalimba'
  | 'handbell'
  | 'guitar'
  | 'nanta'
  | 'piano';

export type LessonStatus = 'upcoming' | 'in-progress' | 'completed' | 'cancelled';

export type Severity = 'high' | 'medium' | 'low';

export type Priority = 'critical' | 'recommended' | 'optional';

export type DayLabel = '일' | '월' | '화' | '수' | '목' | '금' | '토';

export interface NextLesson {
  datetime: string; // ISO datetime
  duration: number; // 분
}

export interface DailyMinute {
  day: DayLabel;
  minutes: number;
}

export interface WeeklyPractice {
  totalMinutes: number;
  targetMinutes: number;
  daysActive: number; // 0-7
  daysActiveTrend: number; // vs 지난주
  accuracy: number; // 0-100
  accuracyTrend: number;
  dailyMinutes: DailyMinute[]; // 7개 요소
}

export interface Song {
  id: string;
  title: string;
  progressPercent: number; // 0-100
}

export interface StickingPoint {
  id: string;
  songTitle: string;
  measureRange: string; // "8~10마디"
  issue: string;
  severity: Severity;
  attemptsTotal: number;
  attemptsSuccessful: number;
}

export interface LessonPlanItem {
  order: number;
  title: string;
  durationMinutes: number;
  description: string;
  priority: Priority;
  completed?: boolean;
}

export interface LessonRecord {
  id: string;
  date: string;
  durationActual: number;
  summary: string;
  itemsCompleted: string[];
  notes: string;
  parentMessageSent?: boolean;
}

export interface Student {
  id: string;
  name: string;
  instrument: Instrument;
  startDate: string; // ISO date
  totalLessons: number;
  currentWeek: number;
  nextLesson?: NextLesson | null;
  weeklyPractice: WeeklyPractice;
  currentSongs: Song[];
  stickingPoints: StickingPoint[];
  strengths: string[];
  recommendedPlan: LessonPlanItem[];
  lessonHistory: LessonRecord[];
}

export type ViewName =
  | 'today'
  | 'students'
  | 'detail'
  | 'studentForm'
  | 'lesson'
  | 'postLesson'
  | 'history'
  | 'settings';

export interface View {
  name: ViewName;
  params?: Record<string, string | number | undefined>;
}

export interface CurrentLesson {
  studentId: string;
  startTime: number;
  completedItems: Record<number, boolean>;
  notes: string;
}

export interface AppState {
  students: Student[];
  view: View;
  history: View[];
  currentLesson: CurrentLesson | null;
  toast: string | null;
}
