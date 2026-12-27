const DB_URL = (process.env.FIREBASE_DB_URL || 'https://betxp2p-default-rtdb.asia-southeast1.firebasedatabase.app').replace(/\/$/, '');
const DB_SECRET = process.env.FIREBASE_DB_SECRET || '';
const CRICKET_API_KEY = process.env.CRICKET_API_KEY || '';
const DEFAULT_STREAM_TEMPLATE = process.env.DEFAULT_STREAM_TEMPLATE || '';

let STREAM_FEEDS = {};
try {
  if (process.env.STREAM_FEEDS_JSON) {
    STREAM_FEEDS = JSON.parse(process.env.STREAM_FEEDS_JSON) || {};
  }
} catch (_) {
  STREAM_FEEDS = {};
}

const STREAM_MAP = Object.assign({
  default: DEFAULT_STREAM_TEMPLATE,
  t20: DEFAULT_STREAM_TEMPLATE,
  odi: DEFAULT_STREAM_TEMPLATE,
  test: DEFAULT_STREAM_TEMPLATE,
  t10: DEFAULT_STREAM_TEMPLATE,
  hundred: DEFAULT_STREAM_TEMPLATE,
  sixes: DEFAULT_STREAM_TEMPLATE
}, STREAM_FEEDS);

const FALLBACK_MATCHES = [
  {
    id: 'auto_t20_1', format: 'T20', maxOv: 20, live: true, suspended: false,
    series: 'IPL T20 • Auto Feed', t1: 'Mumbai Strikers', t2: 'Chennai Kings',
    runs1: 164, wk1: 3, ov1: 16.4, runs2: 0, wk2: 0, ov2: 0, target: 0,
    balls: ['1', '4', '•', '6', '2', '1'], b1: 1.84, b2: 2.14, streamUrl: ''
  },
  {
    id: 'auto_odi_1', format: 'ODI', maxOv: 50, live: true, suspended: false,
    series: 'ICC ODI • Auto Feed', t1: 'India', t2: 'Australia',
    runs1: 238, wk1: 4, ov1: 40.2, runs2: 0, wk2: 0, ov2: 0, target: 0,
    balls: ['4', '1', '1', '•', '6', '2'], b1: 1.56, b2: 2.68, streamUrl: ''
  },
  {
    id: 'auto_t10_1', format: 'T10', maxOv: 10, live: true, suspended: false,
    series: 'Abu Dhabi T10 • Auto Feed', t1: 'Deccan Gladiators', t2: 'Delhi Bulls',
    runs1: 91, wk1: 2, ov1: 7.3, runs2: 0, wk2: 0, ov2: 0, target: 0,
    balls: ['6', '4', '1', '2', '6', '1'], b1: 1.75, b2: 2.24, streamUrl: ''
  },
  {
    id: 'auto_hundred_1', format: 'HUNDRED', maxOv: 20, live: true, suspended: false,
    series: 'The Hundred • Auto Feed', t1: 'London Spirit', t2: 'Manchester Originals',
    runs1: 118, wk1: 3, ov1: 14.2, runs2: 0, wk2: 0, ov2: 0, target: 0,
    balls: ['2', '4', '6', '•', '1', '4'], b1: 1.91, b2: 2.05, streamUrl: ''
  },
  {
    id: 'auto_sixes_1', format: 'SIXES', maxOv: 6, live: true, suspended: false,
    series: 'Hong Kong Sixes • Auto Feed', t1: 'India XI', t2: 'Pakistan XI',
    runs1: 68, wk1: 1, ov1: 4.3, runs2: 0, wk2: 0, ov2: 0, target: 0,
    balls: ['6', '6', '4', '2', '6', '1'], b1: 1.78, b2: 2.2, streamUrl: ''
  }
];

