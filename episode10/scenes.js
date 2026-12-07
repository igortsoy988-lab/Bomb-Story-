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
const B=window.B,C=window.C,D=window.D,E=window.E,F=window.F,G=window.G,X8=window.H,Q9=window.I9,Z10=window.J10;const S=[];
const dark=(o)=>`<rect width="1080" height="1920" fill="#000" opacity="${o}"/>`;
const tint=(c,o)=>`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`;
const flash=(lt,at,o=.55,c='#fff')=>lt>at&&lt<at+.12?`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`:'';
const runForest=(lt,seed)=>{const off=(lt*900)%1080;return `<g transform="translate(${-off},0)">${A.bgForest(seed)}</g><g transform="translate(${1080-off},0)">${A.bgForest(seed)}</g>`;};
const mashaClose=(lt,eyes=1,extra='')=>`${place(G.girl({}),540,2700,4.4)}${Q9.glowEyes(540,1072,eyes,lt)}${extra}`;
const boilQuarry=(lt,boil=1)=>{let bub='';for(let i=0;i<36;i++){const ph=(lt*2+i*.29)%1;bub+=`<circle cx="${80+hash(i)*920}" cy="${1560-ph*120}" r="${6+ph*18}" fill="none" stroke="#ffb090" stroke-width="3" opacity="${(1-ph)*boil}"/>`}
 return `${Q9.quarry(lt,0)}<ellipse cx="540" cy="1520" rx="${260+boil*160}" ry="${80+boil*90}" fill="#ff3020" opacity="${.25+boil*.35}" filter="url(#blur40)"/>${bub}${[...Array(6)].map((_,i)=>`<ellipse cx="${150+i*160}" cy="${1350-boil*200-((lt*80+i*50)%200)}" rx="140" ry="60" fill="#c8c0c0" opacity="${.25*boil}" filter="url(#blur20)"/>`).join('')}`;};
// 0 моргнула — свет не погас
S[0]=(lt,d)=>{const tb=wt(0,'моргнула')-sceneStart(0),bl=lt>tb&&lt<tb+.18;return {cam:{z:lerp(1.3,1.5,lt/d),cx:540,cy:1072},svg:`${Q9.quarry(lt*.3,0)}${dark(.45)}${mashaClose(lt,1,bl?'<rect x="440" y="1040" width="200" height="60" fill="#e8c4a8"/>':'')}${tint('#6dffd2',.06)}`};};
// 1 «Я их слышу. Они поют»
S[1]=(lt,d)=>({cam:{z:lerp(1.1,1.25,lt/d),cx:540,cy:1100},svg:`${Q9.quarry(lt*.3,0)}${dark(.4)}${mashaClose(lt,1)}${Z10.sparks(540,1100,lt,18,360)}`});
// 2 повернулась к лесу — столб света
S[2]=(lt,d)=>{const k=ease(lt/.8);return {cam:{z:1.05,cx:540,cy:1250},svg:`${C.bgDawn()}${dark(.35)}${Q9.beamPillar(880,1260,.5,lt)}${place(G.girl({}),420,1800,1.8,lerp(1,-1,k))}${place(A.nikita({}),200,1820,1.6)}`};};
// 3 живой компас
S[3]=(lt,d)=>({cam:{z:1.0,cx:540,cy:960},svg:`<rect width="1080" height="1920" fill="#06100e"/><g opacity=".9">${B.compass(540,700,1.3,40)}</g>${place(G.girl({}),540,2600,3.2)}<g transform="translate(0,-60)">${Q9.glowEyes(540,1450,1,lt,45,15)}</g>
 <path d="M540,820 L800,520" stroke="#6dffd2" stroke-width="6" stroke-dasharray="16 12" opacity=".7"/>${tint('#6dffd2',.1)}${flash(lt,0,.35,'#6dffd2')}`});
