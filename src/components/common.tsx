import { useEffect, type ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';
import { getInitial, colorIdx } from '../lib/utils';
import { useApp } from '../store';

/* 아바타 */
export function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  const cls = `avatar ${size === 'sm' ? 'sm' : ''} color-${colorIdx(name)}`;
  return <div className={cls}>{getInitial(name)}</div>;
}

/* 화면 헤더 (sticky) */
export function ScreenHeader({
  title,
  subtitle,
  onBack,
  right,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: ReactNode;
}) {
  return (
    <header className="header">
      {onBack ? (
        <button className="header-back" onClick={onBack} aria-label="뒤로">
          <ChevronLeft size={22} />
        </button>
      ) : (
        <div style={{ width: 4 }} />
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          className="header-title"
          style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
        >
          {title}
        </p>
        {subtitle && <p className="header-subtitle">{subtitle}</p>}
      </div>
      {right || <div style={{ width: 36 }} />}
    </header>
  );
}

/* 빈 상태 */
export function EmptyState({
  icon,
  title,
  subtitle,
  cta,
  onCta,
}: {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  cta?: string;
  onCta?: () => void;
}) {
  return (
    <div className="empty-state">
      <div style={{ color: 'var(--text-tertiary)', display: 'flex', justifyContent: 'center' }}>
        {icon}
      </div>
      <h3>{title}</h3>
      {subtitle && <p>{subtitle}</p>}
      {cta && (
        <button className="btn-primary" style={{ maxWidth: 240, margin: '0 auto' }} onClick={onCta}>
          {cta}
        </button>
      )}
    </div>
  );
}

/* 하단 시트 모달 */
export function Sheet({
  open,
  onClose,
  title,
  subtitle,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        {title && <p className="sheet-title">{title}</p>}
        {subtitle && <p className="sheet-subtitle">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}

/* 토스트 */
export function Toast() {
  const { state, dispatch } = useApp();
  useEffect(() => {
    if (state.toast) {
      const t = setTimeout(() => dispatch({ type: 'HIDE_TOAST' }), 1800);
      return () => clearTimeout(t);
    }
  }, [state.toast, dispatch]);
  return <div className={`toast ${state.toast ? 'show' : ''}`}>{state.toast}</div>;
}
