// Субтитры поверх 3D: по словам, подсветка произнесённых, ключевые — цветом (как в 2D-версиях).
export function makeSubs(canvas,T,KEY){const g=canvas.getContext('2d');const bare=w=>w.toLowerCase().replace(/[^a-zа-яё]/g,'');
 const chunksOf=li=>{const ws=T.words.filter(w=>w.line===li);const out=[];let cur=[];for(const w of ws){cur.push(w);if(/[.,!?…:—]$/.test(w.w)||cur.length>=3||cur.map(x=>x.w).join(' ').length>16){out.push(cur);cur=[]}}if(cur.length)out.push(cur);return out;};
 const CH=T.lines.map((_,i)=>chunksOf(i));
 return function draw(t,extra){g.clearRect(0,0,1080,1920);
  const li=T.lines.findIndex(l=>t>=l.s-.05&&t<=l.e+.35);
  if(li>=0){const ch=CH[li].find(c=>t>=c[0].s-.05&&t<=c[c.length-1].e+.3)||CH[li].filter(c=>c[0].s<=t).pop();
   if(ch){const text=ch.map(w=>w.w.replace(/[«»"]/g,'')).join(' ');const fs=Math.min(86,Math.floor(1700/Math.max(1,text.length)));g.font=`800 ${fs}px Inter, sans-serif`;g.textBaseline='alphabetic';
    const widths=ch.map(w=>g.measureText(w.w.replace(/[«»"]/g,'')+' ').width);let x=540-widths.reduce((a,b)=>a+b,0)/2+g.measureText(' ').width/2;
    ch.forEach((w,i)=>{const s=w.w.replace(/[«»"]/g,'');const on=t>=w.s;const key=KEY[bare(w.w)];const pop=t>=w.s&&t<w.s+.15?1.1:1;
     g.save();g.translate(x+widths[i]/2,1440);g.scale(pop,pop);g.textAlign='center';g.lineJoin='round';g.lineWidth=16;g.strokeStyle='rgba(0,0,0,.9)';g.strokeText(s,-g.measureText(' ').width/2,0);
     g.fillStyle=on?(key||'#ffffff'):'#8a8f99';if(key&&on)g.font=`900 ${fs}px Inter, sans-serif`;g.fillText(s,-g.measureText(' ').width/2,0);g.restore();x+=widths[i];});}}
  if(extra)extra(g);};}
