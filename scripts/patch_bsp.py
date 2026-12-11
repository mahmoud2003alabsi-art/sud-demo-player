import struct, glob, os, sys

# Usage: python3 patch_bsp.py <hlds_root> <src_maps_dir> <dst_dir>
# Embeds every externally-referenced WAD texture into a GoldSrc BSP (v30),
# so the map renders fully without external WAD files (needed for wad-less
# web renderers like cs-viewer).
ROOT = sys.argv[1]

# WAD3 db from valve + cstrike + czero
db = {}
for wad in glob.glob(ROOT + '/valve/*.wad') + glob.glob(ROOT + '/cstrike/*.wad'):
    wd = open(wad,'rb').read()
    if wd[:4] != b'WAD3': continue
    n, itof = struct.unpack('<ii', wd[4:12])
    for i in range(n):
        eoff = itof + i*32
        pos, disksz, sz, typ, comp = struct.unpack('<iiiBBxx', wd[eoff:eoff+16])
        if typ != 0x43: continue
        nm = wd[eoff+16:eoff+32].split(b'\0')[0].decode('latin-1').lower()
        if nm not in db: db[nm] = (wad, pos, disksz)

def patch(src, dst):
    d = open(src,'rb').read()
    if len(d) < 124: return None
    ver = struct.unpack('<i', d[:4])[0]
    if ver != 30: return ('skip-version-%d' % ver, src)
    lumps = [list(struct.unpack('<ii', d[4+i*8:4+i*8+8])) for i in range(15)]
    toff, tln = lumps[2]
    if toff <= 0 or tln <= 0: return ('skip-notextures', src)
    try:
        ntex = struct.unpack('<i', d[toff:toff+4])[0]
        if ntex <= 0 or ntex > 8192: return ('skip-badtexcount', src)
        offtab = list(struct.unpack('<%di' % ntex, d[toff+4:toff+4+4*ntex]))
    except Exception as e:
        return ('skip-parse-%s' % e, src)
    entries = []
    ok_before = 0
    for o in offtab:
        if o < 0: entries.append(None); continue
        p = toff + o
        name = d[p:p+16].split(b'\0')[0].decode('latin-1')
        w,h = struct.unpack('<ii', d[p+16:p+24])
        mip = struct.unpack('<4i', d[p+24:p+40])
        if mip[0] > 0: ok_before += 1
        if mip[0] > 0:
            sz = mip[3] + max(w>>3,1)*max(h>>3,1) + 768
            sz = (sz + 3) & ~3
        else: sz = 40
        entries.append((name, d[p:p+sz]))
    new_entries = []; rep = 0; still_missing = []
    for e in entries:
        if e is None: new_entries.append(None); continue
        name, raw = e; mip = struct.unpack('<4i', raw[24:40])
        if mip[0] > 0: new_entries.append(raw); continue
        key = name.lower()
        if key in db:
            wad, pos, disksz = db[key]; wd = open(wad,'rb').read()
            new_entries.append(wd[pos:pos+disksz]); rep += 1
        else:
            new_entries.append(raw); still_missing.append(name)
    if rep == 0:
        # nothing to embed: copy original
        open(dst,'wb').write(d)
        return ('ok-asis', src)
    hdr = struct.pack('<i', ntex); body_off = 4 + 4*ntex
    new_offs = []; blob = b''; cur = body_off
    for e in new_entries:
        if e is None: new_offs.append(-1); continue
        new_offs.append(cur); blob += e
        pad = (-len(blob)) % 4; blob += b'\0'*pad; cur = body_off + len(blob)
    lump2 = hdr + struct.pack('<%di' % ntex, *new_offs) + blob
    order = sorted(range(15), key=lambda i: lumps[i][0])
    out = bytearray(b'\0' * (4 + 15*8)); table = [None]*15; pos = 4 + 15*8
    for i in order:
        if i == 2: data = lump2
        else:
            o,l = lumps[i]; data = d[o:o+l]
        table[i] = (pos, len(data)); out += data; pos += len(data)
    newfile = struct.pack('<i', ver) + b''.join(struct.pack('<ii',*t) for t in table) + bytes(out[4+15*8:])
    open(dst,'wb').write(newfile)
    # verify
    d2 = open(dst,'rb').read()
    L = [list(struct.unpack('<ii', d2[4+i*8:4+i*8+8])) for i in range(15)]
    t2 = L[2]; n2 = struct.unpack('<i', d2[t2[0]:t2[0]+4])[0]
    o2 = list(struct.unpack('<%di' % n2, d2[t2[0]+4:t2[0]+4+4*n2]))
    ok = sum(1 for o in o2 if o >= 0 and struct.unpack('<i', d2[t2[0]+o+24:t2[0]+o+28])[0] > 0)
    return ('patched %d->%d embedded=%d/%d still_missing=%s' % (ok_before, ok, ok, n2, ','.join(still_missing)), src)

src_dir, dst_dir = sys.argv[2], sys.argv[3]
os.makedirs(dst_dir, exist_ok=True)
for f in sorted(glob.glob(os.path.join(src_dir,'*.bsp'))):
    dst = os.path.join(dst_dir, os.path.basename(f))
    res = patch(f, dst)
    print(res[0], os.path.basename(f))
