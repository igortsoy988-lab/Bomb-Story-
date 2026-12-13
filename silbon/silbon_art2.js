// «El Silbón» v2: реалистичнее — объёмный свет луны, контровой свет, туман-шум, зерно плёнки, параллакс травы.
function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647;}}
function defs2(f){return `<defs>
 <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#010307"/><stop offset=".55" stop-color="#07131d"/><stop offset=".78" stop-color="#14283a"/><stop offset="1" stop-color="#1d3442"/></linearGradient>
 <radialGradient id="halo2"><stop offset="0" stop-color="#d8efe8" stop-opacity=".55"/><stop offset=".35" stop-color="#9fc8c0" stop-opacity=".15"/><stop offset="1" stop-color="#9fc8c0" stop-opacity="0"/></radialGradient>
 <radialGradient id="moonSurf" cx=".4" cy=".4"><stop offset="0" stop-color="#f4f8f2"/><stop offset=".7" stop-color="#d6e0d8"/><stop offset="1" stop-color="#a8b8b0"/></radialGradient>
 <linearGradient id="ground2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a26"/><stop offset=".25" stop-color="#0e1814"/><stop offset="1" stop-color="#030605"/></linearGradient>
 <linearGradient id="skinShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a2a24"/><stop offset=".6" stop-color="#8a6a58"/><stop offset="1" stop-color="#b8a090"/></linearGradient>
 <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#bfe0d8" stop-opacity=".55"/></linearGradient>
 <filter id="fog2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0025 0.008" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .62  0 0 0 0 .72  0 0 0 0 .74  0 0 0 1.4 -.55"/></filter>
 <linearGradient id="fogFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity="1"/><stop offset=".7" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="fogMask" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#fogFade)"/></mask>
 <filter id="grain2"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="1" seed="${f%40}"/><feColorMatrix type="saturate" values="0"/></filter>
 <filter id="soft2"><feGaussianBlur stdDeviation="3"/></filter><filter id="soft6"><feGaussianBlur stdDeviation="6"/></filter>
 <filter id="tex2"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 -.3"/><feComposite in2="SourceGraphic" operator="in"/></filter>
</defs>`;}
function moon2(x,y,s=1){return `<circle cx="${x}" cy="${y}" r="${420*s}" fill="url(#halo2)"/><circle cx="${x}" cy="${y}" r="${78*s}" fill="url(#moonSurf)"/>
 <circle cx="${x-22*s}" cy="${y-14*s}" r="${16*s}" fill="#b8c6be" opacity=".7"/><circle cx="${x+26*s}" cy="${y+22*s}" r="${11*s}" fill="#b8c6be" opacity=".6"/><circle cx="${x+8*s}" cy="${y-34*s}" r="${7*s}" fill="#b8c6be" opacity=".5"/>`;}
