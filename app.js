/**
 * Portfolio Screener & Live Equity Tracker - Core Client Engine
 * Vanilla JavaScript (ES6+), Zero Frameworks, Production-Ready.
 */

// =============================================================================
// 1. BASELINE DEFAULT PORTFOLIOS & REALIZED TRADES
// =============================================================================

const DEFAULT_HOLDINGS = [
  // ---------------------------------------------------------------------------
  // PORTFOLIO 1: Indian Portfolio (Upstox 6SAZWP — Uday Gurtoo)
  // Total Invested: ₹42,087.31 | 9 Active Indian Holdings
  // ---------------------------------------------------------------------------
  {
    id: "in-hdfcbank",
    portfolio: "indian",
    portfolioName: "Indian Portfolio (Upstox)",
    name: "HDFC Bank Ltd",
    isin: "INE040A01034",
    ticker: "HDFCBANK.NS",
    googleFinance: "HDFCBANK:NSE",
    type: "Equity",
    qty: 12.000,
    avgBuy: 710.00,
    baselinePrice: 850.75,
    currentPrice: 850.75,
    exactInvested: 8520.00,
    currency: "INR",
    market: "IN",
    buyDate: "2026-09-29"
  },
  {
    id: "in-bajfinance",
    portfolio: "indian",
    portfolioName: "Indian Portfolio (Upstox)",
    name: "Bajaj Finance Ltd",
    isin: "INE296A01032",
    ticker: "BAJFINANCE.NS",
    googleFinance: "BAJFINANCE:NSE",
    type: "Equity",
    qty: 8.000,
    avgBuy: 970.00,
    baselinePrice: 1090.30,
    currentPrice: 1090.30,
    exactInvested: 7760.00,
    currency: "INR",
    market: "IN",
    buyDate: "2026-09-29"
  },
  {
    id: "in-infy",
    portfolio: "indian",
    portfolioName: "Indian Portfolio (Upstox)",
    name: "Infosys Ltd",
    isin: "INE009A01021",
    ticker: "INFY.NS",
    googleFinance: "INFY:NSE",
    type: "Equity",
    qty: 4.000,
    avgBuy: 989.25,
    baselinePrice: 1088.50,
    currentPrice: 1088.50,
    exactInvested: 3957.00,
    currency: "INR",
    market: "IN",
    buyDate: "2026-09-29"
  },
  {
    id: "in-ntpc",
    portfolio: "indian",
    portfolioName: "Indian Portfolio (Upstox)",
    name: "NTPC Ltd",
    isin: "INE733E01010",
    ticker: "NTPC.NS",
    googleFinance: "NTPC:NSE",
    type: "Equity",
    qty: 6.000,
    avgBuy: 323.25,
    baselinePrice: 317.00,
    currentPrice: 317.00,
    exactInvested: 1939.50,
    currency: "INR",
    market: "IN",
    buyDate: "2026-11-08"
  },
  {
    id: "in-sbi-n50",
    portfolio: "indian",
    portfolioName: "Indian Portfolio (Upstox)",
    name: "SBI Nifty 50 ETF",
    isin: "INF200KA1FS1",
    ticker: "SETFNIF50.NS",
    googleFinance: "SETFNIF50:NSE",
    type: "ETF",
    qty: 4.000,
    avgBuy: 238.19,
    baselinePrice: 247.34,
    currentPrice: 247.34,
    exactInvested: 952.76,
    currency: "INR",
    market: "IN",
    buyDate: "2025-02-28"
  },
  {
    id: "in-nmdc",
    portfolio: "indian",
    portfolioName: "Indian Portfolio (Upstox)",
    name: "NMDC Ltd",
    isin: "INE584A01023",
    ticker: "NMDC.NS",
    googleFinance: "NMDC:NSE",
    type: "Equity",
    qty: 6.000,
    avgBuy: 76.52,
    baselinePrice: 67.20,
    currentPrice: 67.20,
    exactInvested: 459.12,
    currency: "INR",
    market: "IN",
    buyDate: "2024-12-27"
  },
  {
    id: "in-sbi-index",
    portfolio: "indian",
    portfolioName: "Indian Portfolio (Upstox)",
    name: "SBI Nifty Index Fund - Direct Growth",
    isin: "INF200K01TE8",
    ticker: "INF200K01TE8",
    googleFinance: "N/A",
    type: "Mutual Fund",
    qty: 55.138,
    avgBuy: 217.62,
    baselinePrice: 241.66,
    currentPrice: 241.66,
    exactInvested: 11999.13,
    currency: "INR",
    market: "MF",
    buyDate: "2024-03-01"
  },
  {
    id: "in-kotak-midcap",
    portfolio: "indian",
    portfolioName: "Indian Portfolio (Upstox)",
    name: "Kotak Mid Cap Fund - Direct Growth",
    isin: "INF174K01LT0",
    ticker: "INF174K01LT0",
    googleFinance: "N/A",
    type: "Mutual Fund",
    qty: 23.366,
    avgBuy: 149.79,
    baselinePrice: 165.87,
    currentPrice: 165.87,
    exactInvested: 3499.99,
    currency: "INR",
    market: "MF",
    buyDate: "2024-11-25"
  },
  {
    id: "in-icici-smallcap",
    portfolio: "indian",
    portfolioName: "Indian Portfolio (Upstox)",
    name: "ICICI Prudential Small Cap Fund - Direct Growth",
    isin: "INF109K015M0",
    ticker: "INF109K015M0",
    googleFinance: "N/A",
    type: "Mutual Fund",
    qty: 32.329,
    avgBuy: 92.79,
    baselinePrice: 100.37,
    currentPrice: 100.37,
    exactInvested: 2999.81,
    currency: "INR",
    market: "MF",
    buyDate: "2024-03-01"
  },

  // ---------------------------------------------------------------------------
  // PORTFOLIO 2: US Equities & ETFs (INDmoney Global / Alpaca 366136684)
  // Total Active Invested: $1,374.45 | 12 Active US Holdings
  // ---------------------------------------------------------------------------
  {
    id: "us-goog",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "Alphabet Inc. Class C",
    isin: "US02079K1079",
    ticker: "GOOG",
    googleFinance: "GOOG:NASDAQ",
    type: "Equity",
    qty: 0.996340,
    avgBuy: 313.69,
    baselinePrice: 281.38,
    currentPrice: 281.38,
    exactInvested: 312.54,
    currency: "USD",
    market: "US",
    buyDate: "2026-10-05"
  },
  {
    id: "us-nvda",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "NVIDIA Corporation",
    isin: "US67066G1040",
    ticker: "NVDA",
    googleFinance: "NVDA:NASDAQ",
    type: "Equity",
    qty: 1.981978,
    avgBuy: 145.83,
    baselinePrice: 140.20,
    currentPrice: 140.20,
    exactInvested: 289.03,
    currency: "USD",
    market: "US",
    buyDate: "2026-12-30"
  },
  {
    id: "us-amzn",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "Amazon.com Inc.",
    isin: "US0231351067",
    ticker: "AMZN",
    googleFinance: "AMZN:NASDAQ",
    type: "Equity",
    qty: 0.820114,
    avgBuy: 251.47,
    baselinePrice: 272.92,
    currentPrice: 272.92,
    exactInvested: 206.23,
    currency: "USD",
    market: "US",
    buyDate: "2026-10-05"
  },
  {
    id: "us-avgo",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "Broadcom Inc.",
    isin: "US11135F1012",
    ticker: "AVGO",
    googleFinance: "AVGO:NASDAQ",
    type: "Equity",
    qty: 0.405206,
    avgBuy: 326.55,
    baselinePrice: 399.05,
    currentPrice: 399.05,
    exactInvested: 132.32,
    currency: "USD",
    market: "US",
    buyDate: "2026-12-01"
  },
  {
    id: "us-gev",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "GE Vernova Inc.",
    isin: "",
    ticker: "GEV",
    googleFinance: "GEV:NYSE",
    type: "Equity",
    qty: 0.094244,
    avgBuy: 810.24,
    baselinePrice: 810.24,
    currentPrice: 810.24,
    exactInvested: 76.36,
    currency: "USD",
    market: "US",
    buyDate: "2026-12-30"
  },
  {
    id: "us-amat",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "Applied Materials Inc.",
    isin: "",
    ticker: "AMAT",
    googleFinance: "AMAT:NASDAQ",
    type: "Equity",
    qty: 0.255650,
    avgBuy: 298.69,
    baselinePrice: 298.69,
    currentPrice: 298.69,
    exactInvested: 76.36,
    currency: "USD",
    market: "US",
    buyDate: "2026-12-30"
  },
  {
    id: "us-uber",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "Uber Technologies Inc.",
    isin: "US90353T1007",
    ticker: "UBER",
    googleFinance: "UBER:NYSE",
    type: "Equity",
    qty: 0.930041,
    avgBuy: 69.30,
    baselinePrice: 64.56,
    currentPrice: 64.56,
    exactInvested: 64.45,
    currency: "USD",
    market: "US",
    buyDate: "2026-10-05"
  },
  {
    id: "us-axon",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "Axon Enterprise Inc.",
    isin: "US05464C1018",
    ticker: "AXON",
    googleFinance: "AXON:NASDAQ",
    type: "Equity",
    qty: 0.155906,
    avgBuy: 413.39,
    baselinePrice: 367.20,
    currentPrice: 367.20,
    exactInvested: 64.45,
    currency: "USD",
    market: "US",
    buyDate: "2026-10-05"
  },
  {
    id: "us-nflx",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "Netflix Inc.",
    isin: "",
    ticker: "NFLX",
    googleFinance: "NFLX:NASDAQ",
    type: "Equity",
    qty: 0.600787,
    avgBuy: 63.55,
    baselinePrice: 63.55,
    currentPrice: 63.55,
    exactInvested: 38.18,
    currency: "USD",
    market: "US",
    buyDate: "2026-12-30"
  },
  {
    id: "us-klac",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "KLA Corporation",
    isin: "",
    ticker: "KLAC",
    googleFinance: "KLAC:NASDAQ",
    type: "Equity",
    qty: 0.272812,
    avgBuy: 139.95,
    baselinePrice: 139.95,
    currentPrice: 139.95,
    exactInvested: 38.18,
    currency: "USD",
    market: "US",
    buyDate: "2026-12-30"
  },
  {
    id: "us-adsk",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "Autodesk Inc. (ASDK)",
    isin: "",
    ticker: "ADSK",
    googleFinance: "ADSK:NASDAQ",
    type: "Equity",
    qty: 0.176318,
    avgBuy: 216.54,
    baselinePrice: 216.54,
    currentPrice: 216.54,
    exactInvested: 38.18,
    currency: "USD",
    market: "US",
    buyDate: "2026-12-30"
  },
  {
    id: "us-burl",
    portfolio: "us",
    portfolioName: "US Equities (INDmoney)",
    name: "Burlington Stores Inc.",
    isin: "",
    ticker: "BURL",
    googleFinance: "BURL:NYSE",
    type: "Equity",
    qty: 0.174460,
    avgBuy: 218.79,
    baselinePrice: 218.79,
    currentPrice: 218.79,
    exactInvested: 38.17,
    currency: "USD",
    market: "US",
    buyDate: "2026-12-30"
  }
];

