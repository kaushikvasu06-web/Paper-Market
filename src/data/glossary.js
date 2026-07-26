// Glossary terms. Also used by <InfoTip term="..."/> for inline help.

export const GLOSSARY = [
  { term: 'Stock', def: 'A share of ownership in a company. Own a stock and you own a small slice of the business — its profits, losses, and future.' },
  { term: 'Share', def: 'One unit of stock. Companies split their ownership into millions (or billions) of shares that trade on exchanges.' },
  { term: 'Ticker symbol', def: 'The short code a stock trades under — AAPL for Apple, MSFT for Microsoft. Indexes often start with ^ (like ^GSPC for the S&P 500).' },
  { term: 'Exchange', def: 'The marketplace where stocks trade, like the NYSE or NASDAQ. Exchanges match buyers with sellers electronically.' },
  { term: 'Index', def: 'A basket of stocks used to measure a slice of the market. The S&P 500 tracks 500 large US companies; if "the market was up today," people usually mean an index rose.' },
  { term: 'ETF', def: 'Exchange-Traded Fund — a fund holding many stocks (often tracking an index) that itself trades like a single stock. SPY, for example, tracks the S&P 500.' },
  { term: 'Bull market', def: 'A period of rising prices and optimism. Named for how a bull attacks: horns thrusting up.' },
  { term: 'Bear market', def: 'A prolonged drop of 20%+ from recent highs, with widespread pessimism. A bear swipes downward.' },
  { term: 'Market order', def: 'An order to buy or sell immediately at the best available price. Fast, but the exact fill price can move on you. PaperMarket fills all trades at the last traded price.' },
  { term: 'Limit order', def: 'An order that only executes at your chosen price or better. You control price, but the trade may never fill.' },
  { term: 'Stop order', def: 'An order that triggers once the price crosses a level you set — commonly used to limit losses ("stop-loss").' },
  { term: 'Bid & ask', def: 'The bid is the highest price buyers will pay; the ask is the lowest sellers will accept. The gap between them is the spread.' },
  { term: 'Spread', def: 'The difference between the bid and ask. Heavily traded stocks have tiny spreads; thin ones can be costly to trade.' },
  { term: 'Volume', def: 'How many shares changed hands in a period. High volume means an active, liquid market; unusual volume often accompanies news.' },
  { term: 'Liquidity', def: 'How easily you can buy or sell without moving the price. Cash is perfectly liquid; a rarely traded stock is not.' },
  { term: 'Volatility', def: 'How much a price swings. Higher volatility means bigger potential gains and losses. It is the price you pay for higher expected returns.' },
  { term: 'Open / Close', def: 'The first and last traded prices of the regular session (9:30am–4:00pm ET for US stocks).' },
  { term: 'Previous close', def: "Yesterday's closing price — the baseline for today's change and % change." },
  { term: '52-week range', def: 'The lowest and highest prices over the past year. Useful context for where a stock sits relative to its own history.' },
  { term: 'Market capitalization', def: "A company's total value on the market: share price × number of shares. Large-cap ≳ $10B, mid-cap $2–10B, small-cap below." },
  { term: 'EPS', def: 'Earnings Per Share — company profit divided by share count. The "E" in P/E.' },
  { term: 'P/E ratio', def: "Price ÷ Earnings per share. Roughly: how many dollars you pay for $1 of annual profit. High P/E can mean expensive — or high expected growth." },
  { term: 'Dividend', def: 'Cash a company pays shareholders from profits, usually quarterly. Not all companies pay one — many reinvest instead.' },
  { term: 'Portfolio', def: 'Everything you own: cash plus all your positions. Its total value is what you track over time.' },
  { term: 'Position', def: 'Your holding in one stock — how many shares you own and what you paid for them.' },
  { term: 'Average cost', def: 'Total amount paid ÷ shares owned. Buying more at different prices moves your average.' },
  { term: 'Cost basis', def: 'The total you originally paid for a position. Profit and loss are measured against it.' },
  { term: 'Unrealized P&L', def: "Paper profit or loss on positions you still hold. It changes with the market and isn't locked in until you sell." },
  { term: 'Realized P&L', def: 'Profit or loss actually locked in by selling. Once realized, market moves no longer affect it.' },
  { term: 'Diversification', def: "Spreading money across different companies and industries so no single failure sinks you. The closest thing to a free lunch in investing." },
  { term: 'Paper trading', def: 'Practicing with simulated money on real market prices — exactly what this site is. All the learning, none of the risk.' },
  { term: 'Slippage', def: 'The difference between the price you expected and the price you got. Real markets have spreads and moving prices; simulators mostly ignore this.' },
  { term: 'Candlestick', def: 'A chart element showing open, high, low, and close for one time period. Filled/red means it closed lower; green means higher.' },
  { term: 'Fractional shares', def: 'Owning less than one whole share (0.5 shares of a $300 stock = $150). Most modern brokers — and PaperMarket — support this.' },
];

const MAP = new Map(GLOSSARY.map((g) => [g.term.toLowerCase(), g.def]));
export function define(term) {
  return MAP.get(term.toLowerCase()) || '';
}
