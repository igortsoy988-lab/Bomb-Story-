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

// ---------- сцены «Крампус» ----------
const V=window.SB2,K=window.KR;const S=[];
const dark=(o)=>`<rect width="1080" height="1920" fill="#000" opacity="${o}"/>`;
const tint=(c,o)=>`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`;
const flash=(lt,at,o=.55,c='#fff')=>lt>at&&lt<at+.08?`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`:'';
const stut=(t,fps=7)=>Math.floor(t*fps)/fps;
const kr=(x,y,s,o,t)=>`<g transform="translate(${x},${y}) scale(${s})">${K.krampus(o,t)}</g>`;
const hero=(x,y,s,o={},f=1)=>place(V.hero2(o),x,y,s,f);
const kid=(x,y,s,o={},f=1)=>place(K.kid(o),x,y,s,f);
// 0 дверь, «6 ДЕКАБРЯ»
S[0]=(lt,d)=>({cam:{z:lerp(1.0,1.12,lt/d),cx:540,cy:1150},svg:`${K.doorK(lt)}<g font-family="Inter" text-anchor="middle" opacity="${clamp(lt/.8)}"><text x="540" y="640" font-size="86" font-weight="900" fill="#ff5a2a" letter-spacing="8">6 ДЕКАБРЯ</text><text x="540" y="710" font-size="34" font-weight="700" fill="#a8b8c0" letter-spacing="4">НОЧЬ КРАМПУСА</text></g>`});
// 1 мама говорила — я смеялся
S[1]=(lt,d)=>({cam:{z:lerp(1.0,1.1,lt/d),cx:540,cy:1000},svg:`${K.room(lt)}${hero(470,2350,2.6)}<path d="M500,1120 q40,14 80,0" stroke="#3a2420" stroke-width="5" fill="none"/>`});
// 2 брат у окна
S[2]=(lt,d)=>({cam:{z:lerp(1.0,1.1,lt/d),cx:540,cy:1100},svg:`${K.windowIn(lt,{outside:K.snowField(lt,{mtn:true,hz:760,sp:1.4})})}${kid(540,1900,1.7,{arm:-150})}`});
// 3 постучал в стекло — брат отпрыгнул
S[3]=(lt,d)=>{const tk=wt(3,'постучал')-sceneStart(3),hit=lt>tk&&lt<tk+.6&&Math.sin((lt-tk)*26)>.5,j=ease((lt-tk)/.2);return {cam:{z:1.05,cx:540,cy:1150,x:hit?Math.sin(lt*90)*6:0},svg:`${K.windowIn(lt,{outside:K.snowField(lt,{hz:760})})}${kid(lerp(540,330,j),lerp(1900,1860,j),1.7,{wide:lt>tk,arm:lt>tk?40:-150})}<g transform="translate(0,${hit?-16:0})">${hand(820,1150,1.6,-1).replace(/#2a382f/g,'#4a1e18')}</g>`};};
// 4 погас свет во всей деревне
S[4]=(lt,d)=>{const tp=wt(4,'погас')-sceneStart(4);const n=lt<tp?0:Math.floor((lt-tp)*6);const lights=[0,1,2,3,4,5,6].map(i=>i<n?0:1);return {cam:{z:lerp(1.0,1.15,lt/d),cx:540,cy:1300},svg:`${K.village(lt,lights)}${dark(n>=7?.25:0)}`};};
// 5 колокольчики далеко, в горах (крошечный силуэт на хребте)
S[5]=(lt,d)=>({cam:{z:lerp(1.0,1.25,ease(lt/d)),cx:420,cy:820},svg:`${K.snowField(lt,{hz:1150,n:120})}${kr(430,582,.05,{phase:lt*2},lt)}<circle cx="430" cy="540" r="${10+6*Math.sin(lt*9)}" fill="#ffd27a" opacity=".25" filter="url(#soft2)"/>`});
// 6 ближе — цепь по снегу, копыта в кадре
S[6]=(lt,d)=>{const ph=lt*2.4;return {cam:{z:1.0,cx:540,cy:1450,y:Math.sin(ph*2)*6},svg:`<rect width="1080" height="1920" fill="url(#skyK)"/><rect y="1000" width="1080" height="920" fill="url(#snowG)"/>${K.chainPath([[lerp(1300,-200,lt/d),1680],[lerp(1500,0,lt/d),1700]],lt,20)}${kr(lerp(1500,500,lt/d),2050,1.35,{phase:ph,dragX:-900,dragY:-200},lt)}${K.snow(lt,180,1.2)}${dark(.2)}`};};
// 7 брат: «Это ты его позвал»
S[7]=(lt,d)=>({cam:{z:lerp(1.2,1.35,lt/d),cx:540,cy:1000},svg:`${K.room(lt,{off:1})}${kid(540,2350,3.2,{glint:1})}${tint('#1a2a5a',.25)}`});
// 8 следы копыт под окном
S[8]=(lt,d)=>{const tk=wt(8,'копыта')-sceneStart(8);const n=Math.min(8,Math.floor(lt*2.2));return {cam:{z:lerp(1.0,1.2,lt/d),cx:540,cy:1450},svg:`${K.snowField(lt,{mtn:false,hz:900,n:150})}${[...Array(8)].map((_,i)=>i<n?K.hoofPrint(430+(i%2)*160,1880-i*130,1.5-i*.1,clamp((lt*2.2-i))):'').join('')}${flash(lt,tk,.25)}`};};
// 9 в стекло постучали — три раза
S[9]=(lt,d)=>{const ws=T.words.filter(w=>w.line===9).map(w=>w.s-sceneStart(9));const hits=[ws[1]??.5,ws[2]??1,ws[3]??1.5];const h=hits.some(x=>lt>x&&lt<x+.12);
 return {cam:{z:1.1,cx:540,cy:1000,x:h?Math.sin(lt*100)*14:0},svg:`<g transform="translate(${h?8:0},0)">${K.windowIn(lt,{off:1,frost:.9,outside:K.snowField(lt,{mtn:false,hz:700,n:220,sp:1.6})})}</g>${h?'<rect width="1080" height="1920" fill="#cfe4ec" opacity=".12"/>':''}`,ca:h?.6:0};};
