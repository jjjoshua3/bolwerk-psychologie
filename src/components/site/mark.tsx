import { useId } from "react";

export function RuleLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="bw-rule-label">
      <i />
      <span>{children}</span>
      <i />
    </p>
  );
}

export function Wordmark() {
  return (
    <div className="bw-lockup">
      <div className="bw-lockup-name">Bolwerk</div>
      <p className="bw-rule-label">
        <i />
        <span>Psychologie</span>
        <i />
      </p>
    </div>
  );
}

export function ArcField({ className }: { className?: string }) {
  const raw = useId().replace(/:/g, "");
  const id = `arc-${raw}`;
  return (
    <svg className={className ?? "bw-arc-field"} viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#12d98a" />
          <stop offset="48%" stopColor="#14d0c4" />
          <stop offset="100%" stopColor="#2b78e6" />
        </linearGradient>
      </defs>
      {[168, 132, 96].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="200"
          r={r}
          stroke={`url(#${id})`}
          strokeWidth={i === 2 ? 2.4 : 1.35}
          strokeDasharray={`${(r * 3.6).toFixed(1)} ${(r * 2.2).toFixed(1)}`}
          className={`bw-arc bw-arc-${i}`}
          opacity={0.9}
        />
      ))}
    </svg>
  );
}
