const A=require('../episode1/art.js'),S=require('./silbon_art.js');const {chromium}=require('playwright');
const box=(vb,inner,label)=>`<div class="p"><svg viewBox="${vb}">${A.defs()}${inner}</svg><p>${label}</p></div>`;
const cell=(inner,label)=>`<div class="c"><svg viewBox="0 0 1080 1920">${A.defs()}${inner}</svg><p>${label}</p></div>`;
const html=`<html><body style="margin:0;background:#06080d;color:#e9e2d0;font-family:Inter,sans-serif;width:2160px;padding:40px;box-sizing:border-box">
<style>.row{display:flex;gap:24px;margin-bottom:30px}.p{flex:1;background:#121826;border-radius:16px;text-align:center}.p svg{width:100%;height:520px}.c{flex:1}.c svg{width:100%;border-radius:14px}p{font-size:28px;margin:10px 0 16px}h1{font-size:52px;margin:0 0 20px;color:#6dffd2}</style>
<h1>EL SILBÓN — персонажи и места</h1><div class="row">
${box('-260 -1120 520 1160',S.silbon({}),'Эль Сильбон')}${box('-170 -560 340 600',S.hero({}),'Герой')}${box('-170 -480 340 520',S.grandma(),'Бабушка')}${box('-200 -290 400 320',S.sack(0,0,1),'Мешок')}${box('-260 -180 520 220',S.moto(0,0,1,1),'Мотоцикл')}</div>
<div class="row">${cell(S.bgLlanos(1,{farm:true}),'Льянос ночью')}${cell(S.hearth(1)+'<g transform="translate(540,1500) scale(1.5)">'+S.grandma(1)+'</g>','Бабушка у очага')}${cell(S.door(1,1)+'<g transform="translate(540,1820) scale(1.25)">'+S.silbon({eyes:.8})+'</g>','Дверь фермы')}${cell(S.ruleCard(),'Правило легенды')}</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2160,height:1400}});p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(html);await p.screenshot({path:process.argv[2],fullPage:true});await b.close();})();
