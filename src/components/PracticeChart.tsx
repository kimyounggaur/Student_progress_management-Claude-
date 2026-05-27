import {
  BarChart,
  Bar,
  XAxis,
  Cell,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import type { DailyMinute } from '../types';

/** 주간 연습 막대 차트 (recharts) */
export function PracticeChart({ data }: { data: DailyMinute[] }) {
  const max = Math.max(...data.map((d) => d.minutes), 1);

  const renderLabel = (props: {
    x?: string | number;
    y?: string | number;
    width?: string | number;
    value?: string | number;
  }) => {
    const x = Number(props.x ?? 0);
    const y = Number(props.y ?? 0);
    const width = Number(props.width ?? 0);
    const value = Number(props.value ?? 0);
    return (
      <text
        x={x + width / 2}
        y={y - 4}
        textAnchor="middle"
        fontSize={10}
        fill="var(--text-secondary)"
      >
        {value > 0 ? `${value}분` : '-'}
      </text>
    );
  };

  return (
    <div style={{ width: '100%', height: 96 }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 16, right: 0, bottom: 0, left: 0 }} barCategoryGap="20%">
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: 'var(--text-tertiary)' }}
          />
          <Bar dataKey="minutes" radius={[3, 3, 0, 0]} isAnimationActive>
            <LabelList dataKey="minutes" content={renderLabel} />
            {data.map((d, i) => {
              const ratio = d.minutes / max;
              let color = 'var(--bg-tertiary)';
              if (d.minutes > 0) color = ratio >= 0.8 ? '#185FA5' : ratio >= 0.5 ? '#378ADD' : '#B5D4F4';
              return <Cell key={i} fill={color} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
