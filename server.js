const express = require('express');
const http = require('http');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const MIN_BET = 10;
const ADMIN_API_KEY = process.env.ADMIN_API_KEY || '';

// ============================================================
// PROVABLY FAIR HELPERS
// ============================================================
function sha256(str) {
  return crypto.createHash('sha256').update(String(str)).digest('hex');
}

// ============================================================
// FIREBASE ADMIN (for betx/cricket/exchange/matches & live sync)
// ============================================================
let rtdb = null;
let rtdbError = null;

function parseServiceAccount(raw) {
  if (!raw) return null;
  let parsed = typeof raw === 'string' ? JSON.parse(raw.trim()) : raw;
  if (typeof parsed === 'string') {
    parsed = JSON.parse(parsed);
  }
  if (parsed && typeof parsed.private_key === 'string') {
    parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
  }
  return parsed;
}

try {
  const admin = require('firebase-admin');
  const dbUrl = (
    process.env.FIREBASE_DATABASE_URL ||
    process.env.FIREBASE_DB_URL ||
    'https://betxp2p-default-rtdb.asia-southeast1.firebasedatabase.app'
  ).trim();

  const rawCred =
    process.env.FIREBASE_SERVICE_ACCOUNT ||
    process.env.FIREBASE_SERVICE_ACCOUNT_JSON ||
    '';

  let serviceAccount = null;
  if (rawCred) {
    serviceAccount = parseServiceAccount(rawCred);
  } else {
    const keyPath = path.join(__dirname, 'serviceAccountKey.json');
    if (fs.existsSync(keyPath)) {
      serviceAccount = parseServiceAccount(fs.readFileSync(keyPath, 'utf8'));
    }
  }

  if (!serviceAccount) {
    throw new Error('Missing FIREBASE_SERVICE_ACCOUNT / serviceAccountKey.json');
  }

  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: dbUrl
    });
  }

  rtdb = admin.database();
  console.log('[FirebaseAdmin] Connected to', dbUrl);
} catch (err) {
  rtdbError = err.message;
  console.error('[FirebaseAdmin] Init failed:', err.message);
}

// ============================================================
// CRICKET RSS + API SYNC (Merged cache + RTDB dedupe)
// ============================================================
const CRICKET_RSS_URL =
  process.env.CRICKET_RSS_URL || 'https://static.cricinfo.com/rss/livescores.xml';
const LIVE_POLL_MS = Math.max(15000, Number(process.env.LIVE_POLL_MS || 120000));
const CRICKET_API_KEY = (
  process.env.CRICKET_API_KEY ||
  process.env.CRIC_KEY ||
  ''
).trim();
const CRICKET_API_POLL_MS = Math.max(
  60000,
  Number(process.env.CRICKET_API_POLL_MS || 120000)
);

let cricketMatchesCache = [];
let lastCricketSyncAt = 0;
let lastCricketHash = '';

