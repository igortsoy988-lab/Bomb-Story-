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
const B=window.B,C=window.C,D=window.D,E=window.E,F=window.F,G=window.G,X8=window.H,Q9=window.I9;const S=[];
const dark=(o)=>`<rect width="1080" height="1920" fill="#000" opacity="${o}"/>`;
const tint=(c,o)=>`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`;
const flash=(lt,at,o=.55,c='#fff')=>lt>at&&lt<at+.12?`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`:'';
const runForest=(lt,seed)=>{const off=(lt*900)%1080;return `<g transform="translate(${-off},0)">${A.bgForest(seed)}</g><g transform="translate(${1080-off},0)">${A.bgForest(seed)}</g>`;};
// 0 звезда упала — не взорвалась
S[0]=(lt,d)=>{const tu=wt(0,'упала')-sceneStart(0)+.1,k=clamp(lt/tu),hit=lt>tu;return {cam:{z:1.0,cx:540,cy:1100,x:hit&&lt<tu+.6?Math.sin(lt*70)*16:0,y:hit&&lt<tu+.6?Math.cos(lt*60)*12:0},svg:`${A.bgForest(231)}${dark(.45)}
 ${hit?Q9.beamPillar(720,1560,1,lt):X8.fallingStar(lerp(900,720,k),lerp(200,1500,k),.3+k*.6,lt)}${flash(lt,tu,.8,'#e8fff8')}`};};
// 1 ядро дёрнулось — магнит
S[1]=(lt,d)=>{const tj=wt(1,'дёрнулось')-sceneStart(1),k=ease((lt-tj)/.3);return {cam:{z:1.05,cx:540,cy:1100,x:k>0&&k<1?Math.sin(lt*60)*8:0},svg:`${A.bgForest(231)}${dark(.5)}${Q9.beamPillar(1000,1560,.6,lt)}
 ${Q9.tether(lerp(520,640,k),1150,1000,1300,lt,k)}${hand(lerp(400,520,k),1250,1.6,-1)}${E.core(lerp(520,640,k),1150,.55,lt)}`};};
// 2 стрелка компаса — к майору (вспышка-воспоминание)
S[2]=(lt,d)=>({cam:{z:lerp(1.0,1.15,lt/d),cx:540,cy:1000},svg:`${B.bgFallen(7)}${dark(.5)}${place(A.stranger({}),900,900,.8,-1)}${hand(540,1150,1.6,-1)}${B.compass(500,1000,1.5,lerp(0,62,ease(lt/1)))}${tint('#6dffd2',.14)}${flash(lt,0,.4,'#6dffd2')}`});
// 3 «Они тянутся… сольются — посёлка не станет»
S[3]=(lt,d)=>({cam:{z:lerp(1.1,1.25,lt/d),cx:540,cy:1000},svg:`${A.bgForest(241)}${dark(.4)}${place(A.stranger({blank:false}),540,2500,2.8)}${X8.blood(640,1700,1.6)}${tint('#6dffd2',.05+.04*Math.sin(lt*5))}`});
// 4 ящик скупщика — первое ядро
S[4]=(lt,d)=>({cam:{z:lerp(1.0,1.2,lt/d),cx:540,cy:1100},svg:`<rect width="1080" height="1920" fill="#08070a"/><rect x="0" y="0" width="1080" height="1920" fill="#3c4329" opacity=".25"/>${C.leadBox(540,1200,2.4,0)}<rect x="190" y="924" width="700" height="10" fill="#ff9a4a" opacity="${.6+.4*Math.sin(lt*8)}"/><rect x="190" y="900" width="700" height="60" fill="url(#emberR)" opacity=".6"/>`});
// 5 «Вода и свинец»
S[5]=(lt,d)=>{const k=ease(lt/1);return {cam:{z:1.05,cx:540,cy:1300},svg:`${A.bgForest(241)}${dark(.4)}${place(A.stranger({blank:false,arm2:-70}),330,1800,1.3)}${X8.blood(380,1350,1)}${place(A.nikita({arm:60}),780,1800,1.3,-1)}${C.leadBox(lerp(470,600,k),1360,.55,0)}`};};
// 6 затопленный карьер, сорок метров
S[6]=(lt,d)=>{const tc=wt(6,'карьер')-sceneStart(6);return {cam:{z:lt<tc?1.0:lerp(1.0,1.4,ease((lt-tc)/(d-tc))),cx:540,cy:1400},svg:`${Q9.quarry(lt,0)}${tint('#6dffd2',.08)}${lt>wt(6,'сорок')-sceneStart(6)?`<path d="M940,1250 v400" stroke="#9fd8c8" stroke-width="4" stroke-dasharray="12 10"/><text x="920" y="1470" text-anchor="end" font-family="Inter" font-weight="900" font-size="56" fill="#9fd8c8">40 м</text>`:''}`};};
// 7 бежал — ядро рвалось назад
S[7]=(lt,d)=>{const sw=Math.sin(lt*10)*35,bob=Math.abs(Math.sin(lt*10))*20,j=Math.sin(lt*13)*20;return {cam:{z:1.15,cx:540,cy:1300,x:Math.sin(lt*31)*8,y:Math.cos(lt*27)*8},svg:`${runForest(lt,251)}${dark(.35)}
 ${Q9.tether(380+j,1350,-40,1100,lt,1)}${place(A.nikita({arm:-130+j/3,arm2:sw}),560,1780-bob,1.3,-1)}${E.core(380+j,1350,.45,lt)}`};};
