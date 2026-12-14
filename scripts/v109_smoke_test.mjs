// Smoke-test v2: the English panel, cards grid, upload scan (players+recorder),
// screens page, banned IPs, SUD/DEMO pickers — plus site lock/ban overlays.
import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

const BASE = 'http://127.0.0.1:8094';
const out = [];
const ok = (n, c, x = '') => out.push(`${c ? 'PASS' : 'FAIL'} ${n}${x ? ' — ' + x : ''}`);

// Synthetic GoldSrc-ish demo with \name\ userinfo tokens (8-byte header filler)
const names = ['ProPlayer1', 'Sniper_X', 'The Rec']; // first = recorder
let u8 = Buffer.alloc(600, 0x41);
u8.write('HLDEMO', 0, 'latin1');
let off = 100;
for (const n of names) {
  const tok = Buffer.from('\\name\\' + n + '\\team\\t\\model\\urban', 'latin1');
  tok.copy(u8, off);
  off += tok.length + 3;
}
writeFileSync('/tmp/scan_test.dem', u8);

// Second synthetic demo: file name resembles the 2nd player → similarity pick
const u8b = Buffer.alloc(600, 0x42);
u8b.write('HLDEMO', 0, 'latin1');
let offb = 100;
for (const n of names) {
  const tok = Buffer.from('\\name\\' + n + '\\team\\t\\model\\urban', 'latin1');
  tok.copy(u8b, offb);
  offb += tok.length + 3;
}
writeFileSync('/tmp/sniper_x_cheat.dem', u8b);

const br = await chromium.launch();
const errors = [];
const pg = await br.newPage();
pg.on('dialog', d => d.accept());
pg.on('pageerror', e => errors.push('panel pageerror: ' + e.message.slice(0, 150)));

await pg.goto(BASE + '/admin.html', { waitUntil: 'networkidle' });
await pg.waitForTimeout(600);

// 1) panel loads, demos cards render (switch to the Demos page first)
await pg.click('[data-page="demos"]');
await pg.waitForTimeout(300);
const cards = await pg.locator('#dmCards .dcard').count();
ok('cards grid renders', cards === 3, `cards=${cards}`);

// 2) no Arabic in panel
const arabic = await pg.evaluate(() => /[\u0600-\u06FF]/.test(document.body.innerText));
ok('panel fully English', !arabic);

// 3) click card → form with recorder filled
await pg.locator('#dmCards .dcard').first().click();
await pg.waitForTimeout(200);
const rec = await pg.inputValue('#dmRecorder');
const formVisible = await pg.locator('#dmForm').isVisible();
ok('card click opens form', formVisible, `recorder=${rec}`);
ok('recorder shown in form', rec === 'Alpha', `recorder=${rec}`);

// 4) save changes (English flow)
await pg.fill('#dmReason', 'aimbot');
await pg.click('#dmSave');
await pg.waitForTimeout(500);
const stTxt = await pg.textContent('#dmStatus');
ok('save flow works', /Saved/.test(stTxt || ''), stTxt || '');

// 5) upload scan: synthetic demo
await pg.setInputFiles('#demoFile', '/tmp/scan_test.dem');
await pg.waitForTimeout(600);
const scanVis = await pg.locator('#demoScan').isVisible();
const recTxt = await pg.textContent('#scanRecorder');
const plTxt = await pg.textContent('#scanPlayers');
ok('scan box shows', scanVis);
ok('scan recorder = first name', recTxt === 'ProPlayer1', recTxt);
ok('scan players listed', plTxt.includes('3 players detected') && plTxt.includes('ProPlayer1'), plTxt.slice(0, 60));
const noMatch = await pg.textContent('#scanMatch');
ok('no similarity → fallback to first name', /No name similarity/.test(noMatch || '') && recTxt === 'ProPlayer1', noMatch || '');

// 5b) similarity: file name "sniper_x_cheat" matches player "Sniper_X"
await pg.setInputFiles('#demoFile', '/tmp/sniper_x_cheat.dem');
await pg.waitForTimeout(700);
const rec2 = await pg.textContent('#scanRecorder');
const note2 = await pg.textContent('#scanMatch');
ok('similarity picks recorded player', rec2 === 'Sniper_X', `recorder=${rec2}`);
ok('match note shows basis+score', (note2 || '').includes('Matched Sniper_X') && (note2 || '').includes('via file name') && (note2 || '').includes('%'), note2 || '');

// 5c) typing a title that matches a player re-picks the recorder
await pg.fill('#demoTitle', 'ProPlayer1 ace');
await pg.waitForTimeout(300);
const rec3 = await pg.textContent('#scanRecorder');
const note3 = await pg.textContent('#scanMatch');
ok('title similarity re-picks recorder', rec3 === 'ProPlayer1', `recorder=${rec3} note=${(note3 || '').slice(0, 40)}`);

