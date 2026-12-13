// Public, read-only LIVE config for the demo player site, stored in the
// CONFIG_KV binding (key `site:cfg`). The owner edits it from /admin.html
// (?action=save, IP-gated); the page fetches this fresh (?ts=) and polls it
// every 15s, so panel edits go live instantly — no redeploy. Same pattern as
// sudvotemap's /api/site.
const KEY = 'site:cfg';

/* KV usage metering (same daily counters as api/admin.js): count this read and
   flush only occasionally — the site polls every 15s, so flushing per request
   would burn the free-plan write quota on the meter itself. */
let usageBuf = { r: 0, w: 0, l: 0 };
async function flushUsage(env, force) {
  try {
    if (!env || !env.CONFIG_KV || (!usageBuf.r && !usageBuf.w && !usageBuf.l)) return;
    const tot = usageBuf.r + usageBuf.w + usageBuf.l;
    if (!force && tot < 60 && Math.random() > 0.05) return;
    const today = new Date().toISOString().slice(0, 10);
    const key = 'usage:' + today;
    const u = JSON.parse(await env.CONFIG_KV.get(key) || '{"r":0,"w":0,"l":0,"d":0}');
    if (u.d !== today) { u.r = 0; u.w = 0; u.l = 0; u.d = today; }
    u.r += usageBuf.r; u.w += usageBuf.w; u.l += usageBuf.l;
    usageBuf = { r: 0, w: 0, l: 0 };
    await env.CONFIG_KV.put(key, JSON.stringify(u));
  } catch (e) { usageBuf = { r: 0, w: 0, l: 0 }; }
}

function defaults() {
  return {
    v: 1,              // bumped on every panel save
    updated: 0,
    /* owner-controlled live FX (same model as sudvotemap):
       namefx → animated site name (Nitro-like), herofx → animated hero banner,
       bgfx → site-wide animated background layer, textfx → per-element styles */
    namefx: { mode: 'off', v: 1 },
    herofx: { mode: 'off', v: 1 },
    bgfx: { on: false, mode: 'off', v: 1 },
    textfx: { on: true, slots: {}, v: 1 },
    hero: { title: '', sub: '', v: 1 },    // empty = keep the page's baked-in texts
    ann: { on: false, text: '', v: 1 },    // gold announcement bar
    footer: { text: '', v: 1 },            // live footer line
    donate: { on: true, col: '', v: 1 },   // donate button: on/off + hex color ('' = default teal)
    theme: { slogan: '', bright: '', text: '', muted: '', acc: '', gold: '', sud: '', demo: '', v: 1 }, // panel text colors ('' = keep baked-in defaults)
    maint: { on: false, msg: '', v: 1 },   // "site under update" screen (owner is IP-exempt)
    screens: {                             // visitor screens: lock / update / ban (panel-editable)
      lock: { on: false, title: '', msg: '' },
      upd: { title: '', msg: '' },
      ban: { title: '', msg: '' }
    },
    crypto: {                              // CryptoPay popup wallets + contacts
      tg: '', mail: '', v: 1,
      addr: {
        erc: '', trc: 'TVLpag9g6WRXwjfQ2aKDoEStR7tzwGD5E6',
        bep: '0x147d303fd2b15e96d53e0d957fdba6e3aba5456a',
        btc: '', eth: '', bnb: '', sol: '', trx: ''
      }
    }
  };
}

export async function onRequest(context) {
  const env = context.env;
  let cfg = defaults();
  try {
    if (env.CONFIG_KV && env.CONFIG_KV.get) {
      usageBuf.r++;
      const raw = await env.CONFIG_KV.get(KEY);
      if (raw) {
        const j = JSON.parse(raw);
        if (j && typeof j === 'object' && !Array.isArray(j)) cfg = { ...defaults(), ...j };
      }
    }
  } catch (e) { /* fail open with defaults — the site never depends on KV being healthy */ }
  await flushUsage(env);
  return new Response(JSON.stringify(cfg), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
