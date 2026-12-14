// «Крампус»: шарнирная модель, мех, рога, цепи, колокольчики; альпийская деревня в снегу.
function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647;}}
const D2R=Math.PI/180;
function kdefs(){return `<defs>
 <linearGradient id="hornG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a3e30"/><stop offset=".5" stop-color="#2a2218"/><stop offset="1" stop-color="#0c0a08"/></linearGradient>
 <radialGradient id="eyeG"><stop offset="0" stop-color="#fff0c0"/><stop offset=".3" stop-color="#ff7a2a"/><stop offset="1" stop-color="#ff3a0a" stop-opacity="0"/></radialGradient>
 <linearGradient id="skyK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#02040a"/><stop offset=".6" stop-color="#0a1626"/><stop offset="1" stop-color="#1a2a3a"/></linearGradient>
 <linearGradient id="snowG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8aa0b0"/><stop offset=".4" stop-color="#4a5a6a"/><stop offset="1" stop-color="#1a222a"/></linearGradient>
 <radialGradient id="warmWin"><stop offset="0" stop-color="#ffd890" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a40" stop-opacity="0"/></radialGradient>
 <linearGradient id="tvG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ab0ff"/><stop offset="1" stop-color="#2a4a8a"/></linearGradient>
</defs>`;}
// ---------- Крампус ----------
function furStrokes(cx,cy,rx,ry,n,t,seed,col='#2e221a',rim=true,len=40){const r=rnd(seed);let s='';for(let i=0;i<n;i++){const a=r()*Math.PI*2,x=cx+Math.cos(a)*rx*(.85+r()*.2),y=cy+Math.sin(a)*ry*(.85+r()*.2),l=len*(.6+r()*.8),sw=Math.sin(t*3+i)*6;
 const dx=Math.cos(a)*l*.6+sw,dy=Math.sin(a)*l*.4+l*.6;s+=`<path d="M${x},${y} q${dx*.5},${dy*.5} ${dx},${dy}" stroke="${rim&&Math.cos(a)>.55?'#6a8a86':col}" stroke-width="${3+r()*4}" fill="none" stroke-linecap="round" opacity="${rim&&Math.cos(a)>.55?.55:1}"/>`}return s;}
function legK(x0,y0,ph,side){const a1=(22+18*Math.sin(ph))*D2R,a2=(-38+14*Math.sin(ph+1.2))*D2R,a3=(18+10*Math.sin(ph+2))*D2R,lift=Math.max(0,Math.sin(ph))*40;
 const kx=x0+Math.sin(a1)*230,ky=y0+Math.cos(a1)*230,hx=kx+Math.sin(a2)*200,hy=ky+Math.cos(a2)*200-lift*.5,fx=hx+Math.sin(a3)*165,fy=hy+Math.cos(a3)*165-lift;
 const c=side>0?'#1c1510':'#120e0a';
 return `<path d="M${x0},${y0} L${kx},${ky}" stroke="${c}" stroke-width="86" stroke-linecap="round"/><path d="M${kx},${ky} L${hx},${hy}" stroke="${c}" stroke-width="50" stroke-linecap="round"/><path d="M${hx},${hy} L${fx},${fy}" stroke="${c}" stroke-width="30" stroke-linecap="round"/>
 ${furStrokes((x0+kx)/2,(y0+ky)/2,50,110,26,ph,7+side,c,side>0,46)}${furStrokes((kx+hx)/2,(ky+hy)/2,30,90,14,ph,9+side,c,side>0,34)}
 <path d="M${fx-30},${fy} L${fx+38},${fy} L${fx+30},${fy-34} L${fx-22},${fy-36}Z" fill="#050403"/><path d="M${fx+4},${fy} L${fx+4},${fy-34}" stroke="#2a2420" stroke-width="3"/>`;}
function chainPath(pts,t,size=14){let s='';for(let i=0;i<pts.length-1;i++){const [x1,y1]=pts[i],[x2,y2]=pts[i+1];const n=Math.max(2,Math.floor(Math.hypot(x2-x1,y2-y1)/(size*1.4)));for(let j=0;j<n;j++){const k=j/n,x=x1+(x2-x1)*k,y=y1+(y2-y1)*k,a=Math.atan2(y2-y1,x2-x1)/D2R+(j%2?90:0);
 s+=`<ellipse cx="${x}" cy="${y}" rx="${size}" ry="${size*.55}" fill="none" stroke="${j%3?'#4a4a4a':'#8a9a9a'}" stroke-width="5" transform="rotate(${a} ${x} ${y})"/>`}}return s;}
