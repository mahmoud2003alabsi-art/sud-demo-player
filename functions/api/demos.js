// Cloudflare Pages Function: /api/demos — public demo list + panel management.
//
// GET            -> { ok, demos: [...], managed }  site contract; the site
//                   renders this list, falling back to its baked demos when
//                   the list is empty. Source of truth = CONFIG_KV site:demos
//                   once the panel manages demos; before that the published/
//                   R2 files are listed.
// POST actions   (IP-gated exactly like /api/admin):
//   demo_list    -> { ok, managed, list, published }
//   demo_save    { item }            -> upsert one entry by file (validates
//                                      the file exists in R2), bumps the list
//   demo_del     { file, r2 }        -> remove from the list; r2=true also
//                                      deletes demos/<file> from R2 (permanent)
import {
  validDemoFile, normalizeEntry, getDemoKV, ensureManaged, upsertDemo,
  removeDemo, listPublished, R2_PREFIX,
} from './_demos_lib.js';

const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});

function normIp(s) {
  s = String(s || '').trim();
  const m4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s);
  if (m4) {
    for (let i = 1; i <= 4; i++) if (parseInt(m4[i], 10) > 255) return '';
    return s;
  }
  return '';
}

function callerIP(req) {
  const cf = (req.headers.get('CF-Connecting-IP') || '').trim();
  return normIp(cf || ((req.headers.get('X-Forwarded-For') || '').split(',')[0] || '').trim());
}

async function allowedSet(env) {
  const set = new Set();
  String(env.ADMIN_IPS || '').split(',').map(normIp).filter(Boolean).forEach(x => set.add(x));
  try {
    if (env.CONFIG_KV && env.CONFIG_KV.get) {
      const a = JSON.parse(await env.CONFIG_KV.get('adm:ips') || 'null');
      if (Array.isArray(a)) a.map(normIp).filter(Boolean).forEach(x => set.add(x));
    }
  } catch (e) {}
  return set;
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

  try {
    /* ---------- public site list ---------- */
    if (request.method === 'GET' && !action) {
      const kv = await getDemoKV(env);
      if (kv && kv.list.length) return json({ ok: true, demos: kv.list, managed: true });
      let published = [];
      try { published = (await listPublished(env.DEMO_BUCKET)).map(p => p.entry); } catch (e) {}
      return json({ ok: true, demos: published, managed: false });
    }

    /* ---------- panel actions (IP-gated) ---------- */
    const set = await allowedSet(env);
    if (!set.has(ip)) return json({ ok: false, error: 'not allowed', ip }, 403);
    if (!sameOrigin(request)) return json({ ok: false, error: 'bad origin' }, 403);
    if (!env.CONFIG_KV || !env.CONFIG_KV.put) return json({ ok: false, error: 'CONFIG_KV binding missing' }, 500);
    if (request.method !== 'POST') return json({ ok: false, error: 'POST required' }, 405);
    const b = await request.json().catch(() => null);
    if (!b || typeof b !== 'object') return json({ ok: false, error: 'bad body' }, 400);

    if (action === 'demo_list') {
      const kv = await getDemoKV(env);
      let published = [];
      try { published = (await listPublished(env.DEMO_BUCKET)).map(p => p.entry); } catch (e) {}
      return json({ ok: true, managed: !!(kv && kv.list.length), list: kv ? kv.list : null, published });
    }

    if (action === 'demo_save') {
      if (!env.DEMO_BUCKET || !env.DEMO_BUCKET.head)
        return json({ ok: false, error: 'DEMO_BUCKET binding missing' }, 500);
      if (b.seed) {
        const kv = await ensureManaged(env);
        return json({ ok: true, managed: true, list: kv.list, v: kv.v });
      }
      const item = normalizeEntry(b.item);
      if (!item) return json({ ok: false, error: 'بيانات الديمو غير صالحة (تأكد من اسم الملف).' }, 400);
      try {
        const obj = await env.DEMO_BUCKET.head(R2_PREFIX + item.file);
        if (!obj) return json({ ok: false, error: 'الملف غير موجود في R2 — لا يمكن إدخال ديمو بلا ملف.' }, 400);
      } catch (e) {
        return json({ ok: false, error: 'الملف غير موجود في R2 — لا يمكن إدخال ديمو بلا ملف.' }, 400);
      }
      const { v, list } = await upsertDemo(env, item);
      return json({ ok: true, managed: true, list, v });
    }

    if (action === 'demo_del') {
      const file = String(b.file || '');
      if (!validDemoFile(file)) return json({ ok: false, error: 'اسم ملف غير صالح.' }, 400);
      const r = await removeDemo(env, file, !!b.r2);
      return json({ ok: true, managed: true, list: r.list, deletedR2: r.deleted });
    }

    return json({ ok: false, error: 'unknown action' }, 400);
  } catch (e) {
    return json({ ok: false, error: String(e && e.message || e) }, 500);
  }
}
