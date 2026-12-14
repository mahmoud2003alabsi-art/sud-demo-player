#!/usr/bin/env python3
"""Local stub server for the demo-player panel/site smoke test (v2).
Serves the repo's static files and stubs the Pages Functions API with the
same JSON contracts as the deployed functions (screens, bans, players).
Control endpoint POST /__stub/config {owner,banned,lockOn} flips behavior."""
import json, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path('/home/z/my-project/work/sud-demo-player')
PORT = 8094

STATE = {"owner": True, "banned": False, "lockOn": False, "updOn": False}

CFG = {
    "v": 7, "updated": 1734100000000,
    "hero": {"title": "SUD.LALEAGANE.RO", "sub": "desc", "v": 2},
    "ann": {"on": True, "text": "hello", "v": 2},
    "footer": {"text": "", "v": 1},
    "donate": {"on": True, "col": "", "v": 1},
    "theme": {"slogan": "", "bright": "", "text": "", "muted": "", "acc": "", "gold": "", "sud": "", "demo": "", "v": 1},
    "maint": {"on": False, "msg": "", "v": 1},
    "screens": {
        "lock": {"on": False, "title": "", "msg": ""},
        "upd": {"title": "", "msg": ""},
        "ban": {"title": "", "msg": ""}
    },
    "crypto": {"tg": "sud", "mail": "", "v": 1,
               "addr": {"erc": "", "trc": "TVLpag9g6WRXwjfQ2aKDoEStR7tzwGD5E6", "bep": "0x147d303fd2b15e96d53e0d957fdba6e3aba5456a", "btc": "", "eth": "", "bnb": "", "sol": "", "trx": ""}},
    "namefx": {"mode": "off", "v": 1}, "herofx": {"mode": "off", "v": 1},
    "bgfx": {"on": False, "mode": "off", "v": 1}, "textfx": {"on": True, "slots": {}, "v": 1},
}
BANS = ["198.51.100.7"]
DEMOS = [
    {"file": "published/aaa-bbb.dem", "player": "parfum", "reason": "wallhack", "server": "PUBLIC",
     "map": "de_berzerker", "duration": 448, "sizeMB": 24, "date": "2026-12-13", "author": "", "downloads": 0,
     "players": ["Alpha", "Bravo", "Charlie"], "recorder": "Alpha"},
    {"file": "charlie_kirk_wall.dem", "player": "L", "reason": "Wallhack + Aim", "server": "PUBLIC",
     "map": "de_tuscan32", "duration": 159, "sizeMB": 10.4, "date": "2026-11-19", "author": "HaMsY", "downloads": 0,
     "players": ["alynutz", "CriS"], "recorder": "HaMsY"},
    {"file": "lufy.dem", "player": "Luffy`", "reason": "Wallhack", "server": "PUBLIC",
     "map": "de_dust2_3x3", "duration": 699, "sizeMB": 26, "date": "2026-11-28", "author": "HaMsY", "downloads": 3,
     "players": None, "recorder": ""},
]
LAST_UPLOAD = {}


