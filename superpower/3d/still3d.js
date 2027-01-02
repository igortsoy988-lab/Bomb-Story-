// node still3d.js page.html out.png t1,t2,...
const {chromium}=require('playwright'),{spawn}=require('child_process');const [page,out,ts]=process.argv.slice(2);const port=8900+Math.floor(Math.random()*90);
const srv=spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{cwd:__dirname,stdio:'ignore'});
(async()=>{await new Promise(r=>setTimeout(r,800));const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto(`http://127.0.0.1:${port}/${page}`);await p.waitForFunction('window.ready===true',null,{timeout:60000});let i=0;const files=[];
 for(const t of ts.split(',').map(Number)){await p.evaluate(t=>window.renderFrame(t),t);const f=out.replace('.png',`_${i++}.png`);await p.screenshot({path:f});files.push(f);}
 await b.close();srv.kill();console.log(files.join(' '));})().catch(e=>{console.log(e);srv.kill();process.exit(1)});
