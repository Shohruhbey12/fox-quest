/* Fox Quest qo'shimchalari:
   1) Telegram Mini App (tema rangi, Orqaga tugmasi, ism va rasm, ulashish, tebranish)
   2) CloudStorage — progress Telegram bulutida (telefon almashsa ham saqlanadi)
   3) Tangalar va do'kon: seriya muzlatgichi, yuraklar
   4) Xatolar ustida ishlash
   5) Talaffuz o'yini (mikrofon)
   6) Haftalik reyting, do'st taklif qilish, kunlik eslatma (bot server bilan — server/ papkasi) */
(()=>{
const CFG=window.FQ_CFG||{},W=window.Telegram&&Telegram.WebApp,TG=!!(W&&W.initData);
const U=TG&&W.initDataUnsafe&&W.initDataUnsafe.user||null;
const ver=v=>{try{return TG&&W.isVersionAtLeast(v)}catch(e){return false}};
const FQ=window.FQ={tg:TG};
const shOn=()=>$('#sh').classList.contains('on');
const hap=t=>{try{if(ver('6.1'))t==='tap'?W.HapticFeedback.impactOccurred('light'):W.HapticFeedback.notificationOccurred(t)}catch(e){}};

/* ---------- uslublar ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.task.mis{background:#fff1e6;border-color:#ffd9bd;box-shadow:0 3px 0 #ffd9bd}.task.mis small{color:#d9621a}.task.mis svg{color:#d9621a}
.task.shp{background:#fff8de;border-color:#f6e3a3;box-shadow:0 3px 0 #f6e3a3}.task.shp small{color:#a86b00}.task.shp svg{color:#a86b00}
.task .e.big{font-size:30px}
.shopi{display:flex;align-items:center;gap:12px;background:#fff;border:2px solid var(--line);border-radius:18px;padding:12px;margin-bottom:10px}
.shopi .e{font-size:32px;flex:none}.shopi .tx{flex:1}.shopi b{display:block}.shopi small{color:var(--mute);font-size:13px;line-height:1.3;display:block}
.shopi .btn{width:auto;min-width:86px;padding:10px 12px;font-size:15px;flex:none}.shopi .btn:disabled{opacity:.45}
.coinb{display:inline-flex;align-items:center;gap:6px;background:#fff4d6;color:#a86b00;border-radius:14px;padding:6px 14px;font-weight:900;font-size:18px}
.mq{text-align:center;margin:8px 0 18px}.mq .w{font-size:36px;font-weight:900;line-height:1.2}.mq .em{font-size:56px}.mq .rom{display:block;color:var(--mute);font-weight:700}
.mq .spk{margin:8px auto 0}
.mopts{display:grid;gap:10px}
.sayc{background:#fff;border:2px solid #dde8d8;border-radius:26px;padding:20px 16px;text-align:center;box-shadow:0 4px 0 #e3ece0}
.sayc .em{font-size:60px;line-height:1.1}.sayc .w{font-size:34px;font-weight:900;margin-top:6px}.sayc .rom{display:block;color:var(--mute);font-weight:700}.sayc .u{color:var(--mute);font-weight:800;margin-top:4px}
.saymic{display:flex;justify-content:center;gap:18px;align-items:center;margin:22px 0 8px}
.saymic button{width:82px;height:82px;border-radius:50%;display:grid;place-items:center;font-size:34px;background:linear-gradient(#6fd67a,#22a234);box-shadow:0 5px 0 #14801f;color:#fff}
.saymic button.pl{width:62px;height:62px;font-size:26px;background:linear-gradient(#6db7ff,#2f6fea);box-shadow:0 4px 0 #1f4fb8}
.saymic button.on{animation:pulse 1s infinite}@keyframes pulse{50%{transform:scale(1.08)}}
.sayr{min-height:52px;text-align:center;font-weight:800}.sayr.ok{color:var(--g2)}.sayr.bad{color:var(--red)}
.selfb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}
.lbt{display:flex;gap:8px;margin-bottom:10px}.lbt button{flex:1;padding:9px;border-radius:14px;background:#f0f2ec;font-weight:900;color:var(--mute)}.lbt button.on{background:var(--g1);color:#fff}
.lbr{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid var(--line);border-radius:16px;padding:8px 12px;margin-bottom:8px}
.lbr .n{width:26px;font-weight:900;color:var(--mute);text-align:center}.lbr .a{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:900;background:linear-gradient(135deg,#ffb347,#f2711c) center/cover;flex:none}
.lbr .tx{flex:1;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lbr .x{font-weight:900;color:#a86b00}.lbr.me{border-color:var(--g1);background:var(--gl)}
.lbe{color:var(--mute);font-weight:700;text-align:center;padding:10px 6px;line-height:1.4}
.heat i.fz,.hm i.fz{background:#9fd3ff!important}
</style>`);

/* ---------- 1. Telegram ---------- */
function inviteLink(){const r=U?'ref_'+U.id:'';return CFG.app?`https://t.me/${CFG.bot}/${CFG.app}${r?'?startapp='+r:''}`:`https://t.me/${CFG.bot}${r?'?start='+r:''}`}
FQ.invite=inviteLink;
FQ.tgShare=t=>{const u='https://t.me/share/url?url='+encodeURIComponent(inviteLink())+'&text='+encodeURIComponent(t);try{W.openTelegramLink(u)}catch(e){window.open(u,'_blank','noopener')}};
FQ.onNav=()=>{if(!ver('6.1'))return;try{(shOn()||stack.length>1)?W.BackButton.show():W.BackButton.hide()}catch(e){}};
if(TG){
 document.documentElement.classList.add('in-tg');
 try{W.ready();W.expand()}catch(e){}
 try{if(ver('6.1')){W.setHeaderColor('#fbfaf4');W.setBackgroundColor('#fbfaf4')}if(ver('7.10'))W.setBottomBarColor('#fbfaf4')}catch(e){}
 try{if(ver('7.7'))W.disableVerticalSwipes()}catch(e){}
 try{if(ver('6.1'))W.BackButton.onClick(()=>{if(shOn())closeSheet();else if(stack.length>1)back()})}catch(e){}
 /* ism Telegram'dan */
 if(U&&!S.name&&U.first_name){S.name=U.first_name.slice(0,20);save();if(cur==='splash')$('#nameIn').value=S.name}
 FQ.onNav();
}
/* avatar: Telegram rasmi (S.ava.e==='tg' yoki avatar hali tanlanmagan bo'lsa) */
const PH=U&&U.photo_url;FQ.photo=PH||'';
const _setAva=setAva;
setAva=function(el){_setAva(el);const a=S.ava||{};if(PH&&(a.e==='tg'||!S.ava)){el.textContent='';el.style.background=`#ddd url("${PH}") center/cover`}};
$('#fAva').addEventListener('click',()=>{const g=$('#avG');if(!PH||!g)return;g.insertAdjacentHTML('afterbegin',`<button class="${!S.ava||S.ava.e==='tg'?'on':''}" data-e="tg" style="background:url('${PH}') center/cover" aria-label="Telegram rasmi"></button>`)});

/* ---------- 2. CloudStorage ---------- */
const CS=ver('6.9')&&W.CloudStorage?W.CloudStorage:null;
const CK=KEY.replace(/[^A-Za-z0-9_-]/g,'_'),CHUNK=4000;
const csGet=k=>new Promise(r=>{try{CS.getItems(k,(e,v)=>r(e?null:v))}catch(e){r(null)}});
const csSet=(k,v)=>new Promise(r=>{try{CS.setItem(k,v,e=>r(!e))}catch(e){r(false)}});
const weight=d=>d?(d.xp||0)+Object.keys(d.done||{}).length*5+Object.keys(d.seen||{}).length:0;
let csT=null,csBusy=false;
async function cloudSave(){if(!CS||csBusy)return;csBusy=true;try{const s=JSON.stringify(S),n=Math.ceil(s.length/CHUNK);
 for(let i=0;i<n;i+=1)await csSet(CK+'_'+i,s.slice(i*CHUNK,(i+1)*CHUNK));await csSet(CK+'_n',String(n));
 try{await csSet('fq_course',COURSE.id)}catch(e){}}finally{csBusy=false}}
async function cloudLoad(){if(!CS)return;
 const m=await csGet([CK+'_n','fq_course']);if(!m)return;
 /* yangi qurilma: oxirgi tanlangan kurs bulutdan */
 if(m.fq_course&&m.fq_course!==COURSE.id&&!localStorage.getItem('fq-course')&&!S.onb&&COURSES[m.fq_course]&&COURSES[m.fq_course].ready){localStorage.setItem('fq-course',m.fq_course);return location.reload()}
 const n=+m[CK+'_n']||0;if(!n)return weight(S)?cloudSave():0;
 const ks=[...Array(n)].map((_,i)=>CK+'_'+i),v=await csGet(ks);if(!v)return;let d;try{d=JSON.parse(ks.map(k=>v[k]||'').join(''))}catch(e){return}
 const wc=weight(d),wl=weight(S);
 if(wc>wl){localStorage.setItem(KEY,JSON.stringify(d));location.reload()}else if(wl>wc)cloudSave()}
cloudLoad();

/* ---------- 6. server bilan sinxron (reyting, eslatma) ---------- */
const API=(CFG.api||'').replace(/\/$/,''),SRV=!!(TG&&API);
const monday=(d=new Date())=>{const x=new Date(d);x.setDate(x.getDate()-((x.getDay()+6)%7));return today(x)};
const weekXP=()=>{const m=new Date(monday()+'T12:00');let s=0;for(let i=0;i<7;i++){const d=new Date(m);d.setDate(m.getDate()+i);s+=S.days[today(d)]||0}return s};
async function api(path,body={}){const r=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({initData:W.initData,...body})});if(!r.ok)throw new Error(r.status);return r.json()}
let apT=null;
function apiSync(){if(!SRV)return;api('/api/sync',{course:COURSE.id,name:S.name,xp:S.xp,wk:weekXP(),wkId:monday(),streak:streak(),lessons:doneCount(),last:Object.keys(S.days).sort().pop()||'',today:today(),notify:S.notify!==false,ref:W.initDataUnsafe.start_param||''}).catch(()=>{})}
FQ.onSave=()=>{if(CS){clearTimeout(csT);csT=setTimeout(cloudSave,1500)}if(SRV){clearTimeout(apT);apT=setTimeout(apiSync,4000)}};
if(SRV)setTimeout(apiSync,1500);

