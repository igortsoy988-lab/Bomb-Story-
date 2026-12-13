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

// ---------- сцены ----------
const S2=window.SB;const S=[];
const dark=(o)=>`<rect width="1080" height="1920" fill="#000" opacity="${o}"/>`;
const tint=(c,o)=>`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`;
const flash=(lt,at,o=.55,c='#fff')=>lt>at&&lt<at+.12?`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`:'';
const fog=(lt,o=.25)=>[...Array(5)].map((_,i)=>`<ellipse cx="${(i*300+lt*25)%1500-200}" cy="${1300+i%2*80}" rx="420" ry="80" fill="#8fa8a8" opacity="${o}" filter="url(#blur40)"/>`).join('');
const runGrass=(lt)=>{const off=(lt*1100)%1080;return `<g transform="translate(${-off},0)">${S2.bgLlanos(lt,{tree:false,seed:9,wind:2})}</g><g transform="translate(${1080-off},0)">${S2.bgLlanos(lt,{tree:false,seed:9,wind:2})}</g>`;};
// 0 правило легенды
S[0]=(lt,d)=>{const tr=wt(0,'рядом')-sceneStart(0);return {cam:{z:lerp(1.0,1.1,lt/d),cx:540,cy:960},svg:`${S2.ruleCard(lt,clamp(lt/1.2))}${lt>tr?tint('#ff2a1a',.08*Math.abs(Math.sin(lt*6))):''}${flash(lt,tr,.2,'#ff4a3a')}`};};
// 1 ехал через льянос — мотоцикл заглох
S[1]=(lt,d)=>{const tz=wt(1,'заглох')-sceneStart(1),on=lt<tz?1:(lt<tz+.5&&Math.sin(lt*40)>0?1:0);return {cam:{z:1.05,cx:540,cy:1350,x:lt<tz?Math.sin(lt*30)*3:0},svg:`${S2.bgLlanos(lt,{tx:150})}${S2.moto(500,1640,1.1,on)}${place(S2.hero({}),430,1600,.8)}${fog(lt,.18)}`};};
// 2 ни огня, ни звука — трава до горизонта (крошечный силуэт у дерева)
S[2]=(lt,d)=>({cam:{z:lerp(1.0,1.12,lt/d),cx:lerp(480,600,lt/d),cy:1250},svg:`${S2.bgLlanos(lt,{tx:260,ts:1.2})}<g opacity=".85">${place(S2.silbon({}),330,1255,.13)}</g>${fog(lt,.2)}`});
// 3 свист — громко, совсем рядом
S[3]=(lt,d)=>{const ts=wt(3,'свист')-sceneStart(3);return {cam:{z:lt>ts?lerp(1.25,1.0,ease((lt-ts)/.4)):1.0,cx:540,cy:1300,x:lt>ts&&lt<ts+.4?Math.sin(lt*70)*12:0},svg:`${S2.bgLlanos(lt,{tx:260})}${place(S2.hero({wide:lt>ts}),540,1800,1.2)}${lt>ts?S2.notes(540,1000,lt,1):''}${lt>ts?tint('#6dffd2',.06):''}${flash(lt,ts,.3,'#6dffd2')}`};};
// 4 выдохнул — значит, далеко
S[4]=(lt,d)=>{let br='';for(let i=0;i<2;i++){const k=((lt*.6+i/2)%1);br+=`<circle cx="${560+k*80}" cy="${1140-k*120}" r="${18+k*40}" fill="#cfe" opacity="${.35*(1-k)}" filter="url(#blur8)"/>`}
 return {cam:{z:lerp(1.0,1.08,lt/d),cx:540,cy:1000},svg:`${S2.sky()}${S2.stars(lt)}${place(S2.hero({}),540,2350,2.7)}${br}`};};