// 8 Машенька держит за рукав
S[8]=(lt,d)=>{const sh=Math.sin(lt*10)*10;return {cam:{z:1.05,cx:540,cy:1000,x:Math.sin(lt*25)*4},svg:`${runForest(lt+2,251)}${dark(.55)}<g transform="translate(${sh},0)"><rect x="300" y="700" width="480" height="560" rx="60" fill="#2a382f"/><circle cx="420" cy="820" r="14" fill="#c9a24a"/><circle cx="420" cy="980" r="14" fill="#c9a24a"/>
 <g transform="translate(560,1080)"><ellipse cx="0" cy="0" rx="90" ry="60" fill="#e8c4a8"/>${[0,1,2,3].map(i=>`<rect x="${-70+i*38}" y="-80" width="32" height="80" rx="16" fill="#e8c4a8"/>`).join('')}<rect x="-60" y="40" width="140" height="300" rx="40" fill="#b8c8ea"/></g></g>`};};
// 9 обрыв, чёрная вода, второе ядро в ящик
S[9]=(lt,d)=>{const ts=wt(9,'сунул')-sceneStart(9);return lt<ts-.2?{cam:{z:1.05,cx:400,cy:1250},svg:`${Q9.quarry(lt,0)}${place(A.nikita({}),300,1180,.75)}${place(G.girl({}),200,1180,.55)}`}
 :{cam:{z:lerp(1.1,1.25,(lt-ts)/(d-ts)),cx:540,cy:1100},svg:`<rect width="1080" height="1920" fill="#06080a"/>${Q9.hotBox(540,1250,2.2,0,lt)}${E.core(lerp(540,480,ease((lt-ts)/.5)),lerp(700,1120,ease((lt-ts)/.5)),.7,lt)}<circle cx="640" cy="1120" r="90" fill="url(#emberR)"/>${flash(lt,ts+.5,.4,'#ffd27a')}`};};
// 10 два ядра — металл краснеет
S[10]=(lt,d)=>({cam:{z:lerp(1.1,1.4,ease(lt/d)),cx:540,cy:1150,x:Math.sin(lt*40)*lt*2},svg:`<rect width="1080" height="1920" fill="#06080a"/>${Q9.hotBox(540,1250,2.2,clamp(lt/d),lt)}`});
// 11 бросил — вода вспыхнула и погасла
S[11]=(lt,d)=>{const tv=wt(11,'вспыхнула')-sceneStart(11),tg=wt(11,'погасла')-sceneStart(11),k=clamp(lt/(tv)),g=lt<tv?0:lt<tg?1:Math.max(0,1-(lt-tg)/.6);
 return {cam:{z:1.0,cx:540,cy:1350,x:lt>tv&&lt<tv+.5?Math.sin(lt*70)*14:0},svg:`${Q9.quarry(lt,g)}${lt<tv?Q9.hotBox(lerp(420,540,k),lerp(1150,1500,k*k),.35*(1-k*.5),1,lt):''}<rect width="1080" height="1920" fill="#e8fff8" opacity="${lt>tv&&lt<tv+.2?.7:0}"/>`};};
