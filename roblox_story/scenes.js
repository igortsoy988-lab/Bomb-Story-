// Сцены серии 1. Выполняется в браузере: нужен глобальный A (art.js) и TIMING.
// draw(t) возвращает SVG кадра 1080x1920.
(function(){
const W=1080,H=1920;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=clamp(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;};
const lerp=(a,b,k)=>a+(b-a)*k;
function hash(n){const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);}
const place=(svg,x,y,s=1,flip=1)=>`<g transform="translate(${x},${y}) scale(${s*flip},${s})">${svg}</g>`;

const T=window.TIMING; // {lines:[{s,e,text}], words:[{w,s,e,line}], end}
// время слова: первое слово строки li, начинающееся с prefix
function wt(li,prefix){const w=T.words.find(w=>w.line===li&&w.w.toLowerCase().replace(/[^а-яё]/g,'').startsWith(prefix));return w?w.s:T.lines[li].s;}
const sceneStart=i=>i===0?0:T.lines[i].s-0.15;
const sceneEnd=i=>i<T.lines.length-1?sceneStart(i+1):T.end;

function shard(x,y,s=1,a=1){return `<g transform="translate(${x},${y}) scale(${s})" opacity="${a}">
 <circle r="70" fill="url(#glowR)" opacity=".8"/>
 <path d="M-26,8 L-10,-30 L18,-24 L30,4 L8,30 L-20,26Z" fill="#2fae8f"/>
 <path d="M-10,-30 L18,-24 L4,0 L-26,8Z" fill="#9dffe4"/><path d="M4,0 L30,4 L8,30Z" fill="#1d7f68"/></g>`;}
function embers(t,n=40,strength=1){let s='';for(let i=0;i<n;i++){const sp=120+hash(i)*220,x=((hash(i+3)*W*1.4)+t*sp*1.6)%(W*1.4)-W*.2,y=H-(((hash(i+7)*H)+t*sp)%(H+100)),r=2+hash(i+9)*4,f=.5+.5*Math.sin(t*6+i);s+=`<circle cx="${x+Math.sin(t*2+i)*30}" cy="${y}" r="${r}" fill="${i%5?'#ff8a3a':'#ffd27a'}" opacity="${(.35+.5*f)*strength}"/>`}return s;}
function beamCone(x,y,ang,len,width,grad='beamW',op=.6){return `<g transform="translate(${x},${y}) rotate(${ang})" opacity="${op}"><path d="M0,0 L${-width/2},${len} L${width/2},${len}Z" fill="url(#${grad})"/></g>`;}
function smoke(t,cx,cy,n=6){let s='';for(let i=0;i<n;i++){const k=((t*.18+i/n)%1);s+=`<circle cx="${cx+Math.sin(i*2+t)*60+(k*120)}" cy="${cy-k*700}" r="${60+k*160}" fill="#2a2228" opacity="${.35*(1-k)}" filter="url(#blur20)"/>`}return s;}
function hand(x,y,s=1,flip=1,skin='#c99a7a',sleeve='#2a382f'){return place(`<rect x="-260" y="-40" width="220" height="110" rx="40" fill="${sleeve}"/><ellipse cx="0" cy="10" rx="90" ry="64" fill="${skin}"/><rect x="40" y="-30" width="90" height="34" rx="17" fill="${skin}"/><rect x="40" y="8" width="96" height="34" rx="17" fill="${skin}"/><rect x="34" y="44" width="84" height="32" rx="16" fill="${skin}"/><rect x="-10" y="-74" width="80" height="34" rx="17" fill="${skin}" transform="rotate(-25 0 -50)"/>`,x,y,s,flip);}
function bottle(x,y,s=1,t=0){const w=Math.sin(t*5)*6;return place(`<rect x="-60" y="-200" width="120" height="330" rx="30" fill="#8fd3f0" opacity=".8"/><path d="M-60,${-60+w} Q0,${-80-w} 60,${-60+w} L60,100 Q60,130 30,130 L-30,130 Q-60,130 -60,100Z" fill="#4aa8d8" opacity=".8"/><rect x="-34" y="-250" width="68" height="56" rx="8" fill="#2d6b8c"/><rect x="-42" y="-160" width="20" height="230" rx="10" fill="#fff" opacity=".35"/>`,x,y,s);}

// ---------- сцены «В этом городе нельзя плакать» ----------
const V=window.SB2,B=window.BL;const S=[];
const dark=(o)=>`<rect width="1080" height="1920" fill="#000" opacity="${o}"/>`;
const tint=(c,o)=>`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`;
const flash=(lt,at,o=.55,c='#fff')=>lt>at&&lt<at+.08?`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`:'';
const ch=(x,y,s,o,t,f=1)=>`<g transform="translate(${x},${y}) scale(${s*f},${s})">${B.char(o,t)}</g>`;
const HERO={shirt:'#3a7ad8',hair:'#3a2414',skin:'#f2c79c'};
const MASK={face:'mask',shirt:'#f0f0f0',pants:'#e0e0e0',tall:1.25};
const MOM={shirt:'#f0f0f0',pants:'#e0e0e0',hair:'#6a3a1a',skin:'#f2c79c',tall:1.25,longHair:1};
const crowd=(t,n,seed=1,y=1700,s=1.1,o={})=>{let r='';const cs=['#e85a5a','#5ac85a','#d8a040','#8a5ae8','#e8e85a','#5ae8e8'];for(let i=0;i<n;i++){const x=((i*260+t*90*(i%2?1:-1)*(o.walk??1))%1400+1400)%1400-160;r+=ch(x,y+(i%2)*30,s,Object.assign({face:'smile',shirt:cs[i%6],hair:['#3a2414','#111','#d8a040','#6a3a1a'][i%4],skin:['#f2c79c','#c88a5a','#8a5a3a'][i%3],walk:o.walk??1,ph:t*6+i},o.over||{}),t,i%2?1:-1)}return r;};
// 0 нельзя плакать — слеза падает в кадр
S[0]=(lt,d)=>{const tk=wt(0,'слезу')-sceneStart(0);return {cam:{z:lerp(1.1,1.0,lt/d),cx:540,cy:1200},svg:`${B.city(lt)}${crowd(lt,6)}${lt>tk-.4?B.bigTear(540,300,2.2,ease((lt-tk+.4)/1.2)):''}${flash(lt,tk+.8,.4,'#5ac8ff')}`};};
// 1 камеры на столбах — ищут мокрые глаза
S[1]=(lt,d)=>({cam:{z:lerp(1.0,1.45,ease(lt/d)),cx:260,cy:1000},svg:`${B.city(lt)}${B.camera(200,1080,1.2,lt,-14+Math.sin(lt*1.5)*22)}${B.camera(880,1120,1,lt,194+Math.sin(lt*1.2+1)*20)}${crowd(lt,4,2,1760,1)}`});
// 2 все улыбаются — даже на похоронах
S[2]=(lt,d)=>({cam:{z:lerp(1.0,1.15,lt/d),cx:540,cy:1500},svg:`${B.funeral(lt)}${[0,1,2,3].map(i=>ch(170+i*250,1820,1.25,{face:'smile',shirt:'#1a1a1a',pants:'#111',hair:['#3a2414','#111','#d8a040','#6a3a1a'][i],tilt:Math.sin(lt*2+i)*2},lt)).join('')}`});
// 3 ушла мама — держался весь день (улыбка дрожит)
S[3]=(lt,d)=>({cam:{z:lerp(1.0,1.12,lt/d),cx:540,cy:1100},svg:`<rect width="1080" height="1920" fill="#2a2440"/>${B.photo(760,900,1.0,lt)}${ch(380,2500,4.2,Object.assign({face:'forced'},HERO),lt)}`});
// 4 ночью в комнате — не выдержал
S[4]=(lt,d)=>({cam:{z:lerp(1.0,1.1,lt/d),cx:540,cy:1300},svg:`${B.bedroom(lt,{scan:.6})}${ch(380,1700,1.4,Object.assign({face:'sad'},HERO),lt)}`});
// 5 одна слеза — всего одна (крупно)
S[5]=(lt,d)=>{const k=clamp(lt/(d*.8));return {cam:{z:lerp(1.0,1.2,k),cx:520,cy:1000},svg:`<rect width="1080" height="1920" fill="#0c0e1c"/>${ch(540,2600,5,Object.assign({face:'cry',tear:k},HERO),lt)}<circle cx="440" cy="${960+k*200}" r="${120}" fill="url(#tearG)" opacity="${.25*k}"/>${k>.95?tint('#ff2a2a',.12*Math.abs(Math.sin(lt*8))):''}`};};
// 6 стук в дверь
S[6]=(lt,d)=>{const tk=wt(6,'постучали')-sceneStart(6);const hits=[tk,tk+.35,tk+.7];const h=hits.some(x=>lt>x&&lt<x+.1);return {cam:{z:1.15,cx:860,cy:1150,x:h?Math.sin(lt*90)*12:0},svg:`${B.bedroom(lt,{scan:.3})}<rect x="760" y="1376" width="246" height="8" fill="#ff2a2a" opacity="${.4+.4*Math.sin(lt*10)}"/>${ch(330,1700,1.4,Object.assign({face:'scared'},HERO),lt)}`,ca:h?.5:0};};
// 7 на пороге — Улыбчивые
S[7]=(lt,d)=>({cam:{z:lerp(1.0,1.25,ease(lt/d)),cx:540,cy:1150},svg:`<rect width="1080" height="1920" fill="#06060a"/><rect x="200" y="420" width="680" height="1420" fill="#f0e8e8" opacity=".12"/><circle cx="540" cy="900" r="700" fill="url(#redScan)" opacity=".5"/>${[0,1,2].map(i=>ch(300+i*240,1820,1.6,Object.assign({tilt:Math.sin(lt+i)*3},MASK),lt)).join('')}${flash(lt,0,.4)}`});
// 8 спрятался в шкаф, зажал рот (вид из щели)
S[8]=(lt,d)=>{const br=Math.sin(lt*6)*4;return {cam:{z:1.0,cx:540,cy:960,y:br},svg:B.wardrobeView(lt,{gap:150,inner:`${B.bedroom(lt,{scan:.5,door:false})}${ch(lerp(1000,760,lt/d),1820,1.7,MASK,lt)}`})+`<g transform="translate(160,1560)">${hand(0,0,1.6,1).replace(/#2a382f/g,'#3a7ad8').replace(/#c99a7a/g,'#f2c79c')}</g>`};};
// 9 прошли мимо — один остановился
S[9]=(lt,d)=>{const ts=wt(9,'остановился')-sceneStart(9);const x1=lerp(900,100,clamp(lt/d)),x2=lt<ts?lerp(1100,560,clamp(lt/ts)):560;return {cam:{z:1.0,cx:540,cy:960},svg:B.wardrobeView(lt,{gap:150,inner:`${B.bedroom(lt,{scan:.5,door:false})}${ch(x1,1820,1.7,Object.assign({walk:1,ph:lt*6},MASK),lt)}${ch(x2,1820,1.8,Object.assign({walk:lt<ts?1:0,ph:lt*6},MASK),lt)}`})};};
// 10 тихо всхлипнул (плечи вздрагивают)
S[10]=(lt,d)=>{const sob=Math.abs(Math.sin(lt*7))>.85?6:0;return {cam:{z:lerp(1.0,1.3,lt/d),cx:540,cy:900},svg:B.wardrobeView(lt,{gap:180,inner:`<rect width="1080" height="1920" fill="#0c0e1c"/><g transform="translate(0,${sob})">${ch(560,1880,2.2,MASK,lt)}</g>`})};};
// 11 под нарисованной улыбкой — слёзы
S[11]=(lt,d)=>({cam:{z:lerp(1.0,1.15,lt/d),cx:540,cy:1000},svg:`<rect width="1080" height="1920" fill="#06060a"/>${ch(540,2900,6,Object.assign({tears:clamp(lt/(d*.8))},MASK),lt)}${tint('#5ac8ff',.05)}`});
// 12 снял маску — это мама
S[12]=(lt,d)=>{const tm=wt(12,'мама')-sceneStart(12),tr=wt(12,'снял')-sceneStart(12),k=ease((lt-tr)/.6);
 return {cam:{z:1.0,cx:540,cy:1000,x:lt>tm&&lt<tm+.3?Math.sin(lt*80)*12:0},svg:`<rect width="1080" height="1920" fill="#06060a"/>${ch(540,2900,6,Object.assign({face:k>.5?'cry':'mask',tear:(lt*.7)%1,tears:1},k>.5?MOM:MASK),lt)}
 ${k>0&&k<1?`<g transform="translate(${lerp(540,700,k)},${lerp(850,1700,k)}) rotate(${k*70}) scale(4)"><rect x="-52" y="-56" width="104" height="104" rx="6" fill="#f4f2ea"/>${B.face('mask',lt)}</g>`:''}${flash(lt,tm,.5)}`,ca:lt>tm&&lt<tm+.5?1:0};};
// 13 «Нас просто перекрашивают» — протягивает маску; обрыв
S[13]=(lt,d)=>{const te=T.lines[13].e-sceneStart(13);if(lt>te+.3){const tx=clamp((lt-te-.8)/.4);return {cam:{z:1,cx:540,cy:960},svg:`${dark(1)}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="900" font-size="64" font-weight="900" fill="#5ac8ff">В ЭТОМ ГОРОДЕ</text><text x="540" y="980" font-size="64" font-weight="900" fill="#ffffff">НЕЛЬЗЯ ПЛАКАТЬ</text><text x="540" y="1100" font-size="52" font-weight="900" fill="#ff4a4a">ЧАСТЬ 2?</text></g>`};}
 const k=ease(lt/1.5);return {cam:{z:lerp(1.0,1.3,ease(lt/(te+.3))),cx:540,cy:1050},svg:`<rect width="1080" height="1920" fill="#06060a"/><circle cx="540" cy="1000" r="800" fill="url(#redScan)" opacity=".25"/>${ch(540,2700,4.5,Object.assign({face:'sad',tear:(lt*.7)%1,armR:-lerp(0,80,k)},MOM),lt)}
 <g transform="translate(${lerp(840,760,k)},${lerp(1700,1560,k)}) scale(${lerp(2,3.0,k)}) rotate(-8)"><rect x="-52" y="-56" width="104" height="104" rx="6" fill="#f4f2ea"/>${B.face('mask',lt)}</g>`};};

// ---------- субтитры ----------
const KEY={нельзя:'#ff4a4a',плакать:'#5ac8ff',слезу:'#5ac8ff',забирают:'#ff4a4a',камеры:'#ff4a4a',мокрые:'#5ac8ff',глаза:'#5ac8ff',улыбаются:'#ffd24a',похоронах:'#ff4a4a',мама:'#ff8ad8',держался:'#ffd24a',выдержал:'#5ac8ff',слеза:'#5ac8ff',одна:'#5ac8ff',постучали:'#ff4a4a',улыбчивые:'#ffffff',улыбками:'#ff4a4a',шкаф:'#ffd24a',рот:'#ffd24a',остановился:'#ff4a4a',всхлипнул:'#5ac8ff',слёзы:'#5ac8ff',маску:'#ffffff',мамой:'#ff8ad8',уходит:'#ff4a4a',перекрашивают:'#ff4a4a'};
function chunks(line){const ws=T.words.filter(w=>w.line===line);const out=[];let cur=[];for(const w of ws){cur.push(w);const brk=/[.,!?…:—]$/.test(w.w)||cur.length>=3||cur.map(x=>x.w).join(' ').length>16;if(brk){out.push(cur);cur=[]}}if(cur.length)out.push(cur);return out;}
const CH=T.lines.map((_,i)=>chunks(i));
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function subs(t){let li=T.lines.findIndex(l=>t>=l.s-0.05&&t<=l.e+0.35);if(li<0)return '';
 const ch=CH[li].find(c=>t>=c[0].s-0.05&&t<=c[c.length-1].e+0.3)||CH[li].filter(c=>c[0].s<=t).pop();if(!ch)return '';
 const fs=Math.min(86,Math.floor(1700/Math.max(1,ch.map(w=>w.w).join(' ').length)));let words=ch.map(w=>{const bare=w.w.toLowerCase().replace(/[^а-яё]/g,'');const on=t>=w.s;const col=KEY[bare]||(on?'#ffffff':'#8a8f99');const pop=t>=w.s&&t<w.s+.15?1.12:1;return {w:w.w.replace(/[«»]/g,''),col:on?col:'#8a8f99',on,pop,key:!!KEY[bare]};});
 const txt=words.map(o=>`<tspan fill="${o.col}" ${o.key&&o.on?'font-weight="900"':''}>${esc(o.w)}</tspan>`).join(' ');
 return `<g font-family="Inter" font-weight="800" font-size="${fs}" text-anchor="middle"><text x="540" y="1440" stroke="#000" stroke-width="16" stroke-linejoin="round" fill="#000" opacity=".85">${esc(words.map(o=>o.w).join(' '))}</text><text x="540" y="1440">${txt}</text></g>`;}

window.draw=function(t){let i=0;while(i<S.length-1&&t>=sceneEnd(i))i++;const st=sceneStart(i),d=sceneEnd(i)-st,lt=t-st;
 const r=S[i](lt,d,t),c=Object.assign({z:1,cx:540,cy:960,x:0,y:0},r.cam);c.x+=Math.sin(t*1.7)*4+Math.sin(t*3.3)*2;c.y+=Math.cos(t*1.3)*4+Math.sin(t*2.6)*2;
 const kw=T.words.filter(w=>w.s<=t&&KEY[w.w.toLowerCase().replace(/[^а-яё]/g,'')]).pop();if(kw)c.z*=1+.06*Math.exp(-(t-kw.s)*7);
 const cam=`translate(${540+c.x},${960+c.y}) scale(${c.z}) translate(${-c.cx},${-c.cy})`;
 const fadeIn=clamp(lt/.06),cut=i>0?fadeIn:1;
 const title='';const hud='';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${A.defs()}${V.defs2(Math.floor(t*30))}${B.bdefs()}
 <defs><filter id="caR"><feColorMatrix values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter><filter id="caC"><feColorMatrix values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"/></filter><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".95"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="#000"/><g transform="${cam}">${r.svg}</g>${r.ca?`<g transform="translate(${10*r.ca},0) ${cam}" opacity=".35" filter="url(#caR)">${r.svg}</g><g transform="translate(${-10*r.ca},0) ${cam}" opacity=".35" filter="url(#caC)">${r.svg}</g>`:''}
 
 <rect width="1080" height="1920" fill="url(#vig)"/><rect width="1080" height="1920" fill="#000" opacity="${(1-cut)*.9+0.04*hash(Math.floor(t*30))}"/>
 <rect width="1080" height="1920" filter="url(#grain2)" opacity=".05"/>${hud}${title}${subs(t)}</svg>`;};
})();
