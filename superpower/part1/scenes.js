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
function wt(li,prefix){const w=T.words.find(w=>w.line===li&&w.w.toLowerCase().replace(/[^a-zа-яё]/g,'').startsWith(prefix));return w?w.s:T.lines[li].s;}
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

// ---------- сцены: Part 1 ----------
const V=window.SB2,B=window.BL,P=window.SP;const S=[];
const dark=(o)=>`<rect width="1080" height="1920" fill="#000" opacity="${o}"/>`;
const tint=(c,o)=>`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`;
const flash=(lt,at,o=.55,c='#fff')=>lt>at&&lt<at+.08?`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`:'';
const ch=(x,y,s,o,t,f=1,rot=0)=>`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s*f},${s})">${B.char(o,t)}</g>`;
const HERO={shirt:'#3a7ad8',hair:'#3a2414',skin:'#f2c79c'};
const SIS={shirt:'#e85a9a',pants:'#5a3a8a',hair:'#d8a040',skin:'#f2c79c',longHair:1};
const FRIEND={shirt:'#ffd24a',pants:'#2a2a3a',hair:'#111',skin:'#8a5a3a'};
const flyer=(x,y,s,t)=>`${P.trail(x-40,y-200*s,240,0.05,'#ff8ad8')}${ch(x,y,s,Object.assign({face:'laugh',armL:-160,armR:160},SIS),t,1,-70)}`;
const sparks=(t,n=20)=>[...Array(n)].map((_,i)=>`<path d="M${(i*197+t*60)%1080},${(i*311)%1200+200} l8,-14 l8,14 l-8,14Z" fill="${['#ffd24a','#8ad8ff','#ff8ad8'][i%3]}" opacity="${.4+.5*Math.abs(Math.sin(t*4+i))}"/>`).join('');
// 0 у всех есть сила — кроме меня
S[0]=(lt,d)=>({cam:{z:lerp(1.1,1.0,lt/d),cx:540,cy:1300},svg:`${B.city(lt)}${sparks(lt)}${flyer(lerp(-300,1400,lt/d),800,.8,lt)}${ch(540,1760,1.5,Object.assign({face:'blank'},HERO),lt)}`});
// 1 сестра летает, друг — молнии
S[1]=(lt,d)=>{const tf=wt(1,'friend')-sceneStart(1);return lt<tf-.1?{cam:{z:1.05,cx:540,cy:960},svg:`${B.city(lt)}${flyer(lerp(-200,1300,lt/tf),lerp(1200,700,lt/tf),1.3,lt)}`}
 :{cam:{z:lerp(1.0,1.15,(lt-tf)/(d-tf)),cx:540,cy:1300},svg:`${B.city(lt)}${dark(.25)}${ch(540,1800,1.8,Object.assign({face:'laugh',armL:-120,armR:120},FRIEND),lt)}${P.bolt(380,1380,60,700,lt,1)}${P.bolt(700,1380,1040,720,lt,2)}${P.bolt(540,1200,560,300,lt,3,4)}${flash(lt,tf,.4,'#cfeeff')}`};};
// 2 собака телепортируется — в холодильник
S[2]=(lt,d)=>{const tt=wt(2,'teleport')-sceneStart(2),tf=wt(2,'fridge')-sceneStart(2);const gone=lt>tt+.1;return {cam:{z:1.0,cx:540,cy:1300},svg:`<rect width="1080" height="1920" fill="#f4e0c0"/><rect y="1500" width="1080" height="420" fill="#c8a880"/>${P.fridge(B,800,1520,1.1,lt>tf-.2?1:0)}
 ${!gone?P.dog(B,250,1560,1.3,lt):''}${P.tpFlash(300,1420,(lt-tt)/.4)}${lt>tf-.2?P.dog(B,740,1130,.7,lt,{sausage:1}):''}${P.tpFlash(790,1050,(lt-tf+.2)/.4)}`};};
// 3 каждый день рождения — ничего
S[3]=(lt,d)=>{const tn=wt(3,'nothing')-sceneStart(3);const yr=2021+Math.min(5,Math.floor(Math.max(0,lt-tn)*5));return {cam:{z:lerp(1.0,1.1,lt/d),cx:540,cy:1100},svg:`<rect width="1080" height="1920" fill="#2a2440"/>${ch(540,2500,4,Object.assign({face:lt<tn?'strain':'sad'},HERO),lt)}${P.cake(B,540,1700,1.6,lt)}
 ${lt>tn?`<g font-family="Inter" font-weight="900" text-anchor="middle"><rect x="740" y="280" width="260" height="220" rx="16" fill="#fff"/><rect x="740" y="280" width="260" height="60" rx="16" fill="#e85a5a"/><text x="870" y="450" font-size="96" fill="#141414">${yr}</text></g>`:''}`};};