function decodeXml(str = '') {
  return String(str)
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function parseCricketRss(xml = '') {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)];
  return items.slice(0, 20).map((match, idx) => {
    const block = match[1];
    const title = decodeXml(
      (block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || `Match ${idx + 1}`
    );
    const desc = decodeXml(
      (block.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || ''
    );
    const pubDate = decodeXml(
      (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || 'Upcoming'
    );

    const teamsPart = title.split(/\s+-\s+|\s+v(?:s\.?)?\s+/i);
    const t1 = (teamsPart[0] || title).trim();
    const t2 = (teamsPart[1] || '').trim();
    const isLive = /live|innings|day \d|stumps|lunch|tea|drinks|opt to/i.test(
      `${title} ${desc}`
    );

    return {
      id: `rss_cr_${idx}`,
      live: isLive,
      suspended: false,
      timeText: isLive ? 'LIVE' : pubDate.slice(0, 16),
      series: 'Cricket Feed',
      t1,
      t2,
      b1: 1.9,
      draw: 0,
      b2: 1.95,
      s1: desc || '100',
      sd: '-',
      s2: '100'
    };
  });
}

function mergeCricketMatches(baseList = [], incomingList = []) {
  const map = new Map();
  for (const m of baseList) {
    if (m && m.id) map.set(String(m.id), m);
  }
  for (const m of incomingList) {
    if (m && m.id) map.set(String(m.id), m);
  }
  return Array.from(map.values()).slice(0, 20);
}

async function writeCricketToRtdb(matches) {
  if (!rtdb) return;
  const now = Date.now();
  await Promise.all([
    rtdb.ref('betx/cricket/exchange/matches').set(matches),
    rtdb.ref('betx/sports/live').set({
      locked: false,
      updatedAt: now,
      cricket: matches.map((m) => ({
        id: m.id,
        league: m.series,
        title: m.t2 ? `${m.t1} vs ${m.t2}` : m.t1,
        score: m.s1,
        clock: m.timeText,
        locked: Boolean(m.suspended),
        runners: [
          { id: 't1', name: m.t1, back: m.b1, lay: Number((m.b1 + 0.04).toFixed(2)) },
          ...(m.t2 ? [{ id: 't2', name: m.t2, back: m.b2, lay: Number((m.b2 + 0.04).toFixed(2)) }] : [])
        ]
      })),
      football: []
    })
  ]);
}

async function syncCricketFeedIfChanged(matches) {
  if (!Array.isArray(matches) || !matches.length) return;
  const hash = sha256(JSON.stringify(matches));
  cricketMatchesCache = matches;
  lastCricketSyncAt = Date.now();
  if (hash === lastCricketHash) return;
  lastCricketHash = hash;
  if (rtdb) {
    await writeCricketToRtdb(matches);
  }
}

async function syncFreeCricketFeed() {
  try {
    const res = await fetch(CRICKET_RSS_URL, {
      headers: { 'User-Agent': 'BetX-Sync/1.0' },
      signal: AbortSignal.timeout(10000)
    });
    if (!res.ok) {
      console.warn(`[CricketRSS] HTTP ${res.status}`);
      return;
    }
    const xml = await res.text();
    const parsed = parseCricketRss(xml);
    if (!parsed.length) return;

    const merged = mergeCricketMatches(cricketMatchesCache, parsed);
    await syncCricketFeedIfChanged(merged);
  } catch (err) {
    console.error('[CricketRSS] Error:', err.message);
  }
}

function mapCricketApiMatches(list = []) {
  return list.slice(0, 20).map((m, idx) => {
    const teams = Array.isArray(m.teams) ? m.teams : [];
    const scores = Array.isArray(m.score) ? m.score : [];
    const s1 = scores[0]
      ? `${scores[0].r ?? 0}/${scores[0].w ?? 0} (${scores[0].o ?? 0})`
      : (m.status || 'Upcoming');
    const s2 = scores[1]
      ? `${scores[1].r ?? 0}/${scores[1].w ?? 0} (${scores[1].o ?? 0})`
      : '-';

    return {
      id: String(m.id || `api_cr_${idx}`),
      live: Boolean(m.matchStarted && !m.matchEnded),
      suspended: false,
      timeText: m.matchEnded ? 'FINAL' : (m.matchStarted ? 'LIVE' : 'UPCOMING'),
      series: m.matchType ? String(m.matchType).toUpperCase() : 'Cricket API',
      t1: teams[0] || m.name || `Match ${idx + 1}`,
      t2: teams[1] || '',
      b1: 1.9,
      draw: 0,
      b2: 1.95,
      s1,
      sd: '-',
      s2
    };
  });
}

async function syncCricketDataApi() {
  if (!CRICKET_API_KEY) return;
  try {
    const url = `https://api.cricapi.com/v1/currentMatches?apikey=${encodeURIComponent(CRICKET_API_KEY)}&offset=0`;
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) {
      console.warn(`[CricketAPI] HTTP ${res.status}`);
      return;
    }
    const data = await res.json();
    const raw = Array.isArray(data.data) ? data.data : [];
    if (!raw.length) return;

    const mapped = mapCricketApiMatches(raw);
    const merged = mergeCricketMatches(cricketMatchesCache, mapped);
    await syncCricketFeedIfChanged(merged);
  } catch (err) {
    console.error('[CricketAPI] Error:', err.message);
  }
}

syncFreeCricketFeed();
const cricketLoop = setInterval(syncFreeCricketFeed, LIVE_POLL_MS);
setTimeout(syncCricketDataApi, 4000);
const cricketApiLoop = setInterval(syncCricketDataApi, CRICKET_API_POLL_MS);

// ============================================================
// GAME MATH & VALIDATION HELPERS
// ============================================================
function generateCrashPoint(serverSeed, clientSeed, nonce, rtpPct = 96) {
  const hash = sha256(`${serverSeed}:${clientSeed}:${nonce}`);
  const intVal = parseInt(hash.slice(0, 8), 16);
  if (intVal % 25 === 0) return 1.00;
  const raw = Math.floor((100 * 0xffffffff) / (0xffffffff - intVal)) / 100;
  const factor = Math.max(0.7, Math.min(0.99, Number(rtpPct || 96) / 100));
  return Math.max(1.01, Math.min(100.00, Number((raw * factor).toFixed(2))));
}

function calcMult(elapsedMs) {
  const sec = Math.max(0, elapsedMs / 1000);
  return Number(Math.pow(Math.E, 0.095 * sec).toFixed(2));
}

function validateAmountAndBalance(amountRaw, balanceRaw, minBet = MIN_BET, maxBet = 50000) {
  const amount = Number(amountRaw);
  const balance = Number(balanceRaw);
  if (!Number.isFinite(amount) || amount < minBet) {
    return { ok: false, message: `Minimum bet is ₹${minBet}.` };
  }
  if (!Number.isFinite(balance) || balance < amount) {
    return { ok: false, message: 'Insufficient balance.' };
  }
  return { ok: true, amount: Math.min(maxBet, Number(amount.toFixed(2))) };
}

// ============================================================
// 1. SHARED LIVE AVIATOR ENGINE (Single server clock)
// ============================================================
const aviator = {
  nonce: 1,
  roundId: '',
  phase: 'waiting',
  waitUntil: 0,
  flyStart: 0,
  crashAt: 1.00,
  crashTime: 0,
  crashedAt: 0,
  currentMult: 1.00,
  serverSeed: crypto.randomBytes(16).toString('hex'),
  history: [1.85, 3.40, 1.22, 6.15, 2.04, 1.47, 2.91],
  bets: new Map()
};

function formatLiveBetsForClient() {
  const colors = ['#64748b', '#0f766e', '#7c2d12', '#4338ca', '#9f1239', '#0369a1'];
  return Array.from(aviator.bets.values()).map((b, idx) => ({
    user: b.username || 'Player',
    color: colors[idx % colors.length],
    bet: Number(b.amount || 0),
    target: Number(b.mult || 1),
    cashed: Boolean(b.cashedOut),
    win: Number(b.payout || 0)
  }));
}

function publicAviatorState() {
  return {
    ok: true,
    roundId: aviator.roundId,
    aviatorRoundId: aviator.roundId,
    phase: aviator.phase,
    aviatorPhase: aviator.phase,
    mult: aviator.currentMult,
    multiplier: aviator.currentMult,
    waitUntil: aviator.waitUntil,
    flyStart: aviator.flyStart,
    commitHash: sha256(`${aviator.roundId}:${aviator.serverSeed}`),
    crashAt: aviator.phase === 'crashed' ? aviator.crashAt : null,
    serverSeed: aviator.phase === 'crashed' ? aviator.serverSeed : null,
    history: aviator.history.slice(0, 15),
    liveBets: formatLiveBetsForClient(),
    bets: Array.from(aviator.bets.values()),
    ts: Date.now()
  };
}

function startAviatorWaiting() {
  aviator.nonce += 1;
  aviator.roundId = 'rnd_' + Date.now();
  aviator.phase = 'waiting';
  aviator.currentMult = 1.00;
  aviator.waitUntil = Date.now() + 5500;
  aviator.serverSeed = crypto.randomBytes(16).toString('hex');
  aviator.crashAt = generateCrashPoint(aviator.serverSeed, 'betx-public-seed', aviator.nonce, 96);
  aviator.bets.clear();

  io.to('aviator').emit('aviator:state', publicAviatorState());
}

const aviatorLoop = setInterval(() => {
  const now = Date.now();

  if (aviator.phase === 'waiting') {
    if (now >= aviator.waitUntil) {
      aviator.phase = 'flying';
      aviator.flyStart = now;
      aviator.currentMult = 1.00;
      const flightSec = aviator.crashAt <= 1 ? 0.15 : Math.log(aviator.crashAt) / 0.095;
      aviator.crashTime = Math.floor(now + flightSec * 1000);
      io.to('aviator').emit('aviator:state', publicAviatorState());
    }
  } else if (aviator.phase === 'flying') {
    const m = calcMult(now - aviator.flyStart);
    if (now >= aviator.crashTime || m >= aviator.crashAt) {
      aviator.phase = 'crashed';
      aviator.currentMult = aviator.crashAt;
      aviator.crashedAt = now;
      aviator.history.unshift(aviator.crashAt);
      if (aviator.history.length > 25) aviator.history.pop();
      io.to('aviator').emit('aviator:crash', {
        roundId: aviator.roundId,
        crashAt: aviator.crashAt,
        serverSeed: aviator.serverSeed,
        commitHash: sha256(`${aviator.roundId}:${aviator.serverSeed}`),
        history: aviator.history.slice(0, 15),
        liveBets: formatLiveBetsForClient(),
        bets: Array.from(aviator.bets.values())
      });
    } else {
      aviator.currentMult = m;
      io.to('aviator').emit('aviator:tick', {
        roundId: aviator.roundId,
        phase: 'flying',
        mult: m,
        multiplier: m
      });
    }
  } else if (aviator.phase === 'crashed') {
    if (now - (aviator.crashedAt || now) >= 3200) {
      startAviatorWaiting();
    }
  }
}, 80);

startAviatorWaiting();

// ============================================================
// 2. SERVER-AUTHORITATIVE INSTANT GAMES (Dice & Mines)
// ============================================================
function rollDice(serverSeed, nonce) {
  const h = sha256(`${serverSeed}:dice:${nonce}`);
  const num = parseInt(h.slice(0, 8), 16) % 10000;
  return Number((num / 100).toFixed(2));
}

function generateMinesBoard(totalCells, minesCount, serverSeed, nonce) {
  const cells = Array.from({ length: totalCells }, (_, i) => i);
  const mines = [];
  let cursor = 0;
  while (mines.length < minesCount && cells.length > 0) {
    const h = sha256(`${serverSeed}:mines:${nonce}:${cursor++}`);
    const idx = parseInt(h.slice(0, 8), 16) % cells.length;
    mines.push(cells.splice(idx, 1)[0]);
  }
  return mines;
}

// ============================================================
// 3. WALLET IDEMPOTENCY + HTTP ROUND SEED & CASH-OUT LOCK
// ============================================================
const usedEventIds = new Set();
const httpRounds = new Map();

function lockEventId(eventId) {
  const id = String(eventId || '').trim();
  if (!id) return { ok: false, reason: 'MISSING_EVENT_ID' };
  if (usedEventIds.has(id)) return { ok: true, duplicate: true };
  usedEventIds.add(id);
  if (usedEventIds.size > 50000) {
    const first = usedEventIds.values().next().value;
    usedEventIds.delete(first);
  }
  return { ok: true, duplicate: false };
}

// ============================================================
// HEALTH CHECK & REST ENDPOINTS
// ============================================================
app.get('/', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    ok: true,
    service: 'betx-live-server',
    uptime: process.uptime(),
    aviatorPhase: aviator.phase,
    aviatorRoundId: aviator.roundId,
    cricketMatches: cricketMatchesCache.length,
    cricketApiConfigured: Boolean(CRICKET_API_KEY),
    rtdbSynced: Boolean(rtdb),
    rtdbError: rtdb ? null : rtdbError
  });
});