function bell(x,y,s=1,t=0){const sw=Math.sin(t*9)*12;return `<g transform="translate(${x},${y}) rotate(${sw}) scale(${s})"><path d="M-22,0 Q-24,-34 0,-38 Q24,-34 22,0Z" fill="#6a5420"/><rect x="-26" y="-2" width="52" height="6" rx="3" fill="#8a7030"/><circle cy="8" r="5" fill="#3a2e10"/><path d="M14,-30 Q18,-14 18,0" stroke="#c8b070" stroke-width="3" fill="none" opacity=".6"/></g>`;}
function horn(side,t){const s=side;return `<path d="M${s*30},-60 C${s*90},-140 ${s*200},-150 ${s*220},-60 C${s*235},10 ${s*180},40 ${s*150},10 C${s*190},10 ${s*195},-50 ${s*160},-90 C${s*120},-120 ${s*70},-100 ${s*40},-40Z" fill="url(#hornG)"/>
 ${[...Array(9)].map((_,i)=>{const k=i/9,a=(-150+k*250)*D2R;const cx=s*(130+Math.cos(a)*70*(1-k*.3)),cy=-60+Math.sin(a)*60;return `<path d="M${cx-s*10},${cy-12} L${cx+s*10},${cy+12}" stroke="#0a0806" stroke-width="4" opacity=".7"/>`}).join('')}
 <path d="M${s*90},-130 C${s*180},-140 ${s*225},-90 ${s*222},-50" stroke="#9fc8c0" stroke-width="3" fill="none" opacity="${s>0?.4:.12}"/>`;}
