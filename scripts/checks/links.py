# Internal links: every address, image and anchor in out/ must exist. Run after `npm run build`: python3 scripts/checks/links.py A # address in a hosted tool is one of its screens, so it is not checked.
import re,os,sys,html
from urllib.parse import unquote
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../out')); B='/raunaq-portfolio'
ids={};links={}
for d,_,fs in os.walk(R):
  if '/_next' in d or d.startswith(R+'/notebooks/') and 'evidence' in d: continue
  for f in fs:
    if f.endswith('.html'):
      p=os.path.join(d,f); s=open(p).read(); ids[p]=set(re.findall(r'\sid="([^"]+)"',s))
      links[p]=set(html.unescape(x) for x in re.findall(r'\s(?:href|src|poster)="([^"]+)"',s))
bad={}
for p,ls in links.items():
  for l in ls:
    if '${' in l or re.match(r'(https?:|mailto:|data:|javascript:)',l): continue
    u,_,h=l.partition('#'); u=unquote(u.split('?')[0])
    if not u: t=p
    elif u.startswith('/'):
      if not u.startswith(B): bad.setdefault(l,p);continue
      t=R+u[len(B):]
    else: t=os.path.normpath(os.path.join(os.path.dirname(p),u))
    if os.path.isdir(t): t=os.path.join(t,'index.html')
    if not os.path.exists(t): bad.setdefault(l,p)
    elif h and t in ids and h not in ids[t] and '/classic' not in p and '/tools/' not in t: bad.setdefault(l,p)
new=[(l,p) for l,p in bad.items() if '/classic/' not in p]; old=[(l,p) for l,p in bad.items() if '/classic/' in p]
print(len(links),'pages; new bad',len(new),'classic bad',len(old))
for l,p in new[:25]+old[:12]: print(l,'<-',p[len(R):])
sys.exit(bool(new or old))
