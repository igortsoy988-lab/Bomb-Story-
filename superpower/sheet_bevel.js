const A=require('../episode1/art.js'),V=require('../silbon/silbon_art2.js'),B=require('./super_blocky.js'),P=require('./super_art.js');const {chromium}=require('playwright');
const cell=(inner,label)=>`<div class="c"><svg viewBox="0 0 1080 1920">${A.defs()}${V.defs2(3)}${B.bdefs()}${P.sdefs()}${inner}</svg><p>${label}</p></div>`;
const html=`<html><body style="margin:0;background:#06080d;color:#e9e2d0;font-family:Inter,sans-serif;width:2160px;padding:40px;box-sizing:border-box"><style>.row{display:flex;gap:24px}.c{flex:1}.c svg{width:100%;border-radius:14px}p{font-size:28px}</style><div class="row">
${cell(B.city(1),'Город: модульные здания')}
${cell(`<rect width="1080" height="1920" fill="#cfe6ff"/><g transform="translate(540,2600) scale(4.2)">${B.char({face:'smile',shirt:'#3a7ad8',hair:'#3a2414'},1)}</g>`,'Фаски на блоках')}
${cell(P.stage(B,1),'Сцена')}${cell(B.city(1,{sky:'nightSky'}),'Ночь')}</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2160,height:1200}});p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(html);await p.screenshot({path:process.argv[2],fullPage:true});await b.close();})();