function slug(v) {
  return String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function resolveStreamUrl(match, existingMatch) {
  if (existingMatch && existingMatch.streamUrl) return existingMatch.streamUrl;
  if (match.streamUrl) return match.streamUrl;

  const keys = [
    String(match.id || '').toLowerCase(),
    slug(`${match.t1} vs ${match.t2}`),
    slug(`${match.t1} ${match.t2}`),
    slug(match.series),
    String(match.format || '').toLowerCase(),
    'default'
  ];

  for (const k of keys) {
    const tpl = STREAM_MAP[k];
    if (!tpl) continue;
    return String(tpl)
      .replace(/\{id\}/gi, encodeURIComponent(match.id || ''))
      .replace(/\{format\}/gi, encodeURIComponent(String(match.format || 'T20').toLowerCase()))
      .replace(/\{t1\}/gi, encodeURIComponent(match.t1 || ''))
      .replace(/\{t2\}/gi, encodeURIComponent(match.t2 || ''));
  }
  return '';
}

function detectFormat(raw) {
  const f = String(raw || 'T20').toUpperCase();
  if (f.includes('TEST')) return 'TEST';
  if (f.includes('ODI')) return 'ODI';
  if (f.includes('T10')) return 'T10';
  if (f.includes('HUNDRED')) return 'HUNDRED';
  if (f.includes('SIX')) return 'SIXES';
  return 'T20';
}

function maxOvFor(fmt) {
  if (fmt === 'ODI') return 50;
  if (fmt === 'TEST') return 90;
  if (fmt === 'T10') return 10;
  if (fmt === 'SIXES') return 6;
  return 20;
}

async function fetchExistingRTDB() {
  const auth = DB_SECRET ? `?auth=${encodeURIComponent(DB_SECRET)}` : '';
  try {
    const res = await fetch(`${DB_URL}/betx/cricket/exchange.json${auth}`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return data && Array.isArray(data.matches) ? data.matches : [];
  } catch (_) {
    return [];
  }
}

async function fetchScoreboardFreeFeed() {
  const urls = [
    'https://site.api.espn.com/apis/site/v2/sports/cricket/scoreboard',
    'https://site.web.api.espn.com/apis/site/v2/scoreboard?sport=cricket'
  ];
  const out = [];

  for (const url of urls) {
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) continue;
      const data = await res.json();
      const events = Array.isArray(data && data.events) ? data.events : [];

      events.forEach((ev, idx) => {
        const comp = Array.isArray(ev.competitions) && ev.competitions[0] ? ev.competitions[0] : {};
        const competitors = Array.isArray(comp.competitors) ? comp.competitors : [];
        const c1 = competitors[0] || {};
        const c2 = competitors[1] || {};
        const t1 = (c1.team && (c1.team.shortDisplayName || c1.team.displayName)) || 'Team 1';
        const t2 = (c2.team && (c2.team.shortDisplayName || c2.team.displayName)) || 'Team 2';
        const state = (ev.status && ev.status.type && ev.status.type.state) || '';
        const format = detectFormat((ev.season && ev.season.slug) || (comp.type && comp.type.abbreviation) || ev.shortName);

        const parseScore = (raw) => {
          const str = String(raw || '');
          const m = str.match(/(\d+)\s*\/\s*(\d+)/);
          if (m) return { runs: Number(m[1]), wk: Number(m[2]) };
          const n = Number(str);
          return { runs: Number.isFinite(n) ? n : 0, wk: 0 };
        };

        const s1 = parseScore(c1.score);
        const s2 = parseScore(c2.score);
        const b1 = Number((1.58 + (idx % 5) * 0.16).toFixed(2));
        const b2 = Number(Math.max(1.22, 1 / Math.max(0.18, 1 - 1 / b1 - 0.03)).toFixed(2));

        out.push({
          id: `espn_${ev.id || idx}`,
          format,
          maxOv: maxOvFor(format),
          live: state === 'in',
          suspended: false,
          isReal: true,
          series: (ev.league && ev.league.name) || ev.name || 'Cricket Feed',
          t1,
          t2,
          runs1: s1.runs,
          wk1: s1.wk,
          ov1: 0,
          runs2: s2.runs,
          wk2: s2.wk,
          ov2: 0,
          target: 0,
          balls: ['•', '1', '4', '2', '•', '6'],
          b1,
          b2,
          streamUrl: (comp.broadcasts && comp.broadcasts[0] && comp.broadcasts[0].url) || ''
        });
      });

      if (out.length) break;
    } catch (_) {}
  }
  return out;
}

