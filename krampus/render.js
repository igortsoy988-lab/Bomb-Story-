// node render.js timing.json out.mp4 [fps] — рендер видеоряда «El Silbón»
const fs=require('fs'),{chromium}=require('playwright'),{spawn}=require('child_process');
const [timingF,out,fpsA]=process.argv.slice(2);const fps=+(fpsA||30);const T=JSON.parse(fs.readFileSync(timingF,'utf8'));
const html=`<html><body style="margin:0;background:#000"><div id="v"></div><script>const module={};${fs.readFileSync(__dirname+'/../episode1/art.js','utf8')};window.A=module.exports;</script><script>{const module={};${fs.readFileSync(__dirname+'/../silbon/silbon_art.js','utf8')};window.SB=module.exports;}{const module={};${fs.readFileSync(__dirname+'/../silbon/silbon_art2.js','utf8')};window.SB2=module.exports;}{const module={};${fs.readFileSync(__dirname+'/krampus_art.js','utf8')};window.KR=module.exports;}window.TIMING=${JSON.stringify(T)};</script><script>${fs.readFileSync(__dirname+'/scenes.js','utf8')}</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(html);
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r',String(fps),out],{stdio:['pipe','inherit','inherit']});
 const n=Math.round(T.end*fps);for(let f=0;f<n;f++){const t=f/fps;await p.evaluate(t=>{document.getElementById('v').innerHTML=draw(t)},t);
  const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();})();
