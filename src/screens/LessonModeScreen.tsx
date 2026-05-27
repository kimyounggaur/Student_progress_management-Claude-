import { useEffect, useRef, useState } from 'react';
import { FlagOff, Mic } from 'lucide-react';
import { useApp } from '../store';
import { Sheet } from '../components/common';
import { LessonPlanItem } from '../components/LessonPlanItem';

export function LessonModeScreen({ studentId }: { studentId: string }) {
  const { state, dispatch } = useApp();
  const student = state.students.find((s) => s.id === studentId);
  const [elapsed, setElapsed] = useState(0);
  const [endSheetOpen, setEndSheetOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<unknown>(null);
  const noLessonRef = useRef(!state.currentLesson);

  // 타이머
  useEffect(() => {
    if (!state.currentLesson) return;
    const startTime = state.currentLesson.startTime;
    const tick = () => setElapsed(Math.round((Date.now() - startTime) / 1000));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [state.currentLesson]);

  // 화면 꺼짐 방지 (Wake Lock)
  useEffect(() => {
    let wakeLock: { release: () => Promise<void> } | null = null;
    const nav = navigator as Navigator & {
      wakeLock?: { request: (t: string) => Promise<{ release: () => Promise<void> }> };
    };
    if (nav.wakeLock) {
      nav.wakeLock
        .request('screen')
        .then((w) => {
          wakeLock = w;
        })
        .catch(() => {});
    }
    return () => {
      if (wakeLock) wakeLock.release().catch(() => {});
    };
  }, []);

  // currentLesson이 없으면 today로 (렌더 중 dispatch 방지)
  useEffect(() => {
    if (noLessonRef.current) {
      dispatch({ type: 'NAVIGATE', view: { name: 'today' } });
    }
  }, [dispatch]);

  if (!student || !state.currentLesson) return null;
  const lesson = state.currentLesson;

  const targetMinutes = student.nextLesson?.duration ?? 30;
  const remainSec = targetMinutes * 60 - elapsed;
  const overtime = remainSec < 0;
  const m = Math.floor(Math.abs(remainSec) / 60)
    .toString()
    .padStart(2, '0');
  const s = (Math.abs(remainSec) % 60).toString().padStart(2, '0');

  const toggleVoice = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) {
      dispatch({ type: 'SHOW_TOAST', message: '이 브라우저는 음성 입력 미지원' });
      return;
    }
    if (listening) {
      (recognitionRef.current as SpeechRecognitionLike | null)?.stop();
      setListening(false);
      return;
    }
    const recognition = new SR();
    recognition.lang = 'ko-KR';
    recognition.interimResults = false;
    recognition.onresult = (e: SpeechResultLike) => {
      const text = e.results[0][0].transcript;
      dispatch({
        type: 'UPDATE_LESSON_NOTES',
        notes: (lesson.notes ? lesson.notes + ' ' : '') + text,
      });
    };
    recognition.onend = () => setListening(false);
    recognition.start();
    recognitionRef.current = recognition;
    setListening(true);
  };

  return (
    <div className="lesson-mode">
      <div className="lesson-mode-timer">
        <p className="timer-status">
          {overtime ? '추가 시간' : '수업 진행 중'} · {student.name}
        </p>
        <p className="timer-display" style={{ color: overtime ? '#D85A30' : '#F7F6F2' }}>
          {overtime && '+'}
          {m}:{s}
        </p>
        <p className="timer-label">{overtime ? '초과 시간' : '남은 시간'}</p>
      </div>

      <div className="card">
        <p className="card-title">오늘 진행할 것</p>
        {student.recommendedPlan.map((item, idx) => (
          <LessonPlanItem
            key={item.order}
            item={item}
            checkable
            checked={!!lesson.completedItems[idx]}
            onToggle={() => {
              dispatch({ type: 'TOGGLE_LESSON_ITEM', itemOrder: idx });
              if (navigator.vibrate) navigator.vibrate(15);
            }}
          />
        ))}
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p className="card-title" style={{ margin: 0 }}>
            수업 메모
          </p>
          <button
            onClick={toggleVoice}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 12,
              color: listening ? '#D85A30' : '#B4B2A9',
            }}
          >
            <Mic size={16} /> {listening ? '듣는 중…' : '음성 입력'}
          </button>
        </div>
        <textarea
          style={{ marginTop: 10 }}
          placeholder="수업 중 메모를 적어주세요. 학생이 잘한 점, 어려워한 부분..."
          value={lesson.notes}
          onChange={(e) => dispatch({ type: 'UPDATE_LESSON_NOTES', notes: e.target.value })}
        />
      </div>

      <button className="lesson-end-btn" onClick={() => setEndSheetOpen(true)}>
        <FlagOff size={18} /> 수업 종료
      </button>

      <Sheet
        open={endSheetOpen}
        onClose={() => setEndSheetOpen(false)}
        title="수업을 종료할까요?"
        subtitle="진행 시간과 메모가 저장됩니다"
      >
        <button
          className="btn-primary"
          style={{ marginBottom: 8 }}
          onClick={() => {
            setEndSheetOpen(false);
            dispatch({
              type: 'NAVIGATE',
              view: { name: 'postLesson', params: { id: student.id, duration: Math.round(elapsed / 60) } },
            });
          }}
        >
          종료하기
        </button>
        <button className="btn-secondary" onClick={() => setEndSheetOpen(false)}>
          계속 진행
        </button>
      </Sheet>
    </div>
  );
}

interface SpeechResultLike {
  results: { 0: { transcript: string } }[];
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: (e: SpeechResultLike) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}