function headK(o,t){const e=o.eyes??1,jaw=o.jaw??0,tg=o.tongue??0;const tl=tg*520;
 return `<g transform="rotate(${o.tilt??0})">
 ${horn(-1,t)}${horn(1,t)}
 <path d="M-46,-70 L-110,-40 L-60,-20Z M46,-70 L110,-40 L60,-20Z" fill="#1a130e"/>
 <path d="M-60,-80 Q0,-110 60,-80 L70,20 Q40,${90+jaw*30} 0,${100+jaw*40} Q-40,${90+jaw*30} -70,20Z" fill="#140f0b"/>
 ${furStrokes(0,-20,62,80,34,t,31,'#21180f',true,30)}
 <path d="M-34,40 Q0,${60+jaw*30} 34,40 L30,${70+jaw*40} Q0,${84+jaw*50} -30,${70+jaw*40}Z" fill="#050303"/>
 ${jaw>0?[...Array(6)].map((_,i)=>`<path d="M${-26+i*10},${48+jaw*8} l4,${14+jaw*6} l4,${-14-jaw*6}Z" fill="#d8cfb0" opacity=".8"/>`).join(''):''}
 ${tl>0?`<path d="M-8,${70+jaw*30} C-20,${70+tl*.4} 30,${70+tl*.7} ${10+Math.sin(t*4)*20},${70+tl}" stroke="#1a0606" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-8,${70+jaw*30} C-20,${70+tl*.4} 30,${70+tl*.7} ${10+Math.sin(t*4)*20},${70+tl}" stroke="#5a1414" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>`:''}
 <circle cx="-26" cy="-20" r="${30}" fill="url(#eyeG)" opacity="${e*.7}"/><circle cx="26" cy="-20" r="${30}" fill="url(#eyeG)" opacity="${e*.7}"/>
 <ellipse cx="-26" cy="-20" rx="9" ry="6" fill="#ffe0a0" opacity="${e}"/><ellipse cx="26" cy="-20" rx="9" ry="6" fill="#ffe0a0" opacity="${e}"/><rect x="-28" y="-26" width="4" height="12" fill="#200" opacity="${e}"/><rect x="24" y="-26" width="4" height="12" fill="#200" opacity="${e}"/>
 <path d="M-50,-44 L-10,-30 M50,-44 L10,-30" stroke="#050303" stroke-width="10" stroke-linecap="round"/></g>`;}
// высота ~1300 ед., копыта у y≈0
function krampus(o={},t=0){const ph=o.phase??0,lean=o.lean??18,arm=o.arm??0,breath=Math.sin(t*2.2)*8;
 const hip=[0,-540],sh=[Math.sin(lean*D2R)*430,-540-Math.cos(lean*D2R)*430-breath];
 return `<g class="krampus">
 <g transform="translate(${-sh[0]*.2-30},${-40})"><path d="M-150,-980 L150,-980 L120,-560 L-120,-560Z" fill="#2a1e12"/>${[...Array(9)].map((_,i)=>`<path d="M-150,${-980+i*48} L150,${-980+i*48}" stroke="#1a1208" stroke-width="7"/>`).join('')}${[...Array(7)].map((_,i)=>`<path d="M${-140+i*46},-980 L${-110+i*40},-560" stroke="#1a1208" stroke-width="6"/>`).join('')}
  ${[...Array(9)].map((_,i)=>`<path d="M${-120+i*30},-990 l${-10+i%3*10},${-80-i%4*30}" stroke="#3a2a1a" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>
 ${legK(-50,hip[1]+10,ph+Math.PI,-1)}
 <path d="M${hip[0]-110},${hip[1]+40} Q${hip[0]-150},${(hip[1]+sh[1])/2} ${sh[0]-130},${sh[1]+20} Q${sh[0]},${sh[1]-70} ${sh[0]+140},${sh[1]+30} Q${hip[0]+180},${(hip[1]+sh[1])/2} ${hip[0]+110},${hip[1]+40}Z" fill="#1c1510"/>
 ${furStrokes((hip[0]+sh[0])/2,(hip[1]+sh[1])/2,150,260,90,t,11,'#2a1f16',true,60)}
 ${chainPath([[sh[0]-120,sh[1]+40],[0,-760],[hip[0]+120,hip[1]+20]],t,13)}${chainPath([[hip[0]-100,hip[1]+30],[-60,-380],[o.dragX??-260,o.dragY??-10]],t,13)}
 <path d="M-110,${hip[1]+30} Q0,${hip[1]+60} 120,${hip[1]+30}" stroke="#2a1e12" stroke-width="20" fill="none"/>${[-80,-20,40,95].map((x,i)=>bell(x,hip[1]+62+i%2*6,1,t+i)).join('')}
 ${legK(50,hip[1]+10,ph,1)}
 <g transform="translate(${sh[0]-110},${sh[1]+40}) rotate(${10+Math.sin(ph)*10+arm*-30})"><path d="M0,0 L-20,420 L10,700" stroke="#16100c" stroke-width="54" fill="none" stroke-linecap="round"/>${furStrokes(-10,260,28,240,22,t,41,'#16100c',false,30)}
  ${[...Array(4)].map((_,i)=>`<path d="M10,700 q${-14+i*10},40 ${-24+i*16},${90+i%2*20}" stroke="#080606" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}
  <g transform="translate(10,690) rotate(-20)">${[...Array(9)].map((_,i)=>`<path d="M0,0 L${-60+i*14},${-260-i%3*30}" stroke="#3a2a18" stroke-width="4"/>`).join('')}</g></g>
 <g transform="translate(${sh[0]+120},${sh[1]+40}) rotate(${-14-Math.sin(ph)*10+arm*-70})"><path d="M0,0 L30,420 L0,700" stroke="#1e1610" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M28,40 L52,420" stroke="#6a8a86" stroke-width="4" opacity=".5"/>
  ${[...Array(5)].map((_,i)=>`<path d="M0,700 q${-20+i*10},40 ${-30+i*15},${100+i%2*20}" stroke="#080606" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}</g>
 <g transform="translate(${sh[0]+60},${sh[1]-80})">${headK(o,t)}</g></g>`;}
// ---------- люди ----------
function kid(o={}){const a=o.arm??8;return `<g class="kid"><rect x="-30" y="-140" width="26" height="140" rx="10" fill="#3a4a6a"/><rect x="4" y="-140" width="26" height="140" rx="10" fill="#3a4a6a"/>
 <path d="M-54,-300 Q0,-316 54,-300 L60,-130 L-60,-130Z" fill="#4a5a7a"/>${[0,1,2,3].map(i=>`<path d="M-54,${-280+i*40} L54,${-280+i*40}" stroke="#6a7a9a" stroke-width="8"/>`).join('')}
 <g transform="rotate(${a} -52 -290)"><rect x="-68" y="-290" width="22" height="130" rx="10" fill="#4a5a7a"/><circle cx="-57" cy="-160" r="12" fill="#d8b498"/></g><g transform="rotate(${-a} 52 -290)"><rect x="46" y="-290" width="22" height="130" rx="10" fill="#4a5a7a"/><circle cx="57" cy="-160" r="12" fill="#d8b498"/></g>
 <ellipse cx="0" cy="-360" rx="42" ry="48" fill="#d8b498"/><path d="M-44,-368 Q-40,-416 0,-414 Q40,-416 44,-368 Q28,-396 0,-392 Q-28,-396 -44,-368Z" fill="#6a4a2a"/>
 <ellipse cx="-14" cy="-362" rx="5" ry="${o.wide?8:6}" fill="#111"/><ellipse cx="14" cy="-362" rx="5" ry="${o.wide?8:6}" fill="#111"/>${o.glint?'<circle cx="-12" cy="-364" r="2" fill="#fff"/><circle cx="16" cy="-364" r="2" fill="#fff"/>':''}
 ${o.wide?'<ellipse cx="0" cy="-336" rx="7" ry="9" fill="#3a1410"/>':'<path d="M-8,-338 q8,4 16,0" stroke="#7a4a3a" stroke-width="3" fill="none"/>'}</g>`;}
// ---------- мир ----------
function snow(t,n=140,speed=1,size=1,seed=5,wind=60){let s='';for(let i=0;i<n;i++){const z=.3+((i*37)%70)/100,x=((i*397+t*wind*z)%1200+1200)%1200-60,y=((i*211)+t*120*speed*z)%2000-40;s+=`<circle cx="${x+Math.sin(t*1.3+i)*14*z}" cy="${y}" r="${(1.2+z*3)*size}" fill="#e8f0f4" opacity="${.35+z*.5}"/>`}return s;}
function mountains(){return `<path d="M-50,1050 L150,700 L260,820 L420,560 L560,760 L700,620 L900,880 L1130,700 L1130,1100 L-50,1100Z" fill="#0c1420"/>
 <path d="M150,700 L190,770 L140,790 L110,760Z M420,560 L470,640 L400,660 L370,620Z M700,620 L745,690 L690,700 L660,670Z" fill="#8aa0b4" opacity=".7"/>
 <path d="M-50,1100 L120,920 L300,1020 L480,880 L700,1000 L880,900 L1130,1020 L1130,1200 L-50,1200Z" fill="#070c14"/>`;}
function house(x,y,s=1,lit=1,t=0){const w=lit?`<rect x="-50" y="-90" width="40" height="40" fill="#ffc870" opacity="${.85+.15*Math.sin(t*5+x)}"/><rect x="20" y="-90" width="40" height="40" fill="#ffc870" opacity="${.8+.2*Math.sin(t*4+x)}"/><circle cx="0" cy="-70" r="130" fill="url(#warmWin)" opacity=".35"/>`:`<rect x="-50" y="-90" width="40" height="40" fill="#0a0c10"/><rect x="20" y="-90" width="40" height="40" fill="#0a0c10"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-100" y="-150" width="200" height="150" fill="#0a0d12"/><path d="M-130,-150 L0,-250 L130,-150Z" fill="#0a0d12"/><path d="M-130,-150 L0,-250 L130,-150 L110,-150 L0,-232 L-110,-150Z" fill="#c8d4dc" opacity=".8"/>${w}<rect x="60" y="-235" width="24" height="60" fill="#0a0d12"/></g>`;}
function village(t,lights){const xs=[[90,1300,.8],[300,1330,.9],[520,1290,.7],[720,1340,1],[930,1310,.8],[180,1450,1.1],[820,1460,1.1]];
 return `<rect width="1080" height="1920" fill="url(#skyK)"/>${moonK(800,380)}${mountains()}<rect y="1200" width="1080" height="720" fill="url(#snowG)"/>${xs.map(([x,y,s],i)=>house(x,y,s,lights[i%lights.length],t)).join('')}${snow(t,160)}`;}
function moonK(x,y,s=1){return `<circle cx="${x}" cy="${y}" r="${380*s}" fill="url(#halo2)"/><circle cx="${x}" cy="${y}" r="${70*s}" fill="url(#moonSurf)"/>`;}
function snowField(t,o={}){return `<rect width="1080" height="1920" fill="url(#skyK)"/>${moonK(o.mx??820,o.my??400)}${o.mtn===false?'':mountains()}<rect y="${o.hz??1150}" width="1080" height="${1920-(o.hz??1150)}" fill="url(#snowG)"/>${o.mid||''}${snow(t,o.n??170,o.sp??1)}`;}
function room(t,o={}){const tv=o.tv??1,dark=o.off?1:0;return `<rect width="1080" height="1920" fill="${dark?'#030406':'#120e10'}"/>${[...Array(10)].map((_,i)=>`<rect x="${i*110}" y="0" width="4" height="1400" fill="#000" opacity=".25"/>`).join('')}
 <rect y="1400" width="1080" height="520" fill="${dark?'#050506':'#1a1210'}"/>
 ${tv&&!dark?`<g><rect x="680" y="1100" width="300" height="200" rx="10" fill="#0a0a0c"/><rect x="694" y="1112" width="272" height="170" fill="url(#tvG)" opacity="${.7+.3*Math.sin(t*13)*(Math.sin(t*3)>.5?1:.3)}"/><circle cx="830" cy="1200" r="${380}" fill="#7ab0ff" opacity="${.08+.05*Math.sin(t*13)}"/></g>`:''}`;}
function windowIn(t,o={}){const fr=o.frost??.5,out=o.outside||'';return `<rect width="1080" height="1920" fill="${o.off?'#030406':'#120e10'}"/>
 <svg x="190" y="420" width="700" height="980" viewBox="0 0 700 980" overflow="hidden"><g>${out}</g>${o.reflect||''}</svg>
 <rect x="190" y="420" width="700" height="980" fill="#9fc8d8" opacity=".05"/>
 <path d="M190,420 h700 v980 h-700Z" fill="none" stroke="#2a1e16" stroke-width="40"/><path d="M540,420 V1400 M190,910 H890" stroke="#2a1e16" stroke-width="22"/>
 ${[...Array(30)].map((_,i)=>{const r=rnd(i+3);const x=190+r()*700,y=1400-r()*200;return `<circle cx="${x}" cy="${y}" r="${10+r()*40}" fill="#e8f4f8" opacity="${fr*.12}" filter="url(#soft6)"/>`}).join('')}
 <rect x="150" y="1400" width="780" height="40" fill="#1e1610"/>`;}
function hoofPrint(x,y,s=1,a=1){return `<g transform="translate(${x},${y}) scale(${s})" opacity="${a}"><path d="M-22,0 Q-26,-30 -6,-36 L-4,0Z M22,0 Q26,-30 6,-36 L4,0Z" fill="#1a2430"/></g>`;}
function doorK(t){return `<rect width="1080" height="1920" fill="#060403"/>${[...Array(12)].map((_,i)=>`<rect x="0" y="${i*170}" width="1080" height="166" fill="${i%2?'#120c08':'#0f0a07'}"/>`).join('')}
 <rect x="260" y="480" width="560" height="1320" fill="#1e140c"/><rect x="300" y="520" width="480" height="560" fill="none" stroke="#0e0804" stroke-width="12"/><rect x="300" y="1150" width="480" height="600" fill="none" stroke="#0e0804" stroke-width="12"/><circle cx="740" cy="1140" r="16" fill="#5a4a2a"/>
 <rect x="260" y="1796" width="560" height="8" fill="#cfe4ec" opacity=".5"/>${[...Array(16)].map((_,i)=>{const k=((t*.6+i*.11)%1);return `<circle cx="${280+((i*67)%520)+k*120}" cy="${1800-k*30}" r="3" fill="#fff" opacity="${(1-k)*.8}"/>`}).join('')}`;}
module.exports={kdefs,krampus,headK,chainPath,bell,kid,snow,mountains,house,village,moonK,snowField,room,windowIn,hoofPrint,doorK};
