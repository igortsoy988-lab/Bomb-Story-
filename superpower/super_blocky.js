// Блочный мир «В этом городе нельзя плакать». Псевдо-3D: передняя грань + боковая темнее + верх светлее.
function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647;}}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;r=Math.max(0,Math.min(255,Math.round(r*k)));g=Math.max(0,Math.min(255,Math.round(g*k)));b=Math.max(0,Math.min(255,Math.round(b*k)));return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1);}
// коробка: x,y — левый верх передней грани; d — глубина (сдвиг вправо-вверх)
// коробка со скошенными (фасочными) рёбрами: светлая фаска сверху/слева, тёмная снизу/справа, мягкие углы
function box(x,y,w,h,col,d=14){const b=Math.max(2,Math.min(9,Math.min(w,h)*.08));const top=shade(col,1.25),side=shade(col,.62);
 return `<path d="M${x+b},${y} l${d},${-d*.6} h${w-b*2} q${b*.6},0 ${b},${b*.3} l${-d},${d*.6}Z" fill="${top}"/>
 <path d="M${x+w},${y+b} l${d},${-d*.6} v${h-b*2} q0,${b*.6} ${-b*.3},${b} l${-d},${d*.6}Z" fill="${side}"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${col}"/>
 <path d="M${x+b},${y+b*.5} H${x+w-b} M${x+b*.5},${y+b} V${y+h-b}" stroke="${shade(col,1.38)}" stroke-width="${b*.8}" stroke-linecap="round" opacity=".55"/>
 <path d="M${x+b},${y+h-b*.5} H${x+w-b} M${x+w-b*.5},${y+b} V${y+h-b}" stroke="${shade(col,.72)}" stroke-width="${b*.8}" stroke-linecap="round" opacity=".5"/>
 <path d="M${x+w-b*.3},${y+b*.3} l${d},${-d*.6}" stroke="${shade(col,1.1)}" stroke-width="${b*.5}" opacity=".6"/>`;}
