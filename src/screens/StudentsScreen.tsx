import { useMemo, useState } from 'react';
import { Plus, Search, SearchX, UserPlus } from 'lucide-react';
import { useApp } from '../store';
import { Avatar, ScreenHeader, EmptyState } from '../components/common';
import { INSTRUMENTS, minutesUntil, formatRelative, getStudentStatus } from '../lib/utils';
import type { Instrument } from '../types';

export function StudentsScreen() {
  const { state, dispatch } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | Instrument>('all');

  const filteredStudents = useMemo(() => {
    let list = state.students;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (x) =>
          x.name.toLowerCase().includes(q) ||
          INSTRUMENTS[x.instrument]?.label.toLowerCase().includes(q),
      );
    }
    if (filter !== 'all') list = list.filter((x) => x.instrument === filter);
    return [...list].sort((a, b) => a.name.localeCompare(b.name, 'ko'));
  }, [state.students, search, filter]);

  const instrumentsInUse = useMemo(
    () => Array.from(new Set(state.students.map((s) => s.instrument))),
    [state.students],
  );

  return (
    <div className="fade-in">
      <ScreenHeader
        title={`학생 ${state.students.length}명`}
        right={
          <button
            className="icon-btn"
            aria-label="학생 추가"
            onClick={() => dispatch({ type: 'NAVIGATE', view: { name: 'studentForm', params: {} } })}
          >
            <Plus size={22} />
          </button>
        }
      />

      <div className="screen-content">
        <div className="search-bar">
          <Search size={18} style={{ color: 'var(--text-tertiary)' }} />
          <input
            placeholder="이름, 악기로 검색"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {instrumentsInUse.length > 1 && (
          <div
            className="chip-group"
            style={{ marginBottom: 12, overflowX: 'auto', flexWrap: 'nowrap', paddingBottom: 4 }}
          >
            <span
              className={`chip filter ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              전체
            </span>
            {instrumentsInUse.map((i) => (
              <span
                key={i}
                className={`chip filter ${filter === i ? 'active' : ''}`}
                onClick={() => setFilter(i)}
              >
                {INSTRUMENTS[i]?.label || i}
              </span>
            ))}
          </div>
        )}

        {filteredStudents.length === 0 ? (
          search || filter !== 'all' ? (
            <EmptyState
              icon={<SearchX size={48} />}
              title="검색 결과 없음"
              subtitle="다른 검색어를 시도해보세요"
            />
          ) : (
            <EmptyState
              icon={<UserPlus size={48} />}
              title="아직 학생이 없어요"
              subtitle="첫 학생을 추가해보세요"
              cta="학생 추가"
              onCta={() => dispatch({ type: 'NAVIGATE', view: { name: 'studentForm', params: {} } })}
            />
          )
        ) : (
          filteredStudents.map((s) => {
            const nextMins = s.nextLesson ? minutesUntil(s.nextLesson.datetime) : null;
            return (
              <div
                key={s.id}
                className="student-row"
                onClick={() =>
                  dispatch({ type: 'NAVIGATE', view: { name: 'detail', params: { id: s.id } } })
                }
              >
                <Avatar name={s.name} />
                <div className="student-row-info">
                  <p className="student-row-name">
                    {s.name} · {INSTRUMENTS[s.instrument]?.label}
                  </p>
                  <p className="student-row-meta">
                    {s.currentWeek}주차 · {nextMins !== null ? formatRelative(nextMins) : '수업 미정'}
                  </p>
                </div>
                <div className={`status-dot ${getStudentStatus(s)}`} />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
