export function MetricCard({
  label,
  value,
  unit,
  sub,
  subUp,
}: {
  label: string;
  value: number | string;
  unit?: string;
  sub?: string;
  subUp?: boolean;
}) {
  return (
    <div className="metric-card">
      <p className="metric-label">{label}</p>
      <p className="metric-value">
        {value}
        {unit && <span className="metric-unit">{unit}</span>}
      </p>
      {sub && <p className={`metric-sub ${subUp ? 'up' : ''}`}>{sub}</p>}
    </div>
  );
}