function bdefs(){return `<defs>
 <linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa8e8"/><stop offset="1" stop-color="#cfe6ff"/></linearGradient>
 <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a5a"/><stop offset=".6" stop-color="#8a5a8a"/><stop offset="1" stop-color="#f0a878"/></linearGradient>
 <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05060f"/><stop offset="1" stop-color="#1a2040"/></linearGradient>
 <radialGradient id="redScan"><stop offset="0" stop-color="#ff2a2a" stop-opacity=".55"/><stop offset="1" stop-color="#ff2a2a" stop-opacity="0"/></radialGradient>
 <radialGradient id="tearG"><stop offset="0" stop-color="#e8fbff"/><stop offset=".4" stop-color="#5ac8ff"/><stop offset="1" stop-color="#5ac8ff" stop-opacity="0"/></radialGradient>
</defs>`;}
// лицо: smile | sad | cry | scared | blank | mask
function face(type,t=0,o={}){let s='';const eye=(x,y)=>type==='strain'||type==='laugh'?`<path d="M${x-9},${y} h18" stroke="#141414" stroke-width="6"/>`:`<rect x="${x-7}" y="${y-9}" width="14" height="18" rx="3" fill="#141414"/>`;
 if(type==='mask'){s+=`<rect x="-52" y="-56" width="104" height="104" rx="6" fill="#f4f2ea"/><rect x="-34" y="-30" width="18" height="20" fill="#0a0a0a"/><rect x="16" y="-30" width="18" height="20" fill="#0a0a0a"/>
  <path d="M-40,6 Q0,52 40,6 L34,10 Q0,40 -34,10Z" fill="#0a0a0a"/><path d="M-40,6 Q0,52 40,6" stroke="#c81e1e" stroke-width="5" fill="none"/><circle cx="-38" cy="14" r="7" fill="#ff9a9a" opacity=".6"/><circle cx="38" cy="14" r="7" fill="#ff9a9a" opacity=".6"/>`;
  if(o.tears){const k=o.tears;s+=[-25,25].map(x=>`<path d="M${x},-10 L${x},${-10+80*k}" stroke="#5ac8ff" stroke-width="6" stroke-linecap="round" opacity=".9"/><circle cx="${x}" cy="${-10+80*k}" r="7" fill="#5ac8ff"/>`).join('')}return s;}
 s+=eye(-20,-14)+eye(20,-14);
 if(type==='smile')s+=`<path d="M-24,12 Q0,34 24,12" stroke="#141414" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 if(type==='forced')s+=`<path d="M-24,14 Q0,${28+Math.sin(t*20)*4} 24,14" stroke="#141414" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-32,-28 L-12,-34 M32,-28 L12,-34" stroke="#141414" stroke-width="4"/>`;
 if(type==='sad'||type==='cry')s+=`<path d="M-20,22 Q0,8 20,22" stroke="#141414" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-32,-28 L-12,-36 M32,-28 L12,-36" stroke="#141414" stroke-width="4"/>`;
 if(type==='scared')s+=`<ellipse cx="0" cy="18" rx="10" ry="12" fill="#141414"/><path d="M-32,-32 L-12,-38 M32,-32 L12,-38" stroke="#141414" stroke-width="4"/>`;
 if(type==='laugh')s+=`<path d="M-26,8 Q0,44 26,8Z" fill="#141414"/><rect x="-14" y="10" width="28" height="6" fill="#fff"/><path d="M-30,-22 L-10,-18 M30,-22 L10,-18" stroke="#141414" stroke-width="4"/>`;
 if(type==='strain')s+=`<path d="M-18,20 h36" stroke="#141414" stroke-width="7"/><path d="M-34,-30 L-10,-20 M34,-30 L10,-20" stroke="#141414" stroke-width="5"/>`;
 if(type==='blank')s+=`<path d="M-16,16 h32" stroke="#141414" stroke-width="5"/>`;
 if(type==='cry'||o.tear){const k=o.tear??((t*.6)%1);s+=`<path d="M-20,-2 L-20,${-2+40*k}" stroke="#5ac8ff" stroke-width="5" stroke-linecap="round"/><circle cx="-20" cy="${-2+40*k}" r="${6+k*3}" fill="url(#tearG)"/><circle cx="-20" cy="${-2+40*k}" r="5" fill="#8ad8ff"/>`;}
 return s;}
// персонаж ~300 ед. роста (голова 110, торс 120, ноги 120); ph — фаза ходьбы, arm — взмах
function char(o={},t=0){const c=Object.assign({skin:'#f2c79c',shirt:'#3a7ad8',pants:'#2a2a3a',hair:'#3a2414',face:'smile',ph:0,walk:0,armL:0,armR:0,tall:1,hat:null},o);
 const sw=Math.sin(c.ph)*24*c.walk,H=c.tall;const legH=120*H,torH=120*H;
 const limb=(x,y,w,h,col,ang)=>`<g transform="rotate(${ang} ${x+w/2} ${y})">${box(x,y,w,h,col,10)}</g>`;
 return `<g class="char">
 ${limb(-40,-legH,38,legH,shade(c.pants,.85),-sw)}${limb(2,-legH,38,legH,c.pants,sw)}
 ${limb(-82,-legH-torH,38,torH,shade(c.shirt,.9),sw+c.armL)}
 ${box(-42,-legH-torH,84,torH,c.shirt,12)}
 ${limb(44,-legH-torH,38,torH,c.shirt,-sw+c.armR)}
 <g transform="translate(0,${-legH-torH-58}) rotate(${c.tilt||0})">${box(-54,-56,108,108,c.face==='mask'?'#e8e6de':c.skin,14)}
  ${c.hair&&c.face!=='mask'?`<path d="M-54,-56 l14,-8.4 h108 l-14,8.4Z" fill="${shade(c.hair,1.2)}"/><rect x="-54" y="-62" width="108" height="26" fill="${c.hair}"/><path d="M54,-62 l14,-8.4 v26 l-14,8.4Z" fill="${shade(c.hair,.6)}"/>`:''}
  ${c.longHair&&c.face!=='mask'?`<rect x="-62" y="-60" width="18" height="150" fill="${c.hair}"/><rect x="44" y="-60" width="18" height="150" fill="${c.hair}"/><path d="M62,-60 l14,-8.4 v150 l-14,8.4Z" fill="${shade(c.hair,.6)}"/><rect x="-62" y="80" width="18" height="10" fill="${shade(c.hair,.8)}"/>${[-14,14].map(x=>`<path d="M${x-14},-26 l-5,-6 M${x+8},-26 l5,-6" stroke="#141414" stroke-width="3"/>`).join('')}<rect x="-14" y="26" width="28" height="6" rx="3" fill="#c85a6a" opacity=".5"/>`:''}
  ${c.hat?`<g transform="translate(0,-62)">${box(-62,-14,124,14,c.hat,14)}${box(-40,-60,80,46,c.hat,12)}</g>`:''}
  <g transform="translate(0,0)">${face(c.face,t,c)}</g></g></g>`;}
