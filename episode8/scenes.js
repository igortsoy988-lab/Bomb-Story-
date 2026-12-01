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
const B=window.B,C=window.C,D=window.D,E=window.E,F=window.F,G=window.G,X8=window.H;const S=[];
const dark=(o)=>`<rect width="1080" height="1920" fill="#000" opacity="${o}"/>`;
const tint=(c,o)=>`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`;
const flash=(lt,at,o=.55,c='#fff')=>lt>at&&lt<at+.12?`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`:'';
const edge=(seed=191)=>`${A.bgForest(seed)}${dark(.45)}`;
const lights=(k=1)=>`<circle cx="380" cy="1250" r="500" fill="#fff8e0" opacity="${.35*k}" filter="url(#blur40)"/><circle cx="700" cy="1250" r="500" fill="#fff8e0" opacity="${.35*k}" filter="url(#blur40)"/>`;
const buyerDark=(svg)=>svg.replace(/#b48c70/g,'#6a5040');
// 0 ядро в детских руках — «он тёплый»
S[0]=(lt,d)=>({cam:{z:lerp(1.25,1.05,lt/d),cx:540,cy:1000},svg:`<rect width="1080" height="1920" fill="#0a0606"/>${X8.kidHands(540,1050,1.8,lt,0)}`});
// 1 счётчик в голове
S[1]=(lt,d)=>({cam:{z:lerp(1.0,1.15,lt/d),cx:540,cy:760,x:Math.sin(lt*30)*2},svg:`<rect width="1080" height="1920" fill="#0b0b0b"/>${place(A.nikita({}),540,2400,3.6)}${tint('#ff3030',.06+.06*Math.abs(Math.sin(lt*6)))}`});
// 2 скупщик поднял ружьё
S[2]=(lt,d)=>{const k=ease(lt/.8);return {cam:{z:lerp(1.0,1.2,lt/d),cx:540,cy:1150},svg:`${edge()}${lights()}${buyerDark(place(A.buyer(),540,2100,1.8))}${X8.rifle(560,lerp(1700,1300,k),1.4,lerp(40,0,k))}`};};
// 3 шагнул между ними
S[3]=(lt,d)=>{const k=ease(lt/1.0);return {cam:{z:1.0,cx:540,cy:1300},svg:`${edge()}${lights(.6)}${buyerDark(place(A.buyer(),800,1560,1.0))}${place(G.girl({hold:1}),300,1800,1.3)}${place(A.nikita({arm:20,arm2:-60}),lerp(150,520,k),1800,1.35)}`};};
// 4 «Машенька, отдай деду» — ладошки раскрываются
S[4]=(lt,d)=>{const tr=wt(4,'разжала')-sceneStart(4);return {cam:{z:lerp(1.0,1.12,lt/d),cx:540,cy:1000},svg:`<rect width="1080" height="1920" fill="#0a0606"/>${X8.kidHands(540,1050,1.8,lt,ease((lt-tr)/.6))}${lt>tr?hand(lerp(900,660,ease((lt-tr)/.6)),1250,1.6,-1):''}`};};
// 5 ожог до локтя
S[5]=(lt,d)=>{const to=wt(5,'ожог')-sceneStart(5);return {cam:{z:lerp(1.0,1.2,ease(lt/d)),cx:540,cy:lerp(1300,900,ease(lt/d)),x:Math.sin(lt*25)*3},svg:`<rect width="1080" height="1920" fill="#05080a"/>${X8.armBurn(540,1400,1.6,lt,clamp((lt-to+.1)/.8))}${E.core(560,1560,.6,lt)}${flash(lt,to,.45,'#6dffd2')}`};};
// 6 прицелился мне в грудь
S[6]=(lt,d)=>({cam:{z:lerp(1.0,1.2,lt/d),cx:540,cy:1000},svg:`${edge()}${place(A.nikita({}),540,2500,3.0)}${E.laser(lerp(700,560,ease(lt/1)),lerp(1300,1500,ease(lt/1)),lt)}${tint('#ff3030',.05)}`});
// 7 выстрел из темноты — ружьё вылетело
S[7]=(lt,d)=>{const ts=wt(7,'грохнул')-sceneStart(7),k=ease((lt-ts)/.7);return {cam:{z:1.05,cx:540,cy:1250,x:lt>ts&&lt<ts+.3?Math.sin(lt*90)*16:0},svg:`${edge()}${lights()}
 ${lt<ts?buyerDark(place(A.buyer(),540,1900,1.6)):`<g transform="rotate(${k*-25} 540 1900)">${buyerDark(place(A.buyer(),540,1900,1.6))}</g>`}${X8.rifle(lerp(560,1000,k),lerp(1400,700,k),1.2,k*540)}${flash(lt,ts,.7,'#fff3c8')}`};};
// 8 майор живой, кровь на куртке
S[8]=(lt,d)=>{const k=ease(lt/1.2);return {cam:{z:lerp(1.0,1.15,lt/d),cx:540,cy:1150},svg:`${edge(201)}<g opacity="${.3+.7*k}">${place(A.stranger({blank:false,arm2:-20}),540,lerp(2300,2200,k),1.9)}${X8.blood(620,1400,1.4)}</g>${X8.rifle(760,1550,1.0,-20)}`};};
// 9 «Ядро не гаснет. Оно растёт»
S[9]=(lt,d)=>{const tr=wt(9,'растёт')-sceneStart(9);return {cam:{z:lerp(1.1,1.25,lt/d),cx:540,cy:1000},svg:`${edge(201)}${place(A.stranger({blank:false}),540,2500,2.8)}${X8.blood(640,1700,1.6)}
 ${lt>tr-.2?`<circle cx="540" cy="1900" r="${300+200*ease((lt-tr)/1)}" fill="url(#emberR)" opacity=".8"/>`:''}`};};
// 10 земля дрогнула — огни в лесу
S[10]=(lt,d)=>({cam:{z:1.0,cx:540,cy:1300,x:lt<.5?Math.sin(lt*70)*14:0,y:lt<.5?Math.cos(lt*60)*10:0},svg:`${A.bgForest(211)}${dark(.55)}${X8.forestFires(lt,6,.8)}${flash(lt,0,.3)}`});
// 11 одно, второе, десятое
S[11]=(lt,d)=>{const n=Math.min(22,6+Math.floor(lt*5));return {cam:{z:lerp(1.0,.92,lt/d),cx:540,cy:1300,x:Math.sin(lt*20)*3},svg:`${A.bgForest(211)}${dark(.55)}${X8.forestFires(lt+3,n,0)}`};};
// 12 «Спутник был не один» — небо
S[12]=(lt,d)=>{let st='';for(let i=0;i<80;i++)st+=`<circle cx="${hash(i)*1080}" cy="${hash(i+9)*1500}" r="${1+hash(i+3)*2.5}" fill="#fff" opacity="${.3+.5*Math.abs(Math.sin(lt*2+i))}"/>`;
 return {cam:{z:1.0,cx:540,cy:960,y:lerp(300,0,ease(lt/1.5))},svg:`<rect width="1080" height="1920" fill="url(#skyCold)"/>${st}<circle cx="${lerp(700,640,lt/d)}" cy="${lerp(500,560,lt/d)}" r="${8+lt*4}" fill="#fff3c8"/><circle cx="${lerp(700,640,lt/d)}" cy="${lerp(500,560,lt/d)}" r="${30+lt*20}" fill="url(#emberR)" opacity=".7"/>
 <path d="M0,1600 ${[...Array(28)].map((_,i)=>`L${i*40},${1500-hash(i)*200} L${i*40+20},1600`).join(' ')} L1080,1600 L1080,1920 L0,1920Z" fill="#05080b"/>${place(A.stranger({blank:false}),760,1950,1.4,-1)}`};};
// 13 новая звезда падает прямо на нас
S[13]=(lt,d)=>{const tEnd=T.lines[13].e-sceneStart(13)+.6,k=clamp(lt/tEnd),tx=clamp((lt-tEnd-.4)/.5);
 return {cam:{z:1.0,cx:540,cy:960,x:Math.sin(lt*40)*k*12,y:Math.cos(lt*35)*k*12},svg:`<rect width="1080" height="1920" fill="url(#skyCold)"/>${A.bgForest(221).replace('<rect width="1080" height="1920" fill="#0b1412"/>','').replace(/height="1920"/g,'height="1920" opacity=".9"')}${dark(.3)}
 ${X8.fallingStar(lerp(700,540,k),lerp(500,900,k),.2+Math.pow(k,3)*4,lt)}<rect width="1080" height="1920" fill="#fff8e0" opacity="${clamp((lt-tEnd+.15)/.25)*(1-tx*.9)}"/>
 ${dark(tx*.9)}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="900" font-size="64" font-weight="900" fill="#ff9a4a" letter-spacing="4">ПАДЕНИЕ МЕТЕОРИТА</text><text x="540" y="1010" font-size="54" font-weight="700" fill="#6dffd2">Серия 9 — скоро</text></g>`};};

// ---------- субтитры ----------
const KEY={ядро:'#ff3030',руками:'#ff9a4a',тёплый:'#ff9a4a',счётчик:'#ffd24a',быстрее:'#ff5a4a',ружьё:'#ff3030',девочка:'#ffd24a',между:'#ffffff',броня:'#ffd24a',машенька:'#ffd24a',деду:'#ffd24a',ладошки:'#ff9a4a',ладонь:'#6dffd2',ожог:'#6dffd2',локтя:'#6dffd2',грудь:'#ff3030',выстрел:'#ff3030',майор:'#ffd24a',живой:'#6dffd2',кровью:'#ff3030',вспомнил:'#6dffd2',растёт:'#ff3030',дрогнула:'#ff5a4a',огни:'#ff9a4a',десятое:'#ff3030',неба:'#ff9a4a',один:'#ff3030',звезда:'#fff3c8',нас:'#ff3030'};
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
 const title=t<2.2?`<g font-family="Inter" text-anchor="middle" opacity="${clamp((2.2-t)/.4)}"><text x="540" y="390" font-size="30" font-weight="800" fill="#ff9a4a" letter-spacing="3">ПАДЕНИЕ МЕТЕОРИТА · СЕРИЯ 8</text></g>`:'';const hud=t<T.lines[9].e?X8.doseHUD(t,T.lines[0].s,T.lines[9].e):'';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${A.defs()}
 <defs><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="#000"/><g transform="${cam}">${r.svg}</g>
 ${[2,3,7,8,10,11].includes(i)?embers(t,30):''}
 <rect width="1080" height="1920" fill="url(#vig)"/><rect width="1080" height="1920" fill="#000" opacity="${(1-cut)*.9+0.04*hash(Math.floor(t*30))}"/>
 ${hud}${title}${subs(t)}</svg>`;};
})();
