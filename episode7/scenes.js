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
const B=window.B,C=window.C,D=window.D,E=window.E,F=window.F,G=window.G;const S=[];
const dark=(o)=>`<rect width="1080" height="1920" fill="#000" opacity="${o}"/>`;
const tint=(c,o)=>`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`;
const flash=(lt,at,o=.55,c='#fff')=>lt>at&&lt<at+.12?`<rect width="1080" height="1920" fill="${c}" opacity="${o}"/>`:'';
const runForest=(lt,seed)=>{const off=(lt*900)%1080;return `<g transform="translate(${-off},0)">${A.bgForest(seed)}</g><g transform="translate(${1080-off},0)">${A.bgForest(seed)}</g>`;};
const speed=(lt)=>[...Array(10)].map((_,i)=>{const y=200+hash(i)*1500,x=((hash(i+3)*1400)-lt*2500)%1400+1400;return `<rect x="${x%1400-200}" y="${y}" width="${200+hash(i+1)*200}" height="3" fill="#fff" opacity=".18"/>`;}).join('');
// 0 зарево над домом — внучка
S[0]=(lt,d)=>{const tv=wt(0,'внучка')-sceneStart(0);return lt<tv-.4?{cam:{z:lerp(1.3,1.1,lt/tv),cx:540,cy:1250},svg:`${A.bgVillage()}<circle cx="700" cy="1300" r="${600+60*Math.sin(lt*4)}" fill="url(#emberR)" opacity=".9"/>${embers(lt,40,1)}`}
 :{cam:{z:lerp(1.0,1.12,(lt-tv)/(d-tv)),cx:540,cy:960},svg:`<rect width="1080" height="1920" fill="#120d0e"/><circle cx="540" cy="960" r="700" fill="url(#emberR)" opacity=".3"/>${G.photoFrame(540,960,1.6,clamp((lt-tv)/.3))}${flash(lt,tv,.4)}`};};
// 1 «Теперь ты знаешь цену»
S[1]=(lt,d)=>({cam:{z:lerp(1.2,1.4,lt/d),cx:540,cy:1080},svg:`${A.bgCrater()}${dark(.35)}${place(A.buyer(),540,2400,2.6)}<path d="M470,1110 L510,1140" stroke="#fff" stroke-width="3"/><circle cx="${580+30*Math.sin(lt*2)}" cy="1090" r="30" fill="#fff" opacity=".4" filter="url(#blur8)"/>${tint('#ff9a4a',.08)}`});
// 2 майор захлопнул ящик
S[2]=(lt,d)=>{const tz=wt(2,'захлопнул')-sceneStart(2)+.15,k=ease((lt-tz)/.25);return {cam:{z:1.0,cx:540,cy:1150,x:lt>tz&&lt<tz+.3?Math.sin(lt*90)*14:0},svg:`<rect width="1080" height="1920" fill="#08070a"/>
 ${lt<tz+.1?`<rect width="1080" height="1920" fill="#ff9a4a" opacity=".2"/>${E.core(540,1080,1.1,lt)}`:''}${C.leadBox(540,1300,2.2,1-k)}${F.blackHands(540,1500,2)}<g transform="translate(${lerp(1200,820,ease(lt/.6))},900) rotate(-30)"><rect x="-30" y="0" width="60" height="260" rx="28" fill="#3c4329"/><circle cy="270" r="30" fill="#c99a7a"/></g>${flash(lt,tz,.7)}`};};
