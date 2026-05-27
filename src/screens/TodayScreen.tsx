import { useMemo } from 'react';
import { Bell, Clock, AlertTriangle, Coffee, Lightbulb } from 'lucide-react';
import { useApp } from '../store';
import { Avatar, ScreenHeader, EmptyState } from '../components/common';
import {
  INSTRUMENTS,
  formatTime,
  minutesUntil,
  formatRelative,
  getStudentStatus,
  getStudentSummary,
} from '../lib/utils';

export function TodayScreen() {
  const { state, dispatch } = useApp();

  const todayStudents = useMemo(() => {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    return state.students
      .filter(
        (s) =>
          s.nextLesson &&
          new Date(s.nextLesson.datetime) >= startOfDay &&
          new Date(s.nextLesson.datetime) <= endOfDay,
      )
      .sort(
        (a, b) =>
          new Date(a.nextLesson!.datetime).getTime() -
          new Date(b.nextLesson!.datetime).getTime(),
      );
  }, [state.students]);

  const nextStudent = todayStudents[0];
  const restOfToday = todayStudents.slice(1);

  const ukuleleStuck = useMemo(() => {
    const ukuleleStudents = state.students.filter((s) => s.instrument === 'ukulele');
    const withStuck = ukuleleStudents.filter((s) => s.stickingPoints?.length > 0);
    if (ukuleleStudents.length >= 2 && withStuck.length >= ukuleleStudents.length * 0.6) {
      return { total: ukuleleStudents.length, withIssue: withStuck.length };
    }
    return null;
  }, [state.students]);

  return (
    <div className="fade-in">
      <ScreenHeader
        title="안녕하세요, 강사님 ☀️"
        subtitle={`오늘 ${todayStudents.length}개의 수업이 있어요`}
        right={
          <button
            className="icon-btn"
            aria-label="알림"
            onClick={() => dispatch({ type: 'SHOW_TOAST', message: '알림 곧 도입 예정' })}
          >
            <Bell size={22} />
          </button>
        }
      />

      <div className="screen-content">
        {nextStudent ? (
          <div
            className="today-hero"
            onClick={() =>
              dispatch({ type: 'NAVIGATE', view: { name: 'detail', params: { id: nextStudent.id } } })
            }
          >
            <span className="today-hero-label">
              <Clock size={13} /> {formatRelative(minutesUntil(nextStudent.nextLesson!.datetime))}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar name={nextStudent.name} />
              <div>
                <p style={{ fontWeight: 500, fontSize: 15, margin: 0 }}>
                  {nextStudent.name} · {INSTRUMENTS[nextStudent.instrument]?.label}
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '2px 0 0' }}>
                  {nextStudent.currentWeek}주차 · {nextStudent.totalLessons}회차 수업
                </p>
              </div>
            </div>
            <p className="today-hero-time">
              {formatTime(nextStudent.nextLesson!.datetime)} · {nextStudent.nextLesson!.duration}분
            </p>
            {nextStudent.stickingPoints?.length > 0 && (
              <div className="today-warning">
                <AlertTriangle size={16} />
                <span>
                  막힌 구간 {nextStudent.stickingPoints.length}개 · 연습{' '}
                  {Math.round(
                    (nextStudent.weeklyPractice.totalMinutes /
                      nextStudent.weeklyPractice.targetMinutes) *
                      100,
                  )}
                  % 완료
                </span>
              </div>
            )}
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              {[
                { label: '연습일', value: `${nextStudent.weeklyPractice.daysActive}/7` },
                { label: '정확도', value: `${nextStudent.weeklyPractice.accuracy}%` },
                { label: '진행곡', value: `${nextStudent.currentSongs?.length || 0}곡` },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    flex: 1,
                    background: 'var(--bg-tertiary)',
                    borderRadius: 8,
                    padding: 10,
                    textAlign: 'center',
                  }}
                >
                  <p style={{ fontSize: 11, color: 'var(--text-tertiary)', margin: 0 }}>{m.label}</p>
                  <p style={{ fontSize: 16, fontWeight: 500, margin: '2px 0 0' }}>{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <EmptyState
            icon={<Coffee size={48} />}
            title="오늘은 수업이 없어요"
            subtitle="학생 다음 수업을 확인해보세요"
            cta="학생 목록 보기"
            onCta={() => dispatch({ type: 'NAVIGATE', view: { name: 'students' } })}
          />
        )}

        {restOfToday.length > 0 && <p className="section-title">오늘 남은 수업</p>}

        {restOfToday.map((s) => (
          <div
            key={s.id}
            className="student-row"
            onClick={() => dispatch({ type: 'NAVIGATE', view: { name: 'detail', params: { id: s.id } } })}
          >
            <p className="student-row-time">{formatTime(s.nextLesson!.datetime)}</p>
            <Avatar name={s.name} size="sm" />
            <div className="student-row-info">
              <p className="student-row-name">
                {s.name} · {INSTRUMENTS[s.instrument]?.label}
              </p>
              <p className="student-row-meta">{getStudentSummary(s)}</p>
            </div>
            <div className={`status-dot ${getStudentStatus(s)}`} />
          </div>
        ))}

        {ukuleleStuck && (
          <div
            style={{
              background: 'var(--color-accent-bg)',
              borderRadius: 12,
              padding: 14,
              marginTop: 16,
            }}
          >
            <p
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: 'var(--color-accent-text)',
                margin: '0 0 6px',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Lightbulb size={16} /> 이번 주 인사이트
            </p>
            <p
              style={{
                fontSize: 13,
                color: 'var(--color-accent-text)',
                margin: 0,
                lineHeight: 1.4,
              }}
            >
              우쿨렐레 학생{' '}
              <strong>
                {ukuleleStuck.total}명 중 {ukuleleStuck.withIssue}명
              </strong>
              이 코드 전환에서 막혔어요. 공통 처방을 검토해볼까요?
            </p>
            <button
              style={{
                background: 'var(--color-accent)',
                color: 'white',
                padding: '8px 14px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 500,
                marginTop: 10,
              }}
              onClick={() => dispatch({ type: 'SHOW_TOAST', message: '곧 도입 예정입니다' })}
            >
              공통 처방 보기 →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