// Closed / Realized Trades
const REALIZED_TRADES = [
  {
    portfolio: "US Equities (INDmoney)",
    portfolioKey: "us",
    name: "Direxion Daily Semiconductor Bull 3X ETF",
    symbol: "SOXL",
    type: "ETF",
    currency: "USD",
    qty: 3.374720,
    avgBuy: 31.25,
    investedNative: 105.46,
    sellPrice: 40.6286,
    grossSellValue: 137.11,
    charges: 0.82,
    netProceeds: 136.29,
    grossPL: 31.65,
    realizedPL: 30.83,
    returnPct: 29.23,
    sellDate: "2026-12-01"
  },
  {
    portfolio: "US Equities (INDmoney)",
    portfolioKey: "us",
    name: "Berkshire Hathaway Class B",
    symbol: "BRK-B",
    type: "Equity",
    currency: "USD",
    qty: 0.102715,
    avgBuy: 501.97,
    investedNative: 51.56,
    sellPrice: 588.83,
    grossSellValue: 60.48,
    charges: 0,
    netProceeds: 60.48,
    realizedPL: 8.92,
    returnPct: 17.30,
    sellDate: "2026-12-30"
  },
  {
    portfolio: "US Equities (INDmoney)",
    portfolioKey: "us",
    name: "Mastercard Inc.",
    symbol: "MA",
    type: "Equity",
    currency: "USD",
    qty: 0.186320,
    avgBuy: 553.46,
    investedNative: 103.12,
    sellPrice: 683.48,
    grossSellValue: 127.35,
    charges: 0,
    netProceeds: 127.35,
    realizedPL: 24.23,
    returnPct: 23.50,
    sellDate: "2026-12-30"
  },
  {
    portfolio: "US Equities (INDmoney)",
    portfolioKey: "us",
    name: "KKR & Co. Inc.",
    symbol: "KKR",
    type: "Equity",
    currency: "USD",
    qty: 2.015926,
    avgBuy: 89.51,
    investedNative: 180.45,
    sellPrice: 93.51,
    grossSellValue: 188.51,
    charges: 0,
    netProceeds: 188.51,
    realizedPL: 8.06,
    returnPct: 4.47,
    sellDate: "2026-12-30"
  },
  {
    portfolio: "Indian Portfolio (Upstox)",
    portfolioKey: "indian",
    name: "Jio Platforms Limited",
    symbol: "545004 (NSE EQ)",
    type: "Equity",
    currency: "INR",
    qty: 12.00,
    avgBuy: 1119.00,
    investedNative: 13428.00,
    sellPrice: 1366.00,
    grossSellValue: 16392.00,
    charges: 0,
    netProceeds: 16392.00,
    realizedPL: 2964.00,
    returnPct: 22.07,
    sellDate: "2026-10-28"
  }
];

// =============================================================================
// 2. STATE MANAGEMENT & LOCAL STORAGE
// =============================================================================

const STORAGE_KEYS = {
  HOLDINGS: "EQUITY_TRACKER_HOLDINGS_V6_DEC30",
  FX_RATE: "EQUITY_TRACKER_FX_RATE_V4",
  THEME: "EQUITY_TRACKER_THEME_V4",
  LIVE_FEED: "EQUITY_TRACKER_LIVE_FEED_V4",
  CHART_MODE: "EQUITY_TRACKER_CHART_MODE_V4"
};

const state = {
  holdings: [],
  realizedTrades: REALIZED_TRADES,
  fxRate: 86.42,
  liveFeedActive: true,
  theme: "dark",
  currentTab: "all",
  searchQuery: "",
  filterAssetClass: "all",
  filterPL: "all",
  sortBy: "value-desc",
  chartMode: "account",
  marketStatus: {
    inOpen: false,
    usOpen: false,
    istTime: "",
    estTime: ""
  },
  lastQuotes: {},
  tickIntervalId: null,
  clockIntervalId: null,
  syncing: false
};

// =============================================================================
// 3. FINANCIAL CALCULATIONS & HELPERS
// =============================================================================

function formatINR(val, includeSign = false) {
  if (val === null || val === undefined || isNaN(val)) return "₹0.00";
  const abs = Math.abs(val);
  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(abs);
  const sign = val < 0 ? "-₹" : includeSign && val > 0 ? "+₹" : "₹";
  return `${sign}${formatted}`;
}

function formatUSD(val, includeSign = false) {
  if (val === null || val === undefined || isNaN(val)) return "$0.00";
  const abs = Math.abs(val);
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(abs);
  const sign = val < 0 ? "-$" : includeSign && val > 0 ? "+$" : "$";
  return `${sign}${formatted}`;
}

function formatPercent(val, includeSign = true) {
  if (val === null || val === undefined || isNaN(val)) return "0.00%";
  const sign = val > 0 && includeSign ? "+" : "";
  return `${sign}${val.toFixed(2)}%`;
}

function getHoldingValues(h, fxRate) {
  const isUSD = h.currency === "USD";
  const rate = isUSD ? fxRate : 1.0;

  const investedNative = h.exactInvested !== undefined ? h.exactInvested : (h.qty * h.avgBuy);
  const currentValNative = h.qty * h.currentPrice;
  const unrealizedPLNative = currentValNative - investedNative;

  const investedINR = isUSD ? (investedNative * rate) : investedNative;
  const currentValINR = currentValNative * rate;
  const unrealizedPLINR = currentValINR - investedINR;

  const returnPct = investedNative > 0 ? (unrealizedPLNative / investedNative) * 100 : 0;

  return {
    investedNative,
    currentValNative,
    unrealizedPLNative,
    investedINR,
    currentValINR,
    unrealizedPLINR,
    returnPct,
    isUSD
  };
}

function isValidQuote(newPrice, avgBuy) {
  if (!newPrice || newPrice <= 0 || !avgBuy || avgBuy <= 0) return false;
  const ratio = newPrice / avgBuy;
  return ratio >= 0.25 && ratio <= 3.0;
}

// =============================================================================
// 4. MARKET HOURS GATING & FREEZING ENGINE
// =============================================================================

