// Shared demo-data helpers for the demo player functions (admin.js + demos.js).
// Source of truth for the managed demo list is CONFIG_KV key `site:demos`:
//   { v: number, list: DemoEntry[] }
// DemoEntry = { file, player, reason, server, map, duration, sizeMB, date,
//               author, downloads, players? }  (same shape as the site's cards)
// Files live in R2 bucket sud-demos under key `demos/` + entry.file:
//   builtin:   demos/charlie_kirk_wall.dem, demos/lufy.dem
//   uploaded:  demos/published/<uuid>.dem   (metadata mirrored in customMetadata)

export const KV_DEMOS = 'site:demos';
export const R2_PREFIX = 'demos/';
export const PUBLISHED_PREFIX = 'demos/published/';

/* The two demos baked into the site's index.html — used to seed the managed
   list the first time the panel saves, so nothing disappears from the site. */
export const BUILTIN_DEMOS = [
  {
    file: 'charlie_kirk_wall.dem',
    player: 'L', reason: 'Wallhack + Aim', server: 'PUBLIC',
    map: 'de_tuscan32', duration: 159, sizeMB: 10.4, date: '2026-11-19',
    author: 'HaMsY', downloads: 0,
    players: ['alynutz', 'CriS', 'Praz', 'HiroimPLS', 'AlmogHyper', 'MoHHHaMeD', 'alekzander', 'Borz', 'MATEIUUUUTSSSS', 'Luffy`', 'Fps', 'Arghy', 'Dumu', 'Emrys', 'nim :)', 'nepo_', 'hNr^Patrik', "BRATAN'BONZAI", 'HaMsY'],
  },
  {
    file: 'lufy.dem',
    player: 'Luffy`', reason: 'Wallhack', server: 'PUBLIC',
    map: 'de_dust2_3x3', duration: 699, sizeMB: 26.0, date: '2026-11-28',
    author: 'HaMsY', downloads: 0,
    players: ['Leron Ixtar', 'Kirel Vornak', 'Deyran Korvin', 'jimmy yutube peru', 'kipiu', 'TwisT', '-=`B.U.G`=-Pepsy', 'HaMsY', 'SchutzStaffel', 'Laith', '<BCS16> MR Counter Strike', 'ciruzzo', 'Luffy`', 'Meta', 'Q4@', 'Deadman_from_Odessa', 'SAO', 'cCr', 'xtjq', 'Cristi2', 'SORALUCE', 'Sunt Cret', 'Unikov', 'RoLLeR'],
  },
];

export const cap = (v, n) => String(v === undefined || v === null ? '' : v).trim().slice(0, n);
export const todayStr = () => new Date().toISOString().slice(0, 10);

/* File names allowed as managed entries: a builtin/asset name at the R2 root
   (no slash) or an uploaded published/<uuid>.dem. Anything else is rejected. */
export const BARE_FILE_RE = /^[\w][\w\-. ]{0,80}\.dem$/i;
export const PUBLISHED_FILE_RE = /^published\/[0-9a-f-]{36}\.dem$/i;
export const validDemoFile = (f) => typeof f === 'string' &&
  (BARE_FILE_RE.test(f) || PUBLISHED_FILE_RE.test(f));

/* ---------- KV managed list ---------- */
export async function getDemoKV(env) {
  try {
    if (env.CONFIG_KV && env.CONFIG_KV.get) {
      const raw = await env.CONFIG_KV.get(KV_DEMOS);
      if (raw) {
        const j = JSON.parse(raw);
        if (j && Array.isArray(j.list)) return { v: j.v || 1, list: j.list };
      }
    }
  } catch (e) {}
  return null;
}

export async function putDemoKV(env, list, v) {
  if (!env.CONFIG_KV || !env.CONFIG_KV.put) throw new Error('CONFIG_KV binding missing');
  await env.CONFIG_KV.put(KV_DEMOS, JSON.stringify({ v: v || 1, list }));
}

/* First save/upload creates the managed list by importing the published R2
   files (if any) plus the two baked demos, so the site keeps showing them. */
export async function ensureManaged(env) {
  const cur = await getDemoKV(env);
  if (cur) return cur;
  let published = [];
  try { published = await listPublished(env.DEMO_BUCKET, 50); } catch (e) {}
  const list = [...published.map(p => p.entry), ...BUILTIN_DEMOS];
  const v = 1;
  await putDemoKV(env, list, v);
  return { v, list };
}

export async function upsertDemo(env, item) {
  const { v, list } = await ensureManaged(env);
  const i = list.findIndex(x => x.file === item.file);
  if (i === -1) list.unshift(item); else list[i] = item;
  const nv = v + 1;
  await putDemoKV(env, list, nv);
  return { v: nv, list };
}

