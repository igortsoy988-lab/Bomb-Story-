// node render3d.js page.html out.mp4 seconds [fps] — покадровый рендер 3D-страницы через локальный сервер
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');
const [page,out,secA,fpsA]=process.argv.slice(2);const fps=+(fpsA||30),secs=+secA;const port=8700+Math.floor(Math.random()*200);
const srv=spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{cwd:__dirname,stdio:'ignore'});
(async()=>{await new Promise(r=>setTimeout(r,800));const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
 await p.goto(`http://127.0.0.1:${port}/${page}`);await p.waitForFunction('window.ready===true',null,{timeout:60000});
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r',String(fps),out],{stdio:['pipe','inherit','inherit']});
 const n=Math.round(secs*fps),t0=Date.now();for(let f=0;f<n;f++){await p.evaluate(t=>window.renderFrame(t),f/fps);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f===9)console.log('ms/frame',Math.round((Date.now()-t0)/10));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();srv.kill();})().catch(e=>{console.log(e);srv.kill();process.exit(1)});