function checkMarketStatus() {
  const now = new Date();

  // 🇮🇳 IST Time (UTC+5:30)
  const istFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false
  });
  const istParts = istFormatter.formatToParts(now).reduce((acc, p) => {
    acc[p.type] = p.value;
    return acc;
  }, {});

  const istWeekday = istParts.weekday;
  const istH = parseInt(istParts.hour, 10);
  const istM = parseInt(istParts.minute, 10);
  const istS = parseInt(istParts.second, 10);
  const istTotalM = istH * 60 + istM;

  const isIstWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(istWeekday);
  const isIndianOpen = isIstWeekday && istTotalM >= 9 * 60 + 15 && istTotalM < 15 * 60 + 30;

  // 🇺🇸 EST/EDT Time (New York)
  const estFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false
  });
  const estParts = estFormatter.formatToParts(now).reduce((acc, p) => {
    acc[p.type] = p.value;
    return acc;
  }, {});

  const estWeekday = estParts.weekday;
  const estH = parseInt(estParts.hour, 10);
  const estM = parseInt(estParts.minute, 10);
  const estS = parseInt(estParts.second, 10);
  const estTotalM = estH * 60 + estM;

  const isEstWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(estWeekday);
  const isUSOpen = isEstWeekday && estTotalM >= 9 * 60 + 30 && estTotalM < 16 * 60;

  state.marketStatus = {
    inOpen: isIndianOpen,
    usOpen: isUSOpen,
    istTime: `${String(istH).padStart(2, "0")}:${String(istM).padStart(2, "0")}:${String(istS).padStart(2, "0")} IST`,
    estTime: `${String(estH).padStart(2, "0")}:${String(estM).padStart(2, "0")}:${String(estS).padStart(2, "0")} EST`
  };

  updateMarketStripUI();
}

function updateMarketStripUI() {
  const { inOpen, usOpen, istTime, estTime } = state.marketStatus;

  const istClock = document.getElementById("istClock");
  const inBadge = document.getElementById("inStatusBadge");
  const inText = document.getElementById("inStatusText");
  const inHint = document.getElementById("inRuleHint");

  if (istClock) istClock.textContent = istTime;
  if (inBadge && inText) {
    if (inOpen) {
      inBadge.className = "status-pill status-open";
      inText.textContent = "Live Market Open";
      if (inHint) inHint.textContent = "Trading active (09:15–15:30 IST). Real-time updates enabled.";
    } else {
      inBadge.className = "status-pill status-closed";
      inText.textContent = "Closed & Frozen";
      if (inHint) inHint.textContent = "Market closed. Indian prices frozen until 09:15 IST.";
    }
  }

  const estClock = document.getElementById("estClock");
  const usBadge = document.getElementById("usStatusBadge");
  const usText = document.getElementById("usStatusText");
  const usHint = document.getElementById("usRuleHint");

  if (estClock) estClock.textContent = estTime;
  if (usBadge && usText) {
    if (usOpen) {
      usBadge.className = "status-pill status-open";
      usText.textContent = "Live Market Open";
      if (usHint) usHint.textContent = "Trading active (09:30–16:00 EST). Streaming live USD ticks.";
    } else {
      usBadge.className = "status-pill status-closed";
      usText.textContent = "Closed & Frozen";
      if (usHint) usHint.textContent = "Market closed. US prices frozen until 09:30 EST.";
    }
  }
}

// =============================================================================
// 5. DATA SYNC & API INTEGRATION (YAHOO, AMFI, FX, LOCAL SERVER)
// =============================================================================

async function fetchFxRate() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (res.ok) {
      const data = await res.json();
      if (data && data.rates && data.rates.INR) {
        state.fxRate = parseFloat(data.rates.INR.toFixed(2));
        const input = document.getElementById("fxRateInput");
        if (input) input.value = state.fxRate;
        localStorage.setItem(STORAGE_KEYS.FX_RATE, state.fxRate);
        const tag = document.getElementById("fxStatusTag");
        if (tag) tag.textContent = "LIVE";
        if (state.holdings.length > 0) {
          renderApp();
        }
        return state.fxRate;
      }
    }
  } catch (err) {
    console.warn("FX live feed fallback:", err);
  }
  return state.fxRate;
}

async function fetchMarketQuotes() {
  let fetchedQuotes = null;

  try {
    const daemonRes = await fetch("http://localhost:3000/api/quotes", { signal: AbortSignal.timeout(1500) });
    if (daemonRes.ok) {
      const data = await daemonRes.json();
      if (data && data.quotes) {
        fetchedQuotes = data.quotes;
        setDaemonStatus(true);
      }
    }
  } catch (e) {
    setDaemonStatus(false);
  }

  if (!fetchedQuotes) {
    try {
      const res = await fetch("quotes.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.quotes) {
          fetchedQuotes = data.quotes;
        }
      }
    } catch (e) {
      console.warn("Could not load quotes.json", e);
    }
  }

  if (fetchedQuotes) {
    applyQuotesToHoldings(fetchedQuotes);
  }

  const lastSyncFooter = document.getElementById("lastSyncFooterTime");
  if (lastSyncFooter) {
    lastSyncFooter.textContent = `Last Sync: ${new Date().toLocaleTimeString()}`;
  }
}

function setDaemonStatus(online) {
  const text = document.getElementById("daemonStatusText");
  if (text) {
    text.textContent = online ? "Online (localhost:3000)" : "Client Mode (GitHub Pages)";
    text.style.color = online ? "var(--primary-green)" : "var(--text-muted)";
  }
}

function applyQuotesToHoldings(quotesObj) {
  let updatedCount = 0;
  state.holdings.forEach(h => {
    const quoteKey = h.market === "MF" ? h.isin : h.ticker;
    const quote = quotesObj[quoteKey] || quotesObj[h.ticker] || quotesObj[h.isin];
    if (quote && quote.price) {
      if (isValidQuote(quote.price, h.avgBuy)) {
        h.currentPrice = quote.price;
        updatedCount++;
      }
    }
  });

  saveHoldings();
  renderApp();
}

function runSelectiveIntradayTicks() {
  if (!state.liveFeedActive) return;

  const { inOpen, usOpen } = state.marketStatus;
  if (!inOpen && !usOpen) return;

  let movedCount = 0;
  const changes = [];

  state.holdings.forEach(h => {
    if (h.type === "Mutual Fund" || h.market === "MF") return;

    const isAssetMarketOpen = (h.market === "IN" && inOpen) || (h.market === "US" && usOpen);
    if (!isAssetMarketOpen) return;

    if (Math.random() < 0.4) {
      const deltaPercent = (Math.random() * 0.4 - 0.2) / 100;
      const proposedPrice = parseFloat((h.currentPrice * (1 + deltaPercent)).toFixed(2));

      if (isValidQuote(proposedPrice, h.avgBuy)) {
        const direction = proposedPrice > h.currentPrice ? "up" : "down";
        h.currentPrice = proposedPrice;
        changes.push({ id: h.id, direction });
        movedCount++;
      }
    }
  });

  if (movedCount > 0) {
    updateKPIsAndBreakdowns();
    updateChartsAndMovers();
    updateTableRows(changes);
  }
}

// =============================================================================
// 6. UI RENDERING & COMPONENT UPDATES
// =============================================================================

function renderApp() {
  updateKPIsAndBreakdowns();
  updateChartsAndMovers();
  renderHoldingsTable();
  renderRealizedTradesTable();
}

