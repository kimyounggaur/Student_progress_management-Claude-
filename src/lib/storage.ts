import type { Student } from '../types';

const STORAGE_KEY = 'instructor_app_v1';

interface PersistedState {
  students: Student[];
  version: number;
}

export const loadState = (): PersistedState | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
};

export const saveState = (students: Student[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ students, version: 1 }));
  } catch (e) {
    console.warn('localStorage 저장 실패', e);
  }
};

export const clearState = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
