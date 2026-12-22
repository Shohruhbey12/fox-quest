/* A2–C2 qo'shimcha darslari (x-fayllar) uchun yordamchi.
   LVADD — rus kursidagi bilan bir xil: har bosqichga yangi darslar va oraliq takrorlash qo'shadi.
   LVMIX({shahar:[[6 ta yangi dars], ...har bosqich]}) — yangi darslar + bosqichning asosiy
   darslari asosida 8 ta mashq (3 yozish, 3 tinglab yozish, 2 tinglab tushunish) = 14 ta. */
window.LVADD=window.LVADD||function(A){for(const c in A)(A[c]||[]).forEach((ls,k)=>{const d=window.LVX&&LVX[c]&&LVX[c][k];if(!d)return;const nm=new Set(d.L.map(x=>x.split('|')[0]));ls=ls.map(x=>{let t=x.split('|')[0],n=2;if(!nm.has(t))return nm.add(t),x;while(nm.has(t+' '+n))n++;nm.add(t+' '+n);return t+' '+n+x.slice(t.length)});const i=d.L.findIndex(x=>x.startsWith('@R'));d.L.splice(i<0?d.L.length:i,0,...ls.slice(0,7),'@R|Oraliq takrorlash',...ls.slice(7))})};
window.LVMIX=window.LVMIX||function(A){const B={};
 for(const c in A)B[c]=(A[c]||[]).map((ls,k)=>{const d=window.LVX&&LVX[c]&&LVX[c][k];if(!d)return ls;
  const base=d.L.filter(x=>x[0]!=='@').map(x=>x.split('|')),dr=[];
  base.slice(0,3).forEach(p=>p[1]&&dr.push(p[0]+' — yozish|'+p[1]+'||||spell'));
  base.slice(3,6).forEach(p=>p[1]&&dr.push(p[0]+' — tinglab yozish|'+p[1]+'||||dict'));
  const sn=base.map(p=>(p[2]||'').split(';').filter(Boolean).map(s=>s.split('=').slice(0,2).join('=').replace(/\*/g,'')));
  [[0,1,2],[3,4,5]].forEach((g,j)=>{const s=g.flatMap(i=>sn[i]||[]);if(s.length)dr.push((j?'Matnni tinglash 2':'Matnni tinglash')+'||'+s.slice(0,6).join(';')+'|||listen')});
  [[0,1],[2,3],[4,5]].forEach((g,j)=>{const w=[...new Map(g.flatMap(i=>base[i]&&base[i][1]?base[i][1].split(';').filter(Boolean):[]).map(x=>[x.split('=')[0].trim(),x])).values()],s=g.flatMap(i=>base[i]&&base[i][2]?base[i][2].split(';').filter(Boolean):[]);
   if(w.length)dr.push('Aralash takrorlash '+(j+1)+'|'+w.join(';')+'|'+s.slice(0,4).join(';'))});
  return [...ls.slice(0,6),...dr]});
 LVADD(B)};
/* A1ADD([[tuman 1 darslari], [tuman 2], ...]) — A1 tumanlariga (A1MSK) yangi darslar qo'shadi:
   tumanning oddiy darslaridan keyin (mashq/takrorlash/testdan oldin) va ulardan 3 ta mashq:
   yangi so'zlarni yozish, tinglab yozish, yangi gaplarni tinglash. */
window.A1ADD=window.A1ADD||function(A){(A||[]).forEach((ls,k)=>{const d=window.A1MSK&&A1MSK[k];if(!d||!ls||!ls.length)return;
 const nm=new Set(d.L.map(x=>x.split('|')[0]));ls=ls.filter(x=>{const t=x.split('|')[0];if(nm.has(t))return false;nm.add(t);return true});
 const P=ls.map(x=>x.split('|')),wd=g=>g.flatMap(i=>P[i]&&P[i][1]?P[i][1].split(';').filter(Boolean):[]).slice(0,6).join(';'),dr=[];
 const w1=wd([0,1]),w2=wd([2,3,4]),sn=P.flatMap(p=>(p[2]||'').split(';').filter(Boolean).map(s=>s.split('=').slice(0,2).join('=').replace(/\*/g,''))).filter((s,i)=>i%2===0).slice(0,6);
 if(w1)dr.push('Yangi so‘zlarni yozish|'+w1+'||||spell');
 if(w2&&ls.length>5)dr.push('Yangi so‘zlarni tinglab yozish|'+w2+'||||dict');
 if(sn.length)dr.push('Yangi gaplarni tinglash||'+sn.join(';')+'|||listen');
 let i=d.L.findIndex(x=>(x[0]==='@'&&!x.startsWith('@A'))||['spell','dict','abc','listen'].includes(x.split('|')[5]));if(i<0)i=d.L.length;
 d.L.splice(i,0,...ls,...dr.filter(x=>!nm.has(x.split('|')[0])))})};
