// Cloudflare Pages Function: admin API for the demo player panel (/admin.html).
// Same IP-only, no-password model as the sudvotemap panel: the caller IP comes
// from the CF-Connecting-IP header set by the edge (a client cannot spoof it).
// Allowed IPs = ADMIN_IPS env var (seed) OR the panel-editable KV list.
//
// Endpoints (all JSON, no-store):
//   GET  ?action=whoami  -> { ok, ip, allowed, set }   (always open — reveals
//                         only the caller's own IP, for the denial screen)
//   POST ?action=track   -> PUBLIC hit collector (same model as sudvotemap):
//                         totals, daily counters, per-visitor records, recent
//                         list + geo, all in CONFIG_KV. Fail-soft.
//   GET  ?action=status  -> { cfg, stats, usage, visitors } for the Dashboard
//   GET  ?action=get     -> { cfg }
//   POST ?action=save    -> merge partial config sections (hero/ann/footer/
//                         donate/crypto/maint), version bumped
//   GET  ?action=ips     -> { ips }
//   POST ?action=ips     -> { add } or { remove }
// KV usage is metered (buffered per isolate, flushed per request) so the panel
// shows the real daily Reads/Writes/Lists like the sudvotemap panel.
const CFG_KEY = 'site:cfg';
const IPS_KEY = 'adm:ips';
const LIMITS = { reads: 100000, writes: 1000, lists: 1000 };

import { parseDemoInfo, ensureManaged, upsertDemo, R2_PREFIX } from './_demos_lib.js';
const cap2 = (v, n) => String(v === undefined || v === null ? '' : v).trim().slice(0, n);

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
    theme: { slogan: '', bright: '', text: '', muted: '', acc: '', gold: '', sud: '', demo: '', v: 1 },
    maint: { on: false, msg: '', v: 1 },
    screens: {                              // visitor screens (lock / update / ban), all panel-editable
      lock: { on: false, title: '', msg: '' },
      upd: { title: '', msg: '' },
      ban: { title: '', msg: '' }
    },
    crypto: {
      tg: '', mail: '', v: 1,
      addr: { erc: '', trc: 'TVLpag9g6WRXwjfQ2aKDoEStR7tzwGD5E6', bep: '0x147d303fd2b15e96d53e0d957fdba6e3aba5456a', btc: '', eth: '', bnb: '', sol: '', trx: '' }
    }
  };
}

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

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function cfGeo(cf) {
  cf = cf || {};
  return {
    co: String(cf.country || '').slice(0, 8),
    city: String(cf.city || '').slice(0, 60),
    reg: String(cf.region || '').slice(0, 60),
    aso: String(cf.asOrganization || '').slice(0, 80),
    asn: parseInt(cf.asn, 10) || 0,
    tz: String(cf.timezone || '').slice(0, 40),
    colo: String(cf.colo || '').slice(0, 8)
  };
}

/* ---------- KV usage meter (buffered per isolate; flushed immediately on
   panel actions, and only occasionally otherwise so the meter itself barely
   costs any writes — same trade-off as the sudvotemap batching) ---------- */
let usageBuf = { r: 0, w: 0, l: 0 };
function U(env, kind) { if (env && env.CONFIG_KV) usageBuf[kind]++; }
async function flushUsage(env, force) {
  try {
    if (!env || !env.CONFIG_KV || (!usageBuf.r && !usageBuf.w && !usageBuf.l)) return;
    const tot = usageBuf.r + usageBuf.w + usageBuf.l;
    if (!force && tot < 60 && Math.random() > 0.05) return;
    const key = 'usage:' + todayStr();
    const u = JSON.parse(await env.CONFIG_KV.get(key) || '{"r":0,"w":0,"l":0,"d":0}');
    if (u.d !== todayStr()) { u.r = 0; u.w = 0; u.l = 0; u.d = todayStr(); }
    u.r += usageBuf.r; u.w += usageBuf.w; u.l += usageBuf.l;
    usageBuf = { r: 0, w: 0, l: 0 };
    await env.CONFIG_KV.put(key, JSON.stringify(u));
  } catch (e) { usageBuf = { r: 0, w: 0, l: 0 }; }
}

async function allowedSet(env) {
  const set = new Set();
  String(env.ADMIN_IPS || '').split(',').map(normIp).filter(Boolean).forEach(x => set.add(x));
  try {
    if (env.CONFIG_KV && env.CONFIG_KV.get) {
      U(env, 'r');
      const a = JSON.parse(await env.CONFIG_KV.get(IPS_KEY) || 'null');
      if (Array.isArray(a)) a.map(normIp).filter(Boolean).forEach(x => set.add(x));
    }
  } catch (e) {}
  return set;
}