app.get('/health', (req, res) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store'
  });
  res.status(200).json({
    ok: true,
    status: 'live',
    aviatorPhase: aviator.phase,
    aviatorRoundId: aviator.roundId,
    rtdbSynced: Boolean(rtdb),
    ts: Date.now()
  });
});

app.get('/api/aviator/state', (req, res) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store'
  });
  res.json(publicAviatorState());
});

app.get('/aviator/state', (req, res) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store'
  });
  res.json(publicAviatorState());
});

app.get('/api/cricket/matches', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    ok: true,
    count: cricketMatchesCache.length,
    lastSyncAt: lastCricketSyncAt,
    rtdbSynced: Boolean(rtdb),
    matches: cricketMatchesCache
  });
});

app.post('/api/v1/admin/sports/override', async (req, res) => {
  const providedKey = String(req.headers['x-admin-key'] || '');
  if (!ADMIN_API_KEY || providedKey !== ADMIN_API_KEY) {
    return res.status(401).json({ ok: false, error: 'UNAUTHORIZED' });
  }
  const payload = req.body || {};
  const cricket = Array.isArray(payload.cricket) ? payload.cricket : cricketMatchesCache;
  cricketMatchesCache = cricket;
  lastCricketSyncAt = Date.now();
  lastCricketHash = sha256(JSON.stringify(cricket));

  if (rtdb) {
    await rtdb.ref('betx/sports/live').set({
      locked: Boolean(payload.locked),
      updatedAt: lastCricketSyncAt,
      cricket,
      football: Array.isArray(payload.football) ? payload.football : []
    });
  }
  return res.json({ ok: true, rtdbSynced: Boolean(rtdb), count: cricket.length });
});

