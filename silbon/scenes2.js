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

// ---------- сцены v2 ----------
const V=window.SB2;const S=[];
const dark=(o)=>`<rect width="1080" height="1920" fill="#000" opacity="${o}"/>`;
const tint=(c,o)=>`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`;
const flash=(lt,at,o=.55,c='#fff')=>lt>at&&lt<at+.08?`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`:'';
const stut=(t,fps=7)=>Math.floor(t*fps)/fps;                       // рваное «неживое» движение
const sil=(x,y,s,o={})=>`<g transform="translate(${x},${y}) scale(${s})">${V.silbon2(o)}</g>`;
const face=(t,o={})=>`<rect width="1080" height="1920" fill="#010203"/>${sil(540,4400,3.0,Object.assign({eyes:1,tilt:10},o))}`;
const sub=(lt,at,len=.07)=>lt>at&&lt<at+len;                       // кадр-вспышка
const hero=(x,y,s,o={},f=1)=>place(V.hero2(o),x,y,s,f);
// 0 правило (в конце — вспышка лица на 2 кадра)
S[0]=(lt,d)=>{const tr=wt(0,'рядом')-sceneStart(0);if(sub(lt,tr+.35))return {cam:{z:1,cx:540,cy:960},svg:face(lt,{jaw:.4}),ca:1};
 return {cam:{z:lerp(1.0,1.08,lt/d),cx:540,cy:960},svg:`${V.ruleCard2(lt,clamp(lt/1.2),Math.floor(lt*30))}${lt>tr?tint('#ff2a1a',.06*Math.abs(Math.sin(lt*6))):''}`};};
// 1 мотоцикл глохнет
S[1]=(lt,d)=>{const tz=wt(1,'заглох')-sceneStart(1);const on=lt<tz?1:(lt<tz+.7?(hash(Math.floor(lt*24))>.5?.8:0):0);
 return {cam:{z:1.06,cx:540,cy:1400,x:lt<tz?Math.sin(lt*30)*2:0},svg:V.llanos2(lt,{tx:140,mid:`${V.moto2(560,1700,1.1,on)}${hero(470,1660,.85)}`})};};
// 2 ни огня, ни звука (крошечный силуэт у дерева)
S[2]=(lt,d)=>({cam:{z:lerp(1.0,1.14,lt/d),cx:lerp(440,620,lt/d),cy:1250},svg:V.llanos2(lt,{tx:260,ts:1.2,extra:sil(352,1262,.11,{eyes:.6})})});
// 3 свист — громко, совсем рядом (волна по траве, аберрация)
S[3]=(lt,d)=>{const ts=wt(3,'свист')-sceneStart(3),hit=lt>ts;const w=hit?1+2.5*Math.exp(-(lt-ts)*1.5):1;
 return {cam:{z:hit?lerp(1.3,1.05,ease((lt-ts)/.5)):1.0,cx:540,cy:1350,x:hit&&lt<ts+.5?Math.sin(lt*70)*14:0},svg:`${V.llanos2(lt,{tx:260,wind:w,fog:hit?.75:.5,mid:hero(540,1880,1.25,{wide:hit})})}${hit?tint('#6dffd2',.05*Math.exp(-(lt-ts))):''}`,ca:hit&&lt<ts+.6?1:0};};
// 4 выдохнул — пар изо рта
S[4]=(lt,d)=>{let br='';for(let i=0;i<3;i++){const k=((lt*.5+i/3)%1);br+=`<circle cx="${560+k*90}" cy="${1140-k*140}" r="${16+k*50}" fill="#cfe" opacity="${.28*(1-k)}" filter="url(#soft6)"/>`}
 return {cam:{z:lerp(1.0,1.08,lt/d),cx:540,cy:1020},svg:`<rect width="1080" height="1920" fill="url(#sky2)"/>${V.stars2(lt)}${V.moon2(860,380,.8)}${hero(540,2350,2.7)}${br}`};};
