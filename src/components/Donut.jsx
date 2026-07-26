// SVG allocation donut with legend.

const COLORS = ['#1e6f42', '#1d4e89', '#b3261e', '#b8860b', '#5d3a9b', '#0f7173', '#8a5a44', '#c26a1c', '#456', '#7a2048'];

export default function Donut({ slices }) {
  const total = slices.reduce((a, s) => a + s.value, 0);
  if (total <= 0) return null;
  const R = 54;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <div className="donut">
      <svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label="Portfolio allocation">
        {slices.map((s, i) => {
          const frac = s.value / total;
          const dash = frac * C;
          const el = (
            <circle
              key={s.label}
              cx="70" cy="70" r={R}
              fill="none"
              stroke={s.color || COLORS[i % COLORS.length]}
              strokeWidth="22"
              strokeDasharray={`${dash} ${C - dash}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 70 70)"
            />
          );
          offset += dash;
          return el;
        })}
      </svg>
      <ul className="donut-legend">
        {slices.map((s, i) => (
          <li key={s.label}>
            <span className="swatch" style={{ background: s.color || COLORS[i % COLORS.length] }} />
            <span className="lbl">{s.label}</span>
            <span className="mono">{((s.value / total) * 100).toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