// 3 «Беги, Никита» — твёрдый голос
S[3]=(lt,d)=>({cam:{z:lerp(1.1,1.25,lt/d),cx:540,cy:1000},svg:`${A.bgCrater()}${dark(.3)}${place(A.stranger({blank:false}),540,2500,2.8)}${tint('#ff9a4a',.06)}`});
// 4 бежал через лес
S[4]=(lt,d)=>{const sw=Math.sin(lt*10)*35,bob=Math.abs(Math.sin(lt*10))*20;return {cam:{z:1.15,cx:540,cy:1300,x:Math.sin(lt*31)*7,y:Math.cos(lt*27)*7},svg:`${runForest(lt,161)}${dark(.3)}${speed(lt)}${place(A.nikita({arm:-sw,arm2:sw}),540,1760-bob,1.3,-1)}`};};
// 5 выстрел — не обернулся
S[5]=(lt,d)=>{const ts=wt(5,'грохнул')-sceneStart(5),sw=Math.sin(lt*10)*35,bob=Math.abs(Math.sin(lt*10))*20;return {cam:{z:1.2,cx:540,cy:1300,x:Math.sin(lt*31)*7+(lt>ts&&lt<ts+.3?Math.sin(lt*90)*16:0),y:Math.cos(lt*27)*7},svg:`${runForest(lt+3,171)}${dark(.35)}${speed(lt)}${place(A.nikita({arm:-sw,arm2:sw}),540,1760-bob,1.3,-1)}${flash(lt,ts,.6,'#fff3c8')}`};};
// 6 посёлок в дыму, противогазы
S[6]=(lt,d)=>{let ppl='';for(let i=0;i<4;i++){const x=((lt*120+i*300)%1400)-150;ppl+=G.gasMask(x,1700-i%2*60,.9)}
 return {cam:{z:lerp(1.0,1.12,lt/d),cx:540,cy:1350},svg:`${G.bgVillageSmoke(lt)}<path d="M-50,1820 Q300,1700 540,1780 T1130,1720" stroke="#a8301c" stroke-width="16" fill="none"/>${ppl}${tint('#ff3030',Math.sin(lt*6)>.4?.08:0)}`};};
// 7 калитка, огород, воронка
S[7]=(lt,d)=>{const tv=wt(7,'воронка')-sceneStart(7);return {cam:{z:lt<tv?lerp(1.0,1.15,lt/tv):lerp(1.2,1.8,ease((lt-tv)/(d-tv))),cx:lt<tv?400:560,cy:lt<tv?1300:1600},svg:`${G.yard(lt)}${smoke(lt,560,1600,6)}${flash(lt,tv,.35)}`};};
// 8 окно детской выбито
S[8]=(lt,d)=>({cam:{z:lerp(1.0,1.15,lt/d),cx:540,cy:960},svg:`${G.brokenWindow(lt)}${flash(lt,0,.4)}`});
// 9 кровать пустая — тишина
S[9]=(lt,d)=>({cam:{z:lerp(1.0,1.35,ease(lt/d)),cx:400,cy:1060},svg:`${G.kidsRoom(lt,0)}${dark(.15+.15*Math.pow(Math.abs(Math.sin(lt*3.4)),8))}`});
// 10 бирюзовая пыль и следы к лесу
S[10]=(lt,d)=>{const tf=wt(10,'маленькие')-sceneStart(10);return lt<tf-.1?{cam:{z:lerp(1.6,2.0,lt/tf),cx:270,cy:1030},svg:G.kidsRoom(lt,1)}
 :{cam:{z:1.0,cx:540,cy:1300,y:lerp(200,0,ease((lt-tf)/1.5))},svg:`<rect width="1080" height="1920" fill="#0d1110"/><rect y="0" width="1080" height="900" fill="#0a1412"/>${A.bgForest(181).replace('<rect width="1080" height="1920" fill="#0b1412"/>','')}${dark(.5)}${G.footprints(Math.min(12,Math.floor((lt-tf)*8)),lt)}`};};
