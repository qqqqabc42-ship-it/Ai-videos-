const {chromium}=require('playwright');const path=require('path');
const items=JSON.parse(require('fs').readFileSync(process.argv[2]));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const it of items){const u='file://'+path.resolve('cover.html')+'?'+new URLSearchParams({img:path.resolve(it.img),a:it.a,b:it.b,sub:it.sub||''});
await p.goto(u);await p.waitForSelector('body[data-ready]');await p.waitForTimeout(150);await p.screenshot({path:it.out,type:'jpeg',quality:92});console.log(it.out)}
await b.close()})();