// 12 тишина — мы успели (обманчивый покой: пузыри, красное свечение из глубины, столб света разгорается)
S[12]=(lt,d)=>{const k=clamp(lt/d);let bub='';for(let i=0;i<Math.floor(k*14);i++){const ph=(lt*1.3+i*.37)%1;bub+=`<circle cx="${300+hash(i)*480}" cy="${1520-ph*40}" r="${4+ph*8}" fill="none" stroke="#7a8a9a" stroke-width="2" opacity="${1-ph}"/>`}
 return {cam:{z:lerp(1.0,1.18,k),cx:420,cy:1300},svg:`${Q9.quarry(lt*.3,0)}<ellipse cx="540" cy="1520" rx="${120+k*160}" ry="${40+k*50}" fill="#ff3020" opacity="${k*.35*(.6+.4*Math.sin(lt*3))}" filter="url(#blur20)"/>${bub}
 <g opacity="${.4+k*.6}">${Q9.beamPillar(900,760,.35+k*.1,lt)}</g>${place(A.nikita({}),330,1180,.7)}${place(G.girl({}),250,1180,.5)}${tint('#1a2a4a',.15)}`};};
// 13 глаза Маши — нарастание, вспышка, сбой; последний удар: карьер вскипает, «ДО СЛИЯНИЯ 00:59»
S[13]=(lt,d)=>{const ts=wt(13,'светились')-sceneStart(13),k=ease((lt-ts+.15)/.35),te=T.lines[13].e-sceneStart(13);
 const beat=Math.pow(Math.abs(Math.sin(lt*(3+lt*.9))),10),glitch=lt>ts&&lt<ts+.45&&hash(Math.floor(lt*30))>.5;
 if(lt<te+.5){const z=lerp(1.0,1.6,ease(lt/(te+.5)));return {cam:{z,cx:540,cy:1072,x:(lt>ts&&lt<ts+.6?Math.sin(lt*80)*12:0)+(glitch?24:0)},svg:`${Q9.quarry(lt*.3,0)}${dark(.4)}${place(G.girl({}),540,2700,4.4)}${Q9.glowEyes(540,1072,k,lt)}
  ${glitch?`<g opacity=".5" transform="translate(-18,0)">${Q9.glowEyes(540,1072,1,lt)}</g><rect y="${hash(Math.floor(lt*30)+1)*1700}" width="1080" height="${40+hash(Math.floor(lt*30)+2)*120}" fill="#6dffd2" opacity=".18"/>`:''}
  <rect width="1080" height="1920" fill="url(#vig)" opacity="${beat*.8}"/>${tint('#6dffd2',k*.1)}${flash(lt,ts,.55,'#e8fff8')}`};}
 const q=lt-te-.5,boil=clamp(q/.6),tx=clamp((q-1.9)/.4);let bub='';for(let i=0;i<40;i++){const ph=(lt*2.2+i*.29)%1;bub+=`<circle cx="${80+hash(i)*920}" cy="${1560-ph*120}" r="${6+ph*18}" fill="none" stroke="#ffb090" stroke-width="3" opacity="${(1-ph)*boil}"/>`}
 const hud=q>.4&&q<1.9?`<g font-family="Inter" text-anchor="middle" opacity="${Math.sin(lt*14)>-.3?1:.4}"><rect x="340" y="236" width="400" height="104" rx="18" fill="#000" opacity=".6"/><text x="540" y="272" font-size="24" font-weight="700" fill="#ff6a5a" letter-spacing="5">ДО СЛИЯНИЯ</text><text x="540" y="326" font-size="52" font-weight="900" fill="#ff3030">00:59:${String(99-Math.floor((q-.4)*60)%100).padStart(2,'0')}</text></g>`:'';
 if(q>1.9)return {cam:{z:1,cx:540,cy:960},svg:`${dark(1)}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="900" font-size="64" font-weight="900" fill="#ff9a4a" letter-spacing="4">ПАДЕНИЕ МЕТЕОРИТА</text><text x="540" y="1010" font-size="54" font-weight="700" fill="#6dffd2">Серия 10 — скоро</text></g>`};
 return {cam:{z:lerp(1.1,1.3,boil),cx:540,cy:1450,x:Math.sin(lt*60)*10*boil,y:Math.cos(lt*50)*8*boil},svg:`${Q9.quarry(lt,0)}<ellipse cx="540" cy="1520" rx="${250+boil*170}" ry="${80+boil*90}" fill="#ff3020" opacity="${.25+boil*.35}" filter="url(#blur40)"/><ellipse cx="540" cy="1520" rx="${90+boil*60}" ry="${30+boil*30}" fill="#ffb060" opacity="${.5*boil}" filter="url(#blur20)"/>${bub}
  ${[...Array(6)].map((_,i)=>`<ellipse cx="${150+i*160}" cy="${1350-boil*200-((lt*80+i*50)%200)}" rx="140" ry="60" fill="#c8c0c0" opacity="${.25*boil}" filter="url(#blur20)"/>`).join('')}
  ${flash(lt,te+.5,.5,'#ff6040')}${q>1.9?dark(1):''}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="900" font-size="64" font-weight="900" fill="#ff9a4a" letter-spacing="4">ПАДЕНИЕ МЕТЕОРИТА</text><text x="540" y="1010" font-size="54" font-weight="700" fill="#6dffd2">Серия 10 — скоро</text></g>`};};