// 11 ладонь вспыхнула — компас
S[11]=(lt,d)=>{const k=ease(lt/.6);return {cam:{z:lerp(1.0,1.1,lt/d),cx:540,cy:1000,x:Math.sin(lt*25)*3},svg:`<rect width="1080" height="1920" fill="#05080a"/><path d="M540,900 L380,0 L700,0Z" fill="#6dffd2" opacity="${.18*k}"/>${F.palm(540,1100,1.6,lt*2,1)}<ellipse cx="540" cy="1120" rx="${200*k}" ry="${220*k}" fill="url(#glowR)" opacity=".5"/>${flash(lt,0,.5,'#6dffd2')}`};};
// 12 внучка на опушке с камнем
S[12]=(lt,d)=>({cam:{z:lerp(1.3,1.0,ease(lt/2)),cx:540,cy:1300},svg:`${A.bgForest(191)}${dark(.45)}<circle cx="540" cy="1420" r="${500+40*Math.sin(lt*4)}" fill="url(#emberR)" opacity=".45"/>${place(G.girl({hold:1}),540,1800,1.7)}`});
// 13 за спиной — скупщик в свете фар
S[13]=(lt,d)=>{const th=wt(13,'фар')-sceneStart(13),k=ease((lt-th+.3)/.4),tEnd=T.lines[13].e-sceneStart(13)+1.0,tx=clamp((lt-tEnd)/.5);
 return {cam:{z:lerp(1.0,1.12,lt/d),cx:540,cy:1300,x:lt>tEnd-.9&&lt<tEnd-.5?Math.sin(lt*70)*10:0},svg:`${A.bgForest(191)}${dark(.5)}
 <circle cx="380" cy="1250" r="${k*500}" fill="#fff8e0" opacity="${k*.5}" filter="url(#blur40)"/><circle cx="700" cy="1250" r="${k*500}" fill="#fff8e0" opacity="${k*.5}" filter="url(#blur40)"/>
 <g opacity="${k}">${place(A.buyer(),540,1560,1.1).replace(/#b48c70/g,'#2a2220').replace(/#0d0f14/g,'#050608')}</g>${place(G.girl({hold:1}),540,1820,1.6)}
 ${dark(tx*.85)}<g opacity="${tx}" font-family="Inter" text-anchor="middle"><text x="540" y="900" font-size="64" font-weight="900" fill="#ff9a4a" letter-spacing="4">ПАДЕНИЕ МЕТЕОРИТА</text><text x="540" y="1010" font-size="54" font-weight="700" fill="#6dffd2">Серия 8 — скоро</text></g>`};};

// ---------- субтитры ----------
const KEY={зарево:'#ff9a4a',внучка:'#ffd24a',цену:'#ff3030',захлопнул:'#c0c8d0',ящик:'#c0c8d0',беги:'#ff3030',твёрдым:'#ffd24a',лес:'#6dffd2',наизусть:'#ffffff',выстрел:'#ff3030',обернулся:'#ff5a4a',дыму:'#c0c8d0',противогазах:'#9fb8c8',воронка:'#ff9a4a',грядках:'#ff9a4a',выбито:'#ff5a4a',пустая:'#ff3030',бирюзовая:'#6dffd2',пыль:'#6dffd2',следы:'#6dffd2',лесу:'#6dffd2',ладонь:'#6dffd2',компас:'#ffd24a',камень:'#ff9a4a',скупщик:'#ffd24a',фар:'#fff8e0',первым:'#ff3030'};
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
 const title=t<2.2?`<g font-family="Inter" text-anchor="middle" opacity="${clamp((2.2-t)/.4)}"><text x="540" y="390" font-size="30" font-weight="800" fill="#ff9a4a" letter-spacing="3">ПАДЕНИЕ МЕТЕОРИТА · СЕРИЯ 7</text></g>`:'';const hud=t<T.lines[7].e?G.distanceHUD(t,T.lines[7].s):'';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">${A.defs()}
 <defs><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="#000"/><g transform="${cam}">${r.svg}</g>
 ${[1,3,6,7,12].includes(i)?embers(t,30):''}
 <rect width="1080" height="1920" fill="url(#vig)"/><rect width="1080" height="1920" fill="#000" opacity="${(1-cut)*.9+0.04*hash(Math.floor(t*30))}"/>
 ${hud}${title}${subs(t)}</svg>`;};
})();