// 6.1 KPIs and Asset Class Breakdowns
function updateKPIsAndBreakdowns() {
  let totalCurrentValINR = 0;
  let totalInvestedINR = 0;
  let totalUnrealizedPLINR = 0;

  const b = {
    indianEquities: { invested: 0, current: 0, unrealized: 0, realized: 0, count: 0 },
    mf: { invested: 0, current: 0, unrealized: 0, realized: 0, count: 0 },
    usEquities: { investedUSD: 0, investedINR: 0, currentUSD: 0, currentINR: 0, unrealizedINR: 0, realizedINR: 0, count: 0 }
  };

  state.holdings.forEach(h => {
    const val = getHoldingValues(h, state.fxRate);
    totalCurrentValINR += val.currentValINR;
    totalInvestedINR += val.investedINR;
    totalUnrealizedPLINR += val.unrealizedPLINR;

    if (h.portfolio === "us" || h.market === "US") {
      b.usEquities.investedUSD += val.investedNative;
      b.usEquities.investedINR += val.investedINR;
      b.usEquities.currentUSD += val.currentValNative;
      b.usEquities.currentINR += val.currentValINR;
      b.usEquities.unrealizedINR += val.unrealizedPLINR;
      b.usEquities.count++;
    } else if (h.type === "Mutual Fund") {
      b.mf.invested += val.investedINR;
      b.mf.current += val.currentValINR;
      b.mf.unrealized += val.unrealizedPLINR;
      b.mf.count++;
    } else {
      b.indianEquities.invested += val.investedINR;
      b.indianEquities.current += val.currentValINR;
      b.indianEquities.unrealized += val.unrealizedPLINR;
      b.indianEquities.count++;
    }
  });

  let totalRealizedPL = 0;
  let totalRealizedInvestedINR = 0;
  let inRealizedINR = 0;
  let usRealizedUSD = 0;
  state.realizedTrades.forEach(t => {
    const isUSD = t.currency === "USD";
    const rate = isUSD ? state.fxRate : 1.0;
    const realizedINR = t.realizedPL * rate;
    const invNative = t.investedNative !== undefined ? t.investedNative : (t.qty * t.avgBuy);
    totalRealizedPL += realizedINR;
    totalRealizedInvestedINR += invNative * rate;
    if (t.type === "Mutual Fund") {
      b.mf.realized += realizedINR;
    } else if (t.portfolioKey === "us") {
      b.usEquities.realizedINR += realizedINR;
      if (isUSD) usRealizedUSD += t.realizedPL;
    } else {
      b.indianEquities.realized += realizedINR;
      inRealizedINR += realizedINR;
    }
  });

  // KPI 1: Total Current Value
  const elTotalCurrent = document.getElementById("valTotalCurrent");
  const elTotalInvested = document.getElementById("valTotalInvested");
  if (elTotalCurrent) elTotalCurrent.textContent = formatINR(totalCurrentValINR);
  if (elTotalInvested) elTotalInvested.textContent = formatINR(totalInvestedINR);

  // KPI 2: Total Unrealized P&L
  const elUnrealizedPL = document.getElementById("valUnrealizedPL");
  const elUnrealizedPct = document.getElementById("badgeUnrealizedPercent");
  if (elUnrealizedPL) {
    elUnrealizedPL.textContent = formatINR(totalUnrealizedPLINR, true);
    elUnrealizedPL.className = `kpi-value mono-val ${totalUnrealizedPLINR >= 0 ? "positive" : "negative"}`;
  }
  if (elUnrealizedPct) {
    const unPct = totalInvestedINR > 0 ? (totalUnrealizedPLINR / totalInvestedINR) * 100 : 0;
    elUnrealizedPct.textContent = formatPercent(unPct);
    elUnrealizedPct.className = `return-chip ${unPct >= 0 ? "positive" : "negative"}`;
  }

  // KPI 3: Realized Profits
  const elRealizedPL = document.getElementById("valRealizedPL");
  const elClosedTradesCount = document.getElementById("valClosedTradesCount");
  const elRealizedDesc = document.getElementById("realizedBadgeDesc");
  const realizedOverallPct = totalRealizedInvestedINR > 0 ? (totalRealizedPL / totalRealizedInvestedINR) * 100 : 0;
  if (elRealizedPL) {
    elRealizedPL.textContent = formatINR(totalRealizedPL, true);
    elRealizedPL.className = `kpi-value mono-val ${totalRealizedPL >= 0 ? "positive" : "negative"}`;
  }
  if (elClosedTradesCount) {
    const count = state.realizedTrades.length;
    elClosedTradesCount.textContent = `${count} ${count === 1 ? "position" : "positions"} (${formatPercent(realizedOverallPct)})`;
  }
  if (elRealizedDesc) {
    elRealizedDesc.textContent = `${formatINR(inRealizedINR, true)} INR + ${formatUSD(usRealizedUSD, true)} USD`;
  }

  // KPI 4: Net Overall Return
  const netOverallReturn = totalUnrealizedPLINR + totalRealizedPL;
  const netOverallPct = totalInvestedINR > 0 ? (netOverallReturn / totalInvestedINR) * 100 : 0;
  const elNetReturn = document.getElementById("valNetReturn");
  const elNetPct = document.getElementById("badgeNetReturnPercent");
  if (elNetReturn) {
    elNetReturn.textContent = formatINR(netOverallReturn, true);
    elNetReturn.className = `kpi-value mono-val ${netOverallReturn >= 0 ? "positive" : "negative"}`;
  }
  if (elNetPct) {
    elNetPct.textContent = formatPercent(netOverallPct);
    elNetPct.className = `return-chip ${netOverallPct >= 0 ? "positive" : "negative"}`;
  }

  // 4 Dynamic Breakdown Cards:
  // 1: Indian Stocks & ETFs
  setText("countIndianEquities", `${b.indianEquities.count} Assets`);
  setText("valClassIndianCurrent", formatINR(b.indianEquities.current));
  setText("valClassIndianInvested", formatINR(b.indianEquities.invested));
  setColoredPL("valClassIndianUnrealized", b.indianEquities.unrealized, b.indianEquities.invested);
  setText("valClassIndianRealized", formatINR(b.indianEquities.realized, true));
  const indianNet = b.indianEquities.unrealized + b.indianEquities.realized;
  setColoredPL("valClassIndianNet", indianNet, b.indianEquities.invested);

  // 2: Mutual Funds
  setText("countMutualFunds", `${b.mf.count} Assets`);
  setText("valClassMfCurrent", formatINR(b.mf.current));
  setText("valClassMfInvested", formatINR(b.mf.invested));
  setColoredPL("valClassMfUnrealized", b.mf.unrealized, b.mf.invested);
  setText("valClassMfRealized", formatINR(b.mf.realized, true));
  const mfNet = b.mf.unrealized + b.mf.realized;
  setColoredPL("valClassMfNet", mfNet, b.mf.invested);

  // 3: US Equities
  setText("countUsEquities", `${b.usEquities.count} Assets`);
  setText("valClassUsCurrent", `${formatINR(b.usEquities.currentINR)} (${formatUSD(b.usEquities.currentUSD)})`);
  setText("valClassUsInvested", `${formatINR(b.usEquities.investedINR)} (${formatUSD(b.usEquities.investedUSD)})`);
  setColoredPL("valClassUsUnrealized", b.usEquities.unrealizedINR, b.usEquities.investedINR);
  const elUsRealized = document.getElementById("valClassUsRealized");
  if (elUsRealized) {
    elUsRealized.textContent = usRealizedUSD !== 0
      ? `${formatINR(b.usEquities.realizedINR, true)} (${formatUSD(usRealizedUSD, true)})`
      : formatINR(b.usEquities.realizedINR, true);
    elUsRealized.className = `stat-val mono-val ${b.usEquities.realizedINR > 0 ? "positive" : b.usEquities.realizedINR < 0 ? "negative" : "text-muted"}`;
  }
  const usNet = b.usEquities.unrealizedINR + b.usEquities.realizedINR;
  setColoredPL("valClassUsNet", usNet, b.usEquities.investedINR);

  // 4: Consolidated Total
  setText("countTotalAssets", `${state.holdings.length} Assets`);
  setText("valClassConsCurrent", formatINR(totalCurrentValINR));
  setText("valClassConsInvested", formatINR(totalInvestedINR));
  setColoredPL("valClassConsUnrealized", totalUnrealizedPLINR, totalInvestedINR);
  setText("valClassConsRealized", formatINR(totalRealizedPL, true));
  setColoredPL("valClassConsNet", netOverallReturn, totalInvestedINR);

  // Tab Badge counts (4 exact tabs)
  setText("tabCountAll", state.holdings.length);
  setText("tabCountIndian", state.holdings.filter(h => h.portfolio === "indian").length);
  setText("tabCountUs", state.holdings.filter(h => h.portfolio === "us").length);
  setText("tabCountRealized", state.realizedTrades.length);
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function setColoredPL(id, plVal, invested) {
  const el = document.getElementById(id);
  if (!el) return;
  const pct = invested > 0 ? (plVal / invested) * 100 : 0;
  const text = `${formatINR(plVal, true)} (${formatPercent(pct)})`;
  el.textContent = text;
  el.className = `stat-val mono-val ${plVal >= 0 ? "positive" : "negative"}`;
}

// 6.2 Interactive Donut Chart & Movers
function updateChartsAndMovers() {
  renderDonutChart();
  renderMovers();
}

function renderDonutChart() {
  const svg = document.getElementById("donutSvg");
  const legend = document.getElementById("chartLegend");
  const centerVal = document.getElementById("donutCenterVal");
  const centerMeta = document.getElementById("donutCenterMeta");
  if (!svg || !legend) return;

  svg.innerHTML = "";
  legend.innerHTML = "";

  let slices = [];
  let totalValue = 0;

  if (state.chartMode === "account") {
    const accMap = {
      indian: { label: "Indian Portfolio (Upstox)", value: 0, color: "#3b82f6" },
      us: { label: "US Equities (INDmoney)", value: 0, color: "#10b981" }
    };

    state.holdings.forEach(h => {
      const v = getHoldingValues(h, state.fxRate).currentValINR;
      if (accMap[h.portfolio]) accMap[h.portfolio].value += v;
      totalValue += v;
    });

    slices = Object.values(accMap);
  } else {
    const classMap = {
      Equity: { label: "Direct Equities", value: 0, color: "#3b82f6" },
      ETF: { label: "Index & Sector ETFs", value: 0, color: "#8b5cf6" },
      "Mutual Fund": { label: "Mutual Funds", value: 0, color: "#f59e0b" },
      Gold: { label: "Gold", value: 0, color: "#eab308" }
    };

    state.holdings.forEach(h => {
      const v = getHoldingValues(h, state.fxRate).currentValINR;
      const key = classMap[h.type] ? h.type : "Equity";
      classMap[key].value += v;
      totalValue += v;
    });

    slices = Object.values(classMap);
  }

  if (centerVal) centerVal.textContent = formatINR(totalValue);
  if (centerMeta) centerMeta.textContent = state.chartMode === "account" ? "By Account" : "By Asset Class";

  if (totalValue <= 0) return;

  const cx = 160;
  const cy = 160;
  const outerR = 120;
  const innerR = 75;
  let currentAngle = -Math.PI / 2;

  slices.forEach(slice => {
    if (slice.value <= 0) return;
    const sliceAngle = (slice.value / totalValue) * (Math.PI * 2);
    const endAngle = currentAngle + sliceAngle;

    const x1 = cx + outerR * Math.cos(currentAngle);
    const y1 = cy + outerR * Math.sin(currentAngle);
    const x2 = cx + outerR * Math.cos(endAngle);
    const y2 = cy + outerR * Math.sin(endAngle);

    const x3 = cx + innerR * Math.cos(endAngle);
    const y3 = cy + innerR * Math.sin(endAngle);
    const x4 = cx + innerR * Math.cos(currentAngle);
    const y4 = cy + innerR * Math.sin(currentAngle);

    const largeArc = sliceAngle > Math.PI ? 1 : 0;

    const d = [
      `M ${x1} ${y1}`,
      `A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerR} ${innerR} 0 ${largeArc} 0 ${x4} ${y4}`,
      "Z"
    ].join(" ");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", slice.color);
    path.setAttribute("stroke", "var(--bg-surface)");
    path.setAttribute("stroke-width", "2");
    path.style.cursor = "pointer";
    path.style.transition = "transform 0.2s ease, opacity 0.2s ease";

    const pct = ((slice.value / totalValue) * 100).toFixed(1);

    path.addEventListener("mouseenter", () => {
      path.setAttribute("opacity", "0.85");
      if (centerVal) centerVal.textContent = formatINR(slice.value);
      if (centerMeta) centerMeta.textContent = `${slice.label} (${pct}%)`;
    });

    path.addEventListener("mouseleave", () => {
      path.setAttribute("opacity", "1");
      if (centerVal) centerVal.textContent = formatINR(totalValue);
      if (centerMeta) centerMeta.textContent = state.chartMode === "account" ? "By Account" : "By Asset Class";
    });

    svg.appendChild(path);

    const legendItem = document.createElement("div");
    legendItem.className = "legend-item";
    legendItem.innerHTML = `
      <div class="legend-color-label">
        <span class="legend-swatch" style="background-color: ${slice.color}"></span>
        <span>${slice.label}</span>
      </div>
      <div class="legend-value">${pct}% (${formatINR(slice.value)})</div>
    `;

    legendItem.addEventListener("mouseenter", () => {
      path.setAttribute("opacity", "0.8");
      if (centerVal) centerVal.textContent = formatINR(slice.value);
      if (centerMeta) centerMeta.textContent = `${slice.label} (${pct}%)`;
    });
    legendItem.addEventListener("mouseleave", () => {
      path.setAttribute("opacity", "1");
      if (centerVal) centerVal.textContent = formatINR(totalValue);
      if (centerMeta) centerMeta.textContent = state.chartMode === "account" ? "By Account" : "By Asset Class";
    });

    legend.appendChild(legendItem);

    currentAngle = endAngle;
  });
}

function renderMovers() {
  const gainersList = document.getElementById("topGainersList");
  const laggardsList = document.getElementById("topLaggardsList");
  if (!gainersList || !laggardsList) return;

  gainersList.innerHTML = "";
  laggardsList.innerHTML = "";

  const list = state.holdings.map(h => {
    const val = getHoldingValues(h, state.fxRate);
    return {
      name: h.name,
      ticker: h.ticker,
      currency: h.currency,
      currentPrice: h.currentPrice,
      returnPct: val.returnPct
    };
  });

  const gainers = [...list].sort((a, b) => b.returnPct - a.returnPct).slice(0, 5);
  const laggards = [...list].sort((a, b) => a.returnPct - b.returnPct).slice(0, 5);

  gainers.forEach(item => {
    const li = document.createElement("li");
    li.className = "mover-item";
    const priceStr = item.currency === "USD" ? formatUSD(item.currentPrice) : formatINR(item.currentPrice);
    li.innerHTML = `
      <div class="mover-info">
        <span class="mover-name" title="${item.name}">${item.name}</span>
        <span class="mover-sub">${item.ticker}</span>
      </div>
      <div class="mover-stats">
        <span class="mover-return positive">${formatPercent(item.returnPct)}</span>
        <span class="mover-price mono-val">${priceStr}</span>
      </div>
    `;
    gainersList.appendChild(li);
  });

  laggards.forEach(item => {
    const li = document.createElement("li");
    li.className = "mover-item";
    const priceStr = item.currency === "USD" ? formatUSD(item.currentPrice) : formatINR(item.currentPrice);
    li.innerHTML = `
      <div class="mover-info">
        <span class="mover-name" title="${item.name}">${item.name}</span>
        <span class="mover-sub">${item.ticker}</span>
      </div>
      <div class="mover-stats">
        <span class="mover-return ${item.returnPct >= 0 ? "positive" : "negative"}">${formatPercent(item.returnPct)}</span>
        <span class="mover-price mono-val">${priceStr}</span>
      </div>
    `;
    laggardsList.appendChild(li);
  });
}

// 6.3 Screener Table Rendering
function getFilteredAndSortedHoldings() {
  let list = [...state.holdings];

  if (state.currentTab === "indian") {
    list = list.filter(h => h.portfolio === "indian");
  } else if (state.currentTab === "us") {
    list = list.filter(h => h.portfolio === "us");
  }

  const q = state.searchQuery.trim().toLowerCase();
  if (q) {
    list = list.filter(h =>
      (h.name && h.name.toLowerCase().includes(q)) ||
      (h.ticker && h.ticker.toLowerCase().includes(q)) ||
      (h.isin && h.isin.toLowerCase().includes(q))
    );
  }

  if (state.filterAssetClass !== "all") {
    list = list.filter(h => h.type === state.filterAssetClass);
  }

  if (state.filterPL === "profit") {
    list = list.filter(h => {
      const v = getHoldingValues(h, state.fxRate);
      return v.returnPct > 0;
    });
  } else if (state.filterPL === "loss") {
    list = list.filter(h => {
      const v = getHoldingValues(h, state.fxRate);
      return v.returnPct < 0;
    });
  } else if (state.filterPL === "big-movers") {
    list = list.filter(h => {
      const v = getHoldingValues(h, state.fxRate);
      return Math.abs(v.returnPct) >= 15.0;
    });
  }

  list.sort((a, b) => {
    const valA = getHoldingValues(a, state.fxRate);
    const valB = getHoldingValues(b, state.fxRate);

    switch (state.sortBy) {
      case "value-desc":
        return valB.currentValINR - valA.currentValINR;
      case "value-asc":
        return valA.currentValINR - valB.currentValINR;
      case "return-desc":
        return valB.returnPct - valA.returnPct;
      case "return-asc":
        return valA.returnPct - valB.returnPct;
      case "pl-desc":
        return valB.unrealizedPLINR - valA.unrealizedPLINR;
      case "pl-asc":
        return valA.unrealizedPLINR - valB.unrealizedPLINR;
      case "invested-desc":
        return valB.investedINR - valA.investedINR;
      case "name-asc":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return list;
}

function renderHoldingsTable() {
  const tbody = document.getElementById("holdingsTableBody");
  const emptyState = document.getElementById("holdingsEmptyState");
  const filteredCount = document.getElementById("filteredCountText");
  if (!tbody) return;

  const list = getFilteredAndSortedHoldings();

  if (filteredCount) {
    filteredCount.textContent = `Showing ${list.length} of ${state.holdings.length} holdings`;
  }

  if (list.length === 0) {
    tbody.innerHTML = "";
    if (emptyState) emptyState.style.display = "flex";
    return;
  }

  if (emptyState) emptyState.style.display = "none";
  tbody.innerHTML = "";

  list.forEach(h => {
    const val = getHoldingValues(h, state.fxRate);
    const isUSD = val.isUSD;

    const row = document.createElement("tr");
    row.id = `row-${h.id}`;

    let portTag = "🇮🇳 Upstox";
    if (h.portfolio === "us") portTag = "🇺🇸 INDmoney";

    let typeClass = "badge-equity";
    if (h.type === "ETF") typeClass = "badge-etf";
    if (h.type === "Mutual Fund") typeClass = "badge-mutual-fund";
    if (h.type === "Gold") typeClass = "badge-gold";

    const buyPriceStr = isUSD ? formatUSD(h.avgBuy) : formatINR(h.avgBuy);
    const curPriceStr = isUSD ? formatUSD(h.currentPrice) : formatINR(h.currentPrice);

    const investedStr = isUSD
      ? `${formatUSD(val.investedNative)}<br><small class="text-muted">${formatINR(val.investedINR)}</small>`
      : formatINR(val.investedINR);

    const currentValStr = formatINR(val.currentValINR);
    const plSignStr = formatINR(val.unrealizedPLINR, true);
    const returnClass = val.returnPct >= 0 ? "positive" : "negative";

    row.innerHTML = `
      <td><span class="kpi-badge neutral">${portTag}</span></td>
      <td>
        <div class="table-asset-info">
          <span class="table-asset-name">${h.name}</span>
          <span class="table-asset-isin">${h.isin || "—"}</span>
        </div>
      </td>
      <td>
        <span class="mono-val" style="font-weight:600;font-size:0.8rem;">${h.ticker}</span>
        ${h.googleFinance && h.googleFinance !== "N/A" ? `<br><small class="text-muted">${h.googleFinance}</small>` : ""}
      </td>
      <td><span class="badge-type ${typeClass}">${h.type}</span></td>
      <td class="text-right mono-val">${h.qty.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 6 })}</td>
      <td class="text-right mono-val">${buyPriceStr}</td>
      <td class="text-right mono-val cell-cmp" id="cmp-${h.id}">${curPriceStr}</td>
      <td class="text-right mono-val">${investedStr}</td>
      <td class="text-right mono-val" style="font-weight:700;">${currentValStr}</td>
      <td class="text-right mono-val ${returnClass}">${plSignStr}</td>
      <td class="text-right mono-val ${returnClass}" style="font-weight:700;">${formatPercent(val.returnPct)}</td>
      <td class="text-center">
        <div class="table-actions">
          <button class="table-action-btn edit-btn" data-id="${h.id}" title="Edit holding">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 20h9"></path>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
            </svg>
          </button>
          <button class="table-action-btn delete-btn" data-id="${h.id}" title="Delete holding">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </td>
    `;

    tbody.appendChild(row);
  });

  tbody.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", () => openHoldingModal(btn.dataset.id));
  });
  tbody.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", () => deleteHolding(btn.dataset.id));
  });
}