// 5 собаки — ферма у горизонта
S[5]=(lt,d)=>({cam:{z:lerp(1.0,1.7,ease(lt/d)),cx:860,cy:1220},svg:V.llanos2(lt,{farm:true,fs:.5,tree:false,fog:.6})});
// 6 бабушка у очага (в конце смотрит прямо в камеру)
S[6]=(lt,d)=>({cam:{z:lerp(1.0,1.15,lt/d),cx:540,cy:1300},svg:`${V.hearth2(lt)}<g transform="translate(330,1560) scale(1.5)">${V.grandma2(lt)}</g>${tint('#ff9a4a',.06)}`});
// 7 свист тише — темнеет; силуэт уже за спиной героя, рывками
S[7]=(lt,d)=>{const k=clamp(lt/d),st=stut(lt,5);return {cam:{z:lerp(1.0,1.18,k),cx:520,cy:1400},svg:`${V.llanos2(lt*.6,{tx:240,wind:.3,fog:.7,mid:`${sil(lerp(900,760,stut(k,4)),1500,.4+k*.08,{eyes:.2+k*.6,tilt:Math.sin(st)*8})}${hero(400,1840,1.05)}`})}${dark(k*.55)}`};};
// 8 за спиной упал мешок
S[8]=(lt,d)=>{const tu=wt(8,'упало')-sceneStart(8),k=ease((lt-tu)/.22);return {cam:{z:1.06,cx:540,cy:1560,x:lt>tu&&lt<tu+.3?Math.sin(lt*80)*12:0},svg:`${V.llanos2(lt*.4,{tree:false,wind:.25,fog:.7,mid:V.sack2(560,lerp(900,1700,k),1.1,lt)})}${dark(.45)}`};};
// 9 стук из мешка
S[9]=(lt,d)=>({cam:{z:lerp(1.3,1.6,lt/d),cx:540,cy:1560},svg:`<rect width="1080" height="1920" fill="#020403"/>${V.grassLayer(lt*.3,1000,1950,120,60,200,'#0a120d','#2a3e34',21,.2,3,6)}${V.sack2(540,1720,1.6,lt,1)}${dark(.3)}`});
// 10 раз-два-три: на каждый счёт — вспышка лица ближе и ближе
S[10]=(lt,d)=>{const ws=T.words.filter(w=>w.line===10).slice(0,3).map(w=>w.s-sceneStart(10));const n=ws.filter(x=>lt>x).length;const fi=ws.findIndex(x=>sub(lt,x,.1));
 if(fi>=0){const scs=[[540,2600,1.1],[540,3300,1.9],[540,4400,3.0]][fi];return {cam:{z:1,cx:540,cy:960},svg:`<rect width="1080" height="1920" fill="#010203"/>${sil(scs[0],scs[1],scs[2],{eyes:1,tilt:[4,-10,14][fi],jaw:fi*.3})}`,ca:1};}
 return {cam:{z:1.4+n*.15,cx:540,cy:1560},svg:`<rect width="1080" height="1920" fill="#020403"/>${V.grassLayer(lt*.3,1000,1950,120,60,200,'#0a120d','#2a3e34',21,.2,3,6)}${V.sack2(540,1720,1.6,lt,1)}${dark(.45+n*.12)}`};};
// 11 бег — мелькает силуэт сбоку
S[11]=(lt,d)=>{const sw=Math.sin(lt*11)*35,bob=Math.abs(Math.sin(lt*11))*22,off=(lt*1300)%1080;const gl=sub(lt,d*.35,.1)||sub(lt,d*.75,.1);
 const bg=(dx)=>`<g transform="translate(${dx},0)">${V.llanos2(lt,{tree:false,wind:2,fog:.5})}</g>`;
 return {cam:{z:1.15,cx:540,cy:1350,x:Math.sin(lt*31)*10,y:Math.cos(lt*27)*10},svg:`${bg(-off)}${bg(1080-off)}${gl?sil(lt<d*.5?900:180,1700,.75,{eyes:1,tilt:12}):''}${hero(540,1820-bob,1.3,{wide:true,arm:-sw,arm2:sw},-1)}`,ca:gl?1:0};};