// 10 подошёл к окну — никого (тишина)
S[10]=(lt,d)=>({cam:{z:lerp(1.0,1.35,ease(lt/d)),cx:540,cy:900},svg:`${K.windowIn(lt,{off:1,frost:.7,outside:K.snowField(lt,{mtn:false,hz:700,n:220,sp:1.6})})}${dark(.15)}`});
// 11 в отражении — рога за спиной
S[11]=(lt,d)=>{const tr=wt(11,'рога')-sceneStart(11),k=lt>tr?ease((lt-tr)/.15):0;
 const refl=`<g opacity=".28">${place(V.hero2({wide:k>0}),350,1300,1.6)}</g><g opacity="${.55*k}" transform="translate(${470},${520}) scale(1.25) rotate(-8)">${K.headK({eyes:1,jaw:.2,tilt:-8},lt)}</g>`;
 return {cam:{z:1.35+k*.1,cx:540,cy:900,x:lt>tr&&lt<tr+.4?Math.sin(lt*80)*12:0},svg:`${K.windowIn(lt,{off:1,frost:.6,outside:K.snowField(lt,{mtn:false,hz:700,n:220,sp:1.6}),reflect:refl})}`,ca:lt>tr&&lt<tr+.7?1:0};};
// 12 чёрный язык касается плеча (рога краем кадра, пар дыхания, контровой свет)
S[12]=(lt,d)=>{const k=ease(lt/(d*.75));let br='';for(let i=0;i<3;i++){const q=((lt*.5+i/3)%1);br+=`<circle cx="${760+q*80}" cy="${760+q*70}" r="${30+q*70}" fill="#cfe" opacity="${.22*(1-q)}" filter="url(#soft6)"/>`}
 const tip=[lerp(1000,640,k),lerp(820,1420,k)];const path=`M1120,380 C980,${520+k*80} 820,${820+k*240} ${tip[0]},${tip[1]}`;
 return {cam:{z:1.0,cx:540,cy:1050,x:Math.sin(lt*20)*2},svg:`<rect width="1080" height="1920" fill="#05070a"/><circle cx="900" cy="500" r="700" fill="#1a2a3a" opacity=".5"/>
 <g transform="translate(1180,260) scale(1.3) rotate(-20)" opacity=".85">${K.headK({eyes:.9,jaw:.8},lt)}</g>
 ${hero(400,2550,2.9,{wide:k>.6})}<path d="M${tip[0]-60},${tip[1]+10} q60,-30 120,0" stroke="#bfe0d8" stroke-width="3" fill="none" opacity="${k*.5}"/>
 <path d="${path}" stroke="#0a0202" stroke-width="54" fill="none" stroke-linecap="round"/><path d="${path}" stroke="#6a1818" stroke-width="18" fill="none" stroke-linecap="round" opacity=".8"/><path d="${path}" stroke="#d88" stroke-width="3" fill="none" stroke-linecap="round" opacity=".35"/>
 ${br}${tint('#1a2a3a',.12)}`,ca:k>.95?.6:0};};
