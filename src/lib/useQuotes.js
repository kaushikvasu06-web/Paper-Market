// Polls the batched spark endpoint for a set of symbols and returns
// { SYM: {price, previousClose, change, changePct, series} }.
// Refreshes every 60s while the tab is visible.

import { useEffect, useRef, useState } from 'react';
import { fetchSpark } from './api';

export function useQuotes(symbols, { range = '1d', interval = '15m', every = 60_000 } = {}) {
  const [quotes, setQuotes] = useState({});
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const key = symbols.slice().sort().join(',');
  const timer = useRef(null);

  useEffect(() => {
    let dead = false;
    const syms = key ? key.split(',') : [];
    if (!syms.length) {
      setQuotes({});
      setStatus('ready');
      return;
    }
    async function tick() {
      let delay = every;
      try {
        const q = await fetchSpark(syms, range, interval);
        if (!dead) {
          setQuotes((old) => ({ ...old, ...q }));
          setStatus('ready');
        }
      } catch {
        if (!dead) setStatus((s) => (s === 'ready' ? 'ready' : 'error'));
        delay = 20_000; // transient failure — retry sooner, but gently
      }
      if (!dead) timer.current = setTimeout(() => !document.hidden && tick(), delay);
    }
    tick();
    const onVis = () => {
      if (!document.hidden && !dead) {
        clearTimeout(timer.current);
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      dead = true;
      clearTimeout(timer.current);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [key, range, interval, every]);

  return { quotes, status };
}
