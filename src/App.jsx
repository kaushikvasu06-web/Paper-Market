import { useEffect } from 'react';
import { NavLink, Route, Routes, Navigate, useLocation, Link } from 'react-router-dom';
import Markets from './pages/Markets';
import Stock from './pages/Stock';
import Portfolio from './pages/Portfolio';
import Learn from './pages/Learn';
import Lesson from './pages/Lesson';
import TickerTape from './components/TickerTape';
import WelcomeModal from './components/WelcomeModal';
import { useStore, computePortfolio } from './lib/store';
import { useQuotes } from './lib/useQuotes';
import { vmoney, longDate, usMarketOpen } from './lib/format';

export default function App() {
  const { state } = useStore();
  const location = useLocation();
  const posSymbols = Object.keys(state.positions);
  const { quotes } = useQuotes(posSymbols, { every: 90_000 });
  const pf = computePortfolio(state, quotes);
  const open = usMarketOpen();

  useEffect(() => window.scrollTo(0, 0), [location.pathname]);

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-inner">
          <Link to="/" className="brand">
            <span className="brand-name serif">PaperMarket</span>
            <span className="brand-sub">Real prices · Paper money</span>
          </Link>
          <nav className="nav">
            <NavLink to="/" end>Markets</NavLink>
            <NavLink to="/portfolio">Portfolio</NavLink>
            <NavLink to="/learn">Learn</NavLink>
          </nav>
          <div className="masthead-right">
            <span className={`badge-market ${open ? 'open' : 'closed'}`}>
              <span className="dot" /> {open ? 'Market open' : 'Market closed'}
            </span>
            <Link to="/portfolio" className="badge-account mono" title="Your virtual account value">
              {vmoney(pf.totalValue)}
            </Link>
          </div>
        </div>
        <div className="dateline">
          <span>{longDate()}</span>
          <span className="dateline-note">100% virtual money — this is a learning simulator, not a brokerage</span>
        </div>
      </header>

      <TickerTape />

      <main className="content">
        <Routes>
          <Route path="/" element={<Markets />} />
          <Route path="/stock/:symbol" element={<Stock />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:id" element={<Lesson />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>
          <strong>PaperMarket</strong> is an educational simulator. Market data via Yahoo Finance
          public endpoints; prices may be delayed. Nothing here is financial advice, and no real
          money is ever involved.
        </p>
      </footer>

      <WelcomeModal />
    </div>
  );
}