// 12 дверь — стучу
S[12]=(lt,d)=>{const tk=wt(12,'колочу')-sceneStart(12);const hit=lt>tk&&Math.sin((lt-tk)*16)>.6;
 return {cam:{z:1.0,cx:540,cy:1100,x:hit?Math.sin(lt*90)*9:0},svg:lt<tk-.2?V.llanos2(lt,{farm:true,fx:540,fs:1.7,tree:false,fog:.5}):`${V.door2(0,lt)}<rect x="250" y="1795" width="580" height="8" fill="#ffb347" opacity="${hash(Math.floor(lt*12))>.3?.6:.1}"/><g transform="translate(0,${hit?-22:0})">${hand(700,1150,1.8,-1).replace(/#2a382f/g,'#3a1610').replace(/#c99a7a/g,'#9a7a62')}</g>`};};
// 13 дверь открыл… голова наклоняется рывками, наклоняется к камере — тишина, чёрный, титр
S[13]=(lt,d)=>{const tz=wt(13,'засвистел')-sceneStart(13),te=T.lines[13].e-sceneStart(13),op=ease(lt/1.0);
 if(lt>te+.25){const tx=clamp((lt-te-1.2)/.5);return {cam:{z:1,cx:540,cy:960},svg:`${dark(1)}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="940" font-size="72" font-weight="900" fill="#6dffd2" letter-spacing="6">EL SILBÓN</text><text x="540" y="1020" font-size="34" font-weight="600" fill="#6a7a76">легенда льянос</text></g>`};}
 const lean=stut(clamp((lt-tz+.6)/(te-tz+.8)),6),st=stut(lt,6);
 return {cam:{z:lerp(1.0,1.25,ease(lt/(te+.25)))+lean*.9,cx:540,cy:lerp(1100,700,lean)},svg:`${V.door2(op,lt,1)}<g opacity="${op}">${sil(540,1830,1.08,{eyes:lt>tz?1:.25,tilt:-6+stut(lt*.8,3)*6+lean*18,jaw:lt>tz?.25+.15*Math.sin(lt*14):0,fingers:Math.sin(st*3)})}</g>${dark(.12)}`,ca:lt>tz?.6:0};};

// ---------- субтитры ----------
const KEY={свист:'#6dffd2',близко:'#6dffd2',далеко:'#ffffff',рядом:'#ff4a3a',льянос:'#ffd27a',заглох:'#ff5a4a',огня:'#ff5a4a',звука:'#ff5a4a',громко:'#6dffd2',выдохнул:'#cfe8e0',собаки:'#ffb347',первыми:'#ffd24a',тише:'#6dffd2',слышно:'#6dffd2',мешок:'#c8a870',стук:'#e8fff8',кости:'#e8fff8',раз:'#ff4a3a',два:'#ff4a3a',три:'#ff4a3a',досчитает:'#ff4a3a',побежал:'#ffd24a',свет:'#ffb347',дверь:'#ffb347',шляпе:'#c8a870',засвистел:'#6dffd2'};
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
 const title=t<2.2?`<g font-family="Inter" text-anchor="middle" opacity="${clamp((2.2-t)/.4)}"><text x="540" y="390" font-size="30" font-weight="800" fill="#ff9a4a" letter-spacing="3">EL SILBÓN</text></g>`:'';const hud='';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${A.defs()}${V.defs2(Math.floor(t*30))}
 <defs><filter id="caR"><feColorMatrix values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter><filter id="caC"><feColorMatrix values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"/></filter><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".95"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="#000"/><g transform="${cam}">${r.svg}</g>${r.ca?`<g transform="translate(${10*r.ca},0) ${cam}" opacity=".35" filter="url(#caR)">${r.svg}</g><g transform="translate(${-10*r.ca},0) ${cam}" opacity=".35" filter="url(#caC)">${r.svg}</g>`:''}
 
 <rect width="1080" height="1920" fill="url(#vig)"/><rect width="1080" height="1920" fill="#000" opacity="${(1-cut)*.9+0.04*hash(Math.floor(t*30))}"/>
 <rect width="1080" height="1920" filter="url(#grain2)" opacity=".11"/>${hud}${title}${subs(t)}</svg>`;};
})();
