// Cloudflare Pages Function: owner-only admin API for the demo player panel
// (/admin.html). Same IP-only, no-password model as the sudvotemap panel:
// the caller IP comes from the CF-Connecting-IP header set by the edge (a
// client cannot spoof it). Allowed IPs = ADMIN_IPS env var (comma-separated
// seed) OR the panel-editable list stored in CONFIG_KV under `adm:ips`.
//
// Endpoints (all JSON, no-store, same-origin only):
//   GET  ?action=whoami -> { ok, ip, allowed, set }   (always open — reveals
//                        only the caller's own IP, for the denial screen)
//   GET  ?action=get    -> { ok, cfg }                (full live config)
//   POST ?action=save   -> body { hero, ann, footer, donate, crypto } merged
//                        into the stored config, version bumped
//   GET  ?action=ips    -> { ok, ips }                (panel-editable list)
//   POST ?action=ips    -> body { add } or { remove }
const CFG_KEY = 'site:cfg';
const IPS_KEY = 'adm:ips';

const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});
const cap = (v, n) => String(v === undefined || v === null ? '' : v).trim().slice(0, n);

function defaults() {
  return {
    v: 1, updated: 0,
    hero: { title: '', sub: '', v: 1 },
    ann: { on: false, text: '', v: 1 },
    footer: { text: '', v: 1 },
    donate: { on: true, col: '', v: 1 },
    crypto: {
      tg: '', mail: '', v: 1,
      addr: { erc: '', trc: 'TVLpag9g6WRXwjfQ2aKDoEStR7tzwGD5E6', bep: '0x147d303fd2b15e96d53e0d957fdba6e3aba5456a', btc: '', eth: '', bnb: '', sol: '', trx: '' }
    }
  };
}

// Canonical IP normalization (RFC 5952) — IPv4 validated as-is; IPv6 parsed
// from any notation and re-emitted compressed lowercase; IPv4-mapped collapses
// to plain dotted IPv4. Returns '' for anything that is not a plain IP literal.
function normIp(s) {
  s = String(s || '').trim();
  const m4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s);
  if (m4) {
    for (let i = 1; i <= 4; i++) if (parseInt(m4[i], 10) > 255) return '';
    return s;
  }
  if (!s.includes(':')) return '';
  const v4 = /^(.*:)(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s);
  if (v4) {
    const o = [];
    for (let i = 2; i <= 5; i++) { const n = parseInt(v4[i], 10); if (n > 255) return ''; o.push(n); }
    s = v4[1] + ((o[0] << 8) | o[1]).toString(16) + ':' + ((o[2] << 8) | o[3]).toString(16);
  }
  if (!/^[0-9A-Fa-f:]{2,45}$/.test(s)) return '';
  const halves = s.split('::');
  if (halves.length > 2) return '';
  const parse = (part) => part === '' ? [] : part.split(':').map(g => /^[0-9A-Fa-f]{1,4}$/.test(g) ? parseInt(g, 16) : -1);
  const head = parse(halves[0]), tail = parse(halves[1] || '');
  if (head.concat(tail).some(g => g < 0)) return '';
  let groups;
  if (halves.length === 2) {
    if (head.length + tail.length > 7) return '';
    groups = head.concat(new Array(8 - head.length - tail.length).fill(0), tail);
  } else {
    if (head.length !== 8) return '';
    groups = head;
  }
  if (groups[0] === 0 && groups[1] === 0 && groups[2] === 0 && groups[3] === 0 && groups[4] === 0 && groups[5] === 0xffff) {
    return (groups[6] >> 8) + '.' + (groups[6] & 255) + '.' + (groups[7] >> 8) + '.' + (groups[7] & 255);
  }
  let bs = -1, bl = 0, cs = -1, cl = 0;
  for (let i = 0; i < 8; i++) {
    if (groups[i] === 0) { if (cs < 0) cs = i; cl = i - cs + 1; if (cl > bl) { bs = cs; bl = cl; } }
    else { cs = -1; cl = 0; }
  }
  const hex = (g) => g.toString(16);
  if (bl >= 2) return (groups.slice(0, bs).map(hex).join(':') + '::' + groups.slice(bs + bl).map(hex).join(':')).toLowerCase();
  return groups.map(hex).join(':').toLowerCase();
}

function callerIP(req) {
  const cf = (req.headers.get('CF-Connecting-IP') || '').trim();
  const raw = cf || ((req.headers.get('X-Forwarded-For') || '').split(',')[0] || '').trim();
  return normIp(raw);
}

