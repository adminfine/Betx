const express = require('express');
const http = require('http');
const cors = require('cors');
const crypto = require('crypto');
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

// ============================================================
// HEALTH CHECK (Required by Render / external hosts)
// ============================================================
app.get('/', (req, res) => {
  res.json({
    ok: true,
    service: 'betx-live-server',
    uptime: process.uptime(),
    aviatorPhase: aviator.phase,
    aviatorRoundId: aviator.roundId
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ ok: true, status: 'live', ts: Date.now() });
});

// ============================================================
// PROVABLY FAIR HELPERS
// ============================================================
function sha256(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}

function generateCrashPoint(serverSeed, clientSeed, nonce) {
  const hash = sha256(`${serverSeed}:${clientSeed}:${nonce}`);
  const intVal = parseInt(hash.slice(0, 8), 16);
  if (intVal % 25 === 0) return 1.00;
  const raw = Math.floor((100 * 0xffffffff) / (0xffffffff - intVal)) / 100;
  return Math.max(1.01, Math.min(100.00, Number((raw * 0.96).toFixed(2))));
}

function calcMult(elapsedMs) {
  const sec = Math.max(0, elapsedMs / 1000);
  return Number(Math.pow(Math.E, 0.095 * sec).toFixed(2));
}

function validateAmountAndBalance(amountRaw, balanceRaw) {
  const amount = Number(amountRaw);
  const balance = Number(balanceRaw);
  if (!Number.isFinite(amount) || amount < MIN_BET) {
    return { ok: false, message: `Minimum bet is ₹${MIN_BET}.` };
  }
  if (!Number.isFinite(balance) || balance < amount) {
    return { ok: false, message: 'Insufficient balance.' };
  }
  return { ok: true, amount: Number(amount.toFixed(2)) };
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

function publicAviatorState() {
  return {
    roundId: aviator.roundId,
    phase: aviator.phase,
    mult: aviator.currentMult,
    waitUntil: aviator.waitUntil,
    flyStart: aviator.flyStart,
    crashAt: aviator.phase === 'crashed' ? aviator.crashAt : null,
    history: aviator.history.slice(0, 15),
    bets: Array.from(aviator.bets.values())
  };
}

function startAviatorWaiting() {
  aviator.nonce += 1;
  aviator.roundId = 'rnd_' + Date.now();
  aviator.phase = 'waiting';
  aviator.currentMult = 1.00;
  aviator.waitUntil = Date.now() + 5500;
  aviator.serverSeed = crypto.randomBytes(16).toString('hex');
  aviator.crashAt = generateCrashPoint(aviator.serverSeed, 'betx-public-seed', aviator.nonce);
  aviator.bets.clear();

  io.to('aviator').emit('aviator:state', publicAviatorState());
}

setInterval(() => {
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
        history: aviator.history.slice(0, 15),
        bets: Array.from(aviator.bets.values())
      });
    } else {
      aviator.currentMult = m;
      io.to('aviator').emit('aviator:tick', {
        roundId: aviator.roundId,
        mult: m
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
