import { useState } from 'react';
import {
  MoreVertical,
  Clock,
  Video,
  MessageCircle,
  Play,
  Edit,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../store';
import { ScreenHeader, EmptyState, Sheet } from '../components/common';
import { MetricCard } from '../components/MetricCard';
import { PracticeChart } from '../components/PracticeChart';
import { StuckSpotCard } from '../components/StuckSpotCard';
import { LessonPlanItem } from '../components/LessonPlanItem';
import { INSTRUMENTS, formatTime, minutesUntil, formatRelative } from '../lib/utils';

export function StudentDetailScreen({ studentId }: { studentId: string }) {
  const { state, dispatch } = useApp();
  const student = state.students.find((s) => s.id === studentId);
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

  if (!student) {
    return (
      <div>
        <ScreenHeader title="학생 정보" onBack={() => dispatch({ type: 'BACK' })} />
        <EmptyState title="학생을 찾을 수 없어요" />
      </div>
    );
  }

  const { weeklyPractice, currentSongs, stickingPoints, strengths, recommendedPlan } = student;
  const nextMins = student.nextLesson ? minutesUntil(student.nextLesson.datetime) : null;

  const daysTrend = weeklyPractice.daysActiveTrend;
  const accTrend = weeklyPractice.accuracyTrend;

  return (
    <div className="fade-in">
      <ScreenHeader
        title={student.name}
        subtitle={`${INSTRUMENTS[student.instrument]?.label} · ${student.currentWeek}주차`}
        onBack={() => dispatch({ type: 'BACK' })}
        right={
          <button className="icon-btn" aria-label="더보기" onClick={() => setMoreSheetOpen(true)}>
            <MoreVertical size={22} />
          </button>
        }
      />

      <div className="screen-content">
        {student.nextLesson && nextMins !== null && nextMins < 24 * 60 && (
          <div className="card" style={{ background: 'var(--color-warning-bg)', borderColor: 'transparent' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 12, color: 'var(--color-warning-text)', margin: 0, fontWeight: 500 }}>
                  다음 수업
                </p>
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 500,
                    margin: '2px 0 0',
                    color: 'var(--color-warning-text)',
                  }}
                >
                  {formatTime(student.nextLesson.datetime)} ({formatRelative(nextMins)})
                </p>
              </div>
              <Clock size={28} style={{ color: 'var(--color-warning-text)' }} />
            </div>
          </div>
        )}

        <div className="metric-grid">
          <MetricCard
            label="연습 시간"
            value={weeklyPractice.totalMinutes}
            unit="분"
            sub={`목표 ${weeklyPractice.targetMinutes}분 · ${Math.round(
              (weeklyPractice.totalMinutes / weeklyPractice.targetMinutes) * 100,
            )}%`}
          />
          <MetricCard
            label="연습일"
            value={weeklyPractice.daysActive}
            unit="/7일"
            sub={
              daysTrend > 0
                ? `↑ 지난주 +${daysTrend}일`
                : daysTrend < 0
                  ? `↓ 지난주 ${daysTrend}일`
                  : '지난주와 같음'
            }
            subUp={daysTrend > 0}
          />
          <MetricCard
            label="정확도"
            value={weeklyPractice.accuracy}
            unit="%"
            sub={
              accTrend > 0
                ? `↑ 지난주 +${accTrend}%`
                : accTrend < 0
                  ? `↓ 지난주 ${accTrend}%`
                  : '변화 없음'
            }
            subUp={accTrend > 0}
          />
          <MetricCard
            label="진행 곡"
            value={currentSongs.length}
            unit="곡"
            sub={currentSongs.map((s) => s.title).join(', ') || '아직 없음'}
          />
        </div>

        {stickingPoints.length > 0 && (
          <div className="card">
            <p className="card-title danger">
              막힌 구간{' '}
              <span style={{ fontWeight: 400, color: 'var(--text-tertiary)', fontSize: 11, marginLeft: 4 }}>
                이번 주 분석
              </span>
            </p>
            {stickingPoints.map((sp) => (
              <StuckSpotCard key={sp.id} spot={sp} />
            ))}
          </div>
        )}

        {strengths.length > 0 && (
          <div className="card">
            <p className="card-title success">강점</p>
            <div className="chip-group">
              {strengths.map((s, i) => (
                <span key={i} className="chip success">
                  ✓ {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {recommendedPlan.length > 0 && (
          <div className="card">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <p className="card-title info" style={{ margin: 0 }}>
                오늘 수업 추천 플랜
              </p>
              <span
                style={{
                  fontSize: 11,
                  color: 'var(--color-info-text)',
                  background: 'var(--color-info-bg)',
                  padding: '3px 8px',
                  borderRadius: 10,
                  fontWeight: 500,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                <Sparkles size={11} /> AI 제안
              </span>
            </div>
            {recommendedPlan.map((item) => (
              <LessonPlanItem key={item.order} item={item} />
            ))}
          </div>
        )}

        <div className="card">
          <p className="card-title">주간 연습 패턴</p>
          <PracticeChart data={weeklyPractice.dailyMinutes} />
        </div>

        {student.lessonHistory.length > 0 && (
          <div className="card">
            <p className="card-title">최근 수업 ({student.lessonHistory.length})</p>
            {student.lessonHistory.slice(0, 3).map((h) => (
              <div
                key={h.id}
                style={{ padding: '10px 0', borderBottom: '0.5px solid var(--border-default)' }}
              >
                <p style={{ fontSize: 13, fontWeight: 500, margin: 0 }}>
                  {new Date(h.date).toLocaleDateString('ko-KR')} · {h.durationActual}분
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '4px 0 0', lineHeight: 1.4 }}>
                  {h.summary}
                </p>
                {h.itemsCompleted.length > 0 && (
                  <p style={{ fontSize: 11, color: 'var(--text-tertiary)', margin: '4px 0 0' }}>
                    완료: {h.itemsCompleted.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
          <button
            className="btn-secondary"
            onClick={() => dispatch({ type: 'SHOW_TOAST', message: '영상 추천 곧 도입' })}
          >
            <Video size={16} /> 영상 추천
          </button>
          <button
            className="btn-secondary"
            onClick={() => dispatch({ type: 'SHOW_TOAST', message: '메시지 곧 도입' })}
          >
            <MessageCircle size={16} /> 메시지
          </button>
        </div>
      </div>

      <div className="sticky-action">
        <button
          className="btn-primary"
          onClick={() => {
            dispatch({ type: 'START_LESSON', studentId: student.id });
            dispatch({ type: 'NAVIGATE', view: { name: 'lesson', params: { id: student.id } } });
          }}
        >
          <Play size={18} /> 수업 시작하기
        </button>
      </div>

      <Sheet open={moreSheetOpen} onClose={() => setMoreSheetOpen(false)} title="옵션">
        <button
          className="btn-secondary"
          style={{ marginBottom: 8 }}
          onClick={() => {
            setMoreSheetOpen(false);
            dispatch({ type: 'NAVIGATE', view: { name: 'studentForm', params: { id: student.id } } });
          }}
        >
          <Edit size={16} /> 학생 정보 수정
        </button>
        <button className="btn-secondary" onClick={() => setMoreSheetOpen(false)}>
          닫기
        </button>
      </Sheet>
    </div>
  );
}
