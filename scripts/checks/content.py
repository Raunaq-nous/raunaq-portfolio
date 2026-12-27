# Content check: every line of copy in the data files, tours, build logs, notebooks and blueprints
# must appear somewhere in the built site. Run after `npm run build`: python3 scripts/checks/content.py
import re,os,json,html,glob
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
norm=lambda s:re.sub(r'[^a-z0-9]','',html.unescape(re.sub(r'<[^>]+>','',s)).lower().replace('&nbsp;',''))
allt=''
for d,_,fs in os.walk(R+'/out'):
  if any(x in d for x in('/classic','/_next')): continue
  for f in fs:
    if f.endswith('.html'):
      s=open(d+'/'+f).read(); s=re.sub(r'<script[\s\S]*?</script>','',s); allt+=norm(s)+'|'
def rep(name,items):
  miss=[i for i in items if len(norm(i))>18 and norm(i) not in allt]; print('==',name,len(items),'missing',len(miss)); [print('   ',m[:170].replace('\n',' ')) for m in miss[:45]]
for f in ['battles','buckets','builds','curiosities','mentalModels','projects','research','site','skills']:
  s=open(f'{R}/src/data/{f}.ts').read(); s=re.sub(r'^\s*//.*$','',s,flags=re.M)
  its=[]
  for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`((?:[^`\\]|\\.)*)`",s):
    t=next(x for x in m.groups() if x is not None).replace("\\'","'")
    for q in re.split(r'\n\s*\n',t):
      if ' ' in q: its += [re.sub(r'^\s*(\d+\. )?([A-Z][A-Z0-9 +if ' ' in q: its.append(q),/().-]+: ?)?','',l) for l in q.split('\n')] if f=='builds' else [q]
  rep(f,its)
T=[]
for p in glob.glob(R+'/public/media/projects/*/tour.json'):
  t=json.load(open(p)); T+=[t['problem'],t['tagline'],*t['how'],*(t.get('ai')or[]),t.get('notes')or'',t.get('run')or'']
  for x in t['features']: T+=[x]
  T+=[s['caption'].replace('Illustrative screen on a synthetic demo case.','') for s in t['screens'] if 's00' not in s['src']]
rep('tours',T)
L=[]
def walk(o):
  if isinstance(o,str):L.append(o)
  elif isinstance(o,list):[walk(x) for x in o]
  elif isinstance(o,dict):[walk(x) for x in o.values()]
walk(json.load(open(R+'/content/build-logs.json')));rep('logs',L)
B=[]
for n in glob.glob(R+'/public/notebooks/*/notebook-data.js'):
  s=open(n).read(); d=json.loads(s[s.index('{',s.index('window.NB')):].strip().rstrip(';'))
  for p in d['pages']:
    if p.get('kind') in('toc',):continue
    L=[];walk(p.get('body'));walk([x['x'] for x in p.get('stickies',[])]);walk(p.get('cues'))
    B+=[re.sub(r'\[@[^\]]+\]|\*\*|==|\{\{|\}\}|~~|`|\[\[|\]\]','',x) for x in L if '[@' not in x]
rep('notebooks',B)
P=[]
for f in glob.glob(R+'/content/blueprints/*.md'):
  s=re.sub(r'^---\n[\s\S]*?\n---\n','',open(f).read()); s=re.sub(r'<!--[\s\S]*?-->','',s)
  for l in s.split('\n'):
    for c in (l.strip().strip('|').split(' | ') if l.startswith('|') else [l]):
      c=re.sub(r'\{#[\w-]+\}|\]\([^)]*\)(?=[\s.,;:)|]|$)|^#+ |^\s*(?:[-*>]|\d+\.) ','',c).replace('**','')
      if not re.search(r'https?:|\]\(',c): P.append(c)
rep('blueprints',P)

# The long booklets: every paragraph, table cell, question, answer, source and term.
G=[]; bt=''
for f in glob.glob(R+'/content/booklets/*.json'):
  b=json.load(open(f)); L=[]
  walk([b['meta']['title'],b['parts'],b['path'],b['terms'],[[s['title'],s['by'],s['claim']] for s in b['sources']]])
  for c in b['chapters']: walk([c['title'],c['intro'],[[l['title'],l.get('line'),l['checks'],l['hooks'],[{k:v for k,v in x.items() if k not in('src','t','kind')} for x in l['body']]] for l in c['leaves']]])
  G+=[re.sub(r'\[([^\]]+)\]\(https?:[^)]+\)',r'\1',re.sub(r'(\[(?:[A-Z]\d+|B\d+-S\d+)\])+','',x)).replace('<','&lt;') for x in L]
  for h in glob.glob(f"{R}/out/thinking/{os.path.basename(f)[:-5]}/notebook/**/*.html",recursive=True):
    s=re.sub(r'<script[\s\S]*?</script>|<sup>.*?</sup>','',open(h).read()); bt+=norm(s)+norm(' '.join(re.findall(r'alt="([^"]*)"',s)))+'|'
allt=bt; rep('booklets',G)
