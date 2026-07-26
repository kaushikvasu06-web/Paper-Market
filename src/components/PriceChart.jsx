// Candlestick / area price chart built on TradingView's lightweight-charts v5,
// themed for the paper look. Volume rides in a slim histogram underneath.

import { useEffect, useRef } from 'react';
import {
  createChart,
  CandlestickSeries,
  AreaSeries,
  HistogramSeries,
} from 'lightweight-charts';

const UP = '#1e6f42';
const DOWN = '#b3261e';

function baseOptions(el, intraday) {
  return {
    width: el.clientWidth,
    height: 380,
    layout: {
      background: { color: 'transparent' },
      textColor: '#6b6353',
      fontFamily: "'IBM Plex Mono', ui-monospace, monospace",
      fontSize: 11,
    },
    grid: {
      vertLines: { color: 'rgba(26,22,17,0.05)' },
      horzLines: { color: 'rgba(26,22,17,0.07)' },
    },
    rightPriceScale: { borderColor: 'rgba(26,22,17,0.2)' },
    timeScale: {
      borderColor: 'rgba(26,22,17,0.2)',
      timeVisible: intraday,
      secondsVisible: false,
    },
    crosshair: {
      vertLine: { color: 'rgba(26,22,17,0.35)', labelBackgroundColor: '#1a1611' },
      horzLine: { color: 'rgba(26,22,17,0.35)', labelBackgroundColor: '#1a1611' },
    },
  };
}

export default function PriceChart({ candles, mode = 'candles', intraday = false }) {
  const holder = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const chart = createChart(el, baseOptions(el, intraday));
    chartRef.current = chart;

    // Strictly-increasing times (Yahoo sometimes repeats the live candle).
    const rows = [];
    let prev = -Infinity;
    for (const c of candles) {
      if (c.time > prev) {
        rows.push(c);
        prev = c.time;
      }
    }

    const up = rows.length > 1 && rows[rows.length - 1].close >= rows[0].close;

    let priceSeries;
    if (mode === 'area') {
      priceSeries = chart.addSeries(AreaSeries, {
        lineColor: up ? UP : DOWN,
        lineWidth: 2,
        topColor: up ? 'rgba(30,111,66,0.22)' : 'rgba(179,38,30,0.18)',
        bottomColor: 'rgba(0,0,0,0)',
        priceLineVisible: false,
      });
      priceSeries.setData(rows.map((c) => ({ time: c.time, value: c.close })));
    } else {
      priceSeries = chart.addSeries(CandlestickSeries, {
        upColor: UP,
        downColor: DOWN,
        borderVisible: false,
        wickUpColor: UP,
        wickDownColor: DOWN,
      });
      priceSeries.setData(rows);
    }

    const vol = chart.addSeries(HistogramSeries, {
      priceScaleId: 'vol',
      priceFormat: { type: 'volume' },
      lastValueVisible: false,
      priceLineVisible: false,
    });
    chart.priceScale('vol').applyOptions({ scaleMargins: { top: 0.84, bottom: 0 } });
    vol.setData(
      rows.map((c) => ({
        time: c.time,
        value: c.volume || 0,
        color: c.close >= c.open ? 'rgba(30,111,66,0.28)' : 'rgba(179,38,30,0.24)',
      }))
    );

    chart.timeScale().fitContent();

    const ro = new ResizeObserver(() => {
      chart.applyOptions({ width: el.clientWidth });
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      chart.remove();
      chartRef.current = null;
    };
  }, [candles, mode, intraday]);

  return <div className="pricechart" ref={holder} />;
}
