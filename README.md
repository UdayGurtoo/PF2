# Portfolio Screener & Live Equity Tracker

A production-ready, ultra-responsive **Portfolio Screener & Live Equity Tracker** web application designed to run entirely client-side on **GitHub Pages** (static HTML5, CSS3, vanilla JavaScript with zero heavy external UI frameworks like React or Vue), accompanied by an optional lightweight Node.js daemon server (`server.js`) for local environments.

---

## 🚀 Live Demo & Zero-Config GitHub Pages Deployment

The application runs directly in any modern browser without a build step or server dependency:
- Open `index.html` directly in your browser.
- Host seamlessly on **GitHub Pages**: automatically deploys from the `gh-pages` branch or the root of `main`.

---

## 🎨 UI & Design System

- **Neutral Dark Palette (Default)**:
  - Background: `#0c0d0e`
  - Surface: `#17181a`
  - Elevated Surface: `#202226`
  - Borders: `#2c2e33`
  - Primary Green: `#10b981` (Profit / Gains)
  - Loss Red: `#f87171` (Losses / Drawdowns)
  - **No default saturated blue tints or blue cards**; built with refined dark slate/charcoal tones.
- **Crisp Neutral Light Mode**:
  - Background: `#f8f9fa`
  - Surface: `#ffffff`
  - Border: `#e2e4e8`
  - Primary text: `#111827`
- **Theme Persistence**:
  - Night/Day toggle in top header and floating quick-toggle button in the bottom corner. Saved in `localStorage`.
- **Top Header Bar**:
  - Brand logo with a pulsating green **LIVE** badge.
  - Auto-synced live USD/INR exchange rate pill with editable input.
  - Manual **Sync Real-Time** button with spin animation.
  - **Live Feed: ON/PAUSED** toggle button.
  - **+ Add Holding**, **Export CSV**, and **Reset Data** utilities.
- **Market Status & Hours Strip**:
  - 🇮🇳 **NSE/BSE (India)**: Live badge showing Open (09:15–15:30 IST) / Closed & Frozen, with IST clock.
  - 🇺🇸 **NYSE/NASDAQ (US)**: Live badge showing Open (09:30–16:00 EST) / Closed & Frozen, with EST clock.
  - 📊 **Mutual Funds**: Daily 8:00 AM IST NAV status badge.
  - ✓ **Google Finance**: End-of-Day (EOD) verified closing prices badge (<1% discrepancy check).
- **Consolidated KPI Grid**:
  - Total Current Value (INR)
  - Total Unrealized P&L (₹ & %)
  - Total Realized Profits (+₹12,672.28 from 5 closed positions)
  - Net Overall Return (Unrealized + Realized)
- **Asset Class Performance Breakdown**:
  - 4 dynamic breakdown cards:
    1. Indian Stocks & ETFs
    2. Mutual Funds & Gold
    3. US Equities (valued in USD, converted live to INR)
    4. Consolidated Total
  - Each card details: Current Value, Invested Capital, Unrealized P&L, Realized P&L, and Net Overall Return.
- **Charts & Movers Section**:
  - Interactive SVG Donut Chart with toggle switch: **By Account** vs **By Asset Class**, interactive legend, and hover inspection.
  - Top Gainers & Laggards lists displaying the best and worst performers by percentage return.
- **Screener Table & Filter Bar**:
  - Account tab navigation: `[All Holdings]`, `[Indian Primary]`, `[Indian Secondary]`, `[US Equities]`, `[Realized Trades]`.
  - Search bar: filter by Asset Name, Ticker, or ISIN.
  - Dropdown filters: Asset Class (Equity, ETF, Mutual Fund, Gold) and P&L status (Profit, Loss, Big Movers ±15%).
  - Multi-column sorting: Current Value, Return %, Unrealized P&L, Invested, Name A-Z.
  - Real-time green/red flash animations on price ticks.
  - Add / Edit holding modal with validation.
  - CSV export utility.

---

## 📊 Baseline Holdings & Portfolios Included

### Portfolio 1: Indian Primary (Upstox `7MALEK` — Urvashi Gurtoo)
*(FIFO cost basis adjusted for HDFC Bank 1:1 bonus and Kotak Mahindra Bank 5:1 stock split; 26 holdings)*

### Portfolio 2: Indian Secondary (Upstox `7UAQA9` — Veena Koul)
*(FIFO cost basis adjusted for Kotak Mahindra Bank 5:1 stock split; 18 holdings)*

### Portfolio 3: US Equities (INDmoney Global `258461814`)
*(Valued in USD, converted live to INR; 15 holdings)*

### Closed / Realized Trades
- **Total Realized Profit**: **+₹12,672.28** across 5 closed trades (HDFC Bank, IDFC First Bank, Jio Financial, Motilal Oswal S&P 500 Index Fund).

---

## ⚙️ Market Hours Gating & Freezing Rules

1. **Indian Equities & ETFs**:
   - Active only **Mon–Fri 09:15 AM – 03:30 PM IST**.
   - At 03:30 PM IST, Indian asset values freeze immediately.
2. **US Equities**:
   - Active only **Mon–Fri 09:30 AM – 04:00 PM EST**.
   - At 04:00 PM EST, US asset values freeze immediately.
3. **Selective Intraday Ticks**:
   - When the live tick engine runs, only assets belonging to an actively open market move. Closed market assets remain completely frozen.
4. **Mutual Funds**:
   - Strictly never tick or fluctuate intraday.
   - Updated once daily at 8:00 AM IST from official AMFI NAV master file (`https://www.amfiindia.com/spages/NAVAll.txt`).
5. **Quote Safety Guard**:
   - Quotes where `price / avgBuy > 3.0` or `price / avgBuy < 0.25` are rejected to prevent scale corruptions or stock-split data anomalies.
6. **1-Hour Post-Close Check & Google Finance Verification**:
   - At 04:30 PM IST (Indian close + 1h) and 05:00 PM EST (US close + 1h), quotes are verified against Google Finance. Discrepancies within 1% are reconciled.

---

## 💻 Local Node.js Daemon Server (`server.js`)

You can run the application with the included lightweight Node.js daemon server (zero external npm dependencies):

```bash
# Start local server
npm start
# or
node server.js
```

### Server Endpoints:
- `GET /`: Serves the static web app
- `GET /api/market-status`: Returns live IST/EST market clocks, open/closed booleans, and scheduled events
- `GET /api/fx`: Returns live USD/INR exchange rate
- `GET /api/quotes`: Returns quotes snapshot from `quotes.json`
- `POST /api/sync`: Manually triggers on-demand sync

---

## 🤖 Automated CI/CD (`.github/workflows/deploy.yml`)

The GitHub Actions workflow runs on scheduled crons:
- `*/15 4-9 * * 1-5`: Sync Indian market every 15 min during NSE hours.
- `0 11 * * 1-5`: Indian 4:30 PM IST 1-hr post-close final check & Google Finance verification.
- `*/15 14-20 * * 1-5`: Sync US market every 15 min during US hours.
- `0 22 * * 1-5`: US 5:00 PM EST 1-hr post-close final check & Google Finance verification.
- `30 2 * * 2-6`: Mutual Funds daily 8:00 AM IST NAV update.

Automatically commits updated `quotes.json` and publishes to GitHub Pages.

---

## 🛠 Manual Quote Sync Script

To fetch the latest live quotes from Yahoo Finance, AMFI, and Open Exchange Rates locally:

```bash
npm run sync
# or
node scripts/update-quotes.js
```
