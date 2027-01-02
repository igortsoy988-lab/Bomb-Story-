// Сверхсилы: полёт, молнии, телепорт собаки, сцена Испытания, злодей. Использует super_blocky.js (B).
function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647;}}
function sdefs(){return `<defs>
 <linearGradient id="redSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0404"/><stop offset=".6" stop-color="#8a1a0a"/><stop offset="1" stop-color="#ff6a2a"/></linearGradient>
 <radialGradient id="spot"><stop offset="0" stop-color="#fffbe0" stop-opacity=".75"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient>
 <radialGradient id="fireEye"><stop offset="0" stop-color="#fff4c0"/><stop offset=".35" stop-color="#ffa030"/><stop offset="1" stop-color="#ff3a00" stop-opacity="0"/></radialGradient>
 <radialGradient id="tpFlash"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#c88aff"/><stop offset="1" stop-color="#8a4aff" stop-opacity="0"/></radialGradient>
</defs>`;}
function bolt(x1,y1,x2,y2,t,seed=1,w=6){const r=rnd(Math.floor(t*20)+seed);let d=`M${x1},${y1}`;const n=7;for(let i=1;i<n;i++){const k=i/n;d+=` L${x1+(x2-x1)*k+(r()-.5)*60},${y1+(y2-y1)*k+(r()-.5)*60}`}d+=` L${x2},${y2}`;
 return `<path d="${d}" stroke="#8ad8ff" stroke-width="${w*3}" opacity=".35" fill="none"/><path d="${d}" stroke="#ffffff" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;}
function trail(x,y,len,ang,col='#ffd24a'){return [0,1,2].map(i=>`<path d="M${x},${y+i*22-22} l${-Math.cos(ang)*len},${-Math.sin(ang)*len}" stroke="${col}" stroke-width="${10-i*2}" opacity="${.6-i*.15}" stroke-linecap="round"/>`).join('');}
function dog(B,x,y,s=1,t=0,o={}){const wag=Math.sin(t*14)*20;return `<g transform="translate(${x},${y}) scale(${s*(o.flip?-1:1)},${s})">
 ${B.box(-80,-130,160,70,'#c8884a',14)}${[-70,-30,30,60].map(lx=>B.box(lx,-60,22,60,'#a86a34',8)).join('')}
 <g transform="rotate(${-30+wag} -84 -120)">${B.box(-110,-130,30,14,'#a86a34',6)}</g>
 ${B.box(60,-190,90,80,'#c8884a',14)}${B.box(130,-160,40,34,'#e8b07a',10)}<rect x="160" y="-158" width="12" height="10" fill="#141414"/>
 <rect x="80" y="-170" width="12" height="14" fill="#141414"/><rect x="110" y="-170" width="12" height="14" fill="#141414"/>${B.box(60,-210,22,30,'#7a4a24',6)}${B.box(120,-210,22,30,'#7a4a24',6)}
 ${o.sausage?`<rect x="150" y="-140" width="60" height="16" rx="8" fill="#c84a3a"/>`:''}</g>`;}
function tpFlash(x,y,k){return k>0&&k<1?`<circle cx="${x}" cy="${y}" r="${60+k*220}" fill="url(#tpFlash)" opacity="${1-k}"/>${[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<path d="M${x+Math.cos(a)*40*k},${y+Math.sin(a)*40*k} l${Math.cos(a)*120*k},${Math.sin(a)*120*k}" stroke="#e8d0ff" stroke-width="6" opacity="${1-k}"/>`}).join('')}`:'';}
function fridge(B,x,y,s=1,open=0){return `<g transform="translate(${x},${y}) scale(${s})">${B.box(-120,-520,240,520,'#e8eef4',22)}<rect x="-110" y="-510" width="220" height="500" fill="#fffbe8" opacity="${open}"/>
 ${open?'<rect x="-100" y="-380" width="200" height="8" fill="#c8d0d8"/><rect x="-100" y="-220" width="200" height="8" fill="#c8d0d8"/><rect x="-60" y="-300" width="60" height="70" fill="#5ac85a"/><rect x="20" y="-440" width="50" height="58" fill="#e85a5a"/>':''}
 <g transform="translate(-120,-520) scale(${1-open*.9},1)"><rect width="240" height="520" fill="#dde4ea"/><rect x="200" y="160" width="14" height="120" rx="6" fill="#8a9aa6"/><path d="M0,200 h240" stroke="#c0c8d0" stroke-width="4"/></g></g>`;}
function cake(B,x,y,s=1,t=0,lit=1){return `<g transform="translate(${x},${y}) scale(${s})">${B.box(-140,-120,280,120,'#f0a8c8',20)}${B.box(-140,-130,280,16,'#ffffff',20)}
 ${[-80,-30,20,70].map((cx,i)=>`<rect x="${cx}" y="-200" width="14" height="70" fill="${['#5ac8ff','#ffd24a','#8ae85a','#ff8ad8'][i]}"/>${lit?`<path d="M${cx+7},-238 q-10,18 0,32 q10,-14 0,-32Z" fill="#ffb347"/><circle cx="${cx+7}" cy="-214" r="18" fill="#ffd27a" opacity=".3"/>`:''}`).join('')}</g>`;}
function locker(B,x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})">${[-1,0,1].map(i=>`${B.box(i*200-95,-700,190,700,i===0?'#5a8ac8':'#4a7ab8',12)}<rect x="${i*200-70}" y="-620" width="140" height="10" fill="#2a4a78"/><rect x="${i*200-70}" y="-590" width="140" height="10" fill="#2a4a78"/>`).join('')}
 <text x="0" y="-250" text-anchor="middle" font-family="Inter" font-weight="900" font-size="260" fill="#ff3a3a" stroke="#8a0a0a" stroke-width="6" transform="rotate(-8 0 -330)">0</text><text x="0" y="-90" text-anchor="middle" font-family="Inter" font-weight="900" font-size="60" fill="#ff3a3a" transform="rotate(-4 0 -110)">ZERO</text></g>`;}
function stage(B,t,o={}){const lamps=o.lamps??1;return `<rect width="1080" height="1920" fill="${o.sky?`url(#${o.sky})`:'url(#duskSky)'}"/>
 ${[...Array(5)].map((_,i)=>B.building(-60+i*240,700+(i%2)*80,220,700,['#8a9ae8','#e88a6a','#6ac8a8','#f0c860','#e86a9a'][i],t,.3,i+9)).join('')}
 ${B.box(60,1180,960,260,'#6a3a2a',30)}${B.box(60,1160,960,26,'#8a5a3a',30)}
 <rect x="180" y="520" width="720" height="150" fill="#d83a3a"/><rect x="180" y="520" width="720" height="150" fill="none" stroke="#ffd24a" stroke-width="10"/>
 <text x="540" y="628" text-anchor="middle" font-family="Inter" font-weight="900" font-size="92" fill="#ffffff" letter-spacing="6">POWER TEST</text>
 ${[220,540,860].map((x,i)=>`<circle cx="${x}" cy="480" r="22" fill="${lamps>0&&Math.sin(t*(o.flicker?30:0)+i)>-.5?'#fff4c0':'#555'}"/>`).join('')}
 ${[...Array(20)].map((_,i)=>`<path d="M${i*60},460 l30,40 l30,-40" fill="${['#ff5a5a','#5ac8ff','#ffd24a','#8ae85a'][i%4]}"/>`).join('')}`;}
function spotlight(x,top,w,k=1){return `<path d="M${x-40},${top} L${x-w},1440 L${x+w},1440 L${x+40},${top}Z" fill="#fffbe0" opacity="${.18*k}"/><ellipse cx="${x}" cy="1440" rx="${w}" ry="40" fill="url(#spot)" opacity="${k}"/>`;}
function crowdBacks(B,t,n=9,laugh=0,seed=1){let s='';const cs=['#e85a5a','#5ac85a','#d8a040','#8a5ae8','#e8e85a','#5ae8e8'];for(let i=0;i<n;i++){const x=40+i*(1040/n)+(i%2)*20,bounce=laugh?Math.abs(Math.sin(t*12+i))*14:0;
 s+=`<g transform="translate(${x},${1930-bounce}) scale(.95)">${B.char({face:laugh?'laugh':'smile',shirt:cs[i%6],hair:['#3a2414','#111','#d8a040','#6a3a1a'][i%4],skin:['#f2c79c','#c88a5a','#8a5a3a'][i%3],armL:laugh?-30:0,armR:laugh?30:0},t)}</g>`}return s;}
function villain(B,t,o={}){const e=o.eyes??1,tilt=o.tilt??0,rise=o.rise??1;return `<g class="villain" transform="translate(0,${(1-rise)*200})">
 ${B.box(-120,-420,110,420,'#1a1420',18)}${B.box(10,-420,110,420,'#221a2a',18)}
 ${B.box(-220,-900,440,480,'#231a2c',26)}${[...Array(5)].map((_,i)=>`<path d="M${-200+i*100},-900 l40,-90 l40,90Z" fill="#3a2a4a"/>`).join('')}
 <rect x="-60" y="-780" width="120" height="120" fill="#ff5a1a" opacity="${.5+.3*Math.sin(t*6)}"/><rect x="-40" y="-760" width="80" height="80" fill="#ffd27a" opacity="${.6+.3*Math.sin(t*6)}"/>
 ${B.box(-340,-880,110,420,'#1a1420',18)}${B.box(230,-880,110,420,'#221a2a',18)}
 <g transform="translate(0,-1060) rotate(${tilt})">${B.box(-140,-140,280,240,'#2a1f36',24)}
  <path d="M-140,-140 l-60,-120 l90,80Z M140,-140 l60,-120 l-90,80Z" fill="#3a2a4a"/>
  <circle cx="-60" cy="-30" r="${70}" fill="url(#fireEye)" opacity="${e}"/><circle cx="60" cy="-30" r="70" fill="url(#fireEye)" opacity="${e}"/>
  <rect x="-84" y="-44" width="48" height="26" fill="#fff4c0" opacity="${e}"/><rect x="36" y="-44" width="48" height="26" fill="#fff4c0" opacity="${e}"/>
  ${[...Array(5)].map((_,i)=>`<path d="M${-70+i*28},40 l14,26 l14,-26Z" fill="#e8e0d0"/>`).join('')}
  ${e>.5?[-60,60].map(x=>[...Array(3)].map((_,i)=>`<path d="M${x-14+i*14},-60 q${Math.sin(t*9+i)*8},-30 0,-60" stroke="#ffa030" stroke-width="6" opacity=".7" fill="none"/>`).join('')).join(''):''}</g></g>`;}
function crater(t,x=540,y=1560,k=1){let sm='';for(let i=0;i<8;i++){const q=((t*.3+i/8)%1);sm+=`<circle cx="${x-300+i*80+q*40}" cy="${y-q*600}" r="${60+q*140}" fill="#5a4a4a" opacity="${.45*(1-q)*k}" filter="url(#soft6)"/>`}return `<ellipse cx="${x}" cy="${y}" rx="${420*k}" ry="${90*k}" fill="#1a0c08"/><ellipse cx="${x}" cy="${y}" rx="${240*k}" ry="${40*k}" fill="#ff6a2a" opacity=".5" filter="url(#soft6)"/>${sm}`;}
module.exports={sdefs,bolt,trail,dog,tpFlash,fridge,cake,locker,stage,spotlight,crowdBacks,villain,crater};
