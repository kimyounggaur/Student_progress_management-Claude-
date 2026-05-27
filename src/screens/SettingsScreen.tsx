import { Download, RefreshCw } from 'lucide-react';
import { useApp } from '../store';
import { Avatar, ScreenHeader } from '../components/common';

export function SettingsScreen() {
  const { state, dispatch } = useApp();

  const exportData = () => {
    const data = { students: state.students, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `instructor_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    dispatch({ type: 'SHOW_TOAST', message: '백업 파일이 저장되었어요' });
  };

  const resetData = () => {
    if (confirm('모든 데이터를 초기 mock 데이터로 되돌립니다. 계속하시겠어요?')) {
      dispatch({ type: 'RESET_DATA' });
      dispatch({ type: 'SHOW_TOAST', message: '데이터가 초기화되었어요' });
    }
  };

  return (
    <div className="fade-in">
      <ScreenHeader title="설정" />

      <div className="screen-content">
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar name="김미경" />
            <div>
              <p style={{ fontSize: 15, fontWeight: 500, margin: 0 }}>김미경 강사</p>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '2px 0 0' }}>
                학생 {state.students.length}명 · 14년 경력
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <p className="card-title">데이터 관리</p>
          <button className="btn-secondary" style={{ marginBottom: 8 }} onClick={exportData}>
            <Download size={16} /> 데이터 백업 (JSON)
          </button>
          <button className="btn-danger" onClick={resetData}>
            <RefreshCw size={16} /> Mock 데이터로 초기화
          </button>
        </div>

        <div className="card">
          <p className="card-title">앱 정보</p>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <p style={{ margin: 0 }}>버전: Phase 1 MVP (v0.1.0)</p>
            <p style={{ margin: '4px 0 0' }}>한국 악기교육 강사 콘셉트</p>
            <p style={{ margin: '4px 0 0' }}>수업 교육의 6일 침묵을 메우기</p>
          </div>
        </div>

        <p
          style={{
            fontSize: 11,
            color: 'var(--text-tertiary)',
            textAlign: 'center',
            margin: '24px 0',
            lineHeight: 1.5,
          }}
        >
          이 앱은 데모입니다.
          <br />
          데이터는 이 기기 안에만 저장됩니다.
        </p>
      </div>
    </div>
  );
}
