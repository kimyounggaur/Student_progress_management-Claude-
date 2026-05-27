import { Check } from 'lucide-react';
import type { LessonPlanItem as PlanItem } from '../types';

export function LessonPlanItem({
  item,
  checkable,
  checked,
  onToggle,
}: {
  item: PlanItem;
  checkable?: boolean;
  checked?: boolean;
  onToggle?: () => void;
}) {
  const numClass = item.priority === 'optional' ? 'optional' : item.priority;
  return (
    <div className="plan-item" onClick={onToggle} style={checkable ? { cursor: 'pointer' } : undefined}>
      {checkable ? (
        <div className={`plan-check ${checked ? 'checked' : ''}`}>
          <Check size={16} />
        </div>
      ) : (
        <div className={`plan-num ${numClass}`}>{item.order}</div>
      )}
      <div style={{ flex: 1 }}>
        <p
          className="plan-title"
          style={
            checkable && checked
              ? { textDecoration: 'line-through', opacity: 0.5 }
              : undefined
          }
        >
          {item.title} ({item.durationMinutes}분)
        </p>
        <p className="plan-desc">{item.description}</p>
      </div>
    </div>
  );
}
