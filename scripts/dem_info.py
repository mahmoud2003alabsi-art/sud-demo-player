#!/usr/bin/env python3
"""Print map, game, and duration of a GoldSrc (HLDEMO) .dem file.
Usage: python3 dem_info.py file.dem"""
import struct, sys
d = open(sys.argv[1], 'rb').read()
assert d[:8] == b'HLDEMO\0\0', 'not a HLDEMO file'
demo_proto, net_proto = struct.unpack('<ii', d[8:16])
map_name = d[16:276].split(b'\0')[0].decode('latin-1', 'ignore')
game_dir = d[276:536].split(b'\0')[0].decode('latin-1', 'ignore')
dir_off = struct.unpack('<i', d[540:544])[0]
n = struct.unpack('<i', d[dir_off:dir_off+4])[0]
p = dir_off + 4; total = 0.0
for _ in range(n):
    e = struct.unpack('<i64siifiii', d[p:p+92]); p += 92
    total += e[4]
print(f"map={map_name} game={game_dir} demo_proto={demo_proto} duration={total:.1f}s ({int(total)//60}:{int(total)%60:02d})")