/* ---------- 3. tangalar, muzlatgich, do'kon ---------- */
if(S.coins==null){S.coins=Math.min(S.xp||0,200);save()}
S.frz=S.frz||{};
/* kecha (va undan oldin) dars qilinmagan bo'lsa — muzlatgich seriyani saqlab qoladi */
(function autoFreeze(){if(!(S.freeze>0))return;const d=new Date();d.setDate(d.getDate()-1);const miss=[];
 while(!actDay(today(d))&&miss.length<=S.freeze){miss.push(today(d));d.setDate(d.getDate()-1)}
 if(!miss.length||miss.length>S.freeze||!actDay(today(d)))return;
 miss.forEach(k=>S.frz[k]=1);S.freeze-=miss.length;save();setTimeout(()=>toast(`🧊 Muzlatgich ishladi — ${miss.length} kunlik tanaffus seriyani uzmadi!`),900)})();
const FRZ_P=100,HRT_P=50,FRZ_MAX=2;
function shop(){const c=S.coins||0,f=S.freeze||0,h=S.hearts;
 sheet(`<h3 class="h3" style="text-align:center">Do‘kon</h3><p style="text-align:center;margin:4px 0 6px"><span class="coinb">🪙 ${c}</span></p><p class="gintro">Har bir olingan XP uchun 1 tanga beriladi.</p>
 <div class="shopi"><span class="e">🧊</span><span class="tx"><b>Seriya muzlatgichi</b><small>Bir kun dars qilmasangiz ham seriyangiz uzilmaydi. Sizda: ${f}/${FRZ_MAX}</small></span><button class="btn" data-buy="frz" ${f>=FRZ_MAX||c<FRZ_P?'disabled':''}>${FRZ_P} 🪙</button></div>
 <div class="shopi"><span class="e">❤️</span><span class="tx"><b>Yuraklarni to‘ldirish</b><small>Yuraklar 5 taga to‘ladi. Hozir: ${h}/5</small></span><button class="btn" data-buy="hrt" ${h>=5||c<HRT_P?'disabled':''}>${HRT_P} 🪙</button></div>
 <button class="btn sec" id="shX" style="margin-top:6px">Yopish</button>`);
 $('#shX').onclick=closeSheet;
 $$('#shp [data-buy]').forEach(b=>b.onclick=()=>{const k=b.dataset.buy;
  if(k==='frz'){S.coins-=FRZ_P;S.freeze=(S.freeze||0)+1;toast('🧊 Muzlatgich olindi!')}else{S.coins-=HRT_P;S.hearts=5;toast('❤️ Yuraklar to‘ldi!')}
  hap('success');save();shop();if(cur==='home')R.home()})}