// 13 «Я пришёл за тобой» — Крампус идёт на камеру, рывками; обрыв в чёрное, титр
S[13]=(lt,d)=>{const te=T.lines[13].e-sceneStart(13),tt=wt(13,'тобой')-sceneStart(13);
 if(lt>te+.3){const tx=clamp((lt-te-1.0)/.5);return {cam:{z:1,cx:540,cy:960},svg:`${dark(1)}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="930" font-size="90" font-weight="900" fill="#ff5a2a" letter-spacing="10">KRAMPUS</text><text x="540" y="1010" font-size="34" font-weight="700" fill="#8a9aa0">А тебя бы он забрал?</text></g>`};}
 const k=stut(clamp(lt/(te+.3)),7),s=lerp(1.0,2.6,k*k);
 return {cam:{z:1,cx:540,cy:960,x:lt>tt?Math.sin(lt*70)*14:0},svg:`<rect width="1080" height="1920" fill="#020203"/><circle cx="540" cy="900" r="700" fill="#0a1420" opacity=".6"/>${kr(lerp(460,500,k),lerp(1850,2500,k),s,{phase:lt*2.6,jaw:lt>tt?1:.3+.2*Math.sin(lt*5),tongue:lt>tt?.9:.3,eyes:lt>tt?1:.7,tilt:Math.sin(stut(lt,4))*10,arm:lt>tt?1:0},lt)}${flash(lt,tt,.35,'#ff6a3a')}`,ca:lt>tt?1:.2};};

// ---------- субтитры ----------
const KEY={шестое:'#ff5a2a',декабря:'#ff5a2a',дверь:'#ffb347',колокольчики:'#ffd27a',смеялся:'#ff9a4a',шестнадцать:'#ffd24a',окно:'#9fd8ff',плохими:'#ff3a2a',напугал:'#ff9a4a',засмеялся:'#ff9a4a',погас:'#ff3a2a',свет:'#ffd27a',деревне:'#ffd27a',горах:'#9fd8ff',ближе:'#ff5a2a',цепь:'#c0c8d0',снегу:'#e8f0f4',позвал:'#ff3a2a',следы:'#e8f0f4',копыта:'#ff3a2a',постучали:'#ff5a2a',три:'#ff3a2a',раза:'#ff3a2a',никого:'#9fd8ff',отражении:'#9fd8ff',рога:'#ff3a2a',спиной:'#ff3a2a',чёрный:'#ff5a2a',язык:'#ff3a2a',плеча:'#ff5a2a',хороший:'#9fd8ff',тобой:'#ff3a2a'};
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
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${A.defs()}${V.defs2(Math.floor(t*30))}${K.kdefs()}
 <defs><filter id="caR"><feColorMatrix values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter><filter id="caC"><feColorMatrix values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"/></filter><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".95"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="#000"/><g transform="${cam}">${r.svg}</g>${r.ca?`<g transform="translate(${10*r.ca},0) ${cam}" opacity=".35" filter="url(#caR)">${r.svg}</g><g transform="translate(${-10*r.ca},0) ${cam}" opacity=".35" filter="url(#caC)">${r.svg}</g>`:''}
 
 <rect width="1080" height="1920" fill="url(#vig)"/><rect width="1080" height="1920" fill="#000" opacity="${(1-cut)*.9+0.04*hash(Math.floor(t*30))}"/>
 <rect width="1080" height="1920" filter="url(#grain2)" opacity=".11"/>${hud}${title}${subs(t)}</svg>`;};
})();
