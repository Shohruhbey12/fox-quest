/* ============================================================
   SINOV KURSLARI UCHUN CHIZILGAN XARITA (SVG)
   Sinov kurslarida xarita rasmi (webp) yo'q. Bu fayl kurs course.js dagi
   MAP_ART bo'yicha xaritani kodda chizadi va COURSE.img.map / img.hub ga
   data:image/svg+xml qilib beradi. Uslub — rus kursi xaritasi kabi:
   ilonsimon yo'l, daraxtlar, ko'llar va har shahar yonida uning mashhur binosi.
   Faqat COURSE.demo kurslarda ishlaydi; rasmli kurslarga (ru) tegmaydi.
   ============================================================ */
(()=>{const A=typeof MAP_ART!=='undefined'?MAP_ART:null;if(!A||!window.COURSE||!COURSE.demo)return;
const W=360,f=n=>Math.round(n*10)/10,P=a=>a.map(f).join(' ');
let H=1500;/* ilovadagi .map nisbati: yo'l 720/3000, tumanlar 720/2520 */
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* oddiy shakllar */
const rect=(x,y,w,h,c,e='')=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c}" ${e}/>`;
const poly=(p,c,e='')=>`<polygon points="${P(p)}" fill="${c}" ${e}/>`;
const circ=(x,y,r,c,e='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" ${e}/>`;
const ell=(x,y,rx,ry,c,e='')=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${c}" ${e}/>`;
const path=(d,c,e='')=>`<path d="${d}" fill="${c}" ${e}/>`;
const line=(d,c,w,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const sh=(x,y,rx,ry=rx*.3)=>ell(x,y,rx,ry,'#1d4a12','opacity=".16"');
const dark=(x,y,w,h,o=.1)=>rect(x,y,w,h,'#000',`opacity="${o}"`);
const water=(x,y,rx,ry)=>ell(x,y+2,rx,ry,'#2f8fc4')+ell(x,y,rx,ry,'#4fb3e8')+ell(x-rx*.15,y-ry*.12,rx*.78,ry*.62,'#6cc6f2')+ell(x-rx*.35,y-ry*.35,rx*.25,ry*.12,'#fff','opacity=".45"');

/* daraxtlar */
const TREE={
 pine:(x,y,s,r)=>{const c=['#2f8a3a','#3a9c45','#2a8240'][r()*3|0];
  return sh(x,y,11*s)+rect(x-2*s,y-8*s,4*s,8*s,'#7a5232')+poly([x-13*s,y-6*s,x,y-24*s,x+13*s,y-6*s],c)+poly([x-10*s,y-16*s,x,y-34*s,x+10*s,y-16*s],c)+poly([x-7*s,y-26*s,x,y-42*s,x+7*s,y-26*s],c)
   +poly([x,y-42*s,x+7*s,y-26*s,x+3*s,y-26*s,x+10*s,y-16*s,x+4*s,y-16*s,x+13*s,y-6*s,x,y-6*s],'#000','opacity=".12"')},
 round:(x,y,s,r)=>{const c=['#4fb548','#5cc152','#45aa40'][r()*3|0];
  return sh(x,y,12*s)+rect(x-2.2*s,y-12*s,4.4*s,12*s,'#86593a')+circ(x-6*s,y-16*s,8*s,c)+circ(x+6*s,y-17*s,8*s,c)+circ(x,y-25*s,10*s,c)
   +circ(x+5*s,y-15*s,7*s,'#000','opacity=".08"')+circ(x-3*s,y-29*s,4.5*s,'#fff','opacity=".25"')},
 cypress:(x,y,s)=>sh(x,y,7*s)+path(`M${f(x)},${f(y-42*s)} C${f(x+9*s)},${f(y-28*s)} ${f(x+8*s)},${f(y-6*s)} ${f(x)},${f(y-2*s)} C${f(x-8*s)},${f(y-6*s)} ${f(x-9*s)},${f(y-28*s)} ${f(x)},${f(y-42*s)}Z`,'#2e7d3a')
   +path(`M${f(x)},${f(y-42*s)} C${f(x+9*s)},${f(y-28*s)} ${f(x+8*s)},${f(y-6*s)} ${f(x)},${f(y-2*s)}Z`,'#000','opacity=".13"'),
 palm:(x,y,s)=>{const tx=x+5*s,ty=y-32*s;let o=sh(x,y,10*s)+line(`M${f(x)},${f(y)} Q${f(x-2*s)},${f(y-18*s)} ${f(tx)},${f(ty)}`,'#9a6b3c',4*s);
  [200,235,270,305,340].forEach((a,i)=>{const c=Math.cos(a*Math.PI/180),n=Math.sin(a*Math.PI/180);
   o+=line(`M${f(tx)},${f(ty)} Q${f(tx+c*11*s)},${f(ty+n*12*s-5*s)} ${f(tx+c*19*s)},${f(ty+n*7*s+6*s)}`,i%2?'#3f9a3a':'#4fb048',4.2*s)});
  return o+circ(tx,ty+1*s,2.6*s,'#7a4a22')},
 bamboo:(x,y,s,r)=>{let o=sh(x,y,10*s);[-6,0,6].forEach((d,i)=>{const h=(34+r()*12)*s,bx=x+d*s;
  o+=line(`M${f(bx)},${f(y)} L${f(bx+d*.3*s)},${f(y-h)}`,i===1?'#5aa83c':'#6cbf4a',2.6*s);
  for(let k=1;k<4;k++)o+=line(`M${f(bx-1.6*s)},${f(y-h*k/4)} h${f(3.2*s)}`,'#3f8a2c',1*s);
  o+=ell(bx+d*.3*s+5*s,y-h+2*s,6*s,2*s,'#4fb048',`transform="rotate(-25 ${f(bx+d*.3*s+5*s)} ${f(y-h+2*s)})"`)+ell(bx+d*.3*s-5*s,y-h+8*s,6*s,2*s,'#4fb048',`transform="rotate(25 ${f(bx+d*.3*s-5*s)} ${f(y-h+8*s)})"`)});return o}
};

/* mashhur binolar: (x,y) — asos markazi; o — sozlamalar */
const pagodaF=(x,y,o={})=>{const n=o.n||5,w0=o.w||26,dw=o.dw??3.5,c=o.c||'#c94a35',r=o.r||'#2f6b4f',lh=o.lh||14;
 let s=sh(x,y,w0+18,7)+rect(x-w0-6,y-5,2*(w0+6),5,'#cfc6b2'),yy=y-5;
 for(let i=0;i<n;i++){const w=w0-i*dw;s+=rect(x-w+4,yy-lh,2*(w-4),lh,c)+dark(x,yy-lh,w-4,lh)+rect(x-2.5,yy-lh+4,5,lh-4,'#5a2a1e');yy-=lh;
  s+=path(`M${f(x-w-9)},${f(yy+2)} Q${f(x-w-2)},${f(yy)} ${f(x-w+2)},${f(yy-6)} L${f(x+w-2)},${f(yy-6)} Q${f(x+w+2)},${f(yy)} ${f(x+w+9)},${f(yy+2)}Z`,r)
   +path(`M${f(x)},${f(yy-6)} L${f(x+w-2)},${f(yy-6)} Q${f(x+w+2)},${f(yy)} ${f(x+w+9)},${f(yy+2)} L${f(x)},${f(yy+2)}Z`,'#000','opacity=".14"');yy-=5}
 return s+rect(x-1,yy-14,2,14,'#d9a93a')+circ(x,yy-14,2.6,'#d9a93a')};
const domeF=(x,y,o={})=>{const b=o.b||'#f3efe3',c=o.c||'#4a9bd6',m=o.m??2,w=o.w||30;let s=sh(x,y+1,w+22,8);
 const mn=(mx,h)=>rect(mx-3,y-h,6,h,b)+dark(mx,y-h,3,h,.08)+rect(mx-4.5,y-h*.62,9,3,b)+rect(mx-4.5,y-h*.86,9,3,b)+poly([mx-3.5,y-h,mx,y-h-15,mx+3.5,y-h],c);
 if(m>=6)s+=mn(x-w-30,52)+mn(x+w+30,52);if(m>=4)s+=mn(x-w-20,60)+mn(x+w+20,60);if(m>=2)s+=mn(x-w-9,70)+mn(x+w+9,70);
 s+=rect(x-w,y-24,2*w,24,b)+dark(x,y-24,w,24,.07)+path(`M${f(x-6)},${f(y)} v-10 a6,6 0 0 1 12,0 v10z`,'#6b4a2a');
 [-.7,-.4,.4,.7].forEach(k=>s+=path(`M${f(x+k*w-2.5)},${f(y-8)} v-6 a2.5,2.5 0 0 1 5,0 v6z`,'#6b4a2a','opacity=".7"'));
 if(o.side!==0)[-1,1].forEach(k=>s+=path(`M${f(x+k*w*.62-9)},${f(y-24)} A9,9 0 0 1 ${f(x+k*w*.62+9)},${f(y-24)}Z`,c));
 s+=rect(x-w*.62,y-34,w*1.24,10,b)+dark(x,y-34,w*.62,10,.07);
 const dr=w*.66,dh=w*.72;s+=path(`M${f(x-dr)},${f(y-34)} A${f(dr)},${f(dh)} 0 0 1 ${f(x+dr)},${f(y-34)}Z`,c)
  +path(`M${f(x)},${f(y-34-dh)} A${f(dr)},${f(dh)} 0 0 1 ${f(x+dr)},${f(y-34)} L${f(x)},${f(y-34)}Z`,'#000','opacity=".12"')
  +ell(x-dr*.4,y-34-dh*.6,dr*.18,dh*.25,'#fff','opacity=".35"');
 return s+rect(x-.9,y-34-dh-9,1.8,9,'#e0b23a')+circ(x,y-34-dh-10,2.2,'#e0b23a')};
const crenel=(x0,x1,yt,c)=>{let s='';for(let k=x0;k<x1-2;k+=6)s+=rect(k,yt-4,3.6,4,c);return s};
const castleF=(x,y,o={})=>{const c=o.c||'#b3aea3';let s='';
 if(o.hill){s+=path(`M${f(x-72)},${f(y+8)} Q${f(x-50)},${f(y-36)} ${f(x-8)},${f(y-40)} Q${f(x+46)},${f(y-38)} ${f(x+72)},${f(y+8)}Z`,'#8c8a78')
  +path(`M${f(x-8)},${f(y-40)} Q${f(x+46)},${f(y-38)} ${f(x+72)},${f(y+8)} L${f(x+10)},${f(y+8)}Z`,'#000','opacity=".14"')
  +path(`M${f(x-72)},${f(y+8)} Q${f(x-60)},${f(y-14)} ${f(x-40)},${f(y-24)} L${f(x-20)},${f(y+8)}Z`,'#6fae55','opacity=".7"');y-=36}
 else s+=sh(x,y,52,8);
 const tw=(tx,h,w)=>rect(tx-w/2,y-h,w,h,c)+dark(tx,y-h,w/2,h)+crenel(tx-w/2,tx+w/2+2,y-h,c)+rect(tx-1.6,y-h+8,3.2,6,'#4a4238');
 s+=rect(x-38,y-22,76,22,c)+dark(x,y-22,38,22,.08)+crenel(x-38,x+40,y-22,c)+tw(x-38,36,15)+tw(x+38,36,15)+tw(x,50,24)
  +line(`M${f(x)},${f(y-54)} v-16`,'#555',1.2)+poly([x,y-70,x+12,y-66,x,y-62],o.flag||'#d23b3b')+path(`M${f(x-6)},${f(y)} v-9 a6,6 0 0 1 12,0 v9z`,'#4a4238');
 return s};
const LM={
 bigben:(x,y)=>{let s=sh(x+16,y,56,8)+rect(x+2,y-30,50,30,'#e2c785')+rect(x+2,y-30,50,4,'#c9ab66')+dark(x+27,y-30,25,30,.07);
  for(let i=0;i<5;i++)s+=rect(x+7+i*9,y-23,4,10,'#8a6a35');
  [12,28,44].forEach(d=>s+=poly([x+d-3,y-30,x+d,y-42,x+d+3,y-30],'#5f7898'));
  s+=rect(x-10,y-82,20,82,'#e7cd8c')+dark(x,y-82,10,82,.09);for(let i=0;i<4;i++)s+=rect(x-6,y-44+i*10,3,6,'#8a6a35')+rect(x+3,y-44+i*10,3,6,'#8a6a35');
  return s+rect(x-12,y-72,24,18,'#d7b76f')+circ(x,y-63,7,'#fffbea','stroke="#7a5b2a" stroke-width="1.5"')+line(`M${x},${y-63} v-5 M${x},${y-63} h4`,'#3a2a12',1.2)
   +poly([x-12,y-82,x,y-106,x+12,y-82],'#4f6b8e')+poly([x,y-106,x+12,y-82,x,y-82],'#000','opacity=".15"')+rect(x-.8,y-114,1.6,8,'#c9a23a')},
 dome:domeF,
 pagoda:pagodaF,
 palace:(x,y,o={})=>pagodaF(x,y-12,{n:2,w:44,dw:9,c:'#b8342b',r:'#e6b23a',lh:15})+rect(x-58,y-16,116,16,'#b8342b')+dark(x,y-16,58,16,.1)+rect(x-58,y-19,116,3,'#e6b23a')
  +[-30,0,30].map(d=>path(`M${f(x+d-5)},${f(y)} v-8 a5,5 0 0 1 10,0 v8z`,'#5a1a14')).join('')+sh(x,y+1,62,6),
 castle:castleF,
 church:(x,y)=>{const c='#e2d2a6';let s=sh(x,y,46,8)+rect(x-24,y-36,48,36,c)+dark(x,y-36,24,36,.08)+poly([x-24,y-36,x,y-50,x+24,y-36],'#9a8a68');
  [-30,16].forEach(d=>{s+=rect(x+d,y-66,14,66,c)+dark(x+d+7,y-66,7,66,.1)+[0,5,10].map(k=>poly([x+d+k,y-66,x+d+k+2,y-74,x+d+k+4,y-66],c)).join('')+rect(x+d+5,y-56,4,10,'#5a4a32')});
  return s+circ(x,y-26,7,'#6d8fc7','stroke="#8a7a58" stroke-width="1.5"')+path(`M${f(x-6)},${f(y)} v-10 l6,-6 l6,6 v10z`,'#5a4a32')},
 bridge:(x,y,o={})=>{let s=water(x,y-6,72,20);const tc=o.gothic?'#d9cfb8':'#c9c1b0';
  [-26,26].forEach(d=>{s+=rect(x+d-(o.gothic?7:4),y-(o.gothic?58:52),o.gothic?14:8,o.gothic?52:46,tc)+dark(x+d,y-52,o.gothic?7:4,46);
   if(o.gothic)s+=poly([x+d-7,y-58,x+d,y-70,x+d+7,y-58],'#5f7898')+rect(x+d-2,y-50,4,8,'#5a4a32')});
  s+=rect(x-74,y-15,148,5,'#a9a090')+dark(x-74,y-10,148,2,.2);
  if(o.gothic)s+=rect(x-26,y-50,52,4,'#7d93b0');
  else{s+=line(`M${x-74},${y-15} Q${x-50},${y-16} ${x-26},${y-50} Q${x},${y-16} ${x+26},${y-50} Q${x+50},${y-16} ${x+74},${y-15}`,'#666',1.4);
   for(let k=-20;k<=20;k+=8)s+=line(`M${x+k},${y-15} v${-Math.abs(k)*1.1-4}`,'#888',.6)}
  return s},
 stadium:(x,y)=>sh(x,y,54,9)+ell(x,y-9,52,22,'#8f1f1d')+ell(x,y-15,52,22,'#c8312f')+ell(x,y-15,40,15,'#4fa845')+ell(x,y-15,40,15,'none','stroke="#fff" stroke-width="1" opacity=".7"')
  +line(`M${x},${y-30} v30`,'#fff',1,'opacity=".7"')+ell(x,y-15,7,3,'none','stroke="#fff" stroke-width="1" opacity=".7"'),
 pyramids:(x,y)=>{const py=(px,pq,s)=>poly([px-40*s,pq,px,pq-50*s,px+40*s,pq],'#ecc76c')+poly([px,pq-50*s,px+40*s,pq,px+7*s,pq],'#c99a42');
  return sh(x,y,64,8)+py(x-36,y-12,.6)+py(x+32,y-8,.72)+py(x,y,1)},
 lighthouse:(x,y)=>{let s=water(x+10,y-2,64,18)+ell(x,y-6,16,6,'#8d8d86');const hw=h=>9-h*3/62;
  for(let i=0;i<4;i++){const a=8+i*15.5,b=a+15.5;s+=poly([x-hw(a-8),y-a,x-hw(b-8),y-b,x+hw(b-8),y-b,x+hw(a-8),y-a],i%2?'#d8443a':'#fafafa')}
  return s+dark(x,y-70,9,62,.08)+rect(x-8,y-72,16,3,'#333')+rect(x-6,y-82,12,10,'#ffd54a')+poly([x-8,y-82,x,y-92,x+8,y-82],'#d8443a')+circ(x,y-77,16,'#fff3a0','opacity=".35"')},
 columns:(x,y,o={})=>{let s=sh(x,y,48,8)+rect(x-44,y-6,88,6,'#e7dcc2')+rect(x-40,y-11,80,5,'#ddd0b2');const n=o.n||6;
  for(let i=0;i<n;i++){const cx=x-32+i*64/(n-1),h=o.ruin?[40,26,40,14,34,40][i%6]:40;s+=rect(cx-3.2,y-11-h,6.4,h,'#efe6d0')+dark(cx,y-11-h,3.2,h,.1)}
  if(!o.ruin){s+=rect(x-42,y-59,84,8,'#e2d6ba')+dark(x,y-59,42,8,.06);if(!o.flat)s+=poly([x-44,y-59,x,y-76,x+44,y-59],'#e8ddc4')+poly([x,y-76,x+44,y-59,x,y-59],'#000','opacity=".08"')}
  else s+=rect(x-36,y-55,26,6,'#e2d6ba')+ell(x+20,y-14,6,3,'#d6caa8');
  return s},
 tower:(x,y)=>{let s=sh(x,y,30,6),yy=y;[[16,26],[12.5,24],[9.5,22],[7,20],[5,18],[3.2,16]].forEach(([w,h])=>{s+=rect(x-w,yy-h,2*w,h,'#b6cde0')+dark(x,yy-h,w,h,.14)+line(`M${f(x-w*.5)},${f(yy-2)} v${-h+4}`,'#fff',.7,'opacity=".6"');yy-=h});
  [[-34,36],[-24,52],[26,44],[36,30]].forEach(([d,h])=>s+=rect(x+d-6,y-h,12,h,'#9fb7cb')+dark(x+d,y-h,6,h,.14));
  return s+rect(x-.8,yy-22,1.6,22,'#9fb7cb')},
 skyline:(x,y)=>{let s=sh(x,y,58,7);[[-46,40,'#9fb7cb'],[-30,60,'#b6cde0'],[30,52,'#a9c0d4'],[44,34,'#9fb7cb']].forEach(([d,h,c])=>s+=rect(x+d-7,y-h,14,h,c)+dark(x+d,y-h,7,h,.14));
  s+=poly([x+10,y,x+13,y-108,x+18,y-112,x+22,y],'#8fb3cc')+poly([x+16,y,x+18,y-112,x+22,y],'#000','opacity=".14"');
  s+=line(`M${x-14},${y} l4,-22 M${x-6},${y} l-4,-22 M${x-10},${y-22} v-78`,'#b9b0c8',2)+circ(x-10,y-30,9,'#e0567a')+circ(x-10,y-70,6.5,'#e0567a')+circ(x-10,y-86,3,'#e0567a')
   +circ(x-13,y-33,3,'#fff','opacity=".4"')+circ(x-12,y-72,2,'#fff','opacity=".4"');return s},
 karst:(x,y)=>{let s='';[[-40,58,18,'#3f9a4f'],[18,76,20,'#2f8a44'],[-12,92,17,'#58b35a'],[46,52,16,'#4fa852']].forEach(([d,h,w,c])=>{const cx=x+d;
  s+=path(`M${f(cx-w)},${f(y)} C${f(cx-w)},${f(y-h*.7)} ${f(cx-w*.6)},${f(y-h)} ${f(cx)},${f(y-h)} C${f(cx+w*.6)},${f(y-h)} ${f(cx+w)},${f(y-h*.7)} ${f(cx+w)},${f(y)}Z`,c)
   +path(`M${f(cx)},${f(y-h)} C${f(cx+w*.6)},${f(y-h)} ${f(cx+w)},${f(y-h*.7)} ${f(cx+w)},${f(y)} L${f(cx)},${f(y)}Z`,'#000','opacity=".12"')});
  return s+path(`M${x-70},${y-2} C${x-30},${y-12} ${x-10},${y+10} ${x+30},${y} S${x+60},${y-6} ${x+74},${y} L${x+74},${y+10} C${x+40},${y+4} ${x+20},${y+18} ${x-20},${y+10} S${x-50},${y+6} ${x-70},${y+8}Z`,'#4fb3e8')
   +path(`M${x-4},${y+5} l14,0 l-3,3 l-8,0z`,'#7a5232')},
 mountain:(x,y,o={})=>sh(x,y,64,9)+poly([x-70,y,x-34,y-50,x,y],'#9a8f80')+poly([x-58,y,x-8,y-84,x+54,y],'#8a7f72')+poly([x-8,y-84,x+54,y,x+4,y],'#6f655a')
  +(o.snow?poly([x-22,y-62,x-8,y-84,x+8,y-64,x+1,y-58,x-6,y-65,x-14,y-56],'#fff')+poly([x-8,y-84,x+8,y-64,x+1,y-58,x-4,y-66],'#dfe8ee'):'')+poly([x-40,y-32,x-34,y-50,x-26,y-36],'#fff','opacity=".8"'),
 balloons:(x,y)=>{let s=sh(x,y,50,8);[[-28,30,12],[0,46,15],[30,34,12]].forEach(([d,h,w])=>s+=poly([x+d-w,y,x+d-3,y-h,x+d+3,y-h,x+d+w,y],'#e3c39a')+poly([x+d,y-h,x+d+3,y-h,x+d+w,y,x+d,y],'#000','opacity=".1"')+ell(x+d,y-h-2,6,4,'#8a6a4a'));
  [[-34,92,'#e74c3c'],[10,112,'#f1c40f'],[38,84,'#3498db']].forEach(([d,h,c])=>s+=circ(x+d,y-h,10,c)+path(`M${x+d-10},${y-h} a10,10 0 0 0 20,0z`,'#000','opacity=".12"')+line(`M${x+d-5},${y-h+8} l3,8 M${x+d+5},${y-h+8} l-3,8`,'#6a4a2a',.8)+rect(x+d-3,y-h+15,6,4,'#8a5a32')+circ(x+d-3,y-h-4,3,'#fff','opacity=".35"'));
  return s},
 lake:(x,y,o={})=>{let s=water(x,y-12,58,22)+ell(x+16,y-14,10,5,'#6fae55')+path(`M${x-26},${y-12} l12,0 l-3,3 l-7,0z`,'#c0392b')+line(`M${x-20},${y-12} v-9`,'#555',.8)+poly([x-20,y-21,x-14,y-14,x-20,y-14],'#fff');
  if(o.pagoda)s+=pagodaF(x+46,y-24,{n:4,w:11,dw:1.6,lh:9,c:'#c9a86a',r:'#7a5a32'});return s},
 clock:(x,y)=>{let s=water(x+38,y-4,36,14)+sh(x,y,22,6)+rect(x-13,y-10,26,10,'#e6d8b8')+rect(x-8,y-62,16,52,'#efe3c8')+dark(x,y-62,8,52,.09);
  for(let i=0;i<3;i++)s+=path(`M${x-3},${y-16-i*12} v-5 a3,3 0 0 1 6,0 v5z`,'#8a6a45');
  return s+rect(x-10,y-64,20,3,'#d7c49c')+circ(x,y-52,5,'#fff','stroke="#8a6a45" stroke-width="1.2"')+path(`M${x-7},${y-64} A7,8 0 0 1 ${x+7},${y-64}Z`,'#d7c49c')+rect(x-.7,y-78,1.4,6,'#c9a23a')},
 arch:(x,y,o={})=>{const c=o.c||'#f3ece0',d=o.d||'#2f6fb3';let s=sh(x,y,52,8)+rect(x-42,y-36,84,36,c)+dark(x,y-36,42,36,.07)+crenel(x-42,x+44,y-36,c)
  +path(`M${x-11},${y} v-14 a11,12 0 1 1 22,0 v14z`,d)+path(`M${x-15},${y-14} a15,16 0 1 1 30,0`,'none','stroke="#d9a440" stroke-width="2"');
  [-30,24].forEach(k=>s+=rect(x+k,y-26,6,8,d));
  if(o.dome!==0)s+=rect(x+30,y-50,22,14,c)+path(`M${x+30},${y-50} A11,10 0 0 1 ${x+52},${y-50}Z`,d);return s},
 minaret:(x,y)=>{let s=sh(x,y,46,8)+rect(x-44,y-16,88,16,'#d08a5c')+dark(x,y-16,44,16,.08)+crenel(x-44,x+46,y-16,'#d08a5c')+rect(x-11,y-90,22,90,'#c97a4d')+dark(x,y-90,11,90,.12);
  for(let i=0;i<3;i++)s+=path(`M${x-4},${y-30-i*20} v-6 a4,4 0 0 1 8,0 v6z`,'#7a3f22');
  return s+rect(x-12,y-92,24,3,'#e9c07a')+rect(x-5,y-104,10,12,'#c97a4d')+path(`M${x-5},${y-104} A5,5 0 0 1 ${x+5},${y-104}Z`,'#3f8a5a')+line(`M${x},${y-109} v-10`,'#e0b23a',1.2)+circ(x,y-112,1.8,'#e0b23a')+circ(x,y-116,1.4,'#e0b23a')},
 panda:(x,y)=>{let s=TREE.bamboo(x+26,y-2,1.1,()=>.5)+TREE.bamboo(x-30,y-4,.9,()=>.3)+sh(x,y,18,5);const k='#26262b',e='stroke="#333" stroke-width=".6"';
  return s+ell(x,y-13,14,13,'#fff',e)+ell(x-10,y-4,6,4,k)+ell(x+10,y-4,6,4,k)+ell(x-12,y-16,4,7,k,'transform="rotate(20 '+(x-12)+' '+(y-16)+')"')+ell(x+12,y-16,4,7,k,'transform="rotate(-20 '+(x+12)+' '+(y-16)+')"')
   +circ(x,y-31,11,'#fff',e)+circ(x-8,y-40,4,k)+circ(x+8,y-40,4,k)+ell(x-4.5,y-32,3,4,k)+ell(x+4.5,y-32,3,4,k)+circ(x-4.5,y-33,1,'#fff')+circ(x+4.5,y-33,1,'#fff')+ell(x,y-27,2,1.4,k)}
};
const LMH={bigben:118,tower:150,skyline:118,minaret:122,pagoda:110,balloons:126,karst:96,mountain:88,dome:92,castle:76};

/* sahna: yo'l, maydonchalar, daraxtlar, binolar, ko'llar */
function scene(nodes,lms,o){const r=rng(o.seed||7),items=[],water_=[],boxes=[];let g='';
 const pts=nodes.map(([x,y])=>[x/100*W,y/100*H]),Q=[[pts[0][0],H+40],...pts,[pts[pts.length-1][0],-40]];
 let d=`M${f(Q[0][0])},${f(Q[0][1])}`;const S=[];
 for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],m=(a[1]+b[1])/2;d+=` C${f(a[0])},${f(m)} ${f(b[0])},${f(m)} ${f(b[0])},${f(b[1])}`;
  for(let t=0;t<=1;t+=.04){const u=1-t,X=(u*u*u+3*u*u*t)*a[0]+(3*u*t*t+t*t*t)*b[0],Y=u*u*u*a[1]+3*u*u*t*m+3*u*t*t*m+t*t*t*b[1];S.push([X,Y])}}
 const dRoad=(x,y)=>S.reduce((m,[a,b])=>Math.min(m,Math.hypot(a-x,b-y)),1e9);
 /* binolar — tugunning qarama-qarshi tomonida */
 pts.forEach(([x,y],i)=>{const L=lms[i];if(!L)return;const[t,op]=L,h=LMH[t]||84,lx=x<W/2?W*.76:W*.24,ly=Math.min(H-8,y+30),sc=Math.min(1,(ly-6)/h);
  items.push({y:ly,s:sc<1?`<g transform="translate(${f(lx)},${f(ly)}) scale(${f(sc)}) translate(${f(-lx)},${f(-ly)})">${LM[t](lx,ly,op||{})}</g>`:LM[t](lx,ly,op||{})});
  boxes.push([lx-64*sc,lx+64*sc,ly-h*sc-6,ly+16])});
 /* ko'llar */
 for(let k=0,tries=0;k<(o.ponds??2)&&tries<200;tries++){const x=30+r()*(W-60),y=60+r()*(H-120),rx=24+r()*14,ry=rx*.42;
  if(dRoad(x,y)<rx+22||boxes.some(([a,b,c,e])=>x+rx>a&&x-rx<b&&y+ry>c&&y-ry<e)||water_.some(w=>Math.hypot(w[0]-x,w[1]-y)<90))continue;
  water_.push([x,y,rx,ry]);k++}
 const inW=(x,y,p=8)=>water_.some(([a,b,rx,ry])=>((x-a)/(rx+p))**2+((y-b)/(ry+p))**2<1);
 const inB=(x,y)=>boxes.some(([a,b,c,e])=>x>a&&x<b&&y>c&&y<e);
 /* daraxtlar */
 const T=o.trees||['round','pine'];
 for(let gy=-10;gy<H+30;gy+=26)for(let gx=-6;gx<W+10;gx+=30){const x=gx+(r()-.5)*22+(gy/26%2?15:0),y=gy+(r()-.5)*18;
  if(r()>(o.dense??.8)||dRoad(x,y)<27||pts.some(([a,b])=>Math.hypot(a-x,b-y)<42)||inB(x,y)||inW(x,y))continue;
  const t=T[r()*T.length|0],s=.8+r()*.4;items.push({y,s:TREE[t](x,y,s,r)})}
 /* gullar, toshlar */
 const FL=o.flowers||['#fff','#ffd84a','#ff8fb0'];
 for(let k=0;k<70;k++){const x=r()*W,y=r()*H;if(dRoad(x,y)<20||inW(x,y)||inB(x,y))continue;
  g+=r()<.85?circ(x,y,1.6,FL[r()*FL.length|0])+circ(x,y,.6,'#e8a020'):ell(x,y,4,2.6,'#b9b6ab')+ell(x-1,y-1,2,1.2,'#fff','opacity=".4"')}
 /* yer, dog'lar */
 let bg=rect(0,0,W,H,o.g[0]);for(let k=0;k<14;k++)bg+=ell(r()*W,r()*H,40+r()*70,22+r()*40,o.g[1],'opacity=".55"');
 if(o.patch)bg+=o.patch(r);
 const road=line(d,'#000',34,'opacity=".07" transform="translate(0,4)"')+line(d,o.r?.[0]||'#d8c085',32)+line(d,o.r?.[1]||'#f3e2a6',25);
 const pads=pts.map(([x,y])=>ell(x,y+5,27,14,'#000','opacity=".1"')+ell(x,y+2,27,14,'#e4e2d8')+ell(x,y,27,14,'#fbfaf5')).join('');
 items.sort((a,b)=>a.y-b.y);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${bg}${water_.map(([x,y,rx,ry])=>water(x,y,rx,ry)).join('')}${o.under?o.under(r,dRoad,inB):''}${g}${road}${pads}${items.map(i=>i.s).join('')}</svg>`}
const url=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
try{
 if(!COURSE.img.map){H=1500;COURSE.img.map=url(scene(CITIES.map(c=>[c.x,c.y]),CITIES.map(c=>A.lm[c.id]),{...A,seed:11}))}
 /* markaziy shahar tumanlari xaritasi — shahar ko'rinishi: uylar va ko'chalar */
 if(!COURSE.img.hub&&A.hub&&typeof MNODE!=='undefined'&&(window.A1MSK||[]).length){H=1260;const h=A.hub,roofs=h.roofs||['#d9654b','#e08a3c','#5f8fc4','#c0504d'];
  COURSE.img.hub=url(scene(MNODE,h.lm,{...A,...h,seed:5,ponds:h.ponds||0,dense:.35,
   under:(r,dRoad,inB)=>{let s='';if(h.river)s+=line(`M-20,${H*.5} C${W*.3},${H*.42} ${W*.6},${H*.62} ${W+20},${H*.52}`,'#3b9fd6',46)+line(`M-20,${H*.5} C${W*.3},${H*.42} ${W*.6},${H*.62} ${W+20},${H*.52}`,'#5bbbe8',38);
    for(let x=24;x<W;x+=66)s+=line(`M${x},0 V${H}`,'#e9e4d6',9);for(let y=40;y<H;y+=72)s+=line(`M0,${y} H${W}`,'#e9e4d6',9);
    for(let y=48;y<H-10;y+=24)for(let x=0;x<W;x+=22){if(r()<.5)continue;const hx=x+r()*6,hy=y+r()*6;
     if(dRoad(hx+7,hy)<30||inB(hx+7,hy)||inB(hx,hy-14)||inB(hx+15,hy-14)||((x-24)%66+66)%66<12||((y-40)%72+72)%72<14||(h.river&&Math.abs(hy-(H*.5+(hx/W)*H*.04+Math.sin(hx/W*Math.PI)*H*.03))<34))continue;
     const c=roofs[r()*roofs.length|0];s+=rect(hx,hy-8,15,10,'#f4ecdc')+dark(hx+8,hy-8,7,10,.08)+poly([hx-1.5,hy-8,hx+7.5,hy-15,hx+16.5,hy-8],c)+rect(hx+5,hy-4,4,6,'#8a6a45')}
    return s}}))}
}catch(e){console.warn('mapart:',e)}
})();
