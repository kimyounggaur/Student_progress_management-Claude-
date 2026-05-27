import { Home, Users, BarChart3, Settings } from 'lucide-react';
import type { ViewName } from '../types';

const TABS: { key: ViewName; Icon: typeof Home; label: string }[] = [
  { key: 'today', Icon: Home, label: '오늘' },
  { key: 'students', Icon: Users, label: '학생' },
  { key: 'history', Icon: BarChart3, label: '기록' },
  { key: 'settings', Icon: Settings, label: '설정' },
];

export function BottomTabBar({
  active,
  onSelect,
  hidden,
}: {
  active: string;
  onSelect: (tab: ViewName) => void;
  hidden?: boolean;
}) {
  if (hidden) return null;
  return (
    <nav className="tabbar">
      {TABS.map(({ key, Icon, label }) => (
        <button
          key={key}
          className={`tab-item ${active === key ? 'active' : ''}`}
          onClick={() => onSelect(key)}
        >
          <Icon size={22} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