// 4 в школе зовут «Зеро»
S[4]=(lt,d)=>({cam:{z:lerp(1.0,1.1,lt/d),cx:540,cy:1250},svg:`<rect width="1080" height="1920" fill="#d8d0c0"/><rect y="1500" width="1080" height="420" fill="#8a7a6a"/>${P.locker(B,540,1500,1.1)}${ch(160,1860,1.3,{face:'laugh',shirt:'#e85a5a',hair:'#111',armR:-80},lt)}${ch(920,1860,1.3,{face:'laugh',shirt:'#5ac85a',hair:'#d8a040',armL:80},lt,-1)}${ch(540,1880,1.2,Object.assign({face:'sad'},HERO),lt)}`});
// 5 Испытание сил перед всем городом
S[5]=(lt,d)=>({cam:{z:lerp(1.1,1.0,lt/d),cx:540,cy:1200},svg:`${P.stage(B,lt)}${flyer(lerp(-200,1300,lt/d),620,.7,lt)}${ch(700,1180,1.1,Object.assign({face:'laugh',armL:-120,armR:120},FRIEND),lt)}${P.bolt(640,900,500,650,lt,4,4)}${P.bolt(760,900,880,640,lt,5,4)}${P.crowdBacks(B,lt,9,0)}`});
// 6 под прожектором, изо всех сил
S[6]=(lt,d)=>{const sh=Math.sin(lt*45)*4;return {cam:{z:lerp(1.2,1.45,lt/d),cx:540,cy:1050},svg:`${P.stage(B,lt)}${dark(.55)}${P.spotlight(540,0,260)}<g transform="translate(${sh},0)">${ch(540,1180,1.4,Object.assign({face:'strain',armL:-20,armR:20},HERO),lt)}</g>${P.crowdBacks(B,lt,9,0)}`};};
// 7 ничего — смеётся весь город
S[7]=(lt,d)=>{const tl=wt(7,'everyone')-sceneStart(7);return {cam:{z:lt<tl?1.3:lerp(1.1,1.0,(lt-tl)/(d-tl)),cx:540,cy:1150},svg:`${P.stage(B,lt,{flicker:lt>tl})}${dark(.45)}${P.spotlight(540,0,260)}${ch(540,1180,1.4,Object.assign({face:'sad'},HERO),lt)}${P.crowdBacks(B,lt,9,lt>tl-.6?1:0)}`};};
// 8 небо стало красным
S[8]=(lt,d)=>{const k=ease(lt/.6);return {cam:{z:1.0,cx:540,cy:1100,x:Math.sin(lt*30)*3},svg:`${P.stage(B,lt,{sky:'redSky'})}${tint('#ff2a0a',.15*k)}${P.crowdBacks(B,lt,9,0)}${ch(540,1180,1.1,Object.assign({face:'scared'},HERO),lt)}${flash(lt,0,.5,'#ff6a3a')}`};};
// 9 что-то огромное рухнуло на площадь
S[9]=(lt,d)=>{const tc=wt(9,'crashed')-sceneStart(9),hit=lt>tc;const k=ease((lt-tc-.2)/1);return {cam:{z:1.0,cx:540,cy:1250,x:hit&&lt<tc+.6?Math.sin(lt*70)*18:0,y:hit&&lt<tc+.6?Math.cos(lt*60)*12:0},svg:`<rect width="1080" height="1920" fill="url(#redSky)"/>${[...Array(5)].map((_,i)=>B.building(-60+i*240,700+(i%2)*80,220,700,'#3a2030',lt,.1,i+9)).join('')}<rect y="1480" width="1080" height="440" fill="#2a1a1a"/>
 ${hit?`${P.crater(lt,540,1620)}<g transform="translate(540,${1640}) scale(.85)">${P.villain(B,lt,{rise:k,eyes:k})}</g>`:`<circle cx="${lerp(900,540,lt/tc)}" cy="${lerp(0,1500,lt/tc)}" r="60" fill="url(#fireEye)"/>`}${flash(lt,tc,.7,'#ffd0a0')}`};};
// 10 посмотрело на толпу… и прямо на меня
S[10]=(lt,d)=>{const ts=wt(10,'straight')-sceneStart(10),te=T.lines[10].e-sceneStart(10);
 if(lt>te+.35){const tx=clamp((lt-te-.6)/.4);return {cam:{z:1,cx:540,cy:960},svg:`${dark(1)}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="900" font-size="58" font-weight="900" fill="#ffd24a">EVERYONE HAS A POWER</text><text x="540" y="975" font-size="58" font-weight="900" fill="#ffffff">EXCEPT ME</text><text x="540" y="1110" font-size="80" font-weight="900" fill="#ff4a2a">PART 2</text></g>`};}
 const turn=lt<ts?lerp(-25,-12,lt/ts):lerp(-12,0,ease((lt-ts)/.35));const z=lt<ts?lerp(1.0,1.2,lt/ts):lerp(1.6,1.9,ease((lt-ts)/.6));
 return {cam:{z,cx:540,cy:lt<ts?900:800,x:lt>ts&&lt<ts+.3?Math.sin(lt*80)*12:0},svg:`<rect width="1080" height="1920" fill="url(#redSky)"/><g transform="translate(540,2300) scale(1.5)">${P.villain(B,lt,{tilt:turn,eyes:lt>ts?1.3:.9})}</g>${flash(lt,ts,.5,'#ffa050')}`,ca:lt>ts?1:0};};

