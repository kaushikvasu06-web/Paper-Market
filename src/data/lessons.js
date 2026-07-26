// Lesson content for the Learn section. Each lesson: intro sections + a
// short quiz. Educational material only — nothing here is financial advice.

export const LESSONS = [
  {
    id: 'what-is-a-stock',
    n: 1,
    title: 'What is a stock, really?',
    tagline: 'Ownership, not lottery tickets',
    minutes: 4,
    sections: [
      {
        h: 'You are buying a piece of a business',
        p: [
          'A stock is a slice of ownership in a real company. Buy one share of Apple and you own roughly one nine-billionth of Apple — its stores, its patents, its profits, and its problems.',
          'This is the single most important idea in investing. A share price isn\'t a random number that wiggles; it\'s the market\'s live estimate of what a slice of that business is worth.',
        ],
      },
      {
        h: 'Why companies sell shares',
        p: [
          'Companies sell shares to raise money — to build factories, hire engineers, or expand — without taking on debt. The first time they do this publicly is called an IPO (Initial Public Offering).',
          'After the IPO, shares trade between investors on an exchange. When you buy AAPL today, your money goes to the person selling, not to Apple.',
        ],
      },
      {
        h: 'How you make (or lose) money',
        p: [
          'Two ways to gain: the price rises and you sell for more than you paid (capital gains), or the company pays you a share of profits in cash (dividends).',
          'And one way to lose: the price falls. A stock can go to zero if the company fails. It cannot go below zero — you can never lose more than you put in (unless you borrow, which is a later lesson\'s cautionary tale).',
        ],
      },
    ],
    quiz: [
      {
        q: 'When you buy a share of a public company on an exchange, your money goes to…',
        options: ['The company itself', 'The investor selling the share', 'The stock exchange', 'The government'],
        answer: 1,
        why: 'After the IPO, shares trade investor-to-investor. The company only receives money when it issues new shares.',
      },
      {
        q: 'What does owning a stock actually represent?',
        options: ['A loan to the company', 'A bet with the exchange', 'Partial ownership of the company', 'A guaranteed income stream'],
        answer: 2,
        why: 'A stock is equity — a slice of ownership. Loans to companies are bonds, a different instrument.',
      },
      {
        q: 'The most you can lose buying a stock with your own cash is…',
        options: ['Unlimited', 'Twice your investment', 'Exactly what you invested', 'Nothing — stocks are insured'],
        answer: 2,
        why: 'A stock price can fall to zero but not below. Losses beyond your stake only happen with borrowed money (margin).',
      },
    ],
  },
  {
    id: 'how-markets-work',
    n: 2,
    title: 'How the market actually works',
    tagline: 'Exchanges, hours, and the great auction',
    minutes: 5,
    sections: [
      {
        h: 'One giant continuous auction',
        p: [
          'A stock exchange is a matching engine: buyers post the highest price they\'ll pay (the bid), sellers post the lowest they\'ll accept (the ask), and trades happen where they meet.',
          'There is no single "official" price — just the last price at which two strangers agreed to trade. That\'s the number you see flashing on every screen, including this one.',
        ],
      },
      {
        h: 'Market hours',
        p: [
          'US markets run 9:30am to 4:00pm Eastern, Monday through Friday, minus holidays. Outside those hours prices barely move, and quotes you see are simply the last session\'s final trades.',
          'PaperMarket shows a small OPEN/CLOSED badge. When the market is closed, your practice trades fill at the last traded price — a simplification real traders don\'t enjoy.',
        ],
      },
      {
        h: 'Indices: the market\'s scoreboard',
        p: [
          '"The market rose 1% today" almost always means an index did. The S&P 500 (^GSPC) tracks 500 large US companies and is the default meaning of "the market". The Dow tracks 30 giants; the NASDAQ Composite skews tech.',
          'You can\'t buy an index directly, but ETFs like SPY mirror them almost exactly — which is how most people invest in "the whole market" with one purchase.',
        ],
      },
      {
        h: 'Who sets the price? Everyone.',
        p: [
          'Prices move because opinions differ. Good earnings, a new product, a scandal, an interest-rate change — anything that shifts what people believe the business is worth shifts what they\'ll bid.',
          'Millions of participants voting with real money, every second. That\'s why prices are hard to predict: most public information is already reflected in them.',
        ],
      },
    ],
    quiz: [
      {
        q: 'The "last price" of a stock is…',
        options: [
          'Set by the company each morning',
          'The price of the most recent trade between a buyer and seller',
          'Calculated by the government',
          'The average of the day\'s trades',
        ],
        answer: 1,
        why: 'Price is simply where the most recent buyer and seller agreed. Nobody sets it centrally.',
      },
      {
        q: 'Regular US market hours are…',
        options: ['24/7', '9:30am–4:00pm ET, weekdays', '8:00am–8:00pm ET, every day', 'Noon–6pm ET, weekdays'],
        answer: 1,
        why: 'The regular session is 9:30–4:00 Eastern, Monday–Friday, excluding market holidays.',
      },
      {
        q: 'When people say "the market was up today," they usually mean…',
        options: ['Every stock rose', 'Trading volume increased', 'A major index like the S&P 500 rose', 'The exchanges made a profit'],
        answer: 2,
        why: 'Indices summarize the market. Even on strong days, plenty of individual stocks fall.',
      },
    ],
  },
  {
    id: 'reading-a-quote',
    n: 3,
    title: 'Reading a stock quote',
    tagline: 'Every number on the screen, decoded',
    minutes: 5,
    sections: [
      {
        h: 'Price and change',
        p: [
          'The big number is the last traded price. Next to it: today\'s change versus the previous close, in dollars and percent. Green means up from yesterday, red means down — that\'s all the colors mean.',
          'Percent change matters more than dollar change. A $2 move is huge for a $20 stock (10%!) and a rounding error for a $2,000 one (0.1%).',
        ],
      },
      {
        h: 'The day\'s vital signs',
        p: [
          'Open: first trade of the session. High/Low: the day\'s extremes. Volume: how many shares changed hands — a measure of activity and conviction.',
          'The 52-week range shows where today\'s price sits against the past year. A stock near its 52-week low isn\'t automatically cheap, nor is one at highs automatically expensive — but the context is worth knowing.',
        ],
      },
      {
        h: 'Valuation at a glance',
        p: [
          'Market cap = price × shares outstanding = what the whole company costs. Compare companies by market cap, never by share price: a $900 stock is not "more expensive" than a $9 one in any meaningful sense.',
          'P/E ratio = price ÷ earnings per share: how many dollars you pay for a dollar of annual profit. The S&P 500 has historically averaged a P/E in the high teens; fast growers command more, slow or risky businesses less.',
        ],
      },
    ],
    quiz: [
      {
        q: 'Which comparison tells you which company the market values more highly?',
        options: ['Share price', 'Market capitalization', 'Trading volume', 'The ticker symbol length'],
        answer: 1,
        why: 'Market cap (price × total shares) is the company\'s full price tag. Share price alone is meaningless for comparison.',
      },
      {
        q: 'A stock moves from $50 to $51; another from $500 to $505. Which had the bigger relative move?',
        options: ['The $50 stock (+2%)', 'The $500 stock (+1%)', 'They\'re identical', 'Impossible to say'],
        answer: 0,
        why: '+$1 on $50 is 2%; +$5 on $500 is 1%. Always think in percentages.',
      },
      {
        q: 'A P/E of 25 means…',
        options: [
          'The stock rose 25% this year',
          'You pay $25 for each $1 of annual earnings',
          'The company has 25 products',
          'Earnings grew 25×',
        ],
        answer: 1,
        why: 'P/E is price relative to profit. Whether 25 is expensive depends on how fast those earnings can grow.',
      },
    ],
  },
  {
    id: 'candlesticks',
    n: 4,
    title: 'Reading candlestick charts',
    tagline: 'Four numbers per candle, one story per chart',
    minutes: 5,
    sections: [
      {
        h: 'Anatomy of a candle',
        p: [
          'Each candlestick compresses one period (a minute, a day, a week…) into four numbers: Open, High, Low, Close. The thick "body" spans open→close; the thin "wicks" reach to the high and low.',
          'A green (hollow) candle closed above its open — buyers won that period. A red (filled) candle closed below — sellers won. Long wicks mean the price traveled far but got pushed back.',
        ],
      },
      {
        h: 'Zoom changes the story',
        p: [
          'The same stock looks jagged on a 1-day chart and smooth on a 5-year one. Short-term wiggle is mostly noise; long-term direction reflects the business. Try flipping ranges on any stock page here and watch the story change.',
          'Beginners overweight the 1-day chart. The five-year chart usually says more about what owning the company has actually been like.',
        ],
      },
      {
        h: 'Patterns — a healthy skepticism',
        p: [
          'Traders name candle patterns (doji, hammer, engulfing…) and some use them for timing. Evidence for their predictive power is thin. Learn to read what happened; be wary of anyone promising candles reveal what happens next.',
          'What charts are genuinely great for: seeing volatility, trends, and how a stock behaved in past crises — context for how it might feel to own it.',
        ],
      },
    ],
    quiz: [
      {
        q: 'The thick body of a candlestick shows…',
        options: ['High and low', 'Open and close', 'Volume', 'The average price'],
        answer: 1,
        why: 'Body = open to close. The thin wicks mark the high and low extremes.',
      },
      {
        q: 'A red/filled candle means…',
        options: ['The stock hit a yearly low', 'Volume was low', 'The close was below the open', 'The company lost money'],
        answer: 2,
        why: 'Candle color only encodes close vs open for that single period — nothing about the company itself.',
      },
      {
        q: 'A long upper wick on a candle tells you…',
        options: [
          'The price rose sharply and held',
          'The price pushed high but fell back before the close',
          'Trading was halted',
          'A dividend was paid',
        ],
        answer: 1,
        why: 'Wicks show territory visited but not held. A long upper wick = rally that faded.',
      },
    ],
  },
  {
    id: 'order-types',
    n: 5,
    title: 'Order types: market, limit, stop',
    tagline: 'Speed, price, protection — pick two',
    minutes: 5,
    sections: [
      {
        h: 'Market orders: speed',
        p: [
          'A market order says "fill me now at the best available price." You\'re guaranteed execution, not price. For liquid stocks the difference is pennies; for thin ones it can sting.',
          'Every trade in PaperMarket is a market order filled at the last traded price — a friendly simplification. Real fills happen at the ask (buying) or bid (selling), so real trading costs slightly more than paper trading suggests.',
        ],
      },
      {
        h: 'Limit orders: price',
        p: [
          'A limit order says "only at my price or better." Buy limit at $95 fills at $95 or lower; sell limit at $105 fills at $105 or higher.',
          'The trade-off: it may never fill. The stock can run away without you. Limit orders trade certainty of execution for certainty of price.',
        ],
      },
      {
        h: 'Stop orders: protection',
        p: [
          'A stop order sleeps until price crosses your trigger, then becomes a market order. A stop-loss at $90 on a stock you bought at $100 caps your loss around 10% — "around," because the fill happens at the next available price, which in a crash can be well below your stop.',
          'Stops enforce discipline but can also eject you during a brief dip that recovers minutes later. Like all tools, they encode a trade-off, not a guarantee.',
        ],
      },
    ],
    quiz: [
      {
        q: 'Which order type guarantees execution but not price?',
        options: ['Limit order', 'Market order', 'Stop-limit order', 'None of them'],
        answer: 1,
        why: 'Market orders always fill, at whatever the market offers. Limit orders guarantee price but might never execute.',
      },
      {
        q: 'You place a buy limit at $95 while the stock trades at $100. What happens?',
        options: [
          'It fills immediately at $100',
          'It fills only if the price drops to $95 or below',
          'It fills at $95 guaranteed today',
          'It converts to a market order at 4pm',
        ],
        answer: 1,
        why: 'A buy limit waits for your price or better. If the stock never dips to $95, you never buy.',
      },
      {
        q: 'A stop-loss at $90 guarantees you lose no more than $10 from $100. True?',
        options: [
          'True — that\'s the point of a stop',
          'False — it triggers a market order, which can fill below $90 in a fast drop',
          'True, but only for ETFs',
          'False — stops only work while you watch the screen',
        ],
        answer: 1,
        why: 'Stops trigger at your level but fill at the next available price. In a gap down, that can be far below the stop.',
      },
    ],
  },
  {
    id: 'diversification',
    n: 6,
    title: 'Diversification & building a portfolio',
    tagline: "Don't bet the farm on one horse",
    minutes: 5,
    sections: [
      {
        h: 'The only free lunch',
        p: [
          'Put everything in one stock and your fate rides on one company\'s luck. Spread across many companies and industries, and individual disasters mostly cancel out while the market\'s long-term growth remains.',
          'Diversification lowers risk without proportionally lowering expected return — which is why economists call it the closest thing to a free lunch in finance.',
        ],
      },
      {
        h: 'Diversify across what?',
        p: [
          'Companies (one bad CEO shouldn\'t hurt much). Industries (tech, healthcare, energy move on different news). And, in real life, asset types — stocks, bonds, cash — and geographies.',
          'Ten tech stocks is not a diversified portfolio; it\'s one big bet on tech wearing ten costumes. Watch your allocation donut on the Portfolio page — if one slice dominates, you\'re concentrated whether you meant it or not.',
        ],
      },
      {
        h: 'The lazy (and historically effective) shortcut',
        p: [
          'A single broad-index ETF like SPY holds hundreds of companies at once — instant diversification in one ticker. Decades of data show most professional stock-pickers fail to beat this boring approach after fees.',
          'A fun exercise in PaperMarket: build one portfolio of hand-picked stocks and imagine SPY as the benchmark. Check back in a month. The result is often humbling — and educational.',
        ],
      },
    ],
    quiz: [
      {
        q: 'Why is diversification called a "free lunch"?',
        options: [
          'It guarantees profits',
          'It reduces risk without proportionally reducing expected return',
          'Brokers waive fees for diversified accounts',
          'It eliminates all losses',
        ],
        answer: 1,
        why: 'Spreading bets cancels out company-specific disasters while keeping market-level returns. Risk drops more than return does.',
      },
      {
        q: 'Which portfolio is most diversified?',
        options: [
          '10 different software companies',
          '1 giant tech company',
          '8 companies across tech, healthcare, energy, retail, and banking',
          '3 airlines',
        ],
        answer: 2,
        why: 'Diversification means different industries, not just different names. Ten software firms all fall together.',
      },
      {
        q: 'One share of a broad-index ETF like SPY gives you…',
        options: [
          'Ownership in a single company',
          'Exposure to hundreds of companies at once',
          'A guaranteed dividend',
          'A loan to the US government',
        ],
        answer: 1,
        why: 'Index ETFs hold the whole basket. One purchase ≈ the entire S&P 500.',
      },
    ],
  },
  {
    id: 'risk-and-time',
    n: 7,
    title: 'Risk, volatility & the long game',
    tagline: 'Why time in the market beats timing the market',
    minutes: 6,
    sections: [
      {
        h: 'Volatility is the admission fee',
        p: [
          'Stocks return more than savings accounts precisely because they can drop 30% in a bad year. That volatility isn\'t a malfunction — it\'s the reason the returns exist. No one pays you extra for taking zero risk.',
          'Historically the S&P 500 has averaged roughly 10% per year — while suffering a 10%+ drop in most years along the way, and 30–50% crashes every decade or so. Both facts are true at once.',
        ],
      },
      {
        h: 'Your brain is the biggest risk',
        p: [
          'The classic retail investor mistake isn\'t picking bad stocks — it\'s buying after prices have risen (euphoria) and selling after they\'ve crashed (panic). Buy high, sell low, repeat.',
          'Paper trading is a safe place to feel those impulses. Watch a red day drop your portfolio V$3,000 and notice the urge to "do something." Learning to sit still through noise is a genuine skill, and it\'s free to practice here.',
        ],
      },
      {
        h: 'Time smooths the ride',
        p: [
          'Over one day, the market is a coin flip. Over 20+ year stretches, the US market has always ended higher. The longer the horizon, the more business growth dominates and the less daily noise matters.',
          'This is why "time in the market beats timing the market" became a cliché: missing just the 10 best days in a decade historically erased about half of an index investor\'s gains — and those best days tend to hide right next to the worst ones, when scared money is sitting out.',
        ],
      },
      {
        h: 'Never invest money you\'ll need soon',
        p: [
          'The market\'s long-run kindness only helps if you can stay invested. Money needed next year for rent or tuition doesn\'t belong in stocks — being forced to sell during a crash converts temporary volatility into permanent loss.',
          '(A reminder: PaperMarket is a classroom, not advice. Real decisions deserve real research and, ideally, a licensed professional.)',
        ],
      },
    ],
    quiz: [
      {
        q: 'Why do stocks return more than savings accounts over the long run?',
        options: [
          'Government subsidies',
          'Compensation for bearing volatility and risk of loss',
          'Banks secretly cap savings rates',
          'They don\'t',
        ],
        answer: 1,
        why: 'Higher expected return is payment for enduring drawdowns and uncertainty. Risk and reward are two sides of one coin.',
      },
      {
        q: 'The most damaging common investor behavior is…',
        options: [
          'Buying during euphoria and selling during panic',
          'Holding through downturns',
          'Reinvesting dividends',
          'Checking prices too rarely',
        ],
        answer: 0,
        why: 'Chasing rallies and fleeing crashes systematically buys high and sells low — the exact opposite of profit.',
      },
      {
        q: 'Missing the 10 best market days in a decade historically…',
        options: [
          'Barely mattered',
          'Roughly doubled returns',
          'Erased around half of the gains',
          'Was impossible',
        ],
        answer: 2,
        why: 'The best days cluster near the worst ones. Sitting out after crashes means missing the rebounds that create most of the return.',
      },
    ],
  },
  {
    id: 'valuation-basics',
    n: 8,
    title: 'What is a company worth?',
    tagline: 'Price is what you pay, value is what you get',
    minutes: 6,
    sections: [
      {
        h: 'Earnings are the engine',
        p: [
          'Long-term, a stock follows the profits of its business. All the acronyms — EPS, P/E, revenue growth, margins — are just lenses on one question: how much cash will this company generate for its owners, and how fast is that growing?',
          'Short-term, prices swing on emotion and headlines. Long-term, as Benjamin Graham put it, the market becomes a weighing machine.',
        ],
      },
      {
        h: 'The P/E lens, properly used',
        p: [
          'P/E compares price to current profit. A P/E of 30 for a company doubling its earnings every few years can be a bargain; a P/E of 8 for a shrinking business can be a trap ("value trap" has a name for a reason).',
          'Compare P/E within an industry, and against a company\'s own history — never as a single magic number across all stocks.',
        ],
      },
      {
        h: 'Growth vs. value',
        p: [
          'Growth investing pays a premium for companies expanding rapidly, betting future earnings will justify today\'s price. Value investing hunts for solid businesses the market has marked down. Both have worked; both have long stretches of looking foolish.',
          'You now know enough to understand most market news. The rest — like most skills — is deliberate practice. That\'s what your V$100,000 is for.',
        ],
      },
    ],
    quiz: [
      {
        q: '"Price is what you pay, value is what you get" points at the difference between…',
        options: [
          'Stocks and bonds',
          'A stock\'s market price and the business\'s underlying worth',
          'Dividends and buybacks',
          'Bid and ask',
        ],
        answer: 1,
        why: 'Price wobbles with sentiment daily; underlying business value changes slowly. Gaps between them are what investors hunt.',
      },
      {
        q: 'A low P/E ratio always means a stock is a bargain.',
        options: [
          'True — lower is always better',
          'False — it may signal shrinking earnings or serious risk (a value trap)',
          'True, but only above $10B market cap',
          'False — P/E measures volume',
        ],
        answer: 1,
        why: 'The market often prices bad prospects cheaply for good reason. Context — industry, growth, history — is everything.',
      },
      {
        q: 'Over the long run, stock prices mostly follow…',
        options: ['Chart patterns', 'Company earnings and cash generation', 'The phase of the moon', 'Trading volume'],
        answer: 1,
        why: 'Sentiment dominates days; profits dominate decades. The weighing machine wins eventually.',
      },
    ],
  },
];
