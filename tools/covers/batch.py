import json,sys,os,csv,subprocess,shutil
sys.path.insert(0,'.'); from titles import title
mx=int(sys.argv[1]); R='/home/user/Ai-videos-/covers'
d=json.load(open('all/media.json'))
items=[]
for i in range(7,mx+1):
    f=f'frames/p{i:03d}.jpg'
    if not os.path.exists(f) or os.path.exists(f'out/p{i:03d}.jpg'): continue
    a,b,s=title(d[i-1].get('caption')); items.append({'img':f,'a':a,'b':b,'sub':s,'out':f'out/p{i:03d}.jpg'})
json.dump(items,open('items_batch.json','w'),ensure_ascii=False)
if items: subprocess.run(['node','render.js','items_batch.json'],check=True,stdout=subprocess.DEVNULL)
os.makedirs(R+'/instagram',exist_ok=True)
rows=[]
for i in range(1,len(d)+1):
    o=f'out/p{i:03d}.jpg'
    if i<=6 or not os.path.exists(o): continue
    shutil.copy(o,f'{R}/instagram/p{i:03d}.jpg'); p=d[i-1]
    a,b,s=title(p.get('caption'))
    rows.append([f'p{i:03d}',i,p['timestamp'][:10],(p.get('caption') or '').replace('\n',' ')[:80],p['permalink'],' × '.join(x for x in (a,b) if x)])
with open(R+'/manifest.csv','w',newline='',encoding='utf-8-sig') as f:
    w=csv.writer(f); w.writerow(['file','grid_position','date','caption_start','permalink','cover_title']); w.writerows(rows)
print('rendered',len(items),'manifest rows',len(rows))