app.post('/api/wallet/ack-guard', (req, res) => {
  const { eventId } = req.body || {};
  const guard = lockEventId(eventId);
  if (!guard.ok) return res.status(400).json(guard);
  return res.json({ ok: true, duplicate: guard.duplicate });
});

app.post('/api/round/start', (req, res) => {
  const roundId = 'rnd_' + Date.now();
  const nonce = aviator.nonce + 1;
  const serverSeed = crypto.randomBytes(16).toString('hex');
  const crashAt = generateCrashPoint(serverSeed, 'betx-public-seed', nonce, 96);
  const startedAt = Date.now() + 3000;

  const round = {
    roundId,
    nonce,
    serverSeed,
    commitHash: sha256(`${roundId}:${serverSeed}`),
    crashAt,
    createdAt: Date.now(),
    startedAt,
    status: 'waiting',
    bets: new Map()
  };
  httpRounds.set(roundId, round);

  setTimeout(() => {
    const r = httpRounds.get(roundId);
    if (r && r.status === 'waiting') r.status = 'flying';
  }, 3000);

  res.json({ ok: true, roundId, commitHash: round.commitHash, startsInMs: 3000 });
});

app.post('/api/round/bet', (req, res) => {
  const { roundId, user, slot = 0, stake, eventId } = req.body || {};
  const round = httpRounds.get(roundId);
  if (!round || round.status !== 'waiting') {
    return res.status(409).json({ ok: false, reason: 'ROUND_CLOSED' });
  }
  const amt = Number(stake || 0);
  if (!user || !Number.isFinite(amt) || amt < MIN_BET) {
    return res.status(400).json({ ok: false, reason: 'INVALID_STAKE' });
  }
  const guard = lockEventId(eventId || `${roundId}:${user}:${slot}:bet`);
  if (guard.duplicate) return res.json({ ok: true, duplicate: true });

  const key = `${String(user).toLowerCase()}:${slot}`;
  round.bets.set(key, {
    user: String(user).toLowerCase(),
    slot: Number(slot),
    stake: Number(amt.toFixed(2)),
    cashedOutAt: null,
    payout: 0
  });
  return res.json({ ok: true, roundId, slot: Number(slot), stake: amt });
});

