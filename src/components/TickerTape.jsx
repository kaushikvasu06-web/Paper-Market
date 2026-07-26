// Scrolling ticker strip under the masthead — indices + megacaps.

import { Link } from 'react-router-dom';
import { useQuotes } from '../lib/useQuotes';
import { price, pct, changeClass } from '../lib/format';

const TAPE = ['^GSPC', '^DJI', '^IXIC', '^RUT', 'AAPL', 'MSFT', 'NVDA', 'GOOGL', 'AMZN', 'TSLA', 'META'];
const LABEL = { '^GSPC': 'S&P 500', '^DJI': 'DOW', '^IXIC': 'NASDAQ', '^RUT': 'RUSSELL 2K' };

export default function TickerTape() {
  const { quotes } = useQuotes(TAPE, { interval: '15m', every: 60_000 });
  const items = TAPE.filter((s) => quotes[s]);
  if (!items.length) return <div className="tape tape-empty" aria-hidden="true" />;

  const cell = (s, i) => {
    const q = quotes[s];
    return (
      <Link className="tape-item" key={`${s}-${i}`} to={`/stock/${encodeURIComponent(s)}`}>
        <span className="tape-sym">{LABEL[s] || s}</span>
        <span className="mono">{price(q.price)}</span>
        <span className={`mono ${changeClass(q.change)}`}>{pct(q.changePct)}</span>
      </Link>
    );
  };

  return (
    <div className="tape" aria-label="Market ticker">
      <div className="tape-track">
        {items.map(cell)}
        {items.map((s) => cell(s, 'b'))}
      </div>
    </div>
  );
}
