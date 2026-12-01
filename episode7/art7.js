// Новая графика серии 7. Стиль — из прошлых серий.
function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647;}}
// внучка в пижаме; hold — светящееся ядро в руках
function girl(o={}){const k=o.hold||0;return `<g class="girl">
 <rect x="-34" y="-150" width="28" height="150" rx="10" fill="#9ab0d8"/><rect x="6" y="-150" width="28" height="150" rx="10" fill="#9ab0d8"/>
 <ellipse cx="-20" cy="2" rx="20" ry="9" fill="#e8c4a8"/><ellipse cx="20" cy="2" rx="20" ry="9" fill="#e8c4a8"/>
 <path d="M-56,-300 Q0,-318 56,-300 L64,-140 L-64,-140Z" fill="#b8c8ea"/>${[0,1,2,3,4].map(i=>`<circle cx="${-30+i*15}" cy="${-260+(i%2)*40}" r="6" fill="#ffd27a"/>`).join('')}
 <g transform="rotate(${k?-50:8} -54 -292)"><rect x="-72" y="-292" width="24" height="130" rx="11" fill="#b8c8ea"/><circle cx="-60" cy="-160" r="13" fill="#e8c4a8"/></g>
 <g transform="rotate(${k?50:-8} 54 -292)"><rect x="48" y="-292" width="24" height="130" rx="11" fill="#b8c8ea"/><circle cx="60" cy="-160" r="13" fill="#e8c4a8"/></g>
 <ellipse cx="0" cy="-370" rx="44" ry="50" fill="#e8c4a8"/><path d="M-48,-370 Q-50,-430 0,-428 Q50,-430 48,-370 Q40,-410 0,-406 Q-40,-410 -48,-370Z" fill="#6a3a1c"/>
 <path d="M-46,-380 Q-70,-320 -52,-280 M46,-380 Q70,-320 52,-280" stroke="#6a3a1c" stroke-width="14" fill="none" stroke-linecap="round"/>
 <ellipse cx="-14" cy="-372" rx="5" ry="6" fill="#222"/><ellipse cx="14" cy="-372" rx="5" ry="6" fill="#222"/><path d="M-8,-346 Q0,-340 8,-346" stroke="#8a4a3a" stroke-width="3" fill="none"/>
 ${k?`<circle cx="0" cy="-226" r="90" fill="url(#emberR)" opacity=".8"/><circle cx="0" cy="-226" r="60" fill="url(#glowR)" opacity=".6"/><path d="M-26,-226 L-14,-248 L8,-252 L26,-238 L28,-216 L10,-202 L-16,-204Z" fill="#ff9a4a"/><circle cx="0" cy="-226" r="9" fill="#fff6d0"/>`:''}</g>`;}
function photoFrame(x,y,s=1,crack=0){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-250" width="400" height="500" rx="10" fill="#5a3a24"/><rect x="-170" y="-220" width="340" height="440" fill="#d8c8a8"/>
 <rect x="-170" y="-220" width="340" height="300" fill="#8ab0c8"/><circle cx="110" cy="-160" r="34" fill="#ffe08a"/><rect x="-170" y="40" width="340" height="180" fill="#7a9a5a"/>
 <g transform="translate(-40,180) scale(.55)">${girl({})}</g><g transform="translate(60,190) scale(.5)">${'<rect x="-50" y="-400" width="100" height="400" rx="20" fill="#33433a"/><ellipse cx="0" cy="-440" rx="48" ry="54" fill="#c99a7a"/><path d="M-50,-450 Q0,-510 50,-450" fill="#b9bcc2"/>'}</g>
 <path d="M-40,-220 L-10,-120 L-60,-20 L20,60 L-20,220 M-10,-120 L90,-60 M-60,-20 L-170,10" stroke="#fff" stroke-width="${3*crack}" opacity="${crack}" fill="none"/></g>`;}
function bgVillageSmoke(t=0){let sm='';for(let i=0;i<10;i++){const k=(t*.06+i/10)%1;sm+=`<ellipse cx="${(i*230+t*30)%1300-100}" cy="${1300-k*600}" rx="${300+k*200}" ry="${120+k*80}" fill="#3a3238" opacity="${.45*(1-k*.5)}" filter="url(#blur40)"/>`}
 return `<rect width="1080" height="1920" fill="#160f12"/><circle cx="700" cy="1100" r="700" fill="url(#emberR)" opacity=".45"/>
 ${[60,330,600,850].map((x,i)=>`<g transform="translate(${x},1250)"><rect width="200" height="170" fill="#0b0a0d"/><path d="M-20,0 L100,-100 L220,0Z" fill="#0b0a0d"/><rect x="40" y="50" width="44" height="44" fill="${Math.sin(t*7+i)>.3?'#ff8a3a':'#2a1d14'}"/></g>`).join('')}
 <rect y="1420" width="1080" height="500" fill="#0a080a"/>${sm}`;}
function gasMask(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-50" y="-260" width="100" height="260" rx="20" fill="#2a2e26"/><ellipse cx="0" cy="-310" rx="46" ry="54" fill="#3a3f36"/>
 <circle cx="-17" cy="-320" r="13" fill="#9fb8c8" opacity=".8"/><circle cx="17" cy="-320" r="13" fill="#9fb8c8" opacity=".8"/><circle cx="0" cy="-280" r="18" fill="#1a1d18"/><path d="M0,-262 Q30,-200 10,-150" stroke="#1a1d18" stroke-width="10" fill="none"/></g>`;}