// 4 грузовики, оцепление
S[4]=(lt,d)=>{const k=lt/d;return {cam:{z:1.0,cx:540,cy:1450},svg:`${C.bgDawn()}${dark(.2)}${[0,1,2].map(i=>`${D.truck(lerp(1300,300,k)+i*520,1600-i*20,.7-i*.05)}${Z10.lightBar(lerp(1300,300,k)+i*520-60,1390-i*20,.7,lt+i)}`).join('')}${place(A.soldier(),lerp(900,700,k),1780,.9)}${place(A.soldier(),lerp(1060,860,k),1790,.9)}`};};
// 5 офицер присел перед Машей
S[5]=(lt,d)=>({cam:{z:lerp(1.0,1.12,lt/d),cx:540,cy:1350},svg:`${C.bgDawn()}${dark(.25)}${Z10.lightBar(900,900,1.2,lt)}<g transform="translate(720,1900) scale(-1.5,1.5)"><g transform="translate(0,140)">${D.officer({})}</g></g>${place(G.girl({}),330,1820,1.6)}`});
// 6 встал между ними
S[6]=(lt,d)=>{const k=ease(lt/1);return {cam:{z:1.0,cx:540,cy:1350},svg:`${C.bgDawn()}${dark(.25)}<g transform="translate(820,1900) scale(-1.4,1.4)"><g transform="translate(0,140)">${D.officer({})}</g></g>${place(G.girl({}),240,1820,1.5)}${place(A.nikita({arm:20,arm2:-60}),lerp(120,520,k),1830,1.5)}`};};
// 7 рука на кобуре
S[7]=(lt,d)=>{const k=ease(lt/.7);return {cam:{z:lerp(1.0,1.1,lt/d),cx:540,cy:1100},svg:`<rect width="1080" height="1920" fill="#3c4329"/><rect x="0" y="0" width="1080" height="1920" fill="#000" opacity=".3"/>${Z10.holster(540,1200,1.4)}${hand(lerp(900,720,k),lerp(900,1150,k),1.8,-1).replace(/#2a382f/g,'#3c4329')}`};};
// 8 Маша закричала от боли
S[8]=(lt,d)=>{const tk=wt(8,'закричала')-sceneStart(8),k=ease((lt-tk)/.2);return {cam:{z:lerp(1.2,1.35,lt/d),cx:540,cy:1100,x:k>0?Math.sin(lt*70)*10:0},svg:`${C.bgDawn()}${dark(.4)}${mashaClose(lt,.6+.4*k)}<ellipse cx="540" cy="1150" rx="${30*k}" ry="${40*k}" fill="#4a1410"/>${tint('#6dffd2',.08*k)}${flash(lt,tk,.4,'#6dffd2')}`};};
// 9 «Они просыпаются!» — земля дрожит, вороны
S[9]=(lt,d)=>({cam:{z:1.05,cx:540,cy:1100,x:Math.sin(lt*70)*14,y:Math.cos(lt*60)*10},svg:`${A.bgForest(261)}${dark(.4)}${Z10.crows(lt,14)}${flash(lt,0,.5,'#e8fff8')}`});
// 10 бросились к карьеру — вода кипела
S[10]=(lt,d)=>{const tv=wt(10,'вода')-sceneStart(10),sw=Math.sin(lt*10)*35,bob=Math.abs(Math.sin(lt*10))*20;return lt<tv-.1?{cam:{z:1.15,cx:540,cy:1300,x:Math.sin(lt*31)*8},svg:`${runForest(lt,271)}${dark(.35)}${place(A.nikita({arm:-sw,arm2:sw}),460,1780-bob,1.2,-1)}${place(G.girl({}),640,1800-bob,.9,-1)}`}
 :{cam:{z:lerp(1.0,1.2,(lt-tv)/(d-tv)),cx:540,cy:1450},svg:boilQuarry(lt,ease((lt-tv)/.6))};};
