// node render.mjs frames <start> <end> [outdir] | at <t,t,..> | sheet
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';const {chromium}=createRequire(import.meta.url)('playwright');
const [,,mode,a,b,out='out/frames']=process.argv;const root=path.dirname(new URL(import.meta.url).pathname);
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/,'/index.html'));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':{'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2'}[path.extname(f)]||'application/octet-stream'});r.end(d||'')})}).listen(0);
const br=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await br.newPage({viewport:{width:1080,height:1920}});p.setDefaultTimeout(600000);
p.on('console',m=>{if(m.type()!=='log'&&!/GPU stall/.test(m.text()))console.log('[page]',m.text().slice(0,900))});p.on('pageerror',e=>console.log('[err]',e.stack));
const TL=JSON.parse(fs.readFileSync(path.join(root,'timeline.json')));const PG=process.env.PAGE;await p.addInitScript(c=>{window.CAPS=c},TL.caps[PG]);
await p.goto(`http://localhost:${srv.address().port}/${process.env.PAGE||"clean1"}.html?sc=${process.env.SC||1.5}`);await p.waitForFunction('window.ready',null,{timeout:45000});
const grab=async(js,f)=>{const t0=Date.now();const d=await p.evaluate(`(()=>{${js};return document.querySelector('canvas').toDataURL('image/jpeg',.97)})()`);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));return Date.now()-t0};
if(mode==='at')for(const t of a.split(','))console.log(t,await grab(`renderAt(${t})`,`out/test/t${t}.jpg`),'ms');
if(mode==="audit")for(let i=0;i<3;i++)await grab(`audit(${i})`,`out/audit/${i}.jpg`);
if(mode==='sheet')for(let i=0;i<+(process.env.N||7);i++)await grab(`sheet(${i})`,`out/sheet/${i}.jpg`);
if(mode==='pic')await grab(`pic(${a})`,`out/pic/${a}.jpg`);
if(mode==='frames')for(let f=+a;f<+b;f++){const n=await grab(`renderAt(${f}/30+1e-4)`,`${out}/${String(f).padStart(4,'0')}.jpg`);if(f%10==0)console.log(f,n)}
if(mode==='line')for(let f=+a;f<+b;f++){const[n,t]=TL.frames[f];if(n!==PG)continue;await grab(`renderAt(${t})`,`${out}/${String(f).padStart(4,'0')}.jpg`)}
await br.close();srv.close();
