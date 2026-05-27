import { useEffect, useReducer, useRef } from 'react';
import { AppCtx, reducer, initialState } from './store';
import { saveState } from './lib/storage';
import { BottomTabBar } from './components/BottomTabBar';
import { Toast } from './components/common';
import { TodayScreen } from './screens/TodayScreen';
import { StudentsScreen } from './screens/StudentsScreen';
import { StudentDetailScreen } from './screens/StudentDetailScreen';
import { StudentFormScreen } from './screens/StudentFormScreen';
import { LessonModeScreen } from './screens/LessonModeScreen';
import { PostLessonScreen } from './screens/PostLessonScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import type { ViewName } from './types';

const TAB_VIEWS: ViewName[] = ['today', 'students', 'history', 'settings'];

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const initRef = useRef(false);

  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;
    dispatch({ type: 'INIT' });
  }, []);

  useEffect(() => {
    if (state.students.length > 0) saveState(state.students);
  }, [state.students]);

  const handleTabSelect = (tab: ViewName) => {
    dispatch({ type: 'NAVIGATE', view: { name: tab, params: {} } });
  };

  const renderScreen = () => {
    const { name, params = {} } = state.view;
    switch (name) {
      case 'today':
        return <TodayScreen />;
      case 'students':
        return <StudentsScreen />;
      case 'detail':
        return <StudentDetailScreen studentId={String(params.id)} />;
      case 'studentForm':
        return <StudentFormScreen studentId={params.id ? String(params.id) : undefined} />;
      case 'lesson':
        return <LessonModeScreen studentId={String(params.id)} />;
      case 'postLesson':
        return <PostLessonScreen studentId={String(params.id)} duration={Number(params.duration)} />;
      case 'history':
        return <HistoryScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <TodayScreen />;
    }
  };

  const showTabbar = TAB_VIEWS.includes(state.view.name);

  return (
    <AppCtx.Provider value={{ state, dispatch }}>
      {renderScreen()}
      <BottomTabBar active={state.view.name} onSelect={handleTabSelect} hidden={!showTabbar} />
      <Toast />
    </AppCtx.Provider>
  );
}
