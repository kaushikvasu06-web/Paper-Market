// Buy/sell panel. Virtual money only: fills instantly at the last traded
// price, no fees, fractional shares allowed. Every input is validated
// against virtual cash / shares held.

import { useMemo, useState } from 'react';
import { useStore } from '../lib/store';
import { vmoney, price, shares as fmtShares, usMarketOpen } from '../lib/format';

export default function TradePanel({ symbol, name, last }) {
  const { state, dispatch } = useStore();
  const [side, setSide] = useState('BUY');
  const [mode, setMode] = useState('shares'); // shares | amount
  const [input, setInput] = useState('');
  const [done, setDone] = useState(null);

  const pos = state.positions[symbol];
  const held = pos?.shares || 0;
  const open = usMarketOpen();

  const calc = useMemo(() => {
    const v = parseFloat(input);
    if (!last || !Number.isFinite(v) || v <= 0) return null;
    let qty = mode === 'shares' ? v : v / last;
    qty = Math.floor(qty * 10000) / 10000; // fractional to 4 dp
    if (qty <= 0) return null;
    const total = qty * last;
    let error = null;
    if (side === 'BUY' && total > state.cash + 1e-6) error = 'Not enough virtual cash for this order.';
    if (side === 'SELL' && qty > held + 1e-9) error = `You only hold ${fmtShares(held)} shares.`;
    return { qty, total, error };
  }, [input, mode, side, last, state.cash, held]);

  function fillMax() {
    if (!last) return;
    if (side === 'BUY') {
      setMode('amount');
      setInput(String(Math.floor(state.cash * 100) / 100));
    } else {
      setMode('shares');
      setInput(String(held));
    }
  }

  function submit() {
    if (!calc || calc.error || !last) return;
    if (side === 'BUY') {
      dispatch({ type: 'BUY', symbol, name, sharesQty: calc.qty, price: last });
      setDone({ side: 'Bought', qty: calc.qty, total: calc.total });
    } else {
      dispatch({ type: 'SELL', symbol, sharesQty: calc.qty, price: last });
      setDone({ side: 'Sold', qty: calc.qty, total: calc.total });
    }
    setInput('');
    setTimeout(() => setDone(null), 6000);
  }

  return (
    <div className="card tradepanel">
      <div className="tradepanel-tabs" role="tablist">
        <button
          role="tab"
          aria-selected={side === 'BUY'}
          className={`tab-buy ${side === 'BUY' ? 'on' : ''}`}
          onClick={() => { setSide('BUY'); setDone(null); }}
        >
          Buy
        </button>
        <button
          role="tab"
          aria-selected={side === 'SELL'}
          className={`tab-sell ${side === 'SELL' ? 'on' : ''}`}
          onClick={() => { setSide('SELL'); setDone(null); }}
          disabled={held <= 0}
          title={held <= 0 ? 'You have no shares to sell' : undefined}
        >
          Sell
        </button>
      </div>

      <div className="tradepanel-body">
        <div className="trade-row">
          <span>Last price</span>
          <span className="mono">{last ? price(last) : '—'}</span>
        </div>
        <div className="trade-row">
          <span>{side === 'BUY' ? 'Virtual cash' : 'Shares held'}</span>
          <span className="mono">{side === 'BUY' ? vmoney(state.cash) : fmtShares(held)}</span>
        </div>

        <div className="trade-modes">
          <button className={mode === 'shares' ? 'on' : ''} onClick={() => { setMode('shares'); setInput(''); }}>
            Shares
          </button>
          <button className={mode === 'amount' ? 'on' : ''} onClick={() => { setMode('amount'); setInput(''); }}>
            V$ amount
          </button>
          <button className="trade-max" onClick={fillMax}>Max</button>
        </div>

        <div className="trade-input">
          {mode === 'amount' && <span className="prefix">V$</span>}
          <input
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            placeholder={mode === 'shares' ? 'Number of shares' : 'Amount to invest'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            aria-label={mode === 'shares' ? 'Shares' : 'Virtual dollar amount'}
          />
        </div>

        {calc && !calc.error && (
          <div className="trade-preview">
            <div className="trade-row">
              <span>{mode === 'shares' ? 'Estimated total' : 'Estimated shares'}</span>
              <span className="mono">
                {mode === 'shares' ? vmoney(calc.total) : fmtShares(calc.qty)}
              </span>
            </div>
            <div className="trade-row">
              <span>{side === 'BUY' ? 'Cash after' : 'Cash after'}</span>
              <span className="mono">
                {vmoney(side === 'BUY' ? state.cash - calc.total : state.cash + calc.total)}
              </span>
            </div>
          </div>
        )}
        {calc?.error && <div className="trade-error">{calc.error}</div>}

        <button
          className={`trade-submit ${side === 'BUY' ? 'buy' : 'sell'}`}
          disabled={!calc || !!calc.error}
          onClick={submit}
        >
          {side === 'BUY' ? 'Buy' : 'Sell'} {symbol}
          {calc && !calc.error ? ` · ${fmtShares(calc.qty)} sh` : ''}
        </button>

        {done && (
          <div className="trade-done">
            ✓ {done.side} {fmtShares(done.qty)} {symbol} for {vmoney(done.total)} — virtual, of course.
          </div>
        )}

        <p className="trade-note">
          {open ? 'Market is open.' : 'Market is closed — fills use the last traded price.'} Paper
          orders fill instantly with no fees; real markets add spreads &amp; slippage.
        </p>
      </div>
    </div>
  );
}
