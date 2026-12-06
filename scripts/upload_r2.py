#!/usr/bin/env python3
"""Upload assets_out/ to Cloudflare R2 bucket sud-demos under key prefix assets/.
Usage: R2_ACCOUNT_ID=... R2_ACCESS_KEY_ID=... R2_SECRET_ACCESS_KEY=... python3 upload_r2.py [--prefix assets] [--dry-run]
"""
import os, sys, mimetypes
from concurrent.futures import ThreadPoolExecutor
import boto3
from botocore.config import Config

ACCT = os.environ.get('R2_ACCOUNT_ID'); AK = os.environ.get('R2_ACCESS_KEY_ID'); SK = os.environ.get('R2_SECRET_ACCESS_KEY')
BUCKET = os.environ.get('R2_BUCKET', 'sud-demos')
PREFIX = sys.argv[1] if len(sys.argv) > 1 else 'assets'
SRC = '/home/user/assets_out'
if not (ACCT and AK and SK):
    sys.exit('Missing R2_ACCOUNT_ID / R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY env vars')

s3 = boto3.client('s3', endpoint_url=f'https://{ACCT}.r2.cloudflarestorage.com',
                  aws_access_key_id=AK, aws_secret_access_key=SK,
                  config=Config(retries={'max_attempts': 4}, s3={'addressing_style': 'path'}))

def content_type(path):
    ext = os.path.splitext(path)[1].lower()
    return {'.wav':'audio/wav','.mp3':'audio/mpeg','.tga':'image/x-tga','.bmp':'image/bmp',
            '.txt':'text/plain; charset=utf-8','.cfg':'text/plain; charset=utf-8',
            '.dem':'application/octet-stream','.bsp':'application/octet-stream',
            '.mdl':'application/octet-stream','.spr':'application/octet-stream',
            '.wad':'application/octet-stream','.pal':'application/octet-stream',
            '.res':'application/octet-stream'}.get(ext) or mimetypes.guess_type(path)[0] or 'application/octet-stream'

files = []
for root, _, names in os.walk(SRC):
    for nm in names:
        p = os.path.join(root, nm)
        key = f"{PREFIX}/{os.path.relpath(p, SRC).replace(os.sep,'/')}"
        files.append((p, key))
print(f'uploading {len(files)} files from {SRC} -> s3://{BUCKET}/{PREFIX}/')

ok = fail = 0
def put(item):
    p, key = item
    s3.upload_file(p, BUCKET, key, ExtraArgs={'ContentType': content_type(p),
                                              'CacheControl': 'public, max-age=31536000, immutable'})
    return key

with ThreadPoolExecutor(max_workers=16) as ex:
    futs = {ex.submit(put, f): f for f in files}
    for i, fut in enumerate(futs):
        try:
            fut.result(); ok += 1
        except Exception as e:
            fail += 1; print('FAIL', futs[fut][1], '->', e)
        if (i+1) % 500 == 0: print(f'{i+1}/{len(files)}...')
print(f'done. ok={ok} fail={fail}')
sys.exit(1 if fail else 0)
