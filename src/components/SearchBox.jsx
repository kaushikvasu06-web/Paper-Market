// Debounced symbol search with keyboard navigation.

import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchSymbols } from '../lib/api';
import { rememberName } from '../lib/names';

export default function SearchBox({ big = false, placeholder = 'Search any stock, ETF or index…' }) {
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const box = useRef(null);
  const seq = useRef(0);

  useEffect(() => {
    const query = q.trim();
    if (query.length < 1) {
      setResults([]);
      setOpen(false);
      return;
    }
    setBusy(true);
    const mine = ++seq.current;
    const t = setTimeout(async () => {
      try {
        const r = await searchSymbols(query);
        if (seq.current === mine) {
          setResults(r);
          setOpen(true);
          setActive(0);
        }
      } catch {
        if (seq.current === mine) setResults([]);
      } finally {
        if (seq.current === mine) setBusy(false);
      }
    }, 280);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    const onDoc = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  function go(r) {
    rememberName(r.symbol, r.name);
    setQ('');
    setOpen(false);
    nav(`/stock/${encodeURIComponent(r.symbol)}`);
  }

  function onKey(e) {
    if (!open || !results.length) {
      if (e.key === 'Enter' && q.trim()) {
        // Allow direct ticker entry (e.g. typing "AMD" + Enter fast).
        nav(`/stock/${encodeURIComponent(q.trim().toUpperCase())}`);
        setQ('');
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  }

  return (
    <div className={`searchbox ${big ? 'searchbox-big' : ''}`} ref={box}>
      <span className="searchbox-icon">⌕</span>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={onKey}
        onFocus={() => results.length && setOpen(true)}
        placeholder={placeholder}
        aria-label="Search symbols"
      />
      {busy && <span className="searchbox-busy">…</span>}
      {open && results.length > 0 && (
        <ul className="searchbox-results" role="listbox">
          {results.map((r, i) => (
            <li
              key={r.symbol}
              role="option"
              aria-selected={i === active}
              className={i === active ? 'active' : ''}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => {
                e.preventDefault();
                go(r);
              }}
            >
              <span className="mono sym">{r.symbol}</span>
              <span className="name">{r.name}</span>
              <span className="meta">
                {r.type} · {r.exchange}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
