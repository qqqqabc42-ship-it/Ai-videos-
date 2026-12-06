import sys,subprocess,glob,os,numpy as np
from PIL import Image
v,out=sys.argv[1],sys.argv[2]
tmp=out+'_f'
fs=sorted(glob.glob(f'{tmp}/*.jpg'))
col=[np.asarray(Image.open(f).convert('RGB'),dtype=float) for f in fs[1:-1]]
arr=np.stack([c.mean(2) for c in col])
sd=arr.std(0); mov=sd>18
rows=np.where(mov.mean(1)>0.35)[0]; cols=np.where(mov.mean(0)>0.35)[0]
y0,y1,x0,x1=rows.min(),rows.max(),cols.min(),cols.max()
best=None
for k,a in enumerate(arr):
    c=a[y0:y1,x0:x1]
    lap=np.abs(4*c[1:-1,1:-1]-c[:-2,1:-1]-c[2:,1:-1]-c[1:-1,:-2]-c[1:-1,2:]).var()
    m=c.mean(); cc=col[k][y0:y1,x0:x1]; g=((cc[...,1]>cc[...,0]*1.08)&(cc[...,1]>cc[...,2]*1.08)).mean()
    score=lap**0.5*(1-abs(m-115)/115)*(1-g)**3
    if best is None or score>best[0]: best=(score,k)
idx=best[1]+1
H,W=arr.shape[1:]
im=Image.open(fs[0]); 
full=out+'_full.jpg'
subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(idx),'-i',v,'-frames:v','1','-q:v','2',full],check=True)
F=Image.open(full); sx=F.width/W; sy=F.height/H
pad=4
F.crop((int((x0+pad)*sx),int((y0+pad)*sy),int((x1-pad)*sx),int((y1-pad)*sy))).save(out+'.jpg',quality=95)
print(out,'box',(x0,y0,x1,y1),'of',(W,H),'t=',idx)