// 11 пар, пузыри, зарево из глубины
S[11]=(lt,d)=>({cam:{z:lerp(1.2,1.5,ease(lt/d)),cx:540,cy:1480,x:Math.sin(lt*30)*4},svg:`${boilQuarry(lt,1)}<ellipse cx="540" cy="1520" rx="${120+lt*40}" ry="${40+lt*14}" fill="#ffb060" opacity=".6" filter="url(#blur20)"/>`});
// 12 ящик поднимается, свинец плавится
S[12]=(lt,d)=>{const k=ease(lt/d);return {cam:{z:lerp(1.3,1.5,k),cx:540,cy:lerp(1520,1400,k),x:Math.sin(lt*40)*5},svg:`${boilQuarry(lt,1)}${Q9.hotBox(540,lerp(1620,1420,k),.45,1,lt)}${Z10.drips(540,lerp(1440,1240,k),lt,9)}`};};
// 13 «Они зовут третье. И оно идёт» — столб света движется, деревья падают; обрыв
S[13]=(lt,d)=>{const te=T.lines[13].e-sceneStart(13),q=lt-te-.3;
 if(lt<te+.3){const k=ease(lt/(te+.3));return {cam:{z:lerp(1.2,1.5,k),cx:540,cy:1072},svg:`${boilQuarry(lt,.6)}${dark(.45)}${mashaClose(lt,1)}${tint('#6dffd2',.06+.05*Math.sin(lt*6))}`};}
 const k=clamp(q/1.8),tx=clamp((q-2.3)/.4);
 if(q>2.3)return {cam:{z:1,cx:540,cy:960},svg:`${dark(1)}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="900" font-size="64" font-weight="900" fill="#ff9a4a" letter-spacing="4">ПАДЕНИЕ МЕТЕОРИТА</text><text x="540" y="1010" font-size="54" font-weight="700" fill="#6dffd2">Серия 11 — скоро</text></g>`};
 return {cam:{z:1.05,cx:540,cy:1150,x:Math.sin(lt*60)*12*k,y:Math.cos(lt*55)*9*k},svg:`${A.bgForest(281)}${dark(.45)}${Q9.beamPillar(lerp(1000,560,k),1300,.7+k*.4,lt)}${Z10.fallingTrees(lt,lerp(1000,560,k),k)}${Z10.crows(lt+2,8)}${flash(lt,te+.3,.5,'#e8fff8')}`};};

// ---------- субтитры ----------
const KEY={бирюзовый:'#6dffd2',погас:'#ff5a4a',слышу:'#6dffd2',поют:'#6dffd2',лесу:'#6dffd2',столб:'#e8fff8',компаса:'#ffd24a',живого:'#6dffd2',грузовики:'#c9a24a',оцепление:'#ff5a4a',найти:'#ff5a4a',между:'#ffffff',второй:'#ffd24a',кобуру:'#ff3030',тронет:'#ffd24a',закричала:'#ff3030',боли:'#ff3030',просыпаются:'#ff3030',карьеру:'#7ab8ff',кипела:'#ff3030',зарево:'#ff3030',ящик:'#c0c8d0',свинец:'#c0c8d0',воск:'#ff9a4a',третье:'#ff3030',идёт:'#ff3030'};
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
 const title=t<2.2?`<g font-family="Inter" text-anchor="middle" opacity="${clamp((2.2-t)/.4)}"><text x="540" y="390" font-size="30" font-weight="800" fill="#ff9a4a" letter-spacing="3">ПАДЕНИЕ МЕТЕОРИТА · СЕРИЯ 10</text></g>`:'';const _h0=T.lines[9].s,_h1=T.lines[13].e+2.6;const hud=t>_h0&&t<_h1?(()=>{const left=Math.max(0,90-(t-_h0)*31/(T.lines[13].s-_h0+.001)*(t<T.lines[13].s?1:1));const sec=t<T.lines[13].s?90-31*(t-_h0)/(T.lines[13].s-_h0):59-(t-T.lines[13].s);const red=sec<60;const mm=Math.floor(sec/60),ss=Math.floor(sec%60),cc=Math.floor((sec%1)*100);return `<g font-family="Inter" text-anchor="middle" opacity="${red?(Math.sin(t*14)>-.3?1:.45):1}"><rect x="340" y="236" width="400" height="104" rx="18" fill="#000" opacity=".6"/><text x="540" y="272" font-size="24" font-weight="700" fill="${red?'#ff6a5a':'#9fd8c8'}" letter-spacing="5">ДО СЛИЯНИЯ</text><text x="540" y="326" font-size="52" font-weight="900" fill="${red?'#ff3030':'#e8fff6'}">${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}:${String(cc).padStart(2,'0')}</text></g>`;})():'';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${A.defs()}
 <defs><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="#000"/><g transform="${cam}">${r.svg}</g>
 ${[4,9,10].includes(i)?embers(t,30):''}
 <rect width="1080" height="1920" fill="url(#vig)"/><rect width="1080" height="1920" fill="#000" opacity="${(1-cut)*.9+0.04*hash(Math.floor(t*30))}"/>
 ${hud}${title}${subs(t)}</svg>`;};
})();