async function getCfg(env) {
  try {
    if (env.CONFIG_KV && env.CONFIG_KV.get) {
      U(env, 'r');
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
    U(env, 'r');
    const a = JSON.parse(await env.CONFIG_KV.get(IPS_KEY) || 'null');
    if (Array.isArray(a)) return a.map(normIp).filter(Boolean);
  } catch (e) {}
  return [];
}

/* Banned visitor IPs (adm:bans KV): they see the ban screen on the site. */
const BANS_KEY = 'adm:bans';
async function getBans(env) {
  try {
    U(env, 'r');
    const a = JSON.parse(await env.CONFIG_KV.get(BANS_KEY) || 'null');
    if (Array.isArray(a)) return a.map(normIp).filter(Boolean);
  } catch (e) {}
  return [];
}

function sameOrigin(req) {
  const o = req.headers.get('Origin');
  if (!o) return true;
  try { return new URL(o).host === new URL(req.url).host; } catch (e) { return false; }
}

/* ---------- public hit collector (same model as sudvotemap ?action=track) ---------- */
async function track(env, req, ip) {
  if (!ip || !env.CONFIG_KV || !env.CONFIG_KV.put) return { ok: true };
  const kv = env.CONFIG_KV;
  const now = Date.now();
  const today = todayStr();
  const geo = cfGeo(req.cf);
  const ua = cap(req.headers.get('User-Agent') || '', 120);
  U(env, 'r'); U(env, 'r'); U(env, 'r');
  const [vraw, raw, recentRaw] = await Promise.all([kv.get('v:' + ip), kv.get('t'), kv.get('recent')]);
  let v = null;
  try { v = JSON.parse(vraw || 'null'); } catch (e) {}
  const isNew = !v;
  // refresh / re-navigation within 60s: skip all writes (60s-granular "online now")
  if (v && (now - (v.last || 0)) < 60000) return { ok: true };
  v = v || { n: 0, first: now };
  v.n += 1; v.last = now; v.ua = ua || v.ua || ''; v.geo = geo;
  const t = (parseInt(raw, 10) || 0) + 1;
  let d = null;
  try { d = JSON.parse(await kv.get('d:' + today) || 'null'); } catch (e) {}
  U(env, 'r');
  d = d || { h: 0, u: 0, dd: '' };
  if (d.dd !== today) { d.h = 0; d.u = 0; d.dd = today; }
  d.h += 1; if (isNew) d.u += 1;
  let recent = null;
  try { recent = JSON.parse(recentRaw || 'null'); } catch (e) {}
  if (!Array.isArray(recent)) recent = [];
  const i = recent.findIndex(x => x.ip === ip);
  const entry = { ip, n: v.n, last: now, geo, ua };
  if (i === -1) recent.unshift(entry); else { recent[i] = entry; recent.sort((a, b) => b.last - a.last); }
  if (recent.length > 80) recent.length = 80;
  U(env, 'w'); U(env, 'w'); U(env, 'w'); U(env, 'w');
  await Promise.all([
    kv.put('v:' + ip, JSON.stringify(v)),
    kv.put('t', String(t)),
    kv.put('d:' + today, JSON.stringify(d)),
    kv.put('recent', JSON.stringify(recent))
  ]);
  if (isNew) {
    const u = (parseInt(await kv.get('u'), 10) || 0) + 1;
    U(env, 'r'); U(env, 'w');
    await kv.put('u', String(u));
  }
  return { ok: true };
}

async function status(env, ip) {
  const kv = env.CONFIG_KV;
  const cfg = await getCfg(env);
  const today = todayStr();
  U(env, 'r'); U(env, 'r'); U(env, 'r'); U(env, 'r'); U(env, 'r');
  const [t, u, dRaw, recentRaw, usageRaw] = await Promise.all([
    kv.get('t'), kv.get('u'), kv.get('d:' + today), kv.get('recent'), kv.get('usage:' + today)
  ]);
  let recent = null;
  try { recent = JSON.parse(recentRaw || 'null'); } catch (e) {}
  if (!Array.isArray(recent)) recent = [];
  const now = Date.now();
  let d = null;
  try { d = JSON.parse(dRaw || 'null'); } catch (e) {}
  if (!d || d.dd !== today) d = { h: 0, u: 0, dd: today };
  let us = null;
  try { us = JSON.parse(usageRaw || 'null'); } catch (e) {}
  if (!us || us.d !== today) us = { r: 0, w: 0, l: 0, d: today };
  return {
    ok: true, cfg,
    stats: {
      t: parseInt(t, 10) || 0,
      u: parseInt(u, 10) || 0,
      todayH: d.h, todayU: d.u,
      online: recent.filter(x => (now - (x.last || 0)) < 300000).length,
      cfgV: cfg.v || 1,
      updated: cfg.updated || 0,
      you: ip
    },
    usage: { reads: us.r, writes: us.w, lists: us.l, limits: LIMITS },
    visitors: recent
  };
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const action = url.searchParams.get('action') || '';
  const ip = callerIP(request);

  try {
    if (action === 'whoami') {
      const set = await allowedSet(env);
      const envIps = String(env.ADMIN_IPS || '').split(',').map(normIp).filter(Boolean);
      const bans = await getBans(env);
      return json({ ok: true, ip, allowed: set.has(ip), banned: bans.includes(ip), set: set.size, envIps });
    }

    if (action === 'track' && request.method === 'POST') {
      const r = await track(env, request, ip);
      await flushUsage(env);
      return json(r);
    }

    const set = await allowedSet(env);
    if (!set.has(ip)) { await flushUsage(env); return json({ ok: false, error: 'not allowed', ip }, 403); }
    if (!sameOrigin(request)) { await flushUsage(env); return json({ ok: false, error: 'bad origin' }, 403); }
    if (!env.CONFIG_KV || !env.CONFIG_KV.put) { await flushUsage(env); return json({ ok: false, error: 'CONFIG_KV binding missing' }, 500); }

    if (action === 'get') { const r = json({ ok: true, cfg: await getCfg(env) }); await flushUsage(env); return r; }

    if (action === 'status') { const r = json(await status(env, ip)); await flushUsage(env, true); return r; }

    if (action === 'save' && request.method === 'POST') {
      const b = await request.json().catch(() => null);
      if (!b || typeof b !== 'object') { await flushUsage(env); return json({ ok: false, error: 'bad body' }, 400); }
      const cfg = await getCfg(env);
      if (b.hero) cfg.hero = { ...cfg.hero, title: cap(b.hero.title, 80), sub: cap(b.hero.sub, 300), v: (cfg.hero.v || 0) + 1 };
      if (b.ann) cfg.ann = { on: !!b.ann.on, text: cap(b.ann.text, 200), v: (cfg.ann.v || 0) + 1 };
      if (b.footer) cfg.footer = { text: cap(b.footer.text, 120), v: (cfg.footer.v || 0) + 1 };
      if (b.maint) cfg.maint = { on: !!b.maint.on, msg: cap(b.maint.msg, 140), v: (cfg.maint.v || 0) + 1 };
      if (b.screens && typeof b.screens === 'object' && !Array.isArray(b.screens)) {
        /* per-subsection merge: sending only one screen keeps the others */
        const sc = b.screens, cur = cfg.screens || defaults().screens;
        const t60 = (v) => cap(v, 60), m200 = (v) => cap(v, 200);
        cfg.screens = {
          lock: sc.lock ? { on: !!sc.lock.on, title: t60(sc.lock.title), msg: m200(sc.lock.msg) } : cur.lock,
          upd: sc.upd ? { title: t60(sc.upd.title), msg: m200(sc.upd.msg) } : cur.upd,
          ban: sc.ban ? { title: t60(sc.ban.title), msg: m200(sc.ban.msg) } : cur.ban
        };
      }
      if (b.donate) {
        let col = cap(b.donate.col, 9);
        if (!/^#[0-9a-fA-F]{6}$/.test(col)) col = '';
        cfg.donate = { on: (b.donate.on === undefined) ? cfg.donate.on : !!b.donate.on, col, v: (cfg.donate.v || 0) + 1 };
      }
      if (b.theme) {
        const hex = (v) => { const t = cap(v, 9).toLowerCase(); return /^#[0-9a-fA-F]{3,8}$/.test(t) ? t : ''; };
        cfg.theme = { slogan: hex(b.theme.slogan), bright: hex(b.theme.bright), text: hex(b.theme.text), muted: hex(b.theme.muted), acc: hex(b.theme.acc), gold: hex(b.theme.gold), sud: hex(b.theme.sud), demo: hex(b.theme.demo), v: ((cfg.theme && cfg.theme.v) || 0) + 1 };
      }
      if (b.crypto) {
        const a = b.crypto.addr || {}, addr = {};
        for (const k of ['erc', 'trc', 'bep', 'btc', 'eth', 'bnb', 'sol', 'trx']) addr[k] = cap(a[k], 120);
        cfg.crypto = { tg: cap(b.crypto.tg, 60).replace(/^@+/, ''), mail: cap(b.crypto.mail, 120), v: (cfg.crypto.v || 0) + 1, addr };
      }
      /* ---- live FX sections (same model as sudvotemap) ---- */
      const FXM = { text: ['off','rgb','gold','glow','neon','shine','fire','ice','candy','glitch','shake','bounce','wave','jump','swing','pulse','fade','flicker','sparkle','matrix','hypno','threed','toxic','blood','aurora','sunset','cyber','chrome','vapor','lava','gem','rainbow3','electron','outline','zoom','blink','heartbeat','typing','wobble','flip','float','spin'],
                    hero: ['off','aurora','stars','waves','grid','flow','spotlight','matrix','embers','snow','blobs','rain','pulse','beams','rings','confetti','ribbons'],
                    bg: ['off','aurora','particles','stars','matrix','waves','grid','blobs','snow','embers','rain','scanlines','stripes','pulse','rgb','spotlight','dots','hex','rays','nebula','circuit','plaid','checker','bubbles','fireflies','meteor','diamond','topo'] };
      const fxHex = (v) => { const t = cap(v, 7).toLowerCase(); return /^#[0-9a-fA-F]{6}$/.test(t) ? t : ''; };
      if (b.namefx) cfg.namefx = { mode: FXM.text.includes(b.namefx.mode) ? b.namefx.mode : 'off', v: ((cfg.namefx && cfg.namefx.v) || 0) + 1 };
      if (b.herofx) cfg.herofx = { mode: FXM.hero.includes(b.herofx.mode) ? b.herofx.mode : 'off', v: ((cfg.herofx && cfg.herofx.v) || 0) + 1 };
      if (b.bgfx) cfg.bgfx = { on: !!b.bgfx.on, mode: FXM.bg.includes(b.bgfx.mode) ? b.bgfx.mode : 'off', v: ((cfg.bgfx && cfg.bgfx.v) || 0) + 1 };
      if (b.textfx) {
        const inS = (b.textfx.slots && typeof b.textfx.slots === 'object' && !Array.isArray(b.textfx.slots)) ? b.textfx.slots : {};
        const slots = {};
        for (const k of ['brand', 'herot', 'sub', 'ann', 'heads', 'foot']) {
          const s = inS[k] || {};
          if (s && (s.mode || s.color)) slots[k] = { mode: FXM.text.includes(s.mode) ? s.mode : 'off', color: fxHex(s.color) };
        }
        cfg.textfx = { on: b.textfx.on === undefined ? ((cfg.textfx && cfg.textfx.on) !== false) : !!b.textfx.on, slots, v: ((cfg.textfx && cfg.textfx.v) || 0) + 1 };
      }
      cfg.v = (cfg.v || 0) + 1;
      cfg.updated = Date.now();
      U(env, 'r'); U(env, 'w');
      await env.CONFIG_KV.put(CFG_KEY, JSON.stringify(cfg));
      const r = json({ ok: true, cfg });
      await flushUsage(env, true);
      return r;
    }

    if (action === 'ips' && request.method === 'GET') {
      const r = json({ ok: true, ips: await getIps(env) });
      await flushUsage(env);
      return r;
    }
    if (action === 'ips' && request.method === 'POST') {
      const b = await request.json().catch(() => null);
      if (!b || typeof b !== 'object') { await flushUsage(env); return json({ ok: false, error: 'bad body' }, 400); }
      const list = await getIps(env);
      if (b.add) {
        const t = normIp(b.add);
        if (!t) { await flushUsage(env); return json({ ok: false, error: 'invalid IP' }, 400); }
        if (list.indexOf(t) === -1) list.push(t);
      } else if (b.remove) {
        const t = normIp(b.remove);
        const i = list.indexOf(t);
        if (i !== -1) list.splice(i, 1);
      } else { await flushUsage(env); return json({ ok: false, error: 'add or remove required' }, 400); }
      U(env, 'r'); U(env, 'w');
      await env.CONFIG_KV.put(IPS_KEY, JSON.stringify(list));
      const r = json({ ok: true, ips: list });
      await flushUsage(env, true);
      return r;
    }

    if (action === 'bans' && request.method === 'GET') {
      const r = json({ ok: true, bans: await getBans(env) });
      await flushUsage(env);
      return r;
    }
    if (action === 'bans' && request.method === 'POST') {
      const b = await request.json().catch(() => null);
      if (!b || typeof b !== 'object') { await flushUsage(env); return json({ ok: false, error: 'bad body' }, 400); }
      const list = await getBans(env);
      if (b.add) {
        const t = normIp(b.add);
        if (!t) { await flushUsage(env); return json({ ok: false, error: 'invalid IP' }, 400); }
        if (list.indexOf(t) === -1) list.push(t);
      } else if (b.remove) {
        const t = normIp(b.remove);
        const i = list.indexOf(t);
        if (i !== -1) list.splice(i, 1);
      } else { await flushUsage(env); return json({ ok: false, error: 'add or remove required' }, 400); }
      U(env, 'r'); U(env, 'w');
      await env.CONFIG_KV.put(BANS_KEY, JSON.stringify(list));
      const r = json({ ok: true, bans: list });
      await flushUsage(env, true);
      return r;
    }

    if (action === 'publishDemo' && request.method === 'POST') {
      if (!env.DEMO_BUCKET || !env.DEMO_BUCKET.put)
        { await flushUsage(env); return json({ ok: false, error: 'DEMO_BUCKET binding missing' }, 500); }
      const buf = await request.arrayBuffer();
      if (buf.byteLength < 548 || buf.byteLength > 41943040)
        { await flushUsage(env); return json({ ok: false, error: 'File size not allowed. Maximum 40 MB.' }, 413); }
      const info = parseDemoInfo(new Uint8Array(buf));
      if (!info.ok)
        { await flushUsage(env); return json({ ok: false, error: info.error }, 400); }
      let title = '';
      try { title = cap2(decodeURIComponent(request.headers.get('X-Demo-Title') || ''), 80); } catch (e) { title = cap2(request.headers.get('X-Demo-Title') || '', 80); }
      if (!title) { await flushUsage(env); return json({ ok: false, error: 'Type the demo title before uploading.' }, 400); }
      /* Player names + recorder, extracted client-side before the upload and
         sent as headers (keeps the Worker CPU cost at zero). */
      let players = null, recorder = '';
      try {
        const pj = JSON.parse(decodeURIComponent(request.headers.get('X-Demo-Players') || '') || 'null');
        if (Array.isArray(pj)) {
          players = pj.slice(0, 30).map(p => cap2(p, 40)).filter(Boolean);
          if (!players.length) players = null;
        }
      } catch (e) {}
      try { recorder = cap2(decodeURIComponent(request.headers.get('X-Demo-Recorder') || ''), 60); }
      catch (e) { recorder = cap2(request.headers.get('X-Demo-Recorder') || '', 60); }
      const uuid = crypto.randomUUID();
      const file = 'published/' + uuid + '.dem';
      const date = todayStr();
      const meta = { title, map: info.map, duration: info.duration, date, server: 'PUBLIC', reason: '', author: '', downloads: 0 };
      if (players) meta.players = players;
      if (recorder) meta.recorder = recorder;
      await env.DEMO_BUCKET.put(R2_PREFIX + file, buf, {
        httpMetadata: { contentType: 'application/octet-stream' },
        customMetadata: { meta: JSON.stringify(meta) }
      });
      U(env, 'r'); U(env, 'w');
      try {
        await upsertDemo(env, {
          file, player: title, reason: '', server: 'PUBLIC', map: info.map,
          duration: info.duration, sizeMB: Math.round((buf.byteLength / 1048576) * 10) / 10,
          date, author: '', downloads: 0, players, recorder,
        });
      } catch (e) { /* list update failed — the R2 file is still served via the published fallback */ }
      const r = json({ ok: true, file, map: info.map, duration: info.duration, sizeMB: Math.round((buf.byteLength / 1048576) * 10) / 10, players, recorder });
      await flushUsage(env, true);
      return r;
    }

    const r = json({ ok: false, error: 'unknown action' }, 400);
    await flushUsage(env);
    return r;
  } catch (e) {
    await flushUsage(env).catch(() => {});
    return json({ ok: false, error: String(e && e.message || e) }, 500);
  }
}