app.post('/api/round/cashout', (req, res) => {
  const { roundId, user, slot = 0, eventId } = req.body || {};
  const round = httpRounds.get(roundId);
  if (!round || round.status !== 'flying') {
    return res.status(409).json({ ok: false, reason: 'ROUND_NOT_FLYING' });
  }
  const liveMult = calcMult(Date.now() - round.startedAt);
  if (liveMult >= round.crashAt) {
    round.status = 'crashed';
    return res.status(409).json({ ok: false, reason: 'ALREADY_CRASHED', crashAt: round.crashAt });
  }
  const key = `${String(user).toLowerCase()}:${slot}`;
  const bet = round.bets.get(key);
  if (!bet || bet.cashedOutAt !== null) {
    return res.status(400).json({ ok: false, reason: 'NO_ACTIVE_BET' });
  }
  const guard = lockEventId(eventId || `${roundId}:${key}:cashout`);
  if (guard.duplicate) {
    return res.json({ ok: true, duplicate: true, multiplier: bet.cashedOutAt, payout: bet.payout });
  }
  const payout = Number((bet.stake * liveMult).toFixed(2));
  bet.cashedOutAt = liveMult;
  bet.payout = payout;
  return res.json({ ok: true, roundId, slot: Number(slot), multiplier: liveMult, payout });
});