function stars2(t,n=110){let s='';for(let i=0;i<n;i++){const x=(i*397)%1080,y=(i*211)%1000,b=.15+.5*Math.abs(Math.sin(t*(.5+i%5*.3)+i));s+=`<circle cx="${x}" cy="${y}" r="${.6+(i%4)*.5}" fill="#dfeee8" opacity="${b}"/>`}return s;}
// трава слоями: дальняя (лунный отсвет), средняя, ближняя (тёмные крупные стебли)
function grassLayer(t,y0,y1,n,hmin,hmax,col,lit,seed,wind=1,wmin=2,wmax=4){const r=rnd(seed);let s='';for(let i=0;i<n;i++){const x=r()*1120-20,y=y0+r()*(y1-y0),h=hmin+r()*(hmax-hmin),b=(Math.sin(t*1.3*wind+x*.008+i*.3)*.6+Math.sin(t*2.9*wind+x*.02))*h*.12*wind,w=wmin+r()*(wmax-wmin);
 s+=`<path d="M${x},${y} q${b*.4},${-h*.55} ${b},${-h}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;if(lit&&i%3==0)s+=`<path d="M${x+w*.3},${y-h*.2} q${b*.4},${-h*.45} ${b},${-h*.8}" stroke="${lit}" stroke-width="${w*.4}" fill="none" opacity=".55"/>`}return s;}
function tree2(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,0 C-10,-120 -16,-200 -6,-270 L6,-270 C14,-200 10,-120 16,0Z" fill="#020405"/>
 <path d="M0,-250 C-60,-280 -120,-300 -170,-350 M2,-268 C40,-320 80,-360 120,-410 M-4,-300 C-30,-350 -50,-400 -70,-450 M4,-320 C20,-370 30,-410 50,-470" stroke="#020405" stroke-width="12" fill="none" stroke-linecap="round"/>
 <path d="M-230,-370 Q-120,-470 0,-460 Q140,-480 210,-400 Q120,-420 0,-410 Q-120,-410 -230,-370Z" fill="#020405"/></g>`;}
function farm2(x,y,s=1,t=0){return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="-20" cy="-50" r="150" fill="#ffb060" opacity="${.12+.04*Math.sin(t*3)}" filter="url(#soft6)"/><rect x="-120" y="-100" width="240" height="100" fill="#020304"/><path d="M-150,-100 L0,-190 L150,-100Z" fill="#020304"/><rect x="-60" y="-70" width="46" height="36" fill="#ffb347" opacity="${.75+.25*Math.sin(t*3)}"/></g>`;}
function llanos2(t,o={}){const hz=o.hz??1250;return `<rect width="1080" height="1920" fill="url(#sky2)"/>${stars2(t)}${moon2(o.mx??790,o.my??430,o.ms??1)}
 <path d="M0,${hz} Q200,${hz-25} 420,${hz-8} T820,${hz-18} T1080,${hz-6} L1080,${hz+40} L0,${hz+40}Z" fill="#081210"/>
 ${o.tree===false?'':tree2(o.tx??210,hz+4,o.ts??1)}${o.farm?farm2(o.fx??860,hz,o.fs??.35,t):''}${o.extra||''}
 <rect y="${hz}" width="1080" height="${1920-hz}" fill="url(#ground2)"/>
 ${grassLayer(t,hz+5,hz+120,160,14,40,'#1c2c24','#5a7a6e',11,o.wind??1,1.5,2.5)}
 <g mask="url(#fogMask)"><rect x="-600" y="${hz-200}" width="2400" height="460" filter="url(#fog2)" opacity="${o.fog??.55}" transform="translate(${-(t*18)%600},0)"/></g>
 ${grassLayer(t,hz+120,hz+420,140,40,110,'#111c16','#4a665a',12,o.wind??1,2.5,4)}
 ${o.mid||''}
 ${grassLayer(t,hz+420,1960,70,160,420,'#050a07','#2a3e34',13,(o.wind??1)*1.2,5,10)}`;}
// Сильбон v2: истощённый, руки до колен, длинные паучьи пальцы, рваное пончо, рваная шляпа, костяная челюсть, глаза-точки. Контровой лунный свет.
function silbon2(o={}){const tl=o.tilt??0,k=o.reach??0,e=o.eyes??.8,jaw=o.jaw??0,f=o.fingers??0;
 const finger=(x,y,ang,len)=>`<path d="M${x},${y} q${Math.sin(ang)*len*.3},${len*.5} ${Math.sin(ang)*len},${len}" stroke="#0b0b0b" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 const handF=(x,y,sp)=>[-.5,-.25,0,.25,.5].map((a,i)=>finger(x,y,a*sp+f*.3*Math.sin(i),95+(i==2?25:i%2*12))).join('');
 return `<g class="silbon2">
 <path d="M-24,-520 L-30,-40 L-14,0 L-6,-40 L-8,-520Z M8,-520 L6,-40 L14,0 L30,-40 L24,-520Z" fill="#070707"/>
 <path d="M-70,-1080 Q0,-1110 70,-1080 L60,-760 Q0,-740 -60,-760Z" fill="#0c0c0b"/>
 ${[...Array(7)].map((_,i)=>`<path d="M-40,${-1040+i*38} Q0,${-1028+i*38} 40,${-1040+i*38}" stroke="#262420" stroke-width="5" fill="none" opacity=".8"/>`).join('')}
 <path d="M-88,-1090 Q0,-1125 88,-1090 L110,-560 L92,-520 L80,-575 L60,-500 L44,-580 L22,-490 L4,-585 L-16,-495 L-36,-580 L-56,-505 L-72,-575 L-92,-520 L-110,-560Z" fill="#100f0d" opacity=".92"/>
 <path d="M88,-1090 L110,-560 L92,-520 L80,-575" stroke="#9fc8c0" stroke-width="3" fill="none" opacity=".35"/>
 <g transform="rotate(${6+k*-55} -80 -1080)"><path d="M-92,-1080 L-80,-1080 L-74,-520 L-88,-520Z" fill="#0a0a09"/><circle cx="-81" cy="-800" r="9" fill="#0a0a09"/>${handF(-81,-520,1)}</g>
 <g transform="rotate(${-6+k*55} 80 -1080)"><path d="M80,-1080 L92,-1080 L88,-520 L74,-520Z" fill="#121110"/><path d="M92,-1080 L88,-520" stroke="#9fc8c0" stroke-width="3" opacity=".4"/><circle cx="81" cy="-800" r="9" fill="#121110"/>${handF(81,-520,1)}</g>
 <g transform="translate(0,-1120) rotate(${tl})">
  <rect x="-10" y="-10" width="20" height="40" fill="#0c0c0b"/>
  <path d="M-34,-20 Q-40,-80 0,-96 Q40,-80 34,-20 Q20,10 0,14 Q-20,10 -34,-20Z" fill="#090908"/>
  <path d="M-22,-6 Q0,${6+jaw*24} 22,-6 L18,${6+jaw*20} Q0,${18+jaw*26} -18,${6+jaw*20}Z" fill="#cfc6b0" opacity=".55"/>
  ${[-12,-4,4,12].map(x=>`<rect x="${x-3}" y="${-4+jaw*4}" width="6" height="10" fill="#e8e0c8" opacity=".6"/>`).join('')}
  <circle cx="-12" cy="-44" r="3.5" fill="#d8fff0" opacity="${e}"/><circle cx="12" cy="-44" r="3.5" fill="#d8fff0" opacity="${e}"/><circle cx="-12" cy="-44" r="14" fill="#9fffe0" opacity="${e*.25}" filter="url(#soft2)"/><circle cx="12" cy="-44" r="14" fill="#9fffe0" opacity="${e*.25}" filter="url(#soft2)"/>
  <ellipse cx="0" cy="-80" rx="200" ry="30" fill="#3a3220"/><path d="M-190,-80 Q0,-60 190,-80" stroke="#3a3018" stroke-width="6" fill="none"/>
  <path d="M-72,-82 Q-62,-178 0,-182 Q62,-178 72,-82Z" fill="#433a24"/><path d="M-72,-96 h144" stroke="#2e2614" stroke-width="10"/>
  <circle cx="-120" cy="-80" r="14" fill="#000" opacity=".9"/><circle cx="40" cy="-140" r="10" fill="#000" opacity=".9"/><path d="M140,-76 l40,10 l-30,6Z" fill="#000"/>
  ${[...Array(14)].map((_,i)=>`<path d="M${-196+i*30},-66 l${4-i%3*4},${14+i%4*9}" stroke="#2a2414" stroke-width="4"/>`).join('')}
  <path d="M72,-82 Q66,-170 10,-180" stroke="#cfe8e0" stroke-width="3" fill="none" opacity=".3"/></g></g>`;}
function hero2(o={}){const a=o.arm??6,b=o.arm2??-6,w=o.wide;return `<g class="hero2">
 <rect x="-50" y="-190" width="40" height="190" rx="10" fill="#141a22"/><rect x="10" y="-190" width="40" height="190" rx="10" fill="#141a22"/>
 <path d="M-78,-390 Q0,-412 78,-390 L86,-170 L-86,-170Z" fill="#4a1e18"/><path d="M-78,-390 Q0,-412 78,-390 L86,-170 L-86,-170Z" fill="url(#rim)"/>
 <path d="M-78,-390 L-86,-170 L-20,-170 L-14,-400Z" fill="#2a100c" opacity=".7"/>
 <g transform="rotate(${a} -76 -380)"><rect x="-96" y="-380" width="32" height="190" rx="15" fill="#3a1610"/><circle cx="-80" cy="-188" r="16" fill="#6a4a3a"/></g>
 <g transform="rotate(${b} 76 -380)"><rect x="64" y="-380" width="32" height="190" rx="15" fill="#4a1e18"/><circle cx="80" cy="-188" r="16" fill="#9a7a62"/></g>
 <rect x="-16" y="-418" width="32" height="30" fill="#5a3e30"/><ellipse cx="0" cy="-466" rx="46" ry="54" fill="url(#skinShade)"/>
 <path d="M-48,-476 Q-46,-528 0,-526 Q46,-528 48,-476 Q30,-506 0,-500 Q-30,-506 -48,-476Z" fill="#0c0806"/>
 <ellipse cx="-15" cy="-470" rx="5" ry="${w?8:5}" fill="#0a0a0a"/><ellipse cx="15" cy="-470" rx="5" ry="${w?8:5}" fill="#0a0a0a"/>${w?'<circle cx="-14" cy="-472" r="1.8" fill="#fff"/><circle cx="16" cy="-472" r="1.8" fill="#fff"/>':''}
 <path d="M-26,-488 L-6,${w?-496:-484} M6,${w?-496:-484} L26,-488" stroke="#0c0806" stroke-width="6" stroke-linecap="round"/>
 ${w?'<ellipse cx="0" cy="-436" rx="9" ry="12" fill="#1a0806"/>':'<path d="M-10,-438 h20" stroke="#3a2420" stroke-width="4"/>'}
 <path d="M40,-500 Q50,-466 40,-430" stroke="#bfe0d8" stroke-width="3" fill="none" opacity=".4"/></g>`;}
function grandma2(t=0){return `<g><path d="M-110,0 L-80,-300 Q0,-330 80,-300 L110,0Z" fill="#2a1e34"/><path d="M-90,-290 Q0,-260 90,-290 L80,-200 Q0,-170 -80,-200Z" fill="#4a3448"/>
 <ellipse cx="0" cy="-360" rx="50" ry="56" fill="url(#skinShade)" transform="scale(-1,1)"/><path d="M-56,-370 Q-50,-430 0,-428 Q50,-430 56,-370 Q40,-400 0,-398 Q-40,-400 -56,-370Z" fill="#c8c8c8"/><circle cx="0" cy="-424" r="26" fill="#c8c8c8"/>
 <path d="M-26,-366 q8,-6 16,0 M10,-366 q8,-6 16,0" stroke="#222" stroke-width="4" fill="none"/>
 <path d="M60,-290 Q30,-320 8,-336" stroke="#2a1e34" stroke-width="28" stroke-linecap="round" fill="none"/><rect x="-4" y="-352" width="10" height="40" rx="5" fill="#b89070"/></g>`;}
function hearth2(t=0){let fl='';for(let i=0;i<5;i++){const h=90+35*Math.sin(t*9+i*2);fl+=`<path d="M${-80+i*40},0 Q${-80+i*40},${-h*.5} ${-70+i*40+Math.sin(t*7+i)*10},${-h} Q${-60+i*40},${-h*.5} ${-60+i*40},0Z" fill="${i%2?'#ffb347':'#ff6a1a'}" opacity=".9"/>`}
 return `<rect width="1080" height="1920" fill="#0a0504"/><circle cx="540" cy="1520" r="${640+25*Math.sin(t*11)}" fill="url(#emberR)" opacity=".5"/>
 <rect x="0" y="0" width="1080" height="1920" filter="url(#tex2)" fill="#000" opacity=".5"/><g transform="translate(760,1600)"><rect x="-220" y="0" width="440" height="180" fill="#140c08"/>${fl}</g>`;}
function sack2(x,y,s=1,t=0,tw=0){const j=tw?Math.sin(t*31)*5:0,bulge=tw?Math.abs(Math.sin(t*9))*14:0;return `<g transform="translate(${x+j},${y}) scale(${s})"><ellipse cx="0" cy="10" rx="190" ry="30" fill="#000" opacity=".6"/>
 <path d="M-150,0 Q-${175+bulge},-160 -60,-220 L-30,-260 L30,-260 L60,-220 Q${175-bulge},-170 150,0Z" fill="#4a3e28"/><path d="M-150,0 Q-${175+bulge},-160 -60,-220 L-30,-260 L30,-260 L60,-220 Q${175-bulge},-170 150,0Z" filter="url(#tex2)" fill="#000" opacity=".6"/>
 <path d="M-40,-250 Q0,-230 40,-250" stroke="#1e160c" stroke-width="10" fill="none"/><path d="M60,-220 Q160,-170 150,0" stroke="#9fc8c0" stroke-width="3" fill="none" opacity=".35"/>
 <path d="M-90,-60 Q-60,-${70+bulge} -30,-60 M20,-130 Q50,-${150+bulge} 80,-120" stroke="#2a2014" stroke-width="5" fill="none"/></g>`;}
function door2(open=0,t=0,cold=0){const lc=cold?'#7aa0a0':'#ffb347';return `<rect width="1080" height="1920" fill="#0e0906"/>${[...Array(12)].map((_,i)=>`<rect x="0" y="${i*170}" width="1080" height="166" fill="${i%2?'#1a110b':'#170f0a'}"/>`).join('')}
 <rect x="0" y="0" width="1080" height="1920" filter="url(#tex2)" fill="#000" opacity=".6"/>
 <rect x="250" y="500" width="580" height="1300" fill="${open>0?lc:'#050302'}" opacity="${open>0?.75+.1*Math.sin(t*20)*(open>.9?1:0):1}"/><circle cx="540" cy="1100" r="${520*open}" fill="${cold?'url(#halo2)':'url(#emberR)'}" opacity="${open*.9}"/>
 <g transform="translate(250,500) scale(${1-open*.88},1)"><rect width="580" height="1300" fill="#2a1a0e"/><rect width="580" height="1300" filter="url(#tex2)" fill="#000" opacity=".5"/><rect x="40" y="40" width="500" height="560" fill="none" stroke="#1a0e06" stroke-width="12"/><rect x="40" y="680" width="500" height="560" fill="none" stroke="#1a0e06" stroke-width="12"/><circle cx="500" cy="660" r="16" fill="#6a5a3a"/></g>
 <rect x="230" y="480" width="620" height="20" fill="#0a0604"/><rect x="230" y="480" width="20" height="1340" fill="#0a0604"/><rect x="830" y="480" width="20" height="1340" fill="#0a0604"/>
 <path d="M250,1800 L-200,1920 L1280,1920 L830,1800Z" fill="${lc}" opacity="${open*.18}"/>`;}
function moto2(x,y,s=1,light=1){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="62" rx="260" ry="20" fill="#000" opacity=".6"/><circle cx="-140" cy="0" r="60" fill="#030303" stroke="#1e1e1e" stroke-width="12"/><circle cx="140" cy="0" r="60" fill="#030303" stroke="#1e1e1e" stroke-width="12"/>
 <path d="M-140,0 L-40,-90 L80,-90 L140,0 M-40,-90 L0,0 L80,-90" stroke="#2a0e0c" stroke-width="16" fill="none"/><rect x="-80" y="-130" width="120" height="40" rx="14" fill="#3a120e"/><path d="M110,-110 L150,-150" stroke="#111" stroke-width="10"/>
 <path d="M80,-90 L140,0" stroke="#9fc8c0" stroke-width="3" opacity=".4"/><circle cx="165" cy="-95" r="16" fill="${light?'#fff6d0':'#222'}"/>${light?`<path d="M180,-95 L900,-260 L900,80Z" fill="#fff6d0" opacity="${.14*light}"/>`:''}</g>`;}
function ruleCard2(t=0,k=1,f=0){const jx=(f%7==0)?3:0;return `<rect width="1080" height="1920" fill="#000"/><g font-family="Inter" text-anchor="middle" opacity="${k}" transform="translate(${jx},0)"><text x="540" y="820" font-size="46" font-weight="800" fill="#6dffd2" letter-spacing="2">СВИСТ БЛИЗКО —</text><text x="540" y="890" font-size="46" font-weight="800" fill="#d8e8e4">ОН ДАЛЕКО.</text>
 <text x="540" y="1010" font-size="46" font-weight="800" fill="#6dffd2" letter-spacing="2">СВИСТ ДАЛЕКО —</text><text x="540" y="1080" font-size="46" font-weight="900" fill="#ff3a2a">ОН УЖЕ РЯДОМ.</text></g>`;}
module.exports={defs2,moon2,stars2,grassLayer,tree2,farm2,llanos2,silbon2,hero2,grandma2,hearth2,sack2,door2,moto2,ruleCard2};