FQ.shop=shop;

/* ---------- 4. xatolar ustida ishlash ---------- */
const okW=w=>w&&w.ru&&w.uz&&!/[_*]/.test(w.ru);
const misList=()=>Object.entries(S.mis||{}).map(([ru,m])=>({ru,...m}));
FQ.mis=(w,ok)=>{hap(ok?'success':'error');if(!okW(w))return;S.mis=S.mis||{};
 if(ok){const m=S.mis[w.ru];if(m&&MS.on&&--m.n<=0)delete S.mis[w.ru];return}
 const m=S.mis[w.ru]||{uz:w.uz,em:w.em||'',n:0};m.n=Math.min(3,m.n+1);m.t=today();S.mis[w.ru]=m;
 const L=misList();if(L.length>150){L.sort((a,b)=>a.t<b.t?-1:1).slice(0,L.length-150).forEach(x=>delete S.mis[x.ru])}};
document.querySelector('#app .toast').insertAdjacentHTML('beforebegin',`
<section class="scr" id="s-mis" aria-label="Xatolar ustida ishlash">
 <div class="rtop"><button class="ib" data-back aria-label="Orqaga">${ic('back')}</button><h2>Xatolar ustida ishlash</h2><span class="pill" id="msN">0/0</span></div>
 <div class="body"><div class="mq" id="msQ"></div><div class="mopts" id="msO"></div><div class="fb" id="msFb"></div></div>
</section>
<section class="scr" id="s-say" aria-label="Talaffuz">
 <div class="rtop"><button class="ib" data-back aria-label="Orqaga">${ic('back')}</button><h2>Talaffuz</h2><span class="pill" id="syN">1/10</span><span class="pill" id="syS">0</span></div>
 <div class="body"><p class="gintro" id="syI"></p><div class="sayc" id="syC"></div>
  <div class="saymic"><button class="pl" id="syP" aria-label="Eshitish">🔊</button><button id="syM" aria-label="Gapirish">🎤</button></div>
  <div class="sayr" id="syR"></div><div class="selfb" id="syF"></div>
  <button class="btn sec" id="sySk" style="margin-top:14px">O‘tkazib yuborish</button></div>
</section>`);
const MS={on:false};
R.mis=()=>{const L=misList().filter(x=>!/[_*]/.test(x.ru));MS.q=shuffle(L).sort((a,b)=>b.n-a.n).slice(0,10);MS.i=0;MS.ok=0;MS.on=true;msQ()};
leaveHooks.mis=()=>{MS.on=false;stopSay()};
function msQ(){if(MS.i>=MS.q.length)return msEnd();const w=MS.q[MS.i],rev=MS.i%2===1;$('#msN').textContent=(MS.i+1)+'/'+MS.q.length;$('#msFb').className='fb';
 const pool=uniq(shuffle(ALLW.filter(x=>okW(x)&&x.uz!==w.uz&&x.ru!==w.ru)),x=>x.uz).slice(0,3),o=shuffle([w,...pool]);
 $('#msQ').innerHTML=rev?`<div class="em">${w.em||'💬'}</div><div class="w">“${esc(cap(w.uz))}”</div><small style="color:var(--mute);font-weight:800">${COURSE.t.adj} tarjimasini tanlang</small>`
  :`<div class="em">${w.em||'💬'}</div><div class="w"${COURSE.dir==='rtl'?' dir="rtl"':''}>${esc(cap(w.ru))}</div>${romQ(w.ru)}<button class="spk" id="msP" aria-label="Eshitish">${ic('spk')}</button>`;
 if(!rev){$('#msP').onclick=()=>say(w.ru);setTimeout(()=>say(w.ru),250)}
 $('#msO').innerHTML=o.map((x,i)=>`<button class="opt" data-i="${i}"${rev&&COURSE.dir==='rtl'?' dir="rtl"':''}><span class="ck">${ic('check')}</span>${esc(cap(rev?x.ru:x.uz))}</button>`).join('');
 $$('#msO .opt').forEach(b=>b.onclick=()=>{if(MS.lock)return;MS.lock=true;const x=o[+b.dataset.i],ok=x.ru===w.ru;
  $$('#msO .opt').forEach((y,i)=>{y.disabled=true;if(o[i].ru===w.ru)y.classList.add('ok');else if(y===b){y.classList.add('bad');y.querySelector('.ck').innerHTML=ic('x')}});
  if(rev||ok)say(w.ru);if(ok)MS.ok++;else if(!w.again)MS.q.push({...w,again:true});
  FQ.mis({ru:w.ru,uz:w.uz,em:w.em},ok);save();
  const fb=$('#msFb');fb.className='fb '+(ok?'ok':'bad');fb.innerHTML=ok?ui('ok')+'To‘g‘ri!':`${ui('no')}Noto‘g‘ri<small>${esc(w.ru)} — ${esc(w.uz)}</small>`;
  setTimeout(()=>{MS.lock=false;MS.i++;if(cur==='mis')msQ()},ok?800:1700)})}