class H(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, *a):
        pass

    def _send(self, code, body, ct='application/json; charset=utf-8'):
        b = body.encode('utf-8') if isinstance(body, str) else body
        self.send_response(code)
        self.send_header('Content-Type', ct)
        self.send_header('Content-Length', str(len(b)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        p, _, q = self.path.partition('?')
        if p == '/__stub/state':
            return self._send(200, json.dumps({"ok": True, "state": STATE, "lastUpload": LAST_UPLOAD}))
        if p == '/api/admin':
            if 'whoami' in q:
                return self._send(200, json.dumps({"ok": True, "ip": "203.0.113.9",
                                                   "allowed": STATE["owner"], "banned": STATE["banned"],
                                                   "set": ["203.0.113.9"], "envIps": []}))
            if 'status' in q:
                st = {"ok": True, "cfg": CFG,
                      "stats": {"t": 1234, "u": 210, "todayH": 44, "online": 2, "cfgV": CFG["v"], "updated": CFG["updated"], "you": "203.0.113.9"},
                      "usage": {"reads": 500, "writes": 40, "lists": 12, "limits": {"reads": 100000, "writes": 1000, "lists": 1000}},
                      "visitors": [{"ip": "203.0.113.9", "n": 9, "last": 1734100000000, "geo": {"co": "PS", "city": "Gaza", "reg": "", "aso": "Net"}}]}
                return self._send(200, json.dumps(st))
            if 'ips' in q:
                return self._send(200, json.dumps({"ok": True, "ips": ["203.0.113.9"]}))
            if 'bans' in q:
                return self._send(200, json.dumps({"ok": True, "bans": BANS}))
            if 'get' in q:
                return self._send(200, json.dumps({"ok": True, "cfg": CFG}))
            return self._send(200, json.dumps({"ok": False, "error": "stub: unknown GET"}))
        if p == '/api/demos':
            return self._send(200, json.dumps({"ok": True, "demos": DEMOS, "managed": True}))
        if p == '/api/site':
            return self._send(200, json.dumps(CFG))
        if p == '/api/rcon':
            return self._send(200, json.dumps({"ok": True, "raw": "stub"}))
        rel = (p.lstrip('/') or 'index.html').split('?')[0]
        f = ROOT / rel
        if not f.is_file():
            return self._send(404, 'not found', 'text/plain')
        ct = {'html': 'text/html; charset=utf-8', 'js': 'application/javascript', 'css': 'text/css',
              'png': 'image/png', 'ico': 'image/x-icon', 'json': 'application/json'}.get(rel.rsplit('.', 1)[-1], 'application/octet-stream')
        self._send(200, f.read_bytes(), ct)

    def do_POST(self):
        n = int(self.headers.get('Content-Length') or 0)
        raw = self.rfile.read(n)
        p, _, q = self.path.partition('?')
        if p == '/__stub/config':
            try:
                upd = json.loads(raw.decode() or '{}')
                STATE.update({k: upd[k] for k in ('owner', 'banned', 'lockOn', 'updOn') if k in upd})
                CFG['screens']['lock']['on'] = STATE['lockOn']
                CFG['maint']['on'] = STATE['updOn']
            except Exception:
                pass
            return self._send(200, json.dumps({"ok": True, "state": STATE}))
        if p == '/api/admin' and 'publishDemo' in q:
            from urllib.parse import unquote
            LAST_UPLOAD.update({
                "players": unquote(self.headers.get('X-Demo-Players') or ''),
                "recorder": unquote(self.headers.get('X-Demo-Recorder') or ''),
                "title": unquote(self.headers.get('X-Demo-Title') or ''),
            })
            players = json.loads(LAST_UPLOAD['players']) if LAST_UPLOAD['players'] else None
            return self._send(200, json.dumps({"ok": True, "file": "published/new-uuid.dem", "map": "de_stubmap",
                                               "duration": 333, "sizeMB": round(n / 1048576, 1),
                                               "players": players, "recorder": LAST_UPLOAD['recorder']}))
        try:
            b = json.loads(raw.decode('utf-8') or '{}')
        except Exception:
            b = {}
        if p == '/api/admin':
            if 'save' in q:
                CFG['v'] += 1
                if 'screens' in b and isinstance(b['screens'], dict):
                    cur = CFG['screens']
                    sc = b['screens']
                    for k in ('lock', 'upd', 'ban'):
                        if k in sc:
                            cur[k] = {**cur.get(k, {}), **sc[k]}
                if 'theme' in b and isinstance(b['theme'], dict):
                    CFG['theme'] = {**CFG['theme'], **{k: v for k, v in b['theme'].items() if isinstance(v, str)}}
                return self._send(200, json.dumps({"ok": True, "cfg": CFG}))
            if 'ips' in q:
                return self._send(200, json.dumps({"ok": True, "ips": ["203.0.113.9"]}))
            if 'bans' in q:
                if b.get('add') and b['add'] not in BANS:
                    BANS.append(b['add'])
                if b.get('remove') and b['remove'] in BANS:
                    BANS.remove(b['remove'])
                return self._send(200, json.dumps({"ok": True, "bans": BANS}))
            return self._send(200, json.dumps({"ok": True}))
        if p == '/api/demos':
            if 'demo_list' in q:
                return self._send(200, json.dumps({"ok": True, "managed": True, "list": DEMOS, "published": []}))
            if 'demo_save' in q:
                if b.get('seed'):
                    return self._send(200, json.dumps({"ok": True, "managed": True, "list": DEMOS, "v": 3}))
                item = b.get('item') or {}
                for i, d in enumerate(DEMOS):
                    if d['file'] == item.get('file'):
                        DEMOS[i] = {**d, **item}
                return self._send(200, json.dumps({"ok": True, "managed": True, "list": DEMOS, "v": 4}))
            if 'demo_del' in q:
                DEMOS[:] = [d for d in DEMOS if d['file'] != b.get('file')]
                return self._send(200, json.dumps({"ok": True, "managed": True, "list": DEMOS, "deletedR2": bool(b.get('r2'))}))
            return self._send(200, json.dumps({"ok": False, "error": "stub: unknown demos action"}))
        return self._send(200, json.dumps({"ok": True}))


if __name__ == '__main__':
    srv = ThreadingHTTPServer(('127.0.0.1', PORT), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    print(f'stub ready on {PORT}', flush=True)
    import time
    while True:
        time.sleep(3600)
