const fs=require('fs'),{chromium}=require('playwright');const T=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const ts=process.argv[4].split(',').map(Number);
const r=fs.readFileSync(__dirname+'/render.js','utf8');const m=r.match(/const html=`([\s\S]*?)`;\n\(async/);
const html=eval('`'+m[1]+'`');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080*ts.length,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(html);
 await p.evaluate(ts=>{document.body.style.display='flex';document.getElementById('v').innerHTML=ts.map(t=>draw(t)).join('');},ts);
 await p.screenshot({path:process.argv[3]});await b.close();})();