async function fetchCricApiMatches() {
  if (!CRICKET_API_KEY) return [];
  const map = new Map();
  let offset = 0;

  try {
    for (let page = 0; page < 4; page++) {
      const url = `https://api.cricapi.com/v1/currentMatches?apikey=${encodeURIComponent(CRICKET_API_KEY)}&offset=${offset}`;
      const res = await fetch(url);
      if (!res.ok) break;
      const data = await res.json();
      if (!data || data.status !== 'success') break;
      const rows = Array.isArray(data.data) ? data.data : [];
      if (!rows.length) break;

      for (const m of rows) {
        if (m && m.id) map.set(m.id, m);
      }
      offset += rows.length;
      if (rows.length < 25) break;
    }
  } catch (err) {
    console.warn('CricAPI skipped:', err.message);
  }

  return Array.from(map.values()).map((m, i) => {
    const teams = Array.isArray(m.teams) ? m.teams : ['Team A', 'Team B'];
    const format = detectFormat(m.matchType);
    const b1 = Number((1.55 + (i % 6) * 0.18).toFixed(2));
    const b2 = Number(Math.max(1.2, 1 / Math.max(0.18, 1 - 1 / b1 - 0.03)).toFixed(2));
    const s = Array.isArray(m.score) && m.score[0] ? m.score[0] : {};
    return {
      id: m.id,
      format,
      maxOv: maxOvFor(format),
      live: Boolean(m.matchStarted && !m.matchEnded),
      suspended: false,
      isReal: true,
      series: m.series || format,
      t1: teams[0] || 'Team A',
      t2: teams[1] || 'Team B',
      runs1: Number(s.r || 0), wk1: Number(s.w || 0), ov1: Number(s.o || 0),
      runs2: 0, wk2: 0, ov2: 0, target: 0,
      balls: ['•', '1', '4', '2', '•', '6'],
      b1, b2, streamUrl: ''
    };
  });
}

async function run() {
  const existing = await fetchExistingRTDB();
  const existingById = new Map(existing.filter(m => m && m.id).map(m => [String(m.id), m]));

  const [cricMatches, espnMatches] = await Promise.all([
    fetchCricApiMatches(),
    fetchScoreboardFreeFeed()
  ]);

  const manualMatches = existing.filter(m => m && m.id && !m.isReal && !String(m.id).startsWith('auto_') && !String(m.id).startsWith('espn_'));

  const mergedMap = new Map();
  for (const m of [...manualMatches, ...cricMatches, ...espnMatches, ...FALLBACK_MATCHES]) {
    if (!m || !m.id) continue;
    const prev = existingById.get(String(m.id));
    const item = Object.assign({}, m, {
      suspended: prev ? Boolean(prev.suspended) : Boolean(m.suspended),
      streamUrl: resolveStreamUrl(m, prev)
    });
    if (!mergedMap.has(String(item.id))) {
      mergedMap.set(String(item.id), item);
    }
  }

  const matches = Array.from(mergedMap.values());
  const realCount = matches.filter(m => m.isReal).length;

  const payload = {
    updatedAt: Date.now(),
    totalReal: realCount,
    matches
  };

  const auth = DB_SECRET ? `?auth=${encodeURIComponent(DB_SECRET)}` : '';
  const res = await fetch(`${DB_URL}/betx/cricket/exchange.json${auth}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) throw new Error(`RTDB write failed: ${res.status} ${await res.text()}`);
  console.log(`Synced ${matches.length} matches (${realCount} real, ${manualMatches.length} manual) to betx/cricket/exchange.`);
}

run().catch(err => { console.error(err); process.exit(1); });
