import type { Instrument, Student } from '../types';

export const INSTRUMENTS: Record<Instrument, { label: string; emoji: string }> = {
  ukulele: { label: '우쿨렐레', emoji: '🎸' },
  kalimba: { label: '칼림바', emoji: '🎵' },
  handbell: { label: '핸드벨', emoji: '🔔' },
  guitar: { label: '기타', emoji: '🎸' },
  nanta: { label: '난타', emoji: '🥁' },
  piano: { label: '피아노', emoji: '🎹' },
};

export const uid = (): string => Math.random().toString(36).slice(2, 10);

export const getInitial = (name: string): string => {
  if (!name) return '?';
  return name.length >= 2 ? name.slice(-2) : name;
};

export const colorIdx = (str: string): number => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 5;
  return h;
};

export const formatTime = (datetime?: string | null): string => {
  if (!datetime) return '';
  const d = new Date(datetime);
  return `${d.getHours().toString().padStart(2, '0')}:${d
    .getMinutes()
    .toString()
    .padStart(2, '0')}`;
};

export const minutesUntil = (datetime?: string | null): number | null => {
  if (!datetime) return null;
  return Math.round((new Date(datetime).getTime() - Date.now()) / 60000);
};

export const formatRelative = (mins: number | null): string => {
  if (mins === null) return '';
  if (mins < 0) return `${Math.abs(mins)}분 지남`;
  if (mins < 60) return `${mins}분 후 수업`;
  if (mins < 24 * 60) return `${Math.floor(mins / 60)}시간 ${mins % 60}분 후`;
  return `${Math.floor(mins / (24 * 60))}일 후`;
};

export type StudentStatus = 'green' | 'yellow' | 'red' | 'gray';

export const getStudentStatus = (student: Student): StudentStatus => {
  if (!student.weeklyPractice) return 'gray';
  const { daysActive, accuracy } = student.weeklyPractice;
  if (daysActive >= 5 && accuracy >= 75) return 'green';
  if (daysActive <= 2 || accuracy < 60) return 'red';
  return 'yellow';
};

export const getStudentSummary = (student: Student): string => {
  const { daysActive, accuracy } = student.weeklyPractice || {};
  if (student.totalLessons === 0) return '신규 학생 · 첫 수업';
  if (daysActive >= 5) return '연습 성실';
  if (daysActive <= 2) return `${7 - daysActive}일째 연습 부족`;
  if (accuracy < 60) return '정확도 떨어짐';
  return '꾸준히 진행 중';
};
