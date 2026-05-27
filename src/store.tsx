import { createContext, useContext, type Dispatch } from 'react';
import type { AppState, Student, View } from './types';
import { loadState, clearState } from './lib/storage';
import { createMockStudents } from './lib/mockData';
import { uid } from './lib/utils';

export const initialState: AppState = {
  students: [],
  view: { name: 'today', params: {} },
  history: [],
  currentLesson: null,
  toast: null,
};

export type Action =
  | { type: 'INIT' }
  | { type: 'NAVIGATE'; view: View }
  | { type: 'BACK' }
  | { type: 'ADD_STUDENT'; student: Student }
  | { type: 'UPDATE_STUDENT'; student: Student }
  | { type: 'DELETE_STUDENT'; id: string }
  | { type: 'START_LESSON'; studentId: string }
  | { type: 'TOGGLE_LESSON_ITEM'; itemOrder: number }
  | { type: 'UPDATE_LESSON_NOTES'; notes: string }
  | { type: 'END_LESSON'; summary?: string }
  | { type: 'RESET_DATA' }
  | { type: 'SHOW_TOAST'; message: string }
  | { type: 'HIDE_TOAST' };

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'INIT': {
      const persisted = loadState();
      return {
        ...state,
        students: persisted?.students ?? createMockStudents(),
      };
    }
    case 'NAVIGATE': {
      const newHistory = [...state.history];
      if (
        state.view.name !== action.view.name ||
        JSON.stringify(state.view.params) !== JSON.stringify(action.view.params)
      ) {
        newHistory.push(state.view);
      }
      return { ...state, view: action.view, history: newHistory };
    }
    case 'BACK': {
      if (state.history.length === 0) {
        return { ...state, view: { name: 'today', params: {} } };
      }
      const prev = state.history[state.history.length - 1];
      return { ...state, view: prev, history: state.history.slice(0, -1) };
    }
    case 'ADD_STUDENT':
      return { ...state, students: [...state.students, action.student] };
    case 'UPDATE_STUDENT':
      return {
        ...state,
        students: state.students.map((s) =>
          s.id === action.student.id ? action.student : s,
        ),
      };
    case 'DELETE_STUDENT':
      return {
        ...state,
        students: state.students.filter((s) => s.id !== action.id),
      };
    case 'START_LESSON':
      return {
        ...state,
        currentLesson: {
          studentId: action.studentId,
          startTime: Date.now(),
          completedItems: {},
          notes: '',
        },
      };
    case 'TOGGLE_LESSON_ITEM': {
      if (!state.currentLesson) return state;
      return {
        ...state,
        currentLesson: {
          ...state.currentLesson,
          completedItems: {
            ...state.currentLesson.completedItems,
            [action.itemOrder]: !state.currentLesson.completedItems[action.itemOrder],
          },
        },
      };
    }
    case 'UPDATE_LESSON_NOTES': {
      if (!state.currentLesson) return state;
      return {
        ...state,
        currentLesson: { ...state.currentLesson, notes: action.notes },
      };
    }
    case 'END_LESSON': {
      if (!state.currentLesson) return state;
      const lesson = state.currentLesson;
      const student = state.students.find((s) => s.id === lesson.studentId);
      if (!student) return state;

      const lessonRecord = {
        id: uid(),
        date: new Date().toISOString(),
        durationActual: Math.round((Date.now() - lesson.startTime) / 60000),
        summary: action.summary || '수업 진행',
        itemsCompleted: Object.keys(lesson.completedItems)
          .filter((k) => lesson.completedItems[Number(k)])
          .map((k) => student.recommendedPlan[parseInt(k)]?.title)
          .filter((t): t is string => Boolean(t)),
        notes: lesson.notes,
      };

      return {
        ...state,
        students: state.students.map((s) =>
          s.id === student.id
            ? {
                ...s,
                totalLessons: s.totalLessons + 1,
                lessonHistory: [lessonRecord, ...s.lessonHistory],
              }
            : s,
        ),
        currentLesson: null,
      };
    }
    case 'RESET_DATA':
      clearState();
      return { ...state, students: createMockStudents() };
    case 'SHOW_TOAST':
      return { ...state, toast: action.message };
    case 'HIDE_TOAST':
      return { ...state, toast: null };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: Dispatch<Action>;
}

export const AppCtx = createContext<AppContextValue | null>(null);

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be used within AppCtx.Provider');
  return ctx;
};
