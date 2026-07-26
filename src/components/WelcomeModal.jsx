// First-visit explainer. Makes the ground rules unmissable:
// real market data, virtual money, nothing real ever changes hands.

import { useStore, STARTING_CASH } from '../lib/store';
import { vmoney } from '../lib/format';

export default function WelcomeModal() {
  const { state, dispatch } = useStore();
  if (state.welcomed) return null;
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Welcome to PaperMarket">
      <div className="modal card">
        <p className="modal-kicker">Est. today · Vol. 1 · No. 1</p>
        <h2 className="serif">Welcome to PaperMarket</h2>
        <p className="modal-lede">
          A stock-market simulator for learning. The prices are <strong>real</strong> — live from
          the market. The money is <strong>not</strong>.
        </p>
        <ul className="modal-points">
          <li>
            <strong>{vmoney(STARTING_CASH)}</strong> in virtual cash to practice with. It isn&rsquo;t
            real, can&rsquo;t be withdrawn, and losing it costs you nothing but pride.
          </li>
          <li>
            <strong>Real market data.</strong> Quotes and charts come from live markets (some
            prices may be delayed a few minutes).
          </li>
          <li>
            <strong>Learn as you go.</strong> Eight short lessons, a glossary, and plain-English
            hints on every stat.
          </li>
        </ul>
        <button className="btn-primary" onClick={() => dispatch({ type: 'WELCOMED' })}>
          Start with {vmoney(STARTING_CASH)}
        </button>
        <p className="modal-fine">
          Educational simulation only — not a brokerage, not financial advice. No real money can be
          deposited, traded, or lost here.
        </p>
      </div>
    </div>
  );
}
