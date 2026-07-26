// Portfolio state: virtual cash, positions, orders, watchlist, lesson
// progress. Persisted to localStorage. Every trade is virtual — there is
// no payment or brokerage integration of any kind in this app.

import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const KEY = 'papermarket-v1';
export const STARTING_CASH = 100_000;

const DEFAULT_WATCHLIST = ['AAPL', 'MSFT', 'NVDA', 'GOOGL', 'AMZN', 'TSLA', 'META', 'SPY'];

const initial = {
  cash: STARTING_CASH,
  // positions: { SYM: { symbol, name, shares, costBasis } }  costBasis = total V$ paid
  positions: {},
  orders: [], // newest first: {id,t,side,symbol,name,shares,price,total,realized?}
  realized: 0,
  watchlist: DEFAULT_WATCHLIST,
  snapshots: [], // [{t, value}] equity curve samples
  lessons: {}, // { lessonId: { done: true, score, total } }
  welcomed: false,
  resetCount: 0,
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial;
    const s = JSON.parse(raw);
    return { ...initial, ...s, positions: s.positions || {}, watchlist: s.watchlist || DEFAULT_WATCHLIST };
  } catch {
    return initial;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'BUY': {
      const { symbol, name, sharesQty, price } = action;
      const total = sharesQty * price;
      if (!(sharesQty > 0) || total > state.cash + 1e-6) return state;
      const pos = state.positions[symbol];
      const next = pos
        ? { ...pos, name, shares: pos.shares + sharesQty, costBasis: pos.costBasis + total }
        : { symbol, name, shares: sharesQty, costBasis: total };
      const order = {
        id: crypto.randomUUID(),
        t: Date.now(),
        side: 'BUY',
        symbol,
        name,
        shares: sharesQty,
        price,
        total,
      };
      return {
        ...state,
        cash: state.cash - total,
        positions: { ...state.positions, [symbol]: next },
        orders: [order, ...state.orders].slice(0, 500),
      };
    }
    case 'SELL': {
      const { symbol, sharesQty, price } = action;
      const pos = state.positions[symbol];
      if (!pos || !(sharesQty > 0) || sharesQty > pos.shares + 1e-9) return state;
      const avg = pos.costBasis / pos.shares;
      const proceeds = sharesQty * price;
      const realizedPnl = (price - avg) * sharesQty;
      const remaining = pos.shares - sharesQty;
      const positions = { ...state.positions };
      if (remaining < 1e-9) delete positions[symbol];
      else positions[symbol] = { ...pos, shares: remaining, costBasis: avg * remaining };
      const order = {
        id: crypto.randomUUID(),
        t: Date.now(),
        side: 'SELL',
        symbol,
        name: pos.name,
        shares: sharesQty,
        price,
        total: proceeds,
        realized: realizedPnl,
      };
      return {
        ...state,
        cash: state.cash + proceeds,
        positions,
        realized: state.realized + realizedPnl,
        orders: [order, ...state.orders].slice(0, 500),
      };
    }
    case 'TOGGLE_WATCH': {
      const has = state.watchlist.includes(action.symbol);
      return {
        ...state,
        watchlist: has
          ? state.watchlist.filter((s) => s !== action.symbol)
          : [...state.watchlist, action.symbol].slice(0, 24),
      };
    }
    case 'SNAPSHOT': {
      const last = state.snapshots[state.snapshots.length - 1];
      if (last && action.t - last.t < 5 * 60_000) return state; // ≥5 min apart
      return { ...state, snapshots: [...state.snapshots, { t: action.t, value: action.value }].slice(-2000) };
    }
    case 'LESSON_DONE':
      return {
        ...state,
        lessons: { ...state.lessons, [action.id]: { done: true, score: action.score, total: action.total } },
      };
    case 'WELCOMED':
      return { ...state, welcomed: true };
    case 'RESET':
      return {
        ...initial,
        welcomed: true,
        lessons: state.lessons, // keep learning progress
        watchlist: state.watchlist,
        resetCount: state.resetCount + 1,
      };
    default:
      return state;
  }
}

const StoreCtx = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state]);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  return useContext(StoreCtx);
}

// Derived portfolio numbers given a map of live quotes {SYM: {price, previousClose}}.
export function computePortfolio(state, quotes) {
  const rows = Object.values(state.positions).map((p) => {
    const q = quotes[p.symbol];
    const last = q?.price ?? null;
    const value = last != null ? p.shares * last : p.costBasis;
    const avg = p.costBasis / p.shares;
    const unrealized = last != null ? (last - avg) * p.shares : 0;
    const dayChange = q?.previousClose != null && last != null ? (last - q.previousClose) * p.shares : 0;
    return { ...p, avg, last, value, unrealized, unrealizedPct: avg ? (unrealized / p.costBasis) * 100 : 0, dayChange };
  });
  const holdingsValue = rows.reduce((a, r) => a + r.value, 0);
  const totalValue = state.cash + holdingsValue;
  const unrealized = rows.reduce((a, r) => a + r.unrealized, 0);
  const dayChange = rows.reduce((a, r) => a + r.dayChange, 0);
  const totalReturn = totalValue - STARTING_CASH;
  return {
    rows,
    holdingsValue,
    totalValue,
    unrealized,
    dayChange,
    totalReturn,
    totalReturnPct: (totalReturn / STARTING_CASH) * 100,
  };
}