// ---------- субтитры ----------
const KEY={звезда:'#fff3c8',взорвалась:'#ff5a4a',ядро:'#ff3030',магнит:'#6dffd2',компаса:'#ffd24a',майору:'#ffd24a',тянутся:'#6dffd2',сольются:'#ff3030',посёлка:'#ff9a4a',ящик:'#c0c8d0',первое:'#ff9a4a',вода:'#7ab8ff',свинец:'#c0c8d0',карьер:'#7ab8ff',сорок:'#ffd24a',метров:'#ffd24a',звезде:'#fff3c8',рвалось:'#ff5a4a',машенька:'#ffd24a',рукав:'#ffd24a',обрыв:'#ff5a4a',второе:'#ff3030',краснеть:'#ff3030',вспыхнула:'#e8fff8',погасла:'#7ab8ff',тишина:'#ffffff',успели:'#6dffd2',глаза:'#6dffd2',бирюзовым:'#6dffd2'};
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
 const title=t<2.2?`<g font-family="Inter" text-anchor="middle" opacity="${clamp((2.2-t)/.4)}"><text x="540" y="390" font-size="30" font-weight="800" fill="#ff9a4a" letter-spacing="3">ПАДЕНИЕ МЕТЕОРИТА · СЕРИЯ 9</text></g>`:'';const _qe=T.lines[13].e+.5;const hud=t>T.lines[3].s&&t<T.lines[11].s+.6?Q9.mergeHUD(t,T.lines[3].s,T.lines[11].s+.6):(t>_qe+.4&&t<_qe+1.9?`<g font-family="Inter" text-anchor="middle" opacity="${Math.sin(t*14)>-.3?1:.4}"><rect x="340" y="236" width="400" height="104" rx="18" fill="#000" opacity=".6"/><text x="540" y="272" font-size="24" font-weight="700" fill="#ff6a5a" letter-spacing="5">ДО СЛИЯНИЯ</text><text x="540" y="326" font-size="52" font-weight="900" fill="#ff3030">00:59:${String(99-Math.floor((t-_qe-.4)*60)%100).padStart(2,'0')}</text></g>`:'');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${A.defs()}
 <defs><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="#000"/><g transform="${cam}">${r.svg}</g>
 ${[0,1,7].includes(i)?embers(t,30):''}
 <rect width="1080" height="1920" fill="url(#vig)"/><rect width="1080" height="1920" fill="#000" opacity="${(1-cut)*.9+0.04*hash(Math.floor(t*30))}"/>
 ${hud}${title}${subs(t)}</svg>`;};
})();