function msEnd(){MS.on=false;const n=MS.q.filter(x=>!x.again).length,xp=Math.min(15,MS.ok);if(xp)addXP(xp);else save();const left=misList().length;confetti();
 sheet(`<div class="res"><div class="em">${ui(MS.ok>=n?'fox_star':'fox_thumb')}</div><h3>Takrorlash tugadi!</h3><p>${MS.ok} ta to‘g‘ri javob${xp?' · +'+xp+' XP':''}<br>${left?`Ro‘yxatda yana ${left} ta so‘z qoldi`:'Barcha xatolar tuzatildi! 🎉'}</p>${left?'<button class="btn" id="rb">Yana takrorlash</button>':''}<button class="btn sec" id="rb2" style="margin-top:12px">Bosh sahifa</button></div>`);
 if(left)$('#rb').onclick=()=>{closeSheet();R.mis()};$('#rb2').onclick=()=>{closeSheet();go('home',{reset:true})}}

/* ---------- 5. talaffuz o'yini ---------- */
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
const nrm=t=>bare(t).replace(/ё/g,'е').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[\s'’-]/g,'');
const sim=(a,b)=>{a=nrm(a);b=nrm(b);return a&&b?1-lev(a,b)/Math.max(a.length,b.length):0};
const SY={},SAYN=10;let syRec=null;
GAMES.push(['say','🎤','Talaffuz','So‘zni ovoz chiqarib ayting — ilova tekshiradi']);
const hgs=$('#hGameS');if(hgs)hgs.textContent=GAMES.length+' ta so‘z o‘yini · +XP';
R.say=()=>{syStop();const p=rainPool().filter(w=>w.ru.length<=24);Object.assign(SY,{q:shuffle(p).slice(0,SAYN),i:0,sc:0,tries:0});
 $('#syI').textContent=SR?'So‘zni eshiting, so‘ng 🎤 ni bosib ayting':'Brauzer ovozni tanimaydi: eshiting, ovoz chiqarib takrorlang va o‘zingizni baholang';syQ()};
leaveHooks.say=()=>{syStop();stopSay()};
function syStop(){if(syRec){try{syRec.abort()}catch(e){}syRec=null}$('#syM').classList.remove('on')}
function syQ(){if(SY.i>=SY.q.length)return gameEnd('say',SY.sc,`${SY.sc}/${SY.q.length} so‘z to‘g‘ri aytildi`);
 const w=SY.q[SY.i];SY.tries=0;$('#syN').textContent=(SY.i+1)+'/'+SY.q.length;$('#syS').textContent=SY.sc;
 $('#syC').innerHTML=`<div class="em">${w.em||'🗣️'}</div><div class="w"${COURSE.dir==='rtl'?' dir="rtl"':''} lang="${COURSE.bcp47}">${esc(w.ru)}</div>${romQ(w.ru)}<div class="u">${esc(w.uz)}</div>`;
 $('#syR').className='sayr';$('#syR').textContent='';$('#sySk').textContent='O‘tkazib yuborish';
 $('#syF').innerHTML=SR?'':`<button class="btn sec" id="syNo">↻ Yana eshitish</button><button class="btn" id="syYes">✓ To‘g‘ri aytdim</button>`;
 if(!SR){$('#syNo').onclick=()=>say(w.ru,.7);$('#syYes').onclick=()=>syRes(true)}
 $('#syM').style.display=SR?'':'none';setTimeout(()=>say(w.ru,.8),300)}
function syRes(ok,heard){const w=SY.q[SY.i],r=$('#syR');syStop();
 if(ok){SY.sc++;$('#syS').textContent=SY.sc;r.className='sayr ok';r.textContent='Zo‘r! To‘g‘ri aytdingiz 🎉'+(heard?' — “'+heard+'”':'');hap('success');setTimeout(()=>{SY.i++;if(cur==='say')syQ()},1100);return}
 SY.tries++;hap('error');r.className='sayr bad';r.textContent=(heard?'Eshitildi: “'+heard+'”. ':'')+(SY.tries>=3?'Keyingi so‘zga o‘tamiz':'Yana urinib ko‘ring');
 if(SY.tries>=3)setTimeout(()=>{SY.i++;if(cur==='say')syQ()},1400);else setTimeout(()=>say(w.ru,.7),500)}
$('#syP').onclick=()=>say(SY.q[SY.i].ru,.75);
$('#sySk').onclick=()=>{syStop();SY.i++;syQ()};
$('#syM').onclick=()=>{if(!SR)return;if(syRec)return syStop();stopSay();const w=SY.q[SY.i];
 const r=syRec=new SR();r.lang=COURSE.bcp47;r.interimResults=false;r.maxAlternatives=5;$('#syM').classList.add('on');$('#syR').className='sayr';$('#syR').textContent='Tinglayapman...';
 r.onresult=e=>{const alts=[...e.results[0]].map(a=>a.transcript),best=alts.reduce((m,a)=>Math.max(m,sim(a,w.ru)),0);syRec=null;syRes(best>=.72,alts[0])};
 r.onerror=e=>{syStop();$('#syR').className='sayr bad';$('#syR').textContent=e.error==='not-allowed'?'Mikrofonga ruxsat berilmadi':'Ovoz eshitilmadi, qayta bosing'};
 r.onend=()=>{if(syRec===r){syStop();if(!$('#syR').textContent||$('#syR').textContent==='Tinglayapman...'){$('#syR').textContent='Hech narsa eshitilmadi, qayta bosing'}}};
 try{r.start()}catch(e){syStop()}};

/* ---------- bosh sahifa: xatolar va do'kon tugmalari ---------- */
$('#hGame').insertAdjacentHTML('afterend',`<button class="task mis" id="hMis" data-go="mis" hidden><span class="e big">🔁</span><span class="tx"><b>Xatolar ustida ishlash</b><small id="hMisS"></small></span>${ic('chev')}</button>
<button class="task shp" id="hShop"><span class="e big">🪙</span><span class="tx"><b>Do‘kon</b><small id="hShopS"></small></span>${ic('chev')}</button>`);
$('#hShop').onclick=shop;
const _home=R.home;R.home=()=>{_home();const n=misList().length;$('#hMis').hidden=!n;$('#hMisS').textContent=n+' ta so‘z · takrorlab +XP oling';
 $('#hShopS').textContent=`${S.coins||0} tanga · 🧊 muzlatgich ${S.freeze||0}/${FRZ_MAX}`};
if(cur==='home')R.home();

/* ---------- reyting va do'st taklif qilish (Natijalar sahifasi) ---------- */
$('#pWeek').insertAdjacentHTML('afterend',`<div class="hrow" style="margin-top:18px"><h3 class="h3">🏆 Haftalik reyting</h3><span class="pill" id="lbW">0 XP</span></div>
<div class="lbt" id="lbT"><button class="on" data-t="friends">Do‘stlar</button><button data-t="all">Hammasi</button></div><div id="lbL"></div>
<button class="btn sec" id="lbInv" style="margin:6px 0 4px">👋 Do‘stni taklif qilish</button>`);
let lbTab='friends';
$('#lbT').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;lbTab=b.dataset.t;$$('#lbT button').forEach(x=>x.classList.toggle('on',x===b));lbLoad()};
$('#lbInv').onclick=()=>{const t=`🦊 Men Fox Quest'da ${COURSE.t.fromLang} o‘rganyapman! Qo‘shil, haftalik reytingda bellashamiz:`;
 if(TG)return FQ.tgShare(t);const u=inviteLink();if(navigator.share)navigator.share({text:t,url:u}).catch(()=>{});else navigator.clipboard.writeText(t+' '+u).then(()=>toast('Havola nusxalandi 📋'),()=>{})};
