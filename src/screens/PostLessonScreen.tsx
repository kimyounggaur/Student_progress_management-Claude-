import { useState } from 'react';
import { Sparkles, MessageSquare, Send, Check } from 'lucide-react';
import { useApp } from '../store';
import { ScreenHeader } from '../components/common';

interface NextTask {
  id: string;
  title: string;
  meta: string;
  checked: boolean;
}

export function PostLessonScreen({ studentId, duration }: { studentId: string; duration: number }) {
  const { state, dispatch } = useApp();
  const student = state.students.find((s) => s.id === studentId);
  const lesson = state.currentLesson;

  const completedItems = lesson
    ? Object.keys(lesson.completedItems)
        .filter((k) => lesson.completedItems[Number(k)])
        .map((k) => student?.recommendedPlan[parseInt(k)]?.title)
        .filter((t): t is string => Boolean(t))
    : [];

  const [summary, setSummary] = useState(() => {
    if (!student) return '';
    if (completedItems.length === 0) return `${duration}분 수업 진행.`;
    return `${duration}분 동안 ${completedItems.length}개 항목 완료. 주요 수업: ${completedItems[0]}.`;
  });

  const [tasks, setTasks] = useState<NextTask[]>([
    { id: 't1', title: '공중 손가락 운무', meta: '매일 5분', checked: true },
    { id: 't2', title: '메트로놈 다리 떨기', meta: '매일 7분', checked: true },
    { id: 't3', title: '신곡 추가', meta: '선택 사항', checked: false },
  ]);

  if (!student) return null;

  const checkedMinutes = tasks.filter((t) => t.checked).length * 5 + 2;
  const kakaoMessage = `안녕하세요, ${student.name} 어머님 😊

오늘 수업을 마쳤습니다! ${
    completedItems.length > 0 ? `오늘은 "${completedItems[0]}"을(를) 집중적으로 진행했어요.` : ''
  }

이번 주는 매일 ${checkedMinutes}분 정도 연습 영상 따라하면 충분합니다. 다음 주에 뵙겠습니다 🎵`;

  const handleFinish = () => {
    dispatch({ type: 'END_LESSON', summary });
    dispatch({ type: 'SHOW_TOAST', message: '수업 기록이 저장되었어요 ✓' });
    setTimeout(() => dispatch({ type: 'NAVIGATE', view: { name: 'today' } }), 800);
  };

  return (
    <div className="fade-in">
      <ScreenHeader title="수업 완료 🎉" subtitle={`${student.name} · ${duration}분 진행`} />

      <div className="screen-content">
        <div className="summary-card">
          <p className="label">
            <Sparkles size={12} style={{ verticalAlign: '-2px' }} /> AI 자동 요약 (편집 가능)
          </p>
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              color: 'var(--color-success-text)',
              fontSize: 14,
              fontWeight: 400,
            }}
          />
        </div>

        {lesson?.notes && (
          <div className="card">
            <p className="card-title">수업 중 메모</p>
            <p
              style={{
                fontSize: 14,
                color: 'var(--text-primary)',
                lineHeight: 1.5,
                margin: 0,
                whiteSpace: 'pre-wrap',
              }}
            >
              {lesson.notes}
            </p>
          </div>
        )}

        <div className="card">
          <p className="card-title accent">다음 주 연습 과제</p>
          {tasks.map((task) => (
            <div
              key={task.id}
              className="plan-item"
              style={{ cursor: 'pointer' }}
              onClick={() =>
                setTasks(tasks.map((t) => (t.id === task.id ? { ...t, checked: !t.checked } : t)))
              }
            >
              <div className={`plan-check ${task.checked ? 'checked' : ''}`}>
                <Check size={16} />
              </div>
              <div style={{ flex: 1 }}>
                <p className="plan-title">{task.title}</p>
                <p className="plan-desc">{task.meta}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="kakao-card">
          <div className="header-row">
            <MessageSquare size={18} style={{ color: '#381E1F' }} />
            <p>{student.name} 어머님께 보낼 메시지</p>
          </div>
          <p className="message">{kakaoMessage}</p>
          <button
            className="send-btn"
            onClick={() => {
              const nav = navigator as Navigator & { share?: (d: { text: string }) => Promise<void> };
              if (nav.share) {
                nav.share({ text: kakaoMessage }).catch(() => {});
              } else {
                navigator.clipboard?.writeText(kakaoMessage);
                dispatch({ type: 'SHOW_TOAST', message: '메시지가 복사되었어요' });
              }
            }}
          >
            <Send size={14} style={{ verticalAlign: '-2px' }} /> 카카오톡으로 보내기
          </button>
        </div>
      </div>

      <div className="sticky-action">
        <button className="btn-primary" onClick={handleFinish}>
          <Check size={18} /> 저장하고 완료
        </button>
      </div>
    </div>
  );
}
