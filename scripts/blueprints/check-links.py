#!/usr/bin/env python3
"""Check every outbound link in content/blueprints. A link passes on HTTP 200, 301 or 302 (the first
response, as A6 asks), with a GET retry when a server refuses HEAD. Writes a JSON report.
Usage: python3 scripts/blueprints/check-links.py [report.json]"""
import concurrent.futures, glob, json, re, subprocess, sys
urls = {}
for f in sorted(glob.glob('content/blueprints/*.md')):
    for m in re.finditer(r'\]\(((?:https?://)(?:[^()\s]|\((?:[^()\s])*\))*)\)', open(f, encoding='utf-8').read()):
        urls.setdefault(m.group(1), set()).add(f.split('/')[-1][:-3])
def code(u, method):
    args = ['curl', '-s', '-o', '/dev/null', '-w', '%{http_code}', '-m', '25', '-A', 'Mozilla/5.0 (link check)']
    if method == 'HEAD': args.append('-I')
    try: return subprocess.run(args + [u], capture_output=True, text=True, timeout=40).stdout.strip() or '000'
    except Exception: return '000'
def check(u):
    c = code(u, 'HEAD')
    if c not in ('200', '301', '302'): c = code(u, 'GET')
    return u, c
res = {}
with concurrent.futures.ThreadPoolExecutor(12) as ex:
    for u, c in ex.map(check, urls): res[u] = c
ok = {u: c for u, c in res.items() if c in ('200', '301', '302')}
bad = {u: c for u, c in res.items() if u not in ok}
out = sys.argv[1] if len(sys.argv) > 1 else '.blueprints-pack/links-report.json'
json.dump({'checked': len(res), 'ok': len(ok), 'failed': [{'url': u, 'status': c, 'used_in': sorted(urls[u])} for u, c in sorted(bad.items())]}, open(out, 'w'), indent=1)
print(f'{len(res)} unique outbound links: {len(ok)} resolve (200/301/302), {len(bad)} do not')
from collections import Counter
print(Counter(bad.values()))
