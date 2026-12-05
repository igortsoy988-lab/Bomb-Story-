// Новая графика серии 9. Стиль — из прошлых серий.
function beamPillar(x,y,s=1,t=0){const p=.7+.3*Math.sin(t*4);return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,0 L-140,-1400 L140,-1400 L60,0Z" fill="#6dffd2" opacity="${.22*p}"/><path d="M-20,0 L-50,-1400 L50,-1400 L20,0Z" fill="#e8fff8" opacity="${.35*p}"/><ellipse rx="220" ry="60" fill="url(#glowR)" opacity="${.8*p}"/></g>`;}
// светящаяся нить между двумя точками
function tether(x1,y1,x2,y2,t=0,w=1){const mx=(x1+x2)/2+Math.sin(t*9)*30,my=(y1+y2)/2+Math.cos(t*7)*30;return `<path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" stroke="#6dffd2" stroke-width="${14*w}" opacity=".35" fill="none"/><path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" stroke="#e8fff8" stroke-width="${4*w}" opacity=".9" fill="none" stroke-dasharray="20 14" stroke-dashoffset="${-t*200}"/>`;}
function quarry(t=0,glow=0){return `<rect width="1080" height="1920" fill="url(#skyCold)"/>
 <path d="M0,700 ${[...Array(28)].map((_,i)=>`L${i*40},${640-((i*37)%90)} L${i*40+20},700`).join(' ')} L1080,700 L1080,1920 L0,1920Z" fill="#06090c"/>
 <path d="M0,820 L1080,820 L1080,1920 L0,1920Z" fill="#0c1014"/><path d="M0,980 Q540,940 1080,980 L1080,1920 L0,1920Z" fill="#040608"/>
 <ellipse cx="540" cy="1500" rx="${520}" ry="300" fill="#081018"/>${[...Array(6)].map((_,i)=>`<path d="M${120+i*150},${1420+Math.sin(t*2+i)*8} q40,-6 80,0" stroke="#2a3a4a" stroke-width="3" fill="none"/>`).join('')}
 <ellipse cx="540" cy="1500" rx="${80+glow*500}" ry="${30+glow*200}" fill="url(#glowR)" opacity="${glow}"/>
 <path d="M0,1180 L380,1150 Q460,1160 480,1240 L520,1920 L0,1920Z" fill="#0d1116"/>`;}
function hotBox(x,y,s=1,heat=0,t=0){const c=heat<.5?'#5d636a':`rgb(${Math.round(93+162*(heat-.5)*2)},${Math.round(99-40*(heat-.5)*2)},${Math.round(106-80*(heat-.5)*2)})`;
 return `<g transform="translate(${x},${y}) scale(${s})"><circle r="${200+heat*120}" fill="url(#emberR)" opacity="${heat*.8}"/><rect x="-150" y="-110" width="300" height="160" rx="10" fill="${c}"/><rect x="-160" y="-170" width="320" height="60" rx="10" fill="${c}"/>
 <rect x="-150" y="-112" width="300" height="6" fill="#ffd27a" opacity="${.4+heat*.6}"/>${heat>.6?[...Array(5)].map((_,i)=>`<path d="M${-100+i*50},-170 q${Math.sin(t*5+i)*10},-40 0,-80" stroke="#ffb347" stroke-width="4" opacity=".5" fill="none"/>`).join(''):''}</g>`;}
function glowEyes(x,y,k=1,t=0,sp=62,r=20){const rr=r+5*Math.sin(t*6);return `<g opacity="${k}">${[-1,1].map(d=>`<circle cx="${x+d*sp}" cy="${y}" r="${rr*2.6}" fill="url(#glowR)" opacity=".9"/><ellipse cx="${x+d*sp}" cy="${y}" rx="${rr}" ry="${rr*1.15}" fill="#6dffd2"/><circle cx="${x+d*sp}" cy="${y}" r="${rr*.4}" fill="#e8fff8"/>`).join('')}</g>`;}
function mergeHUD(t,t0,t1){const left=Math.max(0,60*(1-Math.pow(Math.min(1,Math.max(0,(t-t0)/(t1-t0))),1.2)));const red=left<25;const p=red?(.7+.3*Math.sin(t*12)):1;
 return `<g font-family="Inter" text-anchor="middle" opacity="${p}"><rect x="340" y="236" width="400" height="104" rx="18" fill="#000" opacity=".55"/>
 <text x="540" y="272" font-size="24" font-weight="700" fill="${red?'#ff6a5a':'#9fd8c8'}" letter-spacing="5">ДО СЛИЯНИЯ</text>
 <text x="540" y="326" font-size="52" font-weight="900" fill="${red?'#ff3030':'#e8fff6'}">00:${String(Math.floor(left)).padStart(2,'0')}:${String(Math.floor((left%1)*100)).padStart(2,'0')}</text></g>`;}
module.exports={beamPillar,tether,quarry,hotBox,glowEyes,mergeHUD};