const avaH=(u)=>u.photo?`<span class="a" style="background-image:url('${esc(u.photo)}')"></span>`:`<span class="a">${esc((u.name||'?')[0].toUpperCase())}</span>`;
async function lbLoad(){const L=$('#lbL');$('#lbW').textContent=weekXP()+' XP';
 if(!SRV){L.innerHTML=`<div class="lbr me"><span class="n">1</span>${avaH({name:S.name||'Siz',photo:PH})}<span class="tx">${esc(S.name||'Siz')}</span><span class="x">${weekXP()} XP</span></div><p class="lbe">${TG?'Reyting bot server ulanganda ishlaydi.':'Reyting Telegram ichida ishlaydi.'} Do‘stlaringizni taklif qiling!</p>`;return}
 L.innerHTML='<p class="lbe">Yuklanmoqda...</p>';
 try{const d=await api('/api/top',{tab:lbTab,wkId:monday()});
  L.innerHTML=d.rows.length?d.rows.map(r=>`<div class="lbr ${r.me?'me':''}"><span class="n">${r.rank<=3?['🥇','🥈','🥉'][r.rank-1]:r.rank}</span>${avaH(r)}<span class="tx">${esc(r.name)}</span><span class="x">${r.wk} XP</span></div>`).join('')+(d.me&&!d.rows.some(r=>r.me)?`<div class="lbr me"><span class="n">${d.me.rank}</span>${avaH(d.me)}<span class="tx">${esc(d.me.name)}</span><span class="x">${d.me.wk} XP</span></div>`:'')
   +(lbTab==='friends'&&d.rows.length<2?'<p class="lbe">Hali do‘stlaringiz yo‘q — taklif havolasini yuboring!</p>':'')
   :'<p class="lbe">Bu hafta hali hech kim XP olmagan</p>'}
 catch(e){L.innerHTML='<p class="lbe">Reytingni yuklab bo‘lmadi. Internetni tekshiring.</p>'}}