// 6) publish → headers reach server (verify via the stub's server-side state)
await pg.setInputFiles('#demoFile', '/tmp/scan_test.dem');   // no similarity → first name
await pg.waitForTimeout(700);
await pg.fill('#demoTitle', 'Scan Test Demo');
const recPre = await pg.textContent('#scanRecorder');
console.log('   [dbg] recorder before publish:', recPre);
await pg.click('#demoPublishBtn');
await pg.waitForTimeout(1500);
const st = await pg.evaluate(async () => (await (await fetch('/__stub/state')).json()).lastUpload);
let pubOk = !!(st && st.title === 'Scan%20Test%20Demo' || st && st.title === 'Scan Test Demo');
let pubRec = st && st.recorder || '';
let pubPl = st && st.players ? JSON.parse(st.players).length : 0;
ok('publish ok (server received upload)', pubOk, JSON.stringify(st).slice(0, 80));
ok('publish carries recorder', pubRec === recPre && recPre === 'ProPlayer1', `${recPre} → ${pubRec}`);
ok('publish carries players', pubPl === 3, `n=${pubPl}`);

// 7) screens page: fill from cfg + save lock
await pg.click('[data-page="screens"]');
await pg.waitForTimeout(200);
await pg.check('#lockChk');
await pg.fill('#lockTitle', 'SITE LOCKED (test)');
await pg.click('#saveLock');
await pg.waitForTimeout(500);
const cfgAfter = await pg.evaluate(async () => (await (await fetch('/api/site')).json()).screens.lock);
ok('lock saved via API', cfgAfter.on === true && cfgAfter.title === 'SITE LOCKED (test)', JSON.stringify(cfgAfter).slice(0, 80));

// 8) banned IPs card
await pg.click('[data-page="security"]');
await pg.waitForTimeout(200);
const banRows = await pg.locator('#banList .iprow').count();
ok('banlist renders', banRows === 1, `rows=${banRows}`);
await pg.fill('#banAdd', '192.0.2.66');
await pg.click('#banAddBtn');
await pg.waitForTimeout(400);
const banRows2 = await pg.locator('#banList .iprow').count();
ok('ban add works', banRows2 === 2, `rows=${banRows2}`);

// 9) SUD/DEMO pickers exist
const hasSud = await pg.locator('#thSud').count() === 1;
const hasDemo = await pg.locator('#thDemo').count() === 1;
ok('SUD/DEMO pickers exist', hasSud && hasDemo);

// 10) FX labels English (click chips boxes exist)
const chipsN = await pg.locator('#nfxChips .fchip').count();
ok('FX chips render', chipsN >= 40, `chips=${chipsN}`);

// ---------- site tests ----------
const pg2 = await br.newPage();
pg2.on('pageerror', e => errors.push('site pageerror: ' + e.message.slice(0, 150)));
await pg2.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
await pg2.waitForTimeout(1400);
// owner → no lock
const lockHiddenOwner = await pg2.locator('#lockov').isHidden();
ok('owner exempt from lock', lockHiddenOwner);

// non-owner + lock on → lock overlay visible
await pg.evaluate(async () => { await fetch('/__stub/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ owner: false, lockOn: true }) }); });
await pg2.reload({ waitUntil: 'domcontentloaded' });
await pg2.waitForTimeout(1400);
const lockVis = await pg2.locator('#lockov').isVisible();
const lockT = await pg2.textContent('#lockT');
ok('lock screen shows for visitors', lockVis, lockT || '');
ok('lock title English/custom', /SITE LOCKED/.test(lockT || ''), lockT || '');

// update screen for non-owner
await pg.evaluate(async () => { await fetch('/__stub/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lockOn: false, updOn: true }) }); });
await pg2.reload({ waitUntil: 'domcontentloaded' });
await pg2.waitForTimeout(1400);
const updVis = await pg2.locator('#maintov').isVisible();
const updT = await pg2.textContent('#maintT');
ok('update screen shows', updVis, updT || '');
ok('update screen English', /SITE UNDER UPDATE/.test(updT || ''), updT || '');

// ban screen: banned IP (stub whoami banned=true)
await pg.evaluate(async () => { await fetch('/__stub/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ updOn: false, banned: true }) }); });
await pg2.reload({ waitUntil: 'domcontentloaded' });
await pg2.waitForTimeout(1400);
const banVis = await pg2.locator('#banov').isVisible();
const banT = await pg2.textContent('#banT');
ok('ban screen shows for banned IP', banVis, banT || '');
ok('ban screen English', /ACCESS RESTRICTED/.test(banT || ''), banT || '');

// gate for non-allowed IP (panel)
await pg.evaluate(async () => { await fetch('/__stub/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ owner: false, banned: false }) }); });
const pg3 = await br.newPage();
await pg3.goto(BASE + '/admin.html', { waitUntil: 'networkidle' });
await pg3.waitForTimeout(500);
const gateVis = await pg3.locator('#gate').isVisible();
ok('panel gate for non-allowed IP', gateVis);
const gateTxt = await pg3.textContent('#gate');
const pwInputs = await pg3.locator('input[type=password]').count();
ok('gate is IP-only (no password input)', pwInputs === 0, `pwInputs=${pwInputs}`);

await br.close();
console.log(out.join('\n'));
const fails = out.filter(l => l.startsWith('FAIL')).length;
console.log(`\n${out.length - fails}/${out.length} passed${errors.length ? '\nJS ERRORS:\n' + errors.join('\n') : ''}`);
process.exit(fails || errors.length ? 1 : 0);
