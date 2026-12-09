// node render.js <carousel.json> <outdir>
// carousel.json: {name, slides:[{type?, img?, kicker?, big?, h, p?, a?, b?}]}
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [,,file,out]=process.argv;const c=JSON.parse(fs.readFileSync(file,'utf8'));
const base=path.dirname(path.resolve(file));fs.mkdirSync(out,{recursive:true});
const abs=p=>p&&('file://'+path.resolve(base,p));
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});
const n=c.slides.length;
for(let i=0;i<n;i++){const s={...c.slides[i],i:i+1,n};
 if(s.img)s.img=abs(s.img);if(s.a)s.a={...s.a,img:abs(s.a.img)};if(s.b)s.b={...s.b,img:abs(s.b.img)};
 await pg.goto('file://'+path.resolve(__dirname,'slide.html')+'?k='+i+'#'+encodeURIComponent(JSON.stringify(s)));
 await pg.waitForSelector('body[data-ready]');await pg.waitForTimeout(100);
 const o=path.join(out,`${c.name}-${String(i+1).padStart(2,'0')}.jpg`);await pg.screenshot({path:o,type:'jpeg',quality:92});console.log(o)}
await b.close()})();