// ---------- субтитры ----------
const KEY={superpower:'#ffd24a',everyone:'#ffffff',except:'#ff4a4a',me:'#ff4a4a',fly:'#ff8ad8',lightning:'#8ad8ff',teleport:'#c88aff',fridge:'#8ad8ff',birthday:'#ff8ad8',power:'#ffd24a',nothing:'#ff4a4a',zero:'#ff4a4a',test:'#ffd24a',town:'#ffd24a',spotlight:'#fffbe0',hard:'#ffd24a',laughed:'#ff8a4a',red:'#ff3a2a',huge:'#ff3a2a',crashed:'#ff6a2a',fire:'#ff6a2a',straight:'#ff3a2a'};
function chunks(line){const ws=T.words.filter(w=>w.line===line);const out=[];let cur=[];for(const w of ws){cur.push(w);const brk=/[.,!?…:—]$/.test(w.w)||cur.length>=3||cur.map(x=>x.w).join(' ').length>16;if(brk){out.push(cur);cur=[]}}if(cur.length)out.push(cur);return out;}
const CH=T.lines.map((_,i)=>chunks(i));
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function subs(t){let li=T.lines.findIndex(l=>t>=l.s-0.05&&t<=l.e+0.35);if(li<0)return '';
 const ch=CH[li].find(c=>t>=c[0].s-0.05&&t<=c[c.length-1].e+0.3)||CH[li].filter(c=>c[0].s<=t).pop();if(!ch)return '';
 const fs=Math.min(86,Math.floor(1700/Math.max(1,ch.map(w=>w.w).join(' ').length)));let words=ch.map(w=>{const bare=w.w.toLowerCase().replace(/[^a-zа-яё]/g,'');const on=t>=w.s;const col=KEY[bare]||(on?'#ffffff':'#8a8f99');const pop=t>=w.s&&t<w.s+.15?1.12:1;return {w:w.w.replace(/[«»]/g,''),col:on?col:'#8a8f99',on,pop,key:!!KEY[bare]};});
 const txt=words.map(o=>`<tspan fill="${o.col}" ${o.key&&o.on?'font-weight="900"':''}>${esc(o.w)}</tspan>`).join(' ');
 return `<g font-family="Inter" font-weight="800" font-size="${fs}" text-anchor="middle"><text x="540" y="1440" stroke="#000" stroke-width="16" stroke-linejoin="round" fill="#000" opacity=".85">${esc(words.map(o=>o.w).join(' '))}</text><text x="540" y="1440">${txt}</text></g>`;}

window.draw=function(t){let i=0;while(i<S.length-1&&t>=sceneEnd(i))i++;const st=sceneStart(i),d=sceneEnd(i)-st,lt=t-st;
 const r=S[i](lt,d,t),c=Object.assign({z:1,cx:540,cy:960,x:0,y:0},r.cam);c.x+=Math.sin(t*1.7)*4+Math.sin(t*3.3)*2;c.y+=Math.cos(t*1.3)*4+Math.sin(t*2.6)*2;
 const kw=T.words.filter(w=>w.s<=t&&KEY[w.w.toLowerCase().replace(/[^a-zа-яё]/g,'')]).pop();if(kw)c.z*=1+.06*Math.exp(-(t-kw.s)*7);
 const cam=`translate(${540+c.x},${960+c.y}) scale(${c.z}) translate(${-c.cx},${-c.cy})`;
 const fadeIn=clamp(lt/.06),cut=i>0?fadeIn:1;
 const title='';const hud='';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${A.defs()}${V.defs2(Math.floor(t*30))}${B.bdefs()}${P.sdefs()}
 <defs><filter id="caR"><feColorMatrix values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter><filter id="caC"><feColorMatrix values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"/></filter><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".95"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="#000"/><g transform="${cam}">${r.svg}</g>${r.ca?`<g transform="translate(${10*r.ca},0) ${cam}" opacity=".35" filter="url(#caR)">${r.svg}</g><g transform="translate(${-10*r.ca},0) ${cam}" opacity=".35" filter="url(#caC)">${r.svg}</g>`:''}
 
 <rect width="1080" height="1920" fill="url(#vig)"/><rect width="1080" height="1920" fill="#000" opacity="${(1-cut)*.9+0.04*hash(Math.floor(t*30))}"/>
 <rect width="1080" height="1920" filter="url(#grain2)" opacity=".05"/>${hud}${title}${subs(t)}</svg>`;};
})();
