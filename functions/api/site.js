// Public, read-only LIVE config for the demo player site, stored in the
// CONFIG_KV binding (key `site:cfg`). The owner edits it from /admin.html
// (?action=save, IP-gated); the page fetches this fresh (?ts=) and polls it
// every 15s, so panel edits go live instantly — no redeploy. Same pattern as
// sudvotemap's /api/site.
const KEY = 'site:cfg';

function defaults() {
  return {
    v: 1,              // bumped on every panel save
    updated: 0,
    hero: { title: '', sub: '', v: 1 },    // empty = keep the page's baked-in texts
    ann: { on: false, text: '', v: 1 },    // gold announcement bar
    footer: { text: '', v: 1 },            // live footer line
    donate: { on: true, col: '', v: 1 },   // donate button: on/off + hex color ('' = default teal)
    maint: { on: false, msg: '', v: 1 },   // "site under update" screen (owner is IP-exempt)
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
      const raw = await env.CONFIG_KV.get(KEY);
      if (raw) {
        const j = JSON.parse(raw);
        if (j && typeof j === 'object' && !Array.isArray(j)) cfg = { ...defaults(), ...j };
      }
    }
  } catch (e) { /* fail open with defaults — the site never depends on KV being healthy */ }
  return new Response(JSON.stringify(cfg), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
