/**
 * Complete Verification Test Suite for Dec 30, 2026 Portfolio Update
 */

const http = require('http');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const vm = require('vm');

async function runTestSuite() {
  console.log('=== STARTING PORTFOLIO SCREENER COMPREHENSIVE TEST SUITE ===\n');

  // 1. Verify quotes.json
  console.log('Test 1: Validating quotes.json schema and content...');
  const quotesRaw = fs.readFileSync(path.join(__dirname, '..', 'quotes.json'), 'utf8');
  const quotesData = JSON.parse(quotesRaw);
  if (!quotesData.fx || !quotesData.fx.USD_INR) throw new Error('Missing FX data in quotes.json');
  if (!quotesData.quotes || Object.keys(quotesData.quotes).length !== 21) {
    throw new Error(`Expected 21 quotes in quotes.json, got ${Object.keys(quotesData.quotes || {}).length}`);
  }
  for (const closed of ['SOXL', 'BRK-B', 'MA', 'KKR']) {
    if (quotesData.quotes[closed]) throw new Error(`${closed} should be removed from quotes.json`);
  }
  for (const added of ['GEV', 'AMAT', 'NFLX', 'KLAC', 'ADSK', 'BURL']) {
    if (!quotesData.quotes[added]) throw new Error(`${added} must be present in quotes.json`);
  }
  if (quotesData.quotes['SETFNIF50.NS']) throw new Error('Stale SETFNIF50.NS should be replaced with SBINIFTY50.NS');
  if (!quotesData.quotes['SBINIFTY50.NS']) throw new Error('SBINIFTY50.NS must be present in quotes.json');
  console.log(`✓ quotes.json valid with 21 active quotes, USD/INR = ₹${quotesData.fx.USD_INR}`);

  // 2. Verify DEFAULT_HOLDINGS and REALIZED_TRADES by evaluating definitions in app.js
  console.log('\nTest 2: Verifying exact math for Indian and US portfolios...');
  const appJs = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
  const dataSection = appJs.split('// 2. STATE MANAGEMENT')[0];
  const sandbox = {};
  vm.runInNewContext(`${dataSection}\nthis.DEFAULT_HOLDINGS = DEFAULT_HOLDINGS;\nthis.REALIZED_TRADES = REALIZED_TRADES;`, sandbox);

  const holdings = sandbox.DEFAULT_HOLDINGS;
  const realized = sandbox.REALIZED_TRADES;

  const indianHoldings = holdings.filter(h => h.portfolio === 'indian');
  const usHoldings = holdings.filter(h => h.portfolio === 'us');

  if (indianHoldings.length !== 9) throw new Error(`Expected 9 Indian holdings, got ${indianHoldings.length}`);
  if (usHoldings.length !== 12) throw new Error(`Expected 12 US holdings, got ${usHoldings.length}`);

  const expectedUsTickers = ['GOOG', 'NVDA', 'AMZN', 'AVGO', 'GEV', 'AMAT', 'UBER', 'AXON', 'NFLX', 'KLAC', 'ADSK', 'BURL'];
  for (const t of expectedUsTickers) {
    if (!usHoldings.some(h => h.ticker === t)) throw new Error(`Missing expected US holding: ${t}`);
  }
  for (const closed of ['SOXL', 'BRK-B', 'MA', 'KKR']) {
    if (usHoldings.some(h => h.ticker === closed)) throw new Error(`${closed} should not be in active US holdings`);
  }

  const indianInvested = indianHoldings.reduce((s, h) => s + h.exactInvested, 0);
  const usInvestedUSD = usHoldings.reduce((s, h) => s + h.exactInvested, 0);

  if (Math.abs(indianInvested - 42087.31) > 0.01) {
    throw new Error(`Indian invested mismatch: ${indianInvested.toFixed(2)}`);
  }
  if (Math.abs(usInvestedUSD - 1374.45) > 0.01) {
    throw new Error(`US invested mismatch: ${usInvestedUSD.toFixed(2)} (expected 1374.45)`);
  }

  if (realized.length !== 5) throw new Error(`Expected 5 realized trades, got ${realized.length}`);
  const usRealizedUSD = realized.filter(r => r.currency === 'USD').reduce((s, r) => s + r.realizedPL, 0);
  if (Math.abs(usRealizedUSD - 72.04) > 0.01) {
    throw new Error(`US realized USD mismatch: ${usRealizedUSD.toFixed(2)} (expected 72.04)`);
  }

  console.log(`✓ Indian Portfolio: 9 holdings, Invested ₹${indianInvested.toFixed(2)}`);
  console.log(`✓ US Portfolio: 12 holdings (${expectedUsTickers.join(', ')}), Active Invested $${usInvestedUSD.toFixed(2)}`);
  console.log(`✓ Realized Trades: 5 positions (Jio Platforms +₹2,964.00 INR, US closed trades +$${usRealizedUSD.toFixed(2)} USD)`);

  // 3. Verify scripts/update-quotes.js
  console.log('\nTest 3: Validating scripts/update-quotes.js reference list...');
  const updaterJs = fs.readFileSync(path.join(__dirname, '..', 'scripts', 'update-quotes.js'), 'utf8');
  for (const closed of ["'SOXL'", "'BRK-B'", "'MA'", "'KKR'"]) {
    if (updaterJs.includes(closed)) throw new Error(`${closed} must be removed from scripts/update-quotes.js`);
  }
  for (const added of ["'GEV'", "'AMAT'", "'NFLX'", "'KLAC'", "'ADSK'", "'BURL'"]) {
    if (!updaterJs.includes(added)) throw new Error(`${added} must be in scripts/update-quotes.js`);
  }
  console.log('✓ scripts/update-quotes.js updated cleanly.');

  // 4. Test Local Daemon Server Endpoints on isolated port 3099
  console.log('\nTest 4: Starting server.js on port 3099 and querying API endpoints...');
  const serverProc = spawn('node', [path.join(__dirname, '..', 'server.js')], {
    stdio: 'ignore',
    env: { ...process.env, PORT: '3099' }
  });
  await new Promise(r => setTimeout(r, 1200));

  try {
    const marketStatus = await fetchJson('http://localhost:3099/api/market-status');
    if (!marketStatus.ist || !marketStatus.est) throw new Error('Invalid /api/market-status response');
    console.log(`✓ /api/market-status returned valid timings: IST ${marketStatus.ist.time}, EST ${marketStatus.est.time}`);

    const fx = await fetchJson('http://localhost:3099/api/fx');
    if (!fx.USD_INR || fx.USD_INR <= 0) throw new Error('Invalid /api/fx response');
    console.log(`✓ /api/fx returned USD/INR rate: ₹${fx.USD_INR}`);

    const quotesRes = await fetchJson('http://localhost:3099/api/quotes');
    if (!quotesRes.quotes || Object.keys(quotesRes.quotes).length !== 21) throw new Error('Invalid /api/quotes response');
    console.log(`✓ /api/quotes returned ${Object.keys(quotesRes.quotes).length} quotes`);

    const htmlRes = await fetchText('http://localhost:3099/');
    if (!htmlRes.includes('PORTFOLIO SCREENER')) throw new Error('Static index.html did not load properly');
    console.log('✓ Static file serving verified for index.html');
  } finally {
    serverProc.kill();
  }

  console.log('\n======================================================');
  console.log(' ALL 4 TEST PHASES PASSED WITH ZERO ERRORS!           ');
  console.log('======================================================\n');
}

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

function fetchText(url) {
  return new Promise((resolve, reject) => {
    http.get(url, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

runTestSuite().catch(err => {
  console.error('Test suite failed:', err);
  process.exit(1);
});
