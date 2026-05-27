import { useMemo } from 'react';
import { History } from 'lucide-react';
import { useApp } from '../store';
import { ScreenHeader, EmptyState } from '../components/common';
import { INSTRUMENTS } from '../lib/utils';
import type { Instrument, LessonRecord } from '../types';

type LessonWithStudent = LessonRecord & {
  studentName: string;
  studentId: string;
  instrument: Instrument;
};

export function HistoryScreen() {
  const { state } = useApp();

  const allLessons = useMemo(() => {
    const lessons: LessonWithStudent[] = [];
    state.students.forEach((s) => {
      s.lessonHistory.forEach((h) => {
        lessons.push({ ...h, studentName: s.name, studentId: s.id, instrument: s.instrument });
      });
    });
    return lessons.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [state.students]);

  return (
    <div className="fade-in">
      <ScreenHeader title="수업 기록" subtitle={`총 ${allLessons.length}회 수업`} />

      <div className="screen-content">
        {allLessons.length === 0 ? (
          <EmptyState
            icon={<History size={48} />}
            title="아직 수업 기록이 없어요"
            subtitle="수업을 시작하고 종료하면 여기에 기록됩니다"
          />
        ) : (
          allLessons.map((lesson) => (
            <div key={lesson.id} className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 8,
                }}
              >
                <div>
                  <p style={{ fontSize: 14, fontWeight: 500, margin: 0 }}>
                    {lesson.studentName} · {INSTRUMENTS[lesson.instrument]?.label}
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '2px 0 0' }}>
                    {new Date(lesson.date).toLocaleDateString('ko-KR', {
                      month: 'long',
                      day: 'numeric',
                      weekday: 'short',
                    })}{' '}
                    · {lesson.durationActual}분
                  </p>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-primary)', margin: '0 0 8px', lineHeight: 1.5 }}>
                {lesson.summary}
              </p>
              {lesson.itemsCompleted.length > 0 && (
                <div className="chip-group">
                  {lesson.itemsCompleted.map((item, i) => (
                    <span key={i} className="chip success">
                      ✓ {item}
                    </span>
                  ))}
                </div>
              )}
              {lesson.notes && (
                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--text-secondary)',
                    margin: '8px 0 0',
                    padding: '8px 10px',
                    background: 'var(--bg-tertiary)',
                    borderRadius: 8,
                    lineHeight: 1.4,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {lesson.notes}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