function camera(x,y,s=1,t=0,ang=0,on=1){return `<g transform="translate(${x},${y}) scale(${s})">${box(-8,0,16,420,'#4a4a52',8)}<g transform="translate(0,-10) rotate(${ang})">${box(-10,-24,70,40,'#2a2a30',10)}<rect x="58" y="-14" width="14" height="20" fill="#111"/><circle cx="66" cy="-4" r="${on?7:4}" fill="${on?'#ff2a2a':'#401010'}"/>${on?`<circle cx="66" cy="-4" r="26" fill="url(#redScan)"/><path d="M72,-4 L520,-140 L520,140Z" fill="#ff2a2a" opacity=".1"/>`:''}</g></g>`;}
// модульное здание: цоколь (дверь, витрина, козырёк) + повторяющиеся этажные модули (окна с рамой/подоконником/бликом, пилястры, карнизы, балконы, кондиционеры) + парапет с баком и вентиляцией
function winModule(x,y,w,h,col,on,r){const fr=shade(col,.55);return `<rect x="${x-4}" y="${y-4}" width="${w+8}" height="${h+8}" rx="3" fill="${fr}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${on?'#ffe49a':'#3a5070'}"/>
 ${on?'':`<path d="M${x+4},${y+h-6} L${x+w*.55},${y+4}" stroke="#a8c8e8" stroke-width="5" opacity=".45"/>`}<path d="M${x+w/2},${y} V${y+h}" stroke="${fr}" stroke-width="3"/>
 <rect x="${x-8}" y="${y+h+2}" width="${w+16}" height="8" rx="2" fill="${shade(col,1.3)}"/>${r<.12?`<rect x="${x+w-6}" y="${y+h-16}" width="26" height="20" rx="3" fill="#c8ccd0"/><rect x="${x+w-2}" y="${y+h-12}" width="18" height="12" fill="#8a9098"/>`:''}`;}
