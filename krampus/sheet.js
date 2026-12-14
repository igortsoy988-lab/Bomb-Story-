const A=require('../episode1/art.js'),V=require('../silbon/silbon_art2.js'),K=require('./krampus_art.js');const {chromium}=require('playwright');
const cell=(inner,label)=>`<div class="c"><svg viewBox="0 0 1080 1920">${A.defs()}${V.defs2(3)}${K.kdefs()}${inner}<rect width="1080" height="1920" filter="url(#grain2)" opacity=".1"/></svg><p>${label}</p></div>`;
const html=`<html><body style="margin:0;background:#06080d;color:#e9e2d0;font-family:Inter,sans-serif;width:2160px;padding:40px;box-sizing:border-box">
<style>.row{display:flex;gap:24px;margin-bottom:30px}.c{flex:1}.c svg{width:100%;border-radius:14px}p{font-size:28px;margin:10px 0 16px}h1{font-size:52px;margin:0 0 20px;color:#ff7a4a}</style>
<h1>KRAMPUS — модель и мир</h1><div class="row">
${cell(K.snowField(1,{mid:`<g transform="translate(470,1820) scale(1.15)">${K.krampus({phase:.6,jaw:.4,tongue:.5},1)}</g>`}),'Крампус: шаг')}
${cell(`<rect width="1080" height="1920" fill="#020203"/><g transform="translate(470,1820) scale(1.15)">${K.krampus({phase:2.2,arm:1,jaw:1,tongue:1,tilt:-12},2)}</g>`,'Рык: челюсть, язык, тянется')}
${cell(`<rect width="1080" height="1920" fill="#020203"/><g transform="translate(320,2700) scale(2.2)">${K.krampus({phase:0,jaw:.6,tongue:.3,tilt:10},3)}</g>`,'Крупно: рога, глаза')}
${cell(K.village(1,[1,1,0,1,1,0,1]),'Деревня ночью')}</div>
<div class="row">${cell(K.room(1)+`<g transform="translate(330,1800) scale(1.6)">${V.hero2({})}</g><g transform="translate(760,1820) scale(1.2)">${K.kid({})}</g>`,'Комната: герой и брат')}
${cell(K.windowIn(1,{outside:K.snowField(1,{mtn:false,hz:700})}),'Окно изнутри')}
${cell(K.snowField(1,{hz:900,mtn:false,mid:[0,1,2,3,4,5].map(i=>K.hoofPrint(400+(i%2)*120,1800-i*150,1.4-i*.12)).join('')}),'Следы копыт')}
${cell(K.doorK(1),'Дверь, снег в щели')}</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2160,height:1400}});p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(html);await p.screenshot({path:process.argv[2],fullPage:true});await b.close();})();