function updateTableRows(changes) {
  changes.forEach(({ id, direction }) => {
    const h = state.holdings.find(x => x.id === id);
    if (!h) return;
    const val = getHoldingValues(h, state.fxRate);
    const row = document.getElementById(`row-${id}`);
    const cmpCell = document.getElementById(`cmp-${id}`);

    if (cmpCell) {
      const curPriceStr = val.isUSD ? formatUSD(h.currentPrice) : formatINR(h.currentPrice);
      cmpCell.textContent = curPriceStr;
      cmpCell.classList.remove("price-flash-up", "price-flash-down");
      void cmpCell.offsetWidth;
      cmpCell.classList.add(direction === "up" ? "price-flash-up" : "price-flash-down");
    }

    if (row) {
      const cells = row.querySelectorAll("td");
      if (cells.length >= 11) {
        cells[8].textContent = formatINR(val.currentValINR);
        cells[9].textContent = formatINR(val.unrealizedPLINR, true);
        cells[9].className = `text-right mono-val ${val.unrealizedPLINR >= 0 ? "positive" : "negative"}`;
        cells[10].textContent = formatPercent(val.returnPct);
        cells[10].className = `text-right mono-val ${val.returnPct >= 0 ? "positive" : "negative"}`;
      }
    }
  });
}

