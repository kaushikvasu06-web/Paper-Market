// Portfolio equity curve: green above the V$100,000 starting line,
// red below. Built from localStorage snapshots.

import { useEffect, useRef } from 'react';
import { createChart, BaselineSeries } from 'lightweight-charts';
import { STARTING_CASH } from '../lib/store';

export default function EquityChart({ snapshots }) {
  const holder = useRef(null);

  useEffect(() => {
    const el = holder.current;
    if (!el || snapshots.length < 2) return;
    const chart = createChart(el, {
      width: el.clientWidth,
      height: 220,
      layout: {
        background: { color: 'transparent' },
        textColor: '#6b6353',
        fontFamily: "'IBM Plex Mono', ui-monospace, monospace",
        fontSize: 11,
      },
      grid: {
        vertLines: { visible: false },
        horzLines: { color: 'rgba(26,22,17,0.07)' },
      },
      rightPriceScale: { borderColor: 'rgba(26,22,17,0.2)' },
      timeScale: { borderColor: 'rgba(26,22,17,0.2)', timeVisible: true, secondsVisible: false },
    });
    const series = chart.addSeries(BaselineSeries, {
      baseValue: { type: 'price', price: STARTING_CASH },
      topLineColor: '#1e6f42',
      topFillColor1: 'rgba(30,111,66,0.22)',
      topFillColor2: 'rgba(30,111,66,0.02)',
      bottomLineColor: '#b3261e',
      bottomFillColor1: 'rgba(179,38,30,0.02)',
      bottomFillColor2: 'rgba(179,38,30,0.2)',
      lineWidth: 2,
      priceLineVisible: false,
    });
    const rows = [];
    let prev = -Infinity;
    for (const s of snapshots) {
      const t = Math.floor(s.t / 1000);
      if (t > prev) {
        rows.push({ time: t, value: s.value });
        prev = t;
      }
    }
    series.setData(rows);
    series.createPriceLine({
      price: STARTING_CASH,
      color: 'rgba(26,22,17,0.35)',
      lineStyle: 3,
      lineWidth: 1,
      title: 'start',
    });
    chart.timeScale().fitContent();
    const ro = new ResizeObserver(() => chart.applyOptions({ width: el.clientWidth }));
    ro.observe(el);
    return () => {
      ro.disconnect();
      chart.remove();
    };
  }, [snapshots]);

  if (snapshots.length < 2) {
    return (
      <div className="equity-empty">
        Your account&rsquo;s value over time will chart here once you&rsquo;ve traded and
        checked back a few times.
      </div>
    );
  }
  return <div ref={holder} />;
}
