/**
 * Portfolio Screener & Live Equity Tracker - Local Daemon Server
 * Zero External Dependencies (Node.js standard libraries: http, fs, path, url)
 * Port: 3000
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;
const QUOTES_FILE = path.join(__dirname, 'quotes.json');

// MIME types for static assets
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

// Helper to set CORS headers
function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

// Calculate Indian & US Market Hours and Status
function getMarketStatus() {
  const now = new Date();

  // IST (India)
  const istFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false
  });
  const istParts = istFormatter.formatToParts(now).reduce((acc, p) => { acc[p.type] = p.value; return acc; }, {});
  const istWeekday = istParts.weekday;
  const istH = parseInt(istParts.hour, 10);
  const istM = parseInt(istParts.minute, 10);
  const istTotalM = istH * 60 + istM;

  const isIstWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(istWeekday);
  const isIndianOpen = isIstWeekday && istTotalM >= 9 * 60 + 15 && istTotalM < 15 * 60 + 30;

  // EST (US)
  const estFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false
  });
  const estParts = estFormatter.formatToParts(now).reduce((acc, p) => { acc[p.type] = p.value; return acc; }, {});
  const estWeekday = estParts.weekday;
  const estH = parseInt(estParts.hour, 10);
  const estM = parseInt(estParts.minute, 10);
  const estTotalM = estH * 60 + estM;

  const isEstWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(estWeekday);
  const isUSOpen = isEstWeekday && estTotalM >= 9 * 60 + 30 && estTotalM < 16 * 60;

  // Next scheduled events
  const nextEvents = [];
  if (!isIndianOpen) {
    nextEvents.push('NSE/BSE opens next trading day at 09:15 IST');
  } else {
    nextEvents.push('NSE/BSE closes at 15:30 IST');
  }

  if (!isUSOpen) {
    nextEvents.push('NYSE/NASDAQ opens next trading day at 09:30 EST');
  } else {
    nextEvents.push('NYSE/NASDAQ closes at 16:00 EST');
  }

  nextEvents.push('Daily AMFI NAV update at 08:00 AM IST');
  nextEvents.push('Google Finance EOD cross-check verification 1-hr post close');

  return {
    timestamp: now.toISOString(),
    ist: {
      time: `${String(istH).padStart(2, '0')}:${String(istM).padStart(2, '0')}:${String(istParts.second).padStart(2, '0')}`,
      day: istWeekday,
      isOpen: isIndianOpen,
      tradingHours: '09:15 - 15:30 IST (Mon-Fri)',
      eodVerificationTime: '16:30 IST'
    },
    est: {
      time: `${String(estH).padStart(2, '0')}:${String(estM).padStart(2, '0')}:${String(estParts.second).padStart(2, '0')}`,
      day: estWeekday,
      isOpen: isUSOpen,
      tradingHours: '09:30 - 16:00 EST (Mon-Fri)',
      eodVerificationTime: '17:00 EST'
    },
    mutualFunds: {
      updateCadence: 'Daily 08:00 AM IST',
      intradayTicks: false,
      status: 'Frozen Intraday'
    },
    verificationGuard: {
      scaleTolerance: '0.25x - 3.0x',
      eodMaxDiscrepancy: '1.0%'
    },
    nextEvents
  };
}

// Fetch live FX
async function getLiveFx() {
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD');
    if (response.ok) {
      const data = await response.json();
      if (data && data.rates && data.rates.INR) {
        return {
          USD_INR: parseFloat(data.rates.INR.toFixed(2)),
          timestamp: new Date().toISOString(),
          provider: 'open.er-api.com'
        };
      }
    }
  } catch (err) {
    console.error('FX fetch error:', err.message);
  }

  // Fallback to quotes.json cached FX
  try {
    if (fs.existsSync(QUOTES_FILE)) {
      const quotesData = JSON.parse(fs.readFileSync(QUOTES_FILE, 'utf8'));
      if (quotesData.fx && quotesData.fx.USD_INR) {
        return {
          USD_INR: quotesData.fx.USD_INR,
          timestamp: quotesData.fx.lastUpdated || new Date().toISOString(),
          provider: 'cached-quotes-json'
        };
      }
    }
  } catch (e) {}

  return { USD_INR: 86.42, timestamp: new Date().toISOString(), provider: 'default-baseline' };
}

// Read quotes.json
function getQuotesData() {
  if (fs.existsSync(QUOTES_FILE)) {
    try {
      const raw = fs.readFileSync(QUOTES_FILE, 'utf8');
      return JSON.parse(raw);
    } catch (e) {
      console.error('Failed reading quotes.json:', e);
    }
  }
  return { updatedAt: new Date().toISOString(), quotes: {} };
}

// Create HTTP Server
const server = http.createServer(async (req, res) => {
  setCorsHeaders(res);

  // Handle OPTIONS for CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // 1. API: Market Status
  if (pathname === '/api/market-status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(getMarketStatus(), null, 2));
    return;
  }

  // 2. API: Live FX Rate
  if (pathname === '/api/fx') {
    const fx = await getLiveFx();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(fx, null, 2));
    return;
  }

  // 3. API: Quotes Snapshot
  if (pathname === '/api/quotes') {
    const quotes = getQuotesData();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(quotes, null, 2));
    return;
  }

  // 4. API: Trigger Sync On Demand
  if (pathname === '/api/sync' && (req.method === 'POST' || req.method === 'GET')) {
    try {
      const fx = await getLiveFx();
      const quotes = getQuotesData();
      if (!quotes.fx) quotes.fx = {};
      quotes.fx.USD_INR = fx.USD_INR;
      quotes.fx.lastUpdated = new Date().toISOString();
      quotes.updatedAt = new Date().toISOString();
      fs.writeFileSync(QUOTES_FILE, JSON.stringify(quotes, null, 2), 'utf8');

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, message: 'Sync complete', fx, updatedAt: quotes.updatedAt }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
    return;
  }

  // 5. Static File Server
  let filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);

  // Prevent directory traversal
  const safePath = path.normalize(filePath);
  if (!safePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(safePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(safePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    const stream = fs.createReadStream(safePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` Portfolio Screener & Live Equity Tracker Daemon Server `);
  console.log(` Running on: http://localhost:${PORT}                 `);
  console.log(` Endpoints:                                           `);
  console.log(`   - http://localhost:${PORT}/api/market-status       `);
  console.log(`   - http://localhost:${PORT}/api/fx                  `);
  console.log(`   - http://localhost:${PORT}/api/quotes              `);
  console.log(`   - http://localhost:${PORT}/api/sync                `);
  console.log(` Static web application available at the root URL.   `);
  console.log(`=======================================================`);
});
