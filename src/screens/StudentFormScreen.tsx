import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useApp } from '../store';
import { ScreenHeader } from '../components/common';
import { INSTRUMENTS, uid } from '../lib/utils';
import type { DayLabel, Instrument, Student } from '../types';

const DAYS: DayLabel[] = ['일', '월', '화', '수', '목', '금', '토'];

export function StudentFormScreen({ studentId }: { studentId?: string }) {
  const { state, dispatch } = useApp();
  const existing = studentId ? state.students.find((s) => s.id === studentId) : null;

  const [name, setName] = useState(existing?.name ?? '');
  const [instrument, setInstrument] = useState<Instrument>(existing?.instrument ?? 'ukulele');
  const [lessonDate, setLessonDate] = useState(
    existing?.nextLesson ? existing.nextLesson.datetime.slice(0, 16) : '',
  );
  const [duration, setDuration] = useState(existing?.nextLesson?.duration ?? 30);

  const valid = name.trim().length > 0;

  const handleSave = () => {
    if (!valid) return;

    if (existing) {
      dispatch({
        type: 'UPDATE_STUDENT',
        student: {
          ...existing,
          name: name.trim(),
          instrument,
          nextLesson: lessonDate
            ? { datetime: new Date(lessonDate).toISOString(), duration }
            : null,
        },
      });
      dispatch({ type: 'SHOW_TOAST', message: '학생 정보가 수정되었어요' });
    } else {
      const newStudent: Student = {
        id: uid(),
        name: name.trim(),
        instrument,
        startDate: new Date().toISOString().slice(0, 10),
        totalLessons: 0,
        currentWeek: 1,
        nextLesson: lessonDate
          ? { datetime: new Date(lessonDate).toISOString(), duration }
          : null,
        weeklyPractice: {
          totalMinutes: 0,
          targetMinutes: 30,
          daysActive: 0,
          daysActiveTrend: 0,
          accuracy: 0,
          accuracyTrend: 0,
          dailyMinutes: DAYS.map((d) => ({ day: d, minutes: 0 })),
        },
        currentSongs: [],
        stickingPoints: [],
        strengths: [],
        recommendedPlan: [
          {
            order: 1,
            title: '첫 수업 - 인사 + 자기 소개',
            durationMinutes: 10,
            description: '편안한 분위기로 시작',
            priority: 'critical',
          },
          {
            order: 2,
            title: `${INSTRUMENTS[instrument]?.label} 기본 자세`,
            durationMinutes: 15,
            description: '잡는 법, 자세 교정',
            priority: 'critical',
          },
          {
            order: 3,
            title: '첫 음 도전',
            durationMinutes: 5,
            description: '성취감 + 다음 수업 약속',
            priority: 'recommended',
          },
        ],
        lessonHistory: [],
      };
      dispatch({ type: 'ADD_STUDENT', student: newStudent });
      dispatch({ type: 'SHOW_TOAST', message: `${name} 학생이 추가되었어요 🎵` });
    }

    dispatch({ type: 'BACK' });
  };

  const handleDelete = () => {
    if (!existing) return;
    if (confirm(`${existing.name} 학생을 삭제하시겠어요? 모든 기록이 사라집니다.`)) {
      dispatch({ type: 'DELETE_STUDENT', id: existing.id });
      dispatch({ type: 'SHOW_TOAST', message: '학생이 삭제되었어요' });
      dispatch({ type: 'NAVIGATE', view: { name: 'students' } });
    }
  };

  return (
    <div className="fade-in">
      <ScreenHeader
        title={existing ? '학생 정보 수정' : '학생 추가'}
        onBack={() => dispatch({ type: 'BACK' })}
      />

      <div className="screen-content">
        <div className="form-section">
          <label>이름</label>
          <input
            placeholder="예: 김민지"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus={!existing}
          />
        </div>

        <div className="form-section">
          <label>악기</label>
          <div className="instrument-grid">
            {(Object.entries(INSTRUMENTS) as [Instrument, { label: string; emoji: string }][]).map(
              ([key, val]) => (
                <button
                  key={key}
                  type="button"
                  className={`instrument-option ${instrument === key ? 'selected' : ''}`}
                  onClick={() => setInstrument(key)}
                >
                  <span className="emoji">{val.emoji}</span>
                  {val.label}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="form-section">
          <label>다음 수업 일시 (선택)</label>
          <input
            type="datetime-local"
            value={lessonDate}
            onChange={(e) => setLessonDate(e.target.value)}
          />
          {lessonDate && (
            <>
              <label>수업 시간</label>
              <select value={duration} onChange={(e) => setDuration(parseInt(e.target.value))}>
                <option value={30}>30분</option>
                <option value={45}>45분</option>
                <option value={60}>60분</option>
                <option value={90}>90분</option>
              </select>
            </>
          )}
        </div>

        {existing && (
          <button className="btn-danger" style={{ marginTop: 24 }} onClick={handleDelete}>
            <Trash2 size={16} /> 학생 삭제
          </button>
        )}
      </div>

      <div className="sticky-action">
        <button className="btn-primary" onClick={handleSave} disabled={!valid}>
          {existing ? '저장하기' : '학생 추가'}
        </button>
      </div>
    </div>
  );
}
