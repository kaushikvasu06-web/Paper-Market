// Tiny inline SVG price sparkline with a dashed previous-close baseline.

export default function Sparkline({ series, previousClose, width = 110, height = 34 }) {
  if (!series || series.length < 2) return <svg width={width} height={height} />;
  const all = previousClose != null ? [...series, previousClose] : series;
  let min = Math.min(...all);
  let max = Math.max(...all);
  if (max - min < 1e-9) {
    max += 1;
    min -= 1;
  }
  const pad = 2;
  const x = (i) => pad + (i / (series.length - 1)) * (width - pad * 2);
  const y = (v) => pad + (1 - (v - min) / (max - min)) * (height - pad * 2);
  const d = series.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const up = series[series.length - 1] >= (previousClose ?? series[0]);
  const color = up ? 'var(--up)' : 'var(--down)';
  return (
    <svg width={width} height={height} className="sparkline" aria-hidden="true">
      {previousClose != null && (
        <line
          x1={pad} x2={width - pad} y1={y(previousClose)} y2={y(previousClose)}
          stroke="var(--ink-faint)" strokeWidth="1" strokeDasharray="3 3"
        />
      )}
      <path d={d} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