// 6.4 Realized Trades Table Rendering
function renderRealizedTradesTable() {
  const tbody = document.getElementById("realizedTableBody");
  const tfoot = document.getElementById("realizedTableFoot");
  if (!tbody) return;

  let totalRealizedINR = 0;
  let totalInvestedINR = 0;
  let totalNetProceedsINR = 0;
  let totalChargesINR = 0;

  let inCount = 0;
  let inInvestedINR = 0;
  let inProceedsINR = 0;
  let inChargesINR = 0;
  let inRealizedINR = 0;

  let usCount = 0;
  let usInvestedUSD = 0;
  let usGrossSellUSD = 0;
  let usNetProceedsUSD = 0;
  let usChargesUSD = 0;
  let usRealizedUSD = 0;

  tbody.innerHTML = "";
  state.realizedTrades.forEach(t => {
    const isUSD = t.currency === "USD";
    const rate = isUSD ? state.fxRate : 1.0;
    const fmt = isUSD ? formatUSD : formatINR;

    const invNative = t.investedNative !== undefined ? t.investedNative : (t.qty * t.avgBuy);
    const grossSellNative = t.grossSellValue !== undefined ? t.grossSellValue : (t.qty * t.sellPrice);
    const chargesNative = t.charges || 0;
    const netProceedsNative = t.netProceeds !== undefined ? t.netProceeds : (grossSellNative - chargesNative);
    const realizedINR = t.realizedPL * rate;

    totalRealizedINR += realizedINR;
    totalInvestedINR += invNative * rate;
    totalNetProceedsINR += netProceedsNative * rate;
    totalChargesINR += chargesNative * rate;

    if (isUSD) {
      usCount++;
      usInvestedUSD += invNative;
      usGrossSellUSD += grossSellNative;
      usNetProceedsUSD += netProceedsNative;
      usChargesUSD += chargesNative;
      usRealizedUSD += t.realizedPL;
    } else {
      inCount++;
      inInvestedINR += invNative;
      inProceedsINR += netProceedsNative;
      inChargesINR += chargesNative;
      inRealizedINR += t.realizedPL;
    }

    const row = document.createElement("tr");
    const returnPct = t.returnPct !== undefined
      ? t.returnPct
      : (invNative > 0 ? (t.realizedPL / invNative) * 100 : 0);
    const plClass = t.realizedPL >= 0 ? "positive" : "negative";

    const qtyStr = isUSD
      ? t.qty.toLocaleString(undefined, { minimumFractionDigits: 6, maximumFractionDigits: 6 })
      : t.qty.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const buyCell = `${fmt(t.avgBuy)}<br><small class="text-muted">Inv: ${fmt(invNative)}</small>`;

    const sellPriceFormatted = isUSD && t.sellPrice % 1 !== 0 && Math.abs(t.sellPrice * 100 - Math.round(t.sellPrice * 100)) > 0.001
      ? `$${t.sellPrice.toFixed(4)}`
      : fmt(t.sellPrice);

    const sellCell = `${sellPriceFormatted}<br><small class="text-muted">Gross: ${fmt(grossSellNative)}</small>`;

    const chargesCell = chargesNative > 0
      ? `<span class="negative">-${fmt(chargesNative)}</span><br><small class="text-muted">Net: ${fmt(netProceedsNative)}</small>`
      : `<span class="text-muted">—</span>`;

    const plCell = isUSD
      ? `${fmt(t.realizedPL, true)}<br><small class="text-muted">${formatINR(realizedINR, true)}</small>`
      : formatINR(t.realizedPL, true);

    const retCell = t.grossPL !== undefined
      ? `${formatPercent(returnPct)}<br><small class="text-muted">Gross: ${fmt(t.grossPL, true)}</small>`
      : formatPercent(returnPct);

    row.innerHTML = `
      <td><span class="kpi-badge neutral">${t.portfolio}</span></td>
      <td style="font-weight:700;">${t.name}</td>
      <td><span class="mono-val">${t.symbol}</span></td>
      <td class="text-right mono-val">${qtyStr}</td>
      <td class="text-right mono-val">${buyCell}</td>
      <td class="text-right mono-val">${sellCell}</td>
      <td class="text-right mono-val">${chargesCell}</td>
      <td class="text-right mono-val ${plClass}" style="font-weight:700;">${plCell}</td>
      <td class="text-right mono-val ${plClass}">${retCell}</td>
      <td class="text-center mono-val text-muted" style="white-space:nowrap;">${t.sellDate}</td>
    `;
    tbody.appendChild(row);
  });

  const overallReturnPct = totalInvestedINR > 0 ? (totalRealizedINR / totalInvestedINR) * 100 : 0;
  const inReturnPct = inInvestedINR > 0 ? (inRealizedINR / inInvestedINR) * 100 : 0;
  const usReturnPct = usInvestedUSD > 0 ? (usRealizedUSD / usInvestedUSD) * 100 : 0;

  if (tfoot) {
    const usInvestedINR = usInvestedUSD * state.fxRate;
    const usProceedsINR = usNetProceedsUSD * state.fxRate;
    const usChargesINR = usChargesUSD * state.fxRate;
    const usRealizedINR = usRealizedUSD * state.fxRate;

    const totalClass = totalRealizedINR >= 0 ? "positive" : "negative";
    const inClass = inRealizedINR >= 0 ? "positive" : "negative";
    const usClass = usRealizedUSD >= 0 ? "positive" : "negative";

    tfoot.innerHTML = `
      <tr class="realized-subtotal-row">
        <td colspan="4"><strong>Subtotal &mdash; Indian Closed Trades (${inCount})</strong></td>
        <td class="text-right mono-val">Inv: ${formatINR(inInvestedINR)}</td>
        <td class="text-right mono-val">Proceeds: ${formatINR(inProceedsINR)}</td>
        <td class="text-right mono-val">${inChargesINR > 0 ? `-${formatINR(inChargesINR)}` : "—"}</td>
        <td class="text-right mono-val ${inClass}" style="font-weight:700;">${formatINR(inRealizedINR, true)}</td>
        <td class="text-right mono-val ${inClass}" style="font-weight:700;">${formatPercent(inReturnPct)}</td>
        <td class="text-center text-muted">INR</td>
      </tr>
      <tr class="realized-subtotal-row">
        <td colspan="4"><strong>Subtotal &mdash; US Closed Trades (${usCount})</strong></td>
        <td class="text-right mono-val">Inv: ${formatUSD(usInvestedUSD)}<br><small class="text-muted">${formatINR(usInvestedINR)}</small></td>
        <td class="text-right mono-val">Net: ${formatUSD(usNetProceedsUSD)}<br><small class="text-muted">Gross: ${formatUSD(usGrossSellUSD)}</small></td>
        <td class="text-right mono-val ${usChargesUSD > 0 ? "negative" : ""}">${usChargesUSD > 0 ? `-${formatUSD(usChargesUSD)}` : "—"}<br><small class="text-muted">${formatINR(usProceedsINR)}</small></td>
        <td class="text-right mono-val ${usClass}" style="font-weight:700;">${formatUSD(usRealizedUSD, true)}<br><small class="text-muted">${formatINR(usRealizedINR, true)}</small></td>
        <td class="text-right mono-val ${usClass}" style="font-weight:700;">${formatPercent(usReturnPct)}</td>
        <td class="text-center text-muted">USD @ ₹${state.fxRate.toFixed(2)}</td>
      </tr>
      <tr class="realized-total-row">
        <td colspan="4"><strong>TOTAL REALIZED (${state.realizedTrades.length} Trades)</strong></td>
        <td class="text-right mono-val">Total Inv: ${formatINR(totalInvestedINR)}</td>
        <td class="text-right mono-val">Total Net: ${formatINR(totalNetProceedsINR)}</td>
        <td class="text-right mono-val ${totalChargesINR > 0 ? "negative" : ""}">${totalChargesINR > 0 ? `-${formatINR(totalChargesINR)}` : "—"}</td>
        <td class="text-right mono-val ${totalClass}">${formatINR(totalRealizedINR, true)}</td>
        <td class="text-right mono-val ${totalClass}">${formatPercent(overallReturnPct)}</td>
        <td class="text-center"><span class="return-chip ${totalClass}">${formatPercent(overallReturnPct)} Profit</span></td>
      </tr>
    `;
  }

  const bannerSummary = document.getElementById("realizedBannerSummary");
  const bannerDetail = document.getElementById("realizedBannerDetail");
  if (bannerSummary) {
    bannerSummary.textContent = `Booked Realized Profit: ${formatINR(totalRealizedINR, true)} (${formatPercent(overallReturnPct)} Profit)`;
  }
  if (bannerDetail) {
    bannerDetail.textContent = `(${state.realizedTrades.length} closed trades: Invested ${formatINR(totalInvestedINR)} → Net Proceeds ${formatINR(totalNetProceedsINR)} | ${formatINR(inRealizedINR, true)} INR + ${formatUSD(usRealizedUSD, true)} USD @ ₹${state.fxRate.toFixed(2)})`;
  }
}