app.post('/api/round/settle', (req, res) => {
  const { roundId } = req.body || {};
  const round = httpRounds.get(roundId);
  if (!round) return res.status(404).json({ ok: false, reason: 'NOT_FOUND' });
  round.status = 'crashed';
  return res.json({
    ok: true,
    roundId,
    crashAt: round.crashAt,
    serverSeed: round.serverSeed,
    commitHash: round.commitHash,
    bets: Array.from(round.bets.values())
  });
});

// ============================================================
// SOCKET.IO HANDLERS
// ============================================================
io.on('connection', (socket) => {
  socket.on('aviator:join', () => {
    socket.join('aviator');
    socket.emit('aviator:state', publicAviatorState());
  });

  socket.on('aviator:bet', (payload = {}) => {
    if (aviator.phase !== 'waiting') {
      socket.emit('aviator:error', { message: 'Wait for next round.' });
      return;
    }
    const check = validateAmountAndBalance(payload.amount, payload.balance);
    if (!check.ok) {
      socket.emit('aviator:error', { message: check.message });
      return;
    }
    const betObj = {
      roundId: aviator.roundId,
      userKey: String(payload.userKey || socket.id),
      username: String(payload.username || 'Player'),
      amount: check.amount,
      cashedOut: false,
      mult: 1.00,
      payout: 0,
      ts: Date.now()
    };
    aviator.bets.set(socket.id, betObj);
    socket.emit('aviator:bet_ok', betObj);
    io.to('aviator').emit('aviator:bets', Array.from(aviator.bets.values()));
  });

  socket.on('aviator:cashout', () => {
    if (aviator.phase !== 'flying') return;
    const bet = aviator.bets.get(socket.id);
    if (!bet || bet.cashedOut) return;

    const safeMult = Math.min(aviator.currentMult, aviator.crashAt);
    const payout = Number((bet.amount * safeMult).toFixed(2));
    bet.cashedOut = true;
    bet.mult = safeMult;
    bet.payout = payout;
    aviator.bets.set(socket.id, bet);

    socket.emit('aviator:cashout_ok', bet);
    io.to('aviator').emit('aviator:bets', Array.from(aviator.bets.values()));
  });

  socket.on('dice:roll', (payload = {}) => {
    const check = validateAmountAndBalance(payload.amount, payload.balance);
    if (!check.ok) {
      socket.emit('dice:error', { message: check.message });
      return;
    }
    const amount = check.amount;
    const target = Math.max(2, Math.min(98, Number(payload.target || 50)));
    const mode = payload.mode === 'under' ? 'under' : 'over';
    const seed = crypto.randomBytes(16).toString('hex');
    const result = rollDice(seed, Date.now());
    const won = mode === 'over' ? result > target : result < target;
    const winChance = mode === 'over' ? 100 - target : target;
    const mult = won ? Number((99 / winChance).toFixed(2)) : 0;
    const payout = won ? Number((amount * mult).toFixed(2)) : 0;

    socket.emit('dice:result', {
      roundId: 'dice_' + Date.now(),
      amount,
      target,
      mode,
      result,
      won,
      mult,
      payout
    });
  });

  socket.on('mines:start', (payload = {}) => {
    const check = validateAmountAndBalance(payload.amount, payload.balance);
    if (!check.ok) {
      socket.emit('mines:error', { message: check.message });
      return;
    }
    const minesCount = Math.max(1, Math.min(24, Number(payload.minesCount || 3)));
    const seed = crypto.randomBytes(16).toString('hex');
    const mines = generateMinesBoard(25, minesCount, seed, Date.now());
    socket.emit('mines:started', {
      roundId: 'mines_' + Date.now(),
      amount: check.amount,
      minesCount,
      minesHash: sha256(mines.join(','))
    });
  });

  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`BetX Live Server running on port ${PORT}`);
});

function shutdown(signal) {
  console.log(`Received ${signal}, closing BetX Live Server...`);
  clearInterval(aviatorLoop);
  clearInterval(cricketLoop);
  clearInterval(cricketApiLoop);
  io.close(() => {
    server.close(() => process.exit(0));
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