function building(x,y,w,h,col,t,lit=.5,seed=1){const r=rnd(seed);const fh=110,base=130,floors=Math.max(1,Math.floor((h-base-40)/fh));const mods=Math.max(1,Math.floor((w-30)/86));const mw=(w-30)/mods;
 let s=box(x,y,w,h,col,26);
 // карнизы между этажами и пилястры
 for(let f=0;f<=floors;f++){const yy=y+40+f*fh;s+=`<rect x="${x-4}" y="${yy-8}" width="${w+8}" height="10" rx="3" fill="${shade(col,1.18)}"/><rect x="${x-4}" y="${yy+2}" width="${w+8}" height="4" fill="${shade(col,.7)}" opacity=".6"/>`;}
 for(let m=0;m<=mods;m++){s+=`<rect x="${x+12+m*mw}" y="${y+40}" width="8" height="${floors*fh}" fill="${shade(col,.82)}" opacity=".7"/>`;}
 // этажные модули
 for(let f=0;f<floors;f++)for(let m=0;m<mods;m++){const wx=x+24+m*mw+mw*.14,wy=y+58+f*fh;const rr=r();s+=winModule(wx,wy,mw*.6,fh*.5,col,rr<lit,r());
  if(rr>.88&&f<floors-1)s+=`<rect x="${wx-10}" y="${wy+fh*.5+12}" width="${mw*.6+20}" height="10" fill="${shade(col,.5)}"/>${[...Array(5)].map((_,i)=>`<rect x="${wx-6+i*(mw*.6+12)/4}" y="${wy+fh*.5-10}" width="4" height="24" fill="${shade(col,.5)}"/>`).join('')}<rect x="${wx-10}" y="${wy+fh*.5-12}" width="${mw*.6+20}" height="4" fill="${shade(col,.5)}"/>`;}
 // цоколь: дверь, витрина, козырёк
 const gy=y+h-base;s+=`<rect x="${x}" y="${gy}" width="${w}" height="${base}" rx="4" fill="${shade(col,.78)}"/><rect x="${x+w*.38}" y="${gy+26}" width="${w*.24}" height="${base-26}" rx="3" fill="${shade(col,.4)}"/><circle cx="${x+w*.58}" cy="${gy+base*.6}" r="4" fill="#e8d070"/>
  <rect x="${x+16}" y="${gy+30}" width="${w*.3}" height="${base*.5}" rx="3" fill="#ffe49a" opacity="${lit>.2?.8:.35}"/><rect x="${x+w*.66}" y="${gy+30}" width="${w*.3}" height="${base*.5}" rx="3" fill="#3a5070"/>
  <path d="M${x+w*.34},${gy+22} h${w*.32} l14,-10 h${-w*.32}Z" fill="${shade(col,1.3)}"/>${[...Array(6)].map((_,i)=>`<rect x="${x+w*.34+i*w*.32/6}" y="${gy+10}" width="${w*.32/6}" height="14" fill="${i%2?'#ffffff':'#e85a5a'}"/>`).join('')}`;
 // парапет, бак, вентиляция
 s+=box(x-6,y-18,w+12,18,shade(col,.9),26);if(r()<.6)s+=box(x+w*.62,y-80,w*.22,62,'#8a7a6a',14)+`<rect x="${x+w*.62}" y="${y-60}" width="${w*.22}" height="6" fill="#5a4a3a"/>`;if(r()<.7)s+=box(x+w*.15,y-44,w*.18,26,'#b8bcc0',12);
 return s;}
function city(t,o={}){const sky=o.sky||'daySky';const night=sky==='nightSky';const cols=night?['#3a3a5a','#2a3a4a','#4a3a4a','#2a2a40']:['#e88a6a','#6ac8a8','#f0c860','#8a9ae8','#e86a9a'];
 let b='';[[-40,780,240,700],[210,880,200,600],[420,700,230,780],[660,820,200,660],[870,760,240,720]].forEach(([x,y,w,h],i)=>b+=building(x,y,w,h,cols[i%cols.length],t,night?.35:.15,i+3));
 return `<rect width="1080" height="1920" fill="url(#${sky})"/>${night?'':'<circle cx="860" cy="300" r="90" fill="#fff4c8"/>'}${b}<rect y="1480" width="1080" height="440" fill="${night?'#1a1a22':'#5a5a66'}"/><rect y="1480" width="1080" height="30" fill="${night?'#2a2a32':'#9a9aa6'}"/>
 ${[...Array(6)].map((_,i)=>`<rect x="${i*200+40}" y="1680" width="110" height="16" fill="${night?'#4a4a3a':'#f0f0f0'}"/>`).join('')}`;}