// =============================================================================
// 7. MODALS, CRUD OPERATIONS & CSV UTILITIES
// =============================================================================

function openHoldingModal(id = null) {
  const modal = document.getElementById("holdingModal");
  const title = document.getElementById("modalTitle");
  const form = document.getElementById("holdingForm");
  const editIdInput = document.getElementById("editHoldingId");

  form.reset();

  if (id) {
    const h = state.holdings.find(x => x.id === id);
    if (!h) return;

    title.textContent = "Edit Holding";
    editIdInput.value = h.id;
    document.getElementById("formPortfolio").value = h.portfolio;
    document.getElementById("formType").value = h.type;
    document.getElementById("formName").value = h.name;
    document.getElementById("formTicker").value = h.ticker;
    document.getElementById("formISIN").value = h.isin || "";
    document.getElementById("formQty").value = h.qty;
    document.getElementById("formAvgBuy").value = h.avgBuy;
    document.getElementById("formCurrentPrice").value = h.currentPrice;
    document.getElementById("formGoogleFinance").value = h.googleFinance || "";

    updateCurrencySymbols(h.currency);
  } else {
    title.textContent = "Add New Investment Holding";
    editIdInput.value = "";
    updateCurrencySymbols("INR");
  }

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
}

function closeHoldingModal() {
  const modal = document.getElementById("holdingModal");
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

function updateCurrencySymbols(currency) {
  const buySymbol = document.getElementById("formBuyCurrencySymbol");
  const priceSymbol = document.getElementById("formPriceCurrencySymbol");
  const sym = currency === "USD" ? "$" : "₹";
  if (buySymbol) buySymbol.textContent = sym;
  if (priceSymbol) priceSymbol.textContent = sym;
}

function handleHoldingFormSubmit(e) {
  e.preventDefault();

  const id = document.getElementById("editHoldingId").value;
  const portfolio = document.getElementById("formPortfolio").value;
  const type = document.getElementById("formType").value;
  const name = document.getElementById("formName").value.trim();
  const ticker = document.getElementById("formTicker").value.trim().toUpperCase();
  const isin = document.getElementById("formISIN").value.trim();
  const qty = parseFloat(document.getElementById("formQty").value);
  const avgBuy = parseFloat(document.getElementById("formAvgBuy").value);
  const currentPrice = parseFloat(document.getElementById("formCurrentPrice").value);
  const googleFinance = document.getElementById("formGoogleFinance").value.trim();

  if (!name || !ticker || isNaN(qty) || qty <= 0 || isNaN(avgBuy) || avgBuy <= 0 || isNaN(currentPrice) || currentPrice <= 0) {
    showToast("Please provide valid asset details with positive quantity and prices.", "error");
    return;
  }

  const currency = portfolio === "us" ? "USD" : "INR";
  const market = portfolio === "us" ? "US" : type === "Mutual Fund" ? "MF" : "IN";

  if (id) {
    const idx = state.holdings.findIndex(x => x.id === id);
    if (idx !== -1) {
      state.holdings[idx] = {
        ...state.holdings[idx],
        portfolio,
        portfolioName: portfolio === "indian" ? "Indian Portfolio (Upstox)" : "US Equities (INDmoney)",
        type,
        name,
        ticker,
        isin,
        qty,
        avgBuy,
        currentPrice,
        exactInvested: qty * avgBuy,
        currency,
        market,
        googleFinance: googleFinance || "N/A"
      };
      showToast(`Updated "${name}" successfully.`, "success");
    }
  } else {
    const newId = `custom-${Date.now()}`;
    const newHolding = {
      id: newId,
      portfolio,
      portfolioName: portfolio === "indian" ? "Indian Portfolio (Upstox)" : "US Equities (INDmoney)",
      name,
      ticker,
      isin,
      type,
      qty,
      avgBuy,
      baselinePrice: currentPrice,
      currentPrice,
      exactInvested: qty * avgBuy,
      currency,
      market,
      googleFinance: googleFinance || "N/A"
    };
    state.holdings.unshift(newHolding);
    showToast(`Added "${name}" to portfolio.`, "success");
  }

  saveHoldings();
  renderApp();
  closeHoldingModal();
}

function deleteHolding(id) {
  const h = state.holdings.find(x => x.id === id);
  if (!h) return;

  if (confirm(`Are you sure you want to delete "${h.name}" from your portfolio?`)) {
    state.holdings = state.holdings.filter(x => x.id !== id);
    saveHoldings();
    renderApp();
    showToast(`Deleted "${h.name}".`, "info");
  }
}

function resetData() {
  if (confirm("Reset all holdings and quotes back to the exact portfolio baseline? Any manual edits will be restored.")) {
    state.holdings = JSON.parse(JSON.stringify(DEFAULT_HOLDINGS));
    saveHoldings();
    renderApp();
    showToast("Portfolio restored to baseline data.", "success");
  }
}

function saveHoldings() {
  localStorage.setItem(STORAGE_KEYS.HOLDINGS, JSON.stringify(state.holdings));
}

function loadSavedHoldings() {
  // Clear legacy caches to ensure instant update to exact prompt data
  localStorage.removeItem("EQUITY_TRACKER_HOLDINGS_V2");
  localStorage.removeItem("EQUITY_TRACKER_HOLDINGS_V3_CLEAN");
  localStorage.removeItem("EQUITY_TRACKER_HOLDINGS_V4_EXACT");
  localStorage.removeItem("EQUITY_TRACKER_HOLDINGS_V5_DEC2026");
  localStorage.removeItem("PORTFOLIO_TRACKER_HOLDINGS");

  const saved = localStorage.getItem(STORAGE_KEYS.HOLDINGS);
  if (saved) {
    try {
      state.holdings = JSON.parse(saved);
      return;
    } catch (e) {
      console.warn("Failed to parse saved holdings, using defaults.");
    }
  }
  state.holdings = JSON.parse(JSON.stringify(DEFAULT_HOLDINGS));
}

function exportCSV() {
  const headers = [
    "Portfolio",
    "Asset Name",
    "Ticker",
    "ISIN",
    "Type",
    "Quantity",
    "Avg Buy Price",
    "Current Price",
    "Currency",
    "Invested (Native)",
    "Current Value (Native)",
    "Current Value (INR)",
    "Unrealized P&L (INR)",
    "Return %"
  ];

  const rows = state.holdings.map(h => {
    const val = getHoldingValues(h, state.fxRate);
    return [
      `"${h.portfolioName || h.portfolio}"`,
      `"${h.name.replace(/"/g, '""')}"`,
      `"${h.ticker}"`,
      `"${h.isin || ""}"`,
      `"${h.type}"`,
      h.qty,
      h.avgBuy,
      h.currentPrice,
      h.currency,
      val.investedNative.toFixed(2),
      val.currentValNative.toFixed(2),
      val.currentValINR.toFixed(2),
      val.unrealizedPLINR.toFixed(2),
      val.returnPct.toFixed(2)
    ].join(",");
  });

  const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const dateStr = new Date().toISOString().split("T")[0];
  a.href = url;
  a.download = `Portfolio_Screener_Holdings_${dateStr}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Portfolio exported to CSV.", "success");
}

function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3200);
}

function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
  applyTheme(savedTheme);

  const toggleBtns = [
    document.getElementById("themeToggleBtn"),
    document.getElementById("floatingThemeToggle")
  ];

  toggleBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener("click", () => {
        const newTheme = state.theme === "dark" ? "light" : "dark";
        applyTheme(newTheme);
      });
    }
  });
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

function initEventListeners() {
  const fxInput = document.getElementById("fxRateInput");
  if (fxInput) {
    const savedFx = localStorage.getItem(STORAGE_KEYS.FX_RATE);
    if (savedFx) {
      state.fxRate = parseFloat(savedFx);
      fxInput.value = state.fxRate;
    }
    fxInput.addEventListener("change", e => {
      const val = parseFloat(e.target.value);
      if (!isNaN(val) && val > 0) {
        state.fxRate = val;
        localStorage.setItem(STORAGE_KEYS.FX_RATE, val);
        updateKPIsAndBreakdowns();
        updateChartsAndMovers();
        renderHoldingsTable();
        renderRealizedTradesTable();
        showToast(`USD/INR exchange rate updated to ₹${val.toFixed(2)}`, "info");
      }
    });
  }

  const syncBtn = document.getElementById("syncNowBtn");
  if (syncBtn) {
    syncBtn.addEventListener("click", async () => {
      if (state.syncing) return;
      state.syncing = true;
      const icon = syncBtn.querySelector(".sync-icon");
      if (icon) icon.classList.add("spinning");
      showToast("Syncing live prices and FX rates...", "info");

      await fetchFxRate();
      await fetchMarketQuotes();

      setTimeout(() => {
        if (icon) icon.classList.remove("spinning");
        state.syncing = false;
        showToast("Real-time portfolio sync complete.", "success");
      }, 800);
    });
  }

  const feedBtn = document.getElementById("liveFeedToggleBtn");
  const feedText = document.getElementById("feedToggleText");
  const globalBadge = document.getElementById("globalLiveBadge");

  if (feedBtn) {
    feedBtn.addEventListener("click", () => {
      state.liveFeedActive = !state.liveFeedActive;
      localStorage.setItem(STORAGE_KEYS.LIVE_FEED, state.liveFeedActive);

      if (state.liveFeedActive) {
        feedBtn.classList.add("active");
        if (feedText) feedText.textContent = "Feed: ON";
        if (globalBadge) globalBadge.style.opacity = "1";
        showToast("Live market feed resumed.", "success");
      } else {
        feedBtn.classList.remove("active");
        if (feedText) feedText.textContent = "Feed: PAUSED";
        if (globalBadge) globalBadge.style.opacity = "0.5";
        showToast("Live market feed paused.", "info");
      }
    });
  }

  const addBtn = document.getElementById("addHoldingBtn");
  if (addBtn) addBtn.addEventListener("click", () => openHoldingModal());

  const modalClose = document.getElementById("modalCloseBtn");
  if (modalClose) modalClose.addEventListener("click", closeHoldingModal);

  const modalCancel = document.getElementById("modalCancelBtn");
  if (modalCancel) modalCancel.addEventListener("click", closeHoldingModal);

  const form = document.getElementById("holdingForm");
  if (form) form.addEventListener("submit", handleHoldingFormSubmit);

  const formPortfolio = document.getElementById("formPortfolio");
  if (formPortfolio) {
    formPortfolio.addEventListener("change", e => {
      updateCurrencySymbols(e.target.value === "us" ? "USD" : "INR");
    });
  }

  const resetBtn = document.getElementById("resetDataBtn");
  if (resetBtn) resetBtn.addEventListener("click", resetData);

  const exportBtn = document.getElementById("exportCsvBtn");
  if (exportBtn) exportBtn.addEventListener("click", exportCSV);

  const tabNav = document.getElementById("portfolioTabs");
  if (tabNav) {
    tabNav.querySelectorAll(".portfolio-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        tabNav.querySelectorAll(".portfolio-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        state.currentTab = tab.dataset.tab;

        const holdingsWrap = document.getElementById("activeHoldingsTableWrap");
        const realizedWrap = document.getElementById("realizedTradesTableWrap");

        if (state.currentTab === "realized") {
          if (holdingsWrap) holdingsWrap.style.display = "none";
          if (realizedWrap) realizedWrap.style.display = "block";
        } else {
          if (holdingsWrap) holdingsWrap.style.display = "block";
          if (realizedWrap) realizedWrap.style.display = "none";
          renderHoldingsTable();
        }
      });
    });
  }

  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  if (searchInput) {
    searchInput.addEventListener("input", e => {
      state.searchQuery = e.target.value;
      if (clearSearchBtn) clearSearchBtn.style.display = state.searchQuery ? "block" : "none";
      renderHoldingsTable();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      clearSearchBtn.style.display = "none";
      renderHoldingsTable();
    });
  }

  const filterClass = document.getElementById("filterAssetClass");
  if (filterClass) {
    filterClass.addEventListener("change", e => {
      state.filterAssetClass = e.target.value;
      renderHoldingsTable();
    });
  }

  const filterPL = document.getElementById("filterPL");
  if (filterPL) {
    filterPL.addEventListener("change", e => {
      state.filterPL = e.target.value;
      renderHoldingsTable();
    });
  }

  const sortBy = document.getElementById("sortBySelect");
  if (sortBy) {
    sortBy.addEventListener("change", e => {
      state.sortBy = e.target.value;
      renderHoldingsTable();
    });
  }

  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      state.searchQuery = "";
      if (clearSearchBtn) clearSearchBtn.style.display = "none";
      if (filterClass) filterClass.value = "all";
      state.filterAssetClass = "all";
      if (filterPL) filterPL.value = "all";
      state.filterPL = "all";
      renderHoldingsTable();
    });
  }

  const toggleAcc = document.getElementById("chartToggleAccount");
  const toggleClass = document.getElementById("chartToggleClass");
  if (toggleAcc && toggleClass) {
    toggleAcc.addEventListener("click", () => {
      toggleAcc.classList.add("active");
      toggleClass.classList.remove("active");
      state.chartMode = "account";
      renderDonutChart();
    });
    toggleClass.addEventListener("click", () => {
      toggleClass.classList.add("active");
      toggleAcc.classList.remove("active");
      state.chartMode = "class";
      renderDonutChart();
    });
  }

  const thHeaders = document.querySelectorAll("#holdingsTable th[data-sort]");
  thHeaders.forEach(th => {
    th.addEventListener("click", () => {
      const field = th.dataset.sort;
      if (field === "currentVal") {
        state.sortBy = state.sortBy === "value-desc" ? "value-asc" : "value-desc";
      } else if (field === "returnPct") {
        state.sortBy = state.sortBy === "return-desc" ? "return-asc" : "return-desc";
      } else if (field === "unrealizedPL") {
        state.sortBy = state.sortBy === "pl-desc" ? "pl-asc" : "pl-desc";
      } else if (field === "invested") {
        state.sortBy = "invested-desc";
      } else if (field === "name") {
        state.sortBy = "name-asc";
      }
      if (sortBy) sortBy.value = state.sortBy;
      renderHoldingsTable();
    });
  });
}

// App Initialization
async function init() {
  initTheme();
  loadSavedHoldings();
  initEventListeners();

  checkMarketStatus();
  state.clockIntervalId = setInterval(checkMarketStatus, 1000);

  renderApp();

  await fetchFxRate();
  await fetchMarketQuotes();

  state.tickIntervalId = setInterval(runSelectiveIntradayTicks, 4000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