// 5 собаки на ферме — все разом
S[5]=(lt,d)=>({cam:{z:lerp(1.0,1.6,ease(lt/d)),cx:860,cy:1220},svg:`${S2.bgLlanos(lt,{farm:true,fs:.45,tree:false})}${fog(lt,.2)}`});
// 6 бабушка: собаки чуют его первыми
S[6]=(lt,d)=>({cam:{z:lerp(1.0,1.12,lt/d),cx:540,cy:1300},svg:`${S2.hearth(lt)}<g transform="translate(540,1500) scale(1.6)">${S2.grandma(lt)}</g>${tint('#ff9a4a',.08)}${flash(lt,0,.3,'#ffd27a')}`});
// 7 свист тише — почти не слышно (кадр темнеет; силуэт ближе)
S[7]=(lt,d)=>{const k=clamp(lt/d);return {cam:{z:lerp(1.0,1.15,k),cx:540,cy:1350},svg:`${S2.bgLlanos(lt*.6,{tx:260,ts:1.2,wind:.4})}<g opacity="${.6*k}">${place(S2.silbon({}),820,1330,.28)}</g>${place(S2.hero({}),400,1760,1.0)}${S2.notes(540,1000,lt,1-k)}${dark(k*.55)}`};};
// 8 за спиной упал мешок
S[8]=(lt,d)=>{const tu=wt(8,'упало')-sceneStart(8),k=ease((lt-tu)/.25);return {cam:{z:1.05,cx:540,cy:1500,x:lt>tu&&lt<tu+.25?Math.sin(lt*80)*10:0},svg:`${S2.bgLlanos(lt*.4,{tree:false,wind:.3})}${dark(.55)}${S2.sack(560,lerp(800,1680,k),1.1,lt)}${flash(lt,tu+.25,.2)}`};};
// 9 из мешка стук — пересчитывал кости
S[9]=(lt,d)=>({cam:{z:lerp(1.3,1.6,lt/d),cx:540,cy:1550},svg:`${S2.grass(lt*.3,1000,'#0e140f',5,.2)}${dark(.5)}${S2.sack(540,1700,1.6,lt,1)}`});
// 10 раз, два, три — удары и вспышки
S[10]=(lt,d)=>{const ws=T.words.filter(w=>w.line===10).slice(0,3).map(w=>w.s-sceneStart(10));const n=ws.filter(x=>lt>x).length;const f=ws.some(x=>lt>x&&lt<x+.1);
 return {cam:{z:1.4+n*.15,cx:540,cy:1550,x:f?Math.sin(lt*90)*14:0},svg:`${S2.grass(lt*.3,1000,'#0e140f',5,.2)}${dark(.55+n*.1)}${S2.sack(540,1700,1.6,lt,f?1:0)}${f?'<rect width="1080" height="1920" fill="#e8fff8" opacity=".35"/>':''}`};};
// 11 не обернулся — побежал
S[11]=(lt,d)=>{const sw=Math.sin(lt*11)*35,bob=Math.abs(Math.sin(lt*11))*22;return {cam:{z:1.15,cx:540,cy:1350,x:Math.sin(lt*31)*9,y:Math.cos(lt*27)*9},svg:`${runGrass(lt)}${place(S2.hero({wide:true,arm:-sw,arm2:sw}),540,1800-bob,1.3,-1)}${dark(.2)}`};};
// 12 ферма, свет в окне, колочу в дверь
S[12]=(lt,d)=>{const tk=wt(12,'колочу')-sceneStart(12);const hit=lt>tk&&Math.sin((lt-tk)*16)>.6;return {cam:{z:1.0,cx:540,cy:1100,x:hit?Math.sin(lt*90)*8:0},svg:lt<tk-.2?`${S2.bgLlanos(lt,{farm:true,fx:540,fs:1.6,tree:false})}${dark(.2)}`:`${S2.door(0,lt)}<g transform="translate(0,${hit?-20:0})">${hand(700,1150,1.8,-1).replace(/#2a382f/g,'#5a221a')}</g>`};};
// 13 дверь открыл… и тихо засвистел — резко в чёрное
S[13]=(lt,d)=>{const tz=wt(13,'засвистел')-sceneStart(13),te=T.lines[13].e-sceneStart(13),op=ease(lt/1.2),cut=lt>te+.25;
 if(cut){const tx=clamp((lt-te-1.2)/.5);return {cam:{z:1,cx:540,cy:960},svg:`${dark(1)}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="940" font-size="72" font-weight="900" fill="#6dffd2" letter-spacing="6">EL SILBÓN</text><text x="540" y="1020" font-size="34" font-weight="600" fill="#8a9a96">легенда льянос</text></g>`};}
 return {cam:{z:lerp(1.0,1.35,ease(lt/(te+.25))),cx:540,cy:lerp(1100,900,ease(lt/(te+.25)))},svg:`${S2.door(op,lt)}<g opacity="${op}" transform="translate(540,1820) scale(1.25)">${S2.silbon({eyes:lt>tz?.9:.2,whistle:lt>tz,sway:Math.sin(lt*.8)*1.2})}</g>${lt>tz?S2.notes(540,700,lt,.6):''}${dark(.15)}`};};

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
 const r=S[i](lt,d,t),c=Object.assign({z:1,cx:540,cy:960,x:0,y:0},r.cam);
 const kw=T.words.filter(w=>w.s<=t&&KEY[w.w.toLowerCase().replace(/[^а-яё]/g,'')]).pop();if(kw)c.z*=1+.06*Math.exp(-(t-kw.s)*7);
 const cam=`translate(${540+c.x},${960+c.y}) scale(${c.z}) translate(${-c.cx},${-c.cy})`;
 const fadeIn=clamp(lt/.06),cut=i>0?fadeIn:1;
 const title=t<2.2?`<g font-family="Inter" text-anchor="middle" opacity="${clamp((2.2-t)/.4)}"><text x="540" y="390" font-size="30" font-weight="800" fill="#ff9a4a" letter-spacing="3">EL SILBÓN · ЛЕГЕНДА ЛЬЯНОС</text></g>`:'';const hud='';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${A.defs()}
 <defs><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="#000"/><g transform="${cam}">${r.svg}</g>
 
 <rect width="1080" height="1920" fill="url(#vig)"/><rect width="1080" height="1920" fill="#000" opacity="${(1-cut)*.9+0.04*hash(Math.floor(t*30))}"/>
 ${hud}${title}${subs(t)}</svg>`;};
})();
