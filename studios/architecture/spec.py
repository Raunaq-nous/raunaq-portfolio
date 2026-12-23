"""Architecture of each tool in one compact text, turned into Archify candidates in ArchiMate's three bands.
line: `band.col id type Label ~ sublabel`   band B business, A/S application (two rows), T technology.   `from>to: label !` main path, `?` dashed   `# title: item; item` card"""
import json,re,sys
TY=dict(ui='frontend',svc='backend',db='database',ext='external',sec='security',q='messagebus',cl='cloud')
def parse(txt):
    out={}
    for blk in re.split(r'\n(?=@)',txt.strip()):
        L=blk.strip().split('\n');slug,title=L[0][1:].split(' ',1);N=[];C=[];K=[]
        for l in L[1:]:
            l=l.strip()
            if not l:continue
            if m:=re.match(r'([BAST])\.(\d) (\w+) (\w+) (.+?)(?: ~ (.+))?$',l):N.append(m.groups())
            elif l[0]=='#':t,i=l[1:].split(':',1);K.append((t.strip(),[x.strip() for x in i.split(';')]))
            elif m:=re.match(r'(\w+)>(\w+)(?:: (.+?))?( !| \?)?$',l):C.append(m.groups())
            else:sys.exit(f'{slug}: {l}')
        ids={n[2] for n in N}
        for a,b,_,_ in C:
            if a not in ids or b not in ids:sys.exit(f'{slug}: edge {a}>{b}')
        out[slug]=(title,N,C,K)
    return out
def cand(slug,title,N,C,K,name,mode='grid'):
    row=dict(B=0,A=1,S=2,T=3);rows=sorted({row[n[0]] for n in N});rx={r:i for i,r in enumerate(rows)}
    comp=[]
    for b,c,i,t,l,s in N:
        d=dict(id=i,type=TY[t],label=l)
        if s:d['sublabel']=s
        if mode=='grid':d.update(row=rx[row[b]],col=int(c),size=[196,70])
        comp.append(d)
    W=lambda bs:[n[2] for n in N if n[0] in bs]
    con=[]
    for j,(a,b,l,k) in enumerate(C):
        d={'id':f'r{j+1}','from':a,'to':b}
        if l:d['label']=l
        if k==' !':d['variant']='emphasis'
        if k==' ?':d['variant']='dashed'
        con.append(d)
    lay=dict(mode='auto') if mode=='auto' else dict(mode='grid',cols=max(int(n[1]) for n in N)+1,gapX=96,gapY=92,cellW=196,cellH=70)
    return dict(schema_version=1,diagram_type='architecture',meta=dict(title=title,locale='en',output=f'{slug}.html',quality_profile="showcase",feedback_links=False,legend=dict(mode="auto",entries=dict(frontend=dict(label="Person or screen"),backend=dict(label="Service"),database=dict(label="Stored data"),security=dict(label="Check"),messagebus=dict(label="Queue"),external=dict(label="Outside service"),cloud=dict(label="Cloud")))),layout=lay,components=comp,connections=con,
      boundaries=[dict(kind='region',label=l,wraps=W(b)) for l,b in (('Business: who uses it, and for what','B'),('Application: what does the work','AS'),('Technology: what it runs on','T')) if W(b)],
      cards=[dict(dot=c,title=t,items=i) for c,(t,i) in zip(('cyan','emerald','violet'),K)])
if __name__=='__main__':
    mode=sys.argv[2] if len(sys.argv)>2 else 'grid';D=parse(open(sys.argv[1]).read())
    for s,(t,N,C,K) in D.items():json.dump(cand(s,t,N,C,K,t,mode),open(f'json/{s}.json','w'),indent=1)
    print(len(D),'written')
