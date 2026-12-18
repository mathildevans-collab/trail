const {chromium}=require('playwright');const fs=require('fs'),vm=require('vm');
const T='/home/claude/trail/';
const c={console,Math,Date,JSON};c.window=c;vm.createContext(c);
['data.js','exo.js','exo-data.js','exo-mob.js','exo-new.js','exo-txt.js'].forEach(f=>vm.runInContext(fs.readFileSync(T+f,'utf8')+(f=='data.js'?';this.RENFO=RENFO;this.RENFO_ROUTE=RENFO_ROUTE;this.MOBS=MOBS;this.WARM=typeof WARM!=="undefined"?WARM:{};':''),c));
const used=new Set();
function add(n){const id=c.EXO.find(n);if(id)used.add(id)}
[c.RENFO,c.RENFO_ROUTE].forEach(R=>Object.keys(R).forEach(k=>['warm','ex','fin'].forEach(p=>(R[k][p]||[]).forEach(e=>add(e[0])))));
Object.keys(c.MOBS).forEach(k=>c.MOBS[k].ex.forEach(e=>add(e[0])));
const only=process.argv.slice(2);const ids=[...used].filter(id=>!only.length||only.includes(id)).filter(id=>!['footroll','hamstep','stepup','downstep','bulgarian','balancepad','rowbag','hamslide','pushup','doorpec'].includes(id));
if(!only.length)fs.writeFileSync('ids.json',JSON.stringify(ids));console.log(ids.length,ids.join(' '));
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-gl=angle']});
const p=await b.newPage();await p.route('**/*',async r=>{const u=new URL(r.request().url());let f=u.pathname==='/'?'r.html':u.pathname.slice(1);for(const d of['/home/claude/m3d/','/home/claude/trail/']){if(fs.existsSync(d+f)&&fs.statSync(d+f).isFile())return r.fulfill({path:d+f})}r.fulfill({status:404,body:''})});
await p.goto('http://x.test/r.html');await p.waitForFunction(()=>document.title==='ok');
for(const g of ['f','m']){fs.mkdirSync('out/'+g,{recursive:true});for(const id of ids){const r=await p.evaluate(([id,f])=>renderPair(id,f),[id,g==='f']);r.forEach((u,i)=>fs.writeFileSync('out/'+g+'/'+id+'-'+'ab'[i]+'.png',Buffer.from(u.split(',')[1],'base64')))}}
await b.close()})();
