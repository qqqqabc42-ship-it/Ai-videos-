import json,sys,os,subprocess,numpy as np,concurrent.futures as cf
from PIL import Image
sys.path.insert(0,os.path.dirname(__file__)); from titles import title
d=json.load(open('all/media.json')); sat=json.load(open('all/sat.json'))
os.makedirs('frames',exist_ok=True)
def probe(u):
    r=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',u],capture_output=True,text=True,timeout=60)
    return float(r.stdout.strip() or 0)
def grab(u,t,scale=True,out=None):
    vf=['-vf','scale=360:-2'] if scale else []
    cmd=['ffmpeg','-loglevel','error','-y','-ss',f'{t:.2f}','-i',u,'-frames:v','1']+vf+(['-q:v','2',out] if out else ['-f','image2pipe','-vcodec','png','-'])
    r=subprocess.run(cmd,capture_output=True,timeout=90)
    if out: return out
    import io; return Image.open(io.BytesIO(r.stdout)).convert('RGB')
def work(i):
    p=d[i-1]; out=f'frames/p{i:03d}.jpg'
    if os.path.exists(out): return i,'cached'
    u=p['media_url']; dur=probe(u)
    if dur<=0: return i,'noduration'
    ts=[dur*k/13 for k in range(1,13)]
    col=[np.asarray(grab(u,t),dtype=float) for t in ts]
    hs=min(c.shape[0] for c in col); col=[c[:hs] for c in col]
    arr=np.stack([c.mean(2) for c in col]); sd=arr.std(0); mov=sd>18
    rows=np.where(mov.mean(1)>0.35)[0]; cols=np.where(mov.mean(0)>0.35)[0]
    H,W=arr.shape[1:]
    if len(rows)<H*0.2 or len(cols)<W*0.3: y0,y1,x0,x1=0,H,0,W
    else: y0,y1,x0,x1=rows.min(),rows.max(),cols.min(),cols.max()
    best=None
    for k,a in enumerate(arr):
        c=a[y0:y1,x0:x1]
        lap=np.abs(4*c[1:-1,1:-1]-c[:-2,1:-1]-c[2:,1:-1]-c[1:-1,:-2]-c[1:-1,2:]).var()
        cc=col[k][y0:y1,x0:x1]; g=((cc[...,1]>cc[...,0]*1.08)&(cc[...,1]>cc[...,2]*1.08)).mean()
        sc=lap**0.5*(1-abs(c.mean()-115)/115)*(1-g)**3
        if best is None or sc>best[0]: best=(sc,k)
    full=f'frames/p{i:03d}_full.jpg'; grab(u,ts[best[1]],scale=False,out=full)
    F=Image.open(full); sx=F.width/W; sy=F.height/H; pad=3
    F.crop((int((x0+pad)*sx),int((y0+pad)*sy),int((x1-pad)*sx),int((y1-pad)*sy))).save(out,quality=93); os.remove(full)
    return i,'ok'
todo=[i for i,(p,v) in enumerate(zip(d,sat),1) if v>=0.06 and p['media_type']=='VIDEO' and i>6]
fails=[]
with cf.ThreadPoolExecutor(10) as ex:
    for n,f in enumerate(cf.as_completed({ex.submit(work,i):i for i in todo}),1):
        try: i,st=f.result()
        except Exception as e: i,st='?',repr(e)[:80]; fails.append(st)
        if st not in('ok','cached'): fails.append((i,st))
        if n%50==0: print(n,'/',len(todo),flush=True)
items=[]
for i in todo:
    if not os.path.exists(f'frames/p{i:03d}.jpg'): continue
    a,b,s=title(d[i-1].get('caption'))
    items.append({'img':f'frames/p{i:03d}.jpg','a':a,'b':b,'sub':s,'out':f'out/p{i:03d}.jpg','pos':i})
json.dump(items,open('items_all.json','w'),ensure_ascii=False)
print('done',len(items),'fails',fails[:20])
