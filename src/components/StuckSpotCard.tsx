import type { StickingPoint } from '../types';

export function StuckSpotCard({ spot }: { spot: StickingPoint }) {
  return (
    <div className={`stuck-card ${spot.severity}`}>
      <div className="stuck-head">
        <p className="stuck-title">
          {spot.songTitle} · {spot.measureRange}
        </p>
        <span className="stuck-tag">
          {spot.attemptsTotal}회 시도 · {spot.attemptsSuccessful}회 성공
        </span>
      </div>
      <p className="stuck-desc">{spot.issue}</p>
    </div>
  );
}