const _prog=R.prog;R.prog=()=>{_prog();lbLoad()};

/* ---------- profil: kunlik eslatma (bot orqali) ---------- */
if(SRV){$('#fSlow').closest('label').insertAdjacentHTML('afterend',`<label for="fRem"><b>Kunlik eslatma (Telegram)</b><input type="checkbox" class="tg" id="fRem"></label>`);
 $('#fRem').onchange=e=>{const on=e.target.checked;const done=()=>{S.notify=on;save();apiSync();toast(on?'🔔 Har kuni kechqurun eslatamiz':'Eslatmalar o‘chirildi')};
  if(on&&ver('6.9'))W.requestWriteAccess(ok=>{if(!ok){e.target.checked=false;return toast('Bot sizga yozishi uchun ruxsat kerak')}done()});else done()};
 const _prof=R.prof;R.prof=()=>{_prof();$('#fRem').checked=S.notify!==false}}
/* faollik xaritasida muzlatilgan kunlar ko'k */
const _prof2=R.prof;R.prof=()=>{_prof2();const fz=S.frz||{};$$('#fHeat i').forEach(i=>{const m=(i.title||'').split(':')[0];for(const k in fz)if(pDate(k)===m)i.classList.add('fz')})};
if(cur==='prof')R.prof();if(cur==='prog')R.prog();
})();