export async function removeDemo(env, file, withR2) {
  const { v, list } = await ensureManaged(env);
  const next = list.filter(x => x.file !== file);
  let deleted = false;
  if (withR2 && env.DEMO_BUCKET && validDemoFile(file)) {
    try { await env.DEMO_BUCKET.delete(R2_PREFIX + file); deleted = true; } catch (e) {}
  }
  const nv = v + 1;
  await putDemoKV(env, next, nv);
  return { v: nv, list: next, deleted };
}

/* Normalize one entry from untrusted input; returns null when invalid. */
export function normalizeEntry(b) {
  if (!b || typeof b !== 'object' || !validDemoFile(b.file)) return null;
  const int = (v, lo, hi, d) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) && n >= lo && n <= hi ? n : d;
  };
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(b.date || '')) ? b.date : todayStr();
  const server = b.server === 'MIX' ? 'MIX' : 'PUBLIC';
  let players = null;
  if (Array.isArray(b.players)) {
    players = b.players.slice(0, 30).map(p => cap(p, 40)).filter(Boolean);
    if (!players.length) players = null;
  }
  return {
    file: b.file,
    player: cap(b.player, 80) || 'ديمو منشور',
    reason: cap(b.reason, 80),
    server,
    map: cap(b.map, 64),
    duration: int(b.duration, 0, 10800, 0),
    sizeMB: Math.round((Number(b.sizeMB) || 0) * 10) / 10,
    date,
    author: cap(b.author, 60),
    downloads: int(b.downloads, 0, 10000000, 0),
    players,
  };
}

/* ---------- R2 published listing (site contract: {ok, demos}) ---------- */
export async function listPublished(bucket, limit = 100) {
  if (!bucket || !bucket.list) return [];
  const out = [];
  let cursor;
  do {
    const page = await bucket.list({ prefix: PUBLISHED_PREFIX, cursor, limit: 100 });
    for (const o of page.objects || []) {
      const key = o.key || '';
      const file = key.slice(R2_PREFIX.length);
      if (!PUBLISHED_FILE_RE.test(file)) continue;
      let meta = {};
      try { meta = JSON.parse((o.customMetadata && o.customMetadata.meta) || '{}'); } catch (e) {}
      out.push({
        entry: {
          file,
          player: cap(meta.title, 80) || 'ديمو منشور',
          reason: cap(meta.reason, 80),
          server: meta.server === 'MIX' ? 'MIX' : 'PUBLIC',
          map: cap(meta.map, 64),
          duration: Number(meta.duration) || 0,
          sizeMB: Math.round((o.size / 1048576) * 10) / 10,
          date: /^\d{4}-\d{2}-\d{2}$/.test(String(meta.date || '')) ? meta.date : todayStr(),
          author: cap(meta.author, 60),
          downloads: Number(meta.downloads) || 0,
        },
        uploaded: (o.uploaded && Date.parse(o.uploaded)) || 0,
      });
      if (out.length >= limit) return out;
    }
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return out;
}

/* ---------- HLDEMO parsing (map + duration), port of scripts/dem_info.py ---------- */
/* Header: 'HLDEMO\0\0', i32 demo_proto @8, i32 net_proto @12, map char[260] @16,
   game dir char[260] @276, i32 dir_offset @540. Directory: i32 count, then
   count entries of 92 bytes: i32 type, char[64] name, i32 flags, i32,
   f32 track_time @+76, i32×3. duration = sum of track_time. */
export function parseDemoInfo(u8) {
  const n = u8.length;
  if (n < 548) return { ok: false, error: 'الملف صغير جدًا — ليس ملف ديمو سليمًا.' };
  if (u8[0] !== 0x48 || u8[1] !== 0x4C || u8[2] !== 0x44 || u8[3] !== 0x45 ||
      u8[4] !== 0x4D || u8[5] !== 0x4F || u8[6] !== 0 || u8[7] !== 0)
    return { ok: false, error: 'الملف ليس ديمو HLDEMO صالحًا.' };
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const demoProto = dv.getInt32(8, true), netProto = dv.getInt32(12, true);
  let map = '';
  for (let i = 16; i < 276 && u8[i]; i++) map += String.fromCharCode(u8[i]);
  map = cap(map, 64);
  const dirOff = dv.getInt32(540, true);
  if (dirOff < 544 || dirOff + 4 > n) return { ok: false, error: 'جدول الديمو تالف — تعذر قراءة المدة.' };
  const count = dv.getInt32(dirOff, true);
  if (count < 0 || count > 100000 || dirOff + 4 + count * 92 > n)
    return { ok: false, error: 'جدول الديمو تالف — تعذر قراءة المدة.' };
  let total = 0;
  for (let i = 0; i < count; i++) {
    total += dv.getFloat32(dirOff + 4 + i * 92 + 76, true);
  }
  if (!Number.isFinite(total) || total < 0) total = 0;
  return { ok: true, map, duration: Math.round(total), demoProto, netProto };
}