function yard(t=0){const r=rnd(12);let beds='';for(let i=0;i<5;i++)beds+=`<rect x="60" y="${1380+i*90}" width="960" height="40" rx="18" fill="#2a1d14"/>${[...Array(12)].map((_,j)=>`<path d="M${90+j*80},${1385+i*90} q-8,-30 0,-50 q8,20 0,50" fill="#3a5a2a"/>`).join('')}`;
 return `<rect width="1080" height="1920" fill="#120d0e"/><circle cx="540" cy="1500" r="600" fill="url(#emberR)" opacity=".35"/>
 <g transform="translate(560,1050)"><rect x="-260" y="0" width="520" height="300" fill="#1a1416"/><path d="M-300,0 L0,-200 L300,0Z" fill="#141012"/><rect x="-200" y="80" width="110" height="110" fill="#2a1d14"/><rect x="90" y="80" width="110" height="110" fill="#ff8a3a" opacity=".6"/></g>
 ${beds}<ellipse cx="560" cy="1600" rx="260" ry="90" fill="#0a0605"/><ellipse cx="560" cy="1610" rx="140" ry="40" fill="url(#emberR)"/>
 <g transform="translate(140,1350)"><rect x="-10" y="-200" width="20" height="200" fill="#2a2018"/><rect x="10" y="-170" width="150" height="150" fill="none" stroke="#2a2018" stroke-width="10"/><path d="M10,-170 L160,-20" stroke="#2a2018" stroke-width="8"/></g>`;}
function brokenWindow(t=0){const w=Math.sin(t*3)*40;return `<rect width="1080" height="1920" fill="#1a1416"/><rect x="190" y="560" width="700" height="800" fill="#080608"/><rect x="190" y="560" width="700" height="800" fill="none" stroke="#3a2a20" stroke-width="30"/>
 <path d="M190,560 L420,800 L300,1000 L520,1360 M890,560 L700,780 L820,1100 L640,1360" stroke="#9fb8c8" stroke-width="5" opacity=".6"/>
 <path d="M240,580 Q${340+w},900 ${280+w*1.5},1300 L240,1300Z" fill="#c8b8e8" opacity=".75"/><circle cx="540" cy="900" r="300" fill="url(#emberR)" opacity=".2"/>
 ${[...Array(14)].map((_,i)=>`<path d="M${200+i*50},${1380+(i%3)*14} l20,-14 l10,18Z" fill="#9fb8c8" opacity=".6"/>`).join('')}`;}
function kidsRoom(t=0,dust=1){return `<rect width="1080" height="1920" fill="#0e0c12"/><rect x="0" y="1300" width="1080" height="620" fill="#1a1418"/>
 <rect x="760" y="420" width="240" height="320" fill="#05070c"/><rect x="760" y="420" width="240" height="320" fill="none" stroke="#3a2a20" stroke-width="16"/>
 <g transform="translate(470,1300)"><rect x="-340" y="-200" width="680" height="200" rx="16" fill="#6a4a30"/><rect x="-340" y="-420" width="40" height="420" fill="#5a3a24"/><rect x="300" y="-320" width="40" height="320" fill="#5a3a24"/>
 <rect x="-300" y="-250" width="600" height="70" rx="20" fill="#c8c0d8"/><path d="M-300,-250 Q0,-200 300,-250 L300,-180 L-300,-180Z" fill="#a8a0c0"/>
 <ellipse cx="-200" cy="-275" rx="90" ry="40" fill="#e8e4f0"/>${dust?[...Array(18)].map((_,i)=>`<circle cx="${-260+hashf(i)*120}" cy="${-290+hashf(i+5)*30}" r="${2+hashf(i+2)*4}" fill="#6dffd2" opacity="${.4+.6*Math.abs(Math.sin(t*3+i))}"/>`).join(''):''}</g>
 <circle cx="270" cy="1025" r="200" fill="url(#glowR)" opacity="${.12*dust}"/>`;}
function hashf(n){const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function footprints(n=10,t=0){let s='';for(let i=0;i<n;i++){const y=1850-i*80,x=520+(i%2?40:-40)+Math.sin(i*.7)*60;s+=`<ellipse cx="${x}" cy="${y}" rx="${16-i*.6}" ry="${28-i*1.2}" fill="#6dffd2" opacity="${.7-i*.04}"/>`}return s;}
function distanceHUD(t,tEnd,from=3.0){const left=Math.max(0,from*(1-Math.pow(Math.min(1,t/tEnd),1.3)));const red=t/tEnd>.6;const p=red?(.7+.3*Math.sin(t*10)):1;
 return `<g font-family="Inter" text-anchor="middle" opacity="${p}"><rect x="340" y="236" width="400" height="104" rx="18" fill="#000" opacity=".55"/>
 <text x="540" y="272" font-size="24" font-weight="700" fill="${red?'#ff6a5a':'#9fd8c8'}" letter-spacing="6">ДО ДОМА</text>
 <text x="540" y="326" font-size="52" font-weight="900" fill="${red?'#ff3030':'#e8fff6'}">${left.toFixed(1).replace('.',',')} КМ</text></g>`;}
module.exports={girl,photoFrame,bgVillageSmoke,gasMask,yard,brokenWindow,kidsRoom,footprints,distanceHUD};