async function allowedSet(env) {
  const set = new Set();
  String(env.ADMIN_IPS || '').split(',').map(normIp).filter(Boolean).forEach(x => set.add(x));
  try {
    if (env.CONFIG_KV && env.CONFIG_KV.get) {
      const a = JSON.parse(await env.CONFIG_KV.get(IPS_KEY) || 'null');
      if (Array.isArray(a)) a.map(normIp).filter(Boolean).forEach(x => set.add(x));
    }
  } catch (e) {}
  return set;
}

async function getCfg(env) {
  try {
    if (env.CONFIG_KV && env.CONFIG_KV.get) {
      const raw = await env.CONFIG_KV.get(CFG_KEY);
      if (raw) {
        const j = JSON.parse(raw);
        if (j && typeof j === 'object' && !Array.isArray(j)) return { ...defaults(), ...j };
      }
    }
  } catch (e) {}
  return defaults();
}

async function getIps(env) {
  try {
    const a = JSON.parse(await env.CONFIG_KV.get(IPS_KEY) || 'null');
    if (Array.isArray(a)) return a.map(normIp).filter(Boolean);
  } catch (e) {}
  return [];
}

function sameOrigin(req) {
  const o = req.headers.get('Origin');
  if (!o) return true;
  try { return new URL(o).host === new URL(req.url).host; } catch (e) { return false; }
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const action = url.searchParams.get('action') || '';
  const ip = callerIP(request);

  if (action === 'whoami') {
    const set = await allowedSet(env);
    return json({ ok: true, ip, allowed: set.has(ip), set: set.size });
  }

  const set = await allowedSet(env);
  if (!set.has(ip)) return json({ ok: false, error: 'not allowed', ip }, 403);
  if (!sameOrigin(request)) return json({ ok: false, error: 'bad origin' }, 403);
  if (!env.CONFIG_KV || !env.CONFIG_KV.put) return json({ ok: false, error: 'CONFIG_KV binding missing' }, 500);

  if (action === 'get') return json({ ok: true, cfg: await getCfg(env) });

  if (action === 'save' && request.method === 'POST') {
    const b = await request.json().catch(() => null);
    if (!b || typeof b !== 'object') return json({ ok: false, error: 'bad body' }, 400);
    const cfg = await getCfg(env);
    if (b.hero) cfg.hero = { ...cfg.hero, title: cap(b.hero.title, 80), sub: cap(b.hero.sub, 300), v: (cfg.hero.v || 0) + 1 };
    if (b.ann) cfg.ann = { on: !!b.ann.on, text: cap(b.ann.text, 200), v: (cfg.ann.v || 0) + 1 };
    if (b.footer) cfg.footer = { text: cap(b.footer.text, 120), v: (cfg.footer.v || 0) + 1 };
    if (b.donate) {
      let col = cap(b.donate.col, 9);
      if (!/^#[0-9a-fA-F]{6}$/.test(col)) col = '';
      cfg.donate = { on: (b.donate.on === undefined) ? cfg.donate.on : !!b.donate.on, col, v: (cfg.donate.v || 0) + 1 };
    }
    if (b.crypto) {
      const a = b.crypto.addr || {}, addr = {};
      for (const k of ['erc', 'trc', 'bep', 'btc', 'eth', 'bnb', 'sol', 'trx']) addr[k] = cap(a[k], 120);
      cfg.crypto = { tg: cap(b.crypto.tg, 60).replace(/^@+/, ''), mail: cap(b.crypto.mail, 120), v: (cfg.crypto.v || 0) + 1, addr };
    }
    cfg.v = (cfg.v || 0) + 1;
    cfg.updated = Date.now();
    await env.CONFIG_KV.put(CFG_KEY, JSON.stringify(cfg));
    return json({ ok: true, cfg });
  }

  if (action === 'ips' && request.method === 'GET') return json({ ok: true, ips: await getIps(env) });

  if (action === 'ips' && request.method === 'POST') {
    const b = await request.json().catch(() => null);
    if (!b || typeof b !== 'object') return json({ ok: false, error: 'bad body' }, 400);
    const list = await getIps(env);
    if (b.add) {
      const t = normIp(b.add);
      if (!t) return json({ ok: false, error: 'invalid IP' }, 400);
      if (list.indexOf(t) === -1) list.push(t);
    } else if (b.remove) {
      const t = normIp(b.remove);
      const i = list.indexOf(t);
      if (i !== -1) list.splice(i, 1);
    } else return json({ ok: false, error: 'add or remove required' }, 400);
    await env.CONFIG_KV.put(IPS_KEY, JSON.stringify(list));
    return json({ ok: true, ips: list });
  }

  return json({ ok: false, error: 'unknown action' }, 400);
}