function funeral(t){return `<rect width="1080" height="1920" fill="url(#duskSky)"/><rect y="1300" width="1080" height="620" fill="#4a7a4a"/><rect y="1300" width="1080" height="24" fill="#6a9a5a"/>
 ${box(340,1380,400,120,'#3a2414',30)}${[...Array(9)].map((_,i)=>`<circle cx="${360+i*44}" cy="${1372}" r="12" fill="${['#ff6a8a','#ffffff','#ffd24a'][i%3]}"/>`).join('')}`;}
function photo(x,y,s=1,t=0){return `<g transform="translate(${x},${y}) scale(${s})">${box(-170,-210,340,420,'#5a3a24',16)}<rect x="-140" y="-180" width="280" height="360" fill="#cfe6ff"/><g transform="translate(0,170) scale(.75)">${char({shirt:'#d84a8a',hair:'#6a3a1a',face:'smile',skin:'#f2c79c',longHair:1},t)}</g>
 <rect x="-140" y="-180" width="280" height="360" fill="none" stroke="#2a1a0c" stroke-width="10"/><path d="M-140,-150 L-110,-180 M110,-180 L140,-150" stroke="#111" stroke-width="20"/></g>`;}
function bedroom(t,o={}){const sc=o.scan??0;return `<rect width="1080" height="1920" fill="#0c0e1c"/><rect y="1380" width="1080" height="540" fill="#1a1626"/>
 ${box(640,460,300,380,'#141830',16)}<rect x="660" y="480" width="260" height="340" fill="url(#nightSky)"/><path d="M790,480 V820 M660,650 H920" stroke="#0a0c18" stroke-width="12"/>
 <circle cx="${800+Math.sin(t*1.2)*80}" cy="620" r="${120}" fill="url(#redScan)" opacity="${sc}"/>
 ${box(80,1180,520,200,'#3a2a5a',30)}${box(90,1130,160,60,'#e8e8f0',16)}${box(250,1150,360,40,'#6a4aa8',18)}
 ${o.door!==false?`${box(760,900,230,480,'#4a3020',16)}<circle cx="960" cy="1150" r="10" fill="#d8b050"/>`:''}
 <path d="M${800+Math.sin(t*1.2)*80},620 L${500+Math.sin(t*1.2)*300},1920 L${1100+Math.sin(t*1.2)*300},1920Z" fill="#ff2a2a" opacity="${sc*.12}"/>`;}
function wardrobeView(t,o={}){const gap=o.gap??80;return `<rect width="1080" height="1920" fill="#030306"/><g><svg x="${540-gap/2}" y="0" width="${gap}" height="1920" viewBox="${540-gap/2} 0 ${gap} 1920">${o.inner||''}</svg></g>
 <rect x="0" y="0" width="${540-gap/2}" height="1920" fill="#1a120a"/><rect x="${540+gap/2}" y="0" width="${540-gap/2}" height="1920" fill="#1a120a"/>
 ${[...Array(8)].map((_,i)=>`<rect x="0" y="${i*240}" width="${540-gap/2}" height="4" fill="#0e0a06"/><rect x="${540+gap/2}" y="${i*240+120}" width="${540-gap/2}" height="4" fill="#0e0a06"/>`).join('')}
 <rect x="${540-gap/2-6}" y="0" width="6" height="1920" fill="#2a1e12"/><rect x="${540+gap/2}" y="0" width="6" height="1920" fill="#2a1e12"/>`;}
function bigTear(x,y,s=1,k=0){return `<g transform="translate(${x},${y+k*400}) scale(${s})"><circle r="70" fill="url(#tearG)" opacity=".8"/><path d="M0,-40 Q26,0 22,18 Q14,38 0,38 Q-14,38 -22,18 Q-26,0 0,-40Z" fill="#7ad4ff"/><ellipse cx="-7" cy="8" rx="5" ry="9" fill="#e8fbff" opacity=".8"/></g>`;}
module.exports={shade,box,bdefs,face,char,camera,building,city,funeral,photo,bedroom,wardrobeView,bigTear};
