const A=require('../episode1/art.js'),V=require('../silbon/silbon_art2.js'),B=require('./blocky_art.js');const {chromium}=require('playwright');
const cell=(inner,label)=>`<div class="c"><svg viewBox="0 0 1080 1920">${A.defs()}${V.defs2(3)}${B.bdefs()}${inner}</svg><p>${label}</p></div>`;
const html=`<html><body style="margin:0;background:#06080d;color:#e9e2d0;font-family:Inter,sans-serif;width:2160px;padding:40px;box-sizing:border-box">
<style>.row{display:flex;gap:24px;margin-bottom:30px}.c{flex:1}.c svg{width:100%;border-radius:14px}p{font-size:28px;margin:10px 0 16px}h1{font-size:52px;margin:0 0 20px;color:#5ac8ff}</style>
<h1>«В этом городе нельзя плакать» — блочный мир</h1><div class="row">
${cell(B.city(1)+B.camera(180,1060,1,1,-10)+`<g transform="translate(540,1700) scale(1.4)">${B.char({face:'smile',hair:'#3a2414'},1)}</g><g transform="translate(860,1700) scale(1.3)">${B.char({face:'smile',shirt:'#e85a5a',hair:'#d8a040',skin:'#c88a5a'},1)}</g>`,'Город: все улыбаются, камеры')}
${cell(B.funeral(1)+[0,1,2,3].map(i=>`<g transform="translate(${170+i*250},1800) scale(1.2)">${B.char({face:'smile',shirt:'#1a1a1a',pants:'#111',hair:['#3a2414','#111','#d8a040','#6a3a1a'][i]},1)}</g>`).join(''),'Похороны')}
${cell(B.bedroom(1,{scan:1})+`<g transform="translate(400,1700) scale(1.3)">${B.char({face:'cry',hair:'#3a2414'},1)}</g>`,'Комната ночью, сканирование')}
${cell(`<rect width="1080" height="1920" fill="#0a0a12"/>`+[0,1,2].map(i=>`<g transform="translate(${260+i*280},1800) scale(1.6)">${B.char({face:'mask',shirt:'#f0f0f0',pants:'#e0e0e0',tall:1.25,tears:i==1?.8:0},1)}</g>`).join(''),'Улыбчивые (у одного — слёзы)')}</div>
<div class="row">${cell(`<rect width="1080" height="1920" fill="#0c0e1c"/><g transform="translate(540,2600) scale(5)">${B.char({face:'cry',hair:'#3a2414',tear:.6},1)}</g>`,'Крупно: слеза')}
${cell(B.photo(540,960,1.6),'Фото мамы')}${cell(B.wardrobeView(1,{gap:140,inner:B.bedroom(1)}),'Вид из шкафа')}
${cell(`<rect width="1080" height="1920" fill="#0a0a12"/><g transform="translate(540,1800) scale(2)">${B.char({face:'sad',shirt:'#f0f0f0',pants:'#e0e0e0',hair:'#6a3a1a',tall:1.25,armR:-100},1)}</g>`,'Мама без маски')}</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2160,height:1400}});p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(html);await p.screenshot({path:process.argv[2],fullPage:true});await b.close();})();
