// Number/date formatting helpers. All money in the app is virtual (V$).

export function vmoney(n, opts = {}) {
  if (n == null || Number.isNaN(n)) return '—';
  const { compact = false, sign = false } = opts;
  const abs = Math.abs(n);
  let body;
  if (compact && abs >= 1_000_000) {
    body = abs >= 1e12 ? (abs / 1e12).toFixed(2) + 'T'
         : abs >= 1e9  ? (abs / 1e9).toFixed(2) + 'B'
         : (abs / 1e6).toFixed(2) + 'M';
  } else {
    body = abs.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  const prefix = n < 0 ? '−' : sign && n > 0 ? '+' : '';
  return `${prefix}V$${body}`;
}

// Raw price (quotes come from the real market, so no V$ prefix).
export function price(n, digits = 2) {
  if (n == null || Number.isNaN(n)) return '—';
  return n.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function pct(n, opts = {}) {
  if (n == null || Number.isNaN(n)) return '—';
  const { sign = true } = opts;
  const prefix = n < 0 ? '−' : sign && n > 0 ? '+' : '';
  return `${prefix}${Math.abs(n).toFixed(2)}%`;
}

export function compactNum(n) {
  if (n == null || Number.isNaN(n)) return '—';
  const abs = Math.abs(n);
  if (abs >= 1e12) return (n / 1e12).toFixed(2) + 'T';
  if (abs >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (abs >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (abs >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return String(Math.round(n));
}

export function shares(n) {
  if (n == null || Number.isNaN(n)) return '—';
  return Number(n.toFixed(4)).toLocaleString('en-US', { maximumFractionDigits: 4 });
}

export function dateTime(ts) {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function longDate(d = new Date()) {
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function changeClass(n) {
  if (n == null || Number.isNaN(n) || Math.abs(n) < 1e-9) return 'flat';
  return n > 0 ? 'up' : 'down';
}

// Rough US regular-session check (Mon–Fri 9:30–16:00 ET). Cosmetic only —
// trades in PaperMarket always fill at the last traded price.
export function usMarketOpen(now = new Date()) {
  const et = new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }));
  const day = et.getDay();
  if (day === 0 || day === 6) return false;
  const mins = et.getHours() * 60 + et.getMinutes();
  return mins >= 570 && mins < 960;
}
