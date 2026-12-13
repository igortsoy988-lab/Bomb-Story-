const A=require('../episode1/art.js'),S=require('./silbon_art2.js');const {chromium}=require('playwright');
const cell=(inner,label)=>`<div class="c"><svg viewBox="0 0 1080 1920">${A.defs()}${S.defs2(3)}${inner}<rect width="1080" height="1920" filter="url(#grain2)" opacity=".1"/></svg><p>${label}</p></div>`;
const html=`<html><body style="margin:0;background:#06080d;color:#e9e2d0;font-family:Inter,sans-serif;width:2160px;padding:40px;box-sizing:border-box">
<style>.row{display:flex;gap:24px;margin-bottom:30px}.c{flex:1}.c svg{width:100%;border-radius:14px}p{font-size:28px;margin:10px 0 16px}h1{font-size:52px;margin:0 0 20px;color:#6dffd2}</style>
<h1>EL SILBÓN v2 — новый вид</h1><div class="row">
${cell(`${S.llanos2(1,{tx:200})}<g transform="translate(300,1265) scale(.18)">${S.silbon2({})}</g><g transform="translate(560,1860) scale(1.25)">${S.hero2({})}</g>`,'Льянос: свет луны, туман, трава слоями')}
${cell(`${S.llanos2(2,{tree:false,fog:.4})}<g transform="translate(540,2050) scale(1.6)">${S.silbon2({tilt:-14,eyes:1})}</g>`,'Сильбон: контровой свет')}
${cell(`<rect width="1080" height="1920" fill="#020304"/><g transform="translate(540,4400) scale(3.0)">${S.silbon2({tilt:12,eyes:1,jaw:.6})}</g>`,'Лицо в тени: челюсть, глаза-точки')}
${cell(`${S.door2(1,1)}<g transform="translate(540,1830) scale(1.08)">${S.silbon2({eyes:1,tilt:-8})}</g>`,'Дверь')}</div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2160,height:1400}});p.on('pageerror',e=>console.log('ERR',e.message));await p.setContent(html);await p.screenshot({path:process.argv[2],fullPage:true});await b.close();})();
