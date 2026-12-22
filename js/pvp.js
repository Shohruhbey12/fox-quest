/* ============================================================
   FOX QUEST — ⚔️ PvP JANG
   - Raqib qidirish: shu kursni o'rganayotgan boshqa o'yinchi bilan jonli jang.
     15 soniyada raqib topilmasa — 🤖 Tulki-bot bilan o'ynaladi.
   - Do'stni chaqirish: havola (t.me/<bot>/<app>?startapp=pvp_KOD) yuboriladi,
     do'st ochishi bilan ikkalangiz jang qilasiz.
   Ikkala o'yinchi bir xil 10 ta savolga bir vaqtda javob beradi:
   to'g‘ri javob 100 ball + tezlik uchun 50 gacha bonus. Server: worker/ (Cloudflare).
   Server ulanmagan bo'lsa (config.js da api bo'sh) — faqat bot bilan.
   ============================================================ */
(function(){
const CFG=window.FQ_CFG||{},W=window.Telegram&&Telegram.WebApp,TG=!!(W&&W.initData);
/* mahalliy sinov: localStorage 'fq-dev' = {"api":"http://127.0.0.1:8787","id":1,"name":"Ali"} (faqat DEV=1 serverda ishlaydi) */
let DEV=null;try{DEV=JSON.parse(localStorage.getItem('fq-dev')||'null')}catch(e){}
const API=((DEV&&DEV.api)||CFG.api||'').replace(/\/$/,'');
const INIT=TG?W.initData:DEV&&DEV.id?`dev:${DEV.id|0}:${String(DEV.name||'Dev').replace(/:/g,'')}`:'';
const LIVE=!!(API&&INIT);
const QN=10,QT=10,WAIT=15;
const hap=t=>{try{W.HapticFeedback.notificationOccurred(t)}catch(e){}};
const ava=(n,p)=>p?`<span class="pva" style="background-image:url('${esc(p)}')"></span>`:`<span class="pva">${esc((n||'?').trim().charAt(0).toUpperCase()||'?')}</span>`;

document.head.insertAdjacentHTML('beforeend',`<style>
.pvl{display:grid;gap:12px;margin-top:6px}
.pvst{display:flex;justify-content:center;gap:10px;margin:4px 0 18px}.pvst span{background:#f0f2ec;border-radius:14px;padding:8px 14px;font-weight:900;font-size:15px}
.pvhero{text-align:center;font-size:76px;line-height:1;margin:6px 0 6px}
.pvnote{color:var(--mute);font-weight:700;font-size:14px;text-align:center;margin-top:12px;line-height:1.4}
.pvw{text-align:center;padding:24px 0}.pvw .big{font-size:64px;animation:pvb 1.2s ease-in-out infinite}.pvw h3{font-size:22px;margin:12px 0 6px}.pvw p{color:var(--mute);font-weight:700}
@keyframes pvb{50%{transform:scale(1.12) rotate(-6deg)}}
.pvcode{font-size:40px;font-weight:900;letter-spacing:8px;background:#fff;border:2px dashed var(--gb);border-radius:18px;padding:12px 0;margin:16px 0}
.pvbar{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid var(--line);border-radius:18px;padding:8px 12px;margin-bottom:8px}
.pvbar .tx{flex:1;min-width:0}.pvbar b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pvbar .tr{height:8px;border-radius:4px;background:#eef2eb;margin-top:5px;overflow:hidden}.pvbar .tr i{display:block;height:100%;width:0;background:var(--g1);transition:width .3s}
.pvbar.op .tr i{background:var(--blue)}.pvbar .sc{font-weight:900;font-size:20px;font-variant-numeric:tabular-nums;min-width:52px;text-align:right}
.pva{width:38px;height:38px;border-radius:50%;flex:none;background:#eaf8e5 center/cover;display:grid;place-items:center;font-weight:900;color:var(--g2)}
.pvbar.op .pva{background-color:#e4effc;color:var(--blue)}
.pvtm{height:6px;border-radius:3px;background:#eef2eb;margin:10px 0 4px;overflow:hidden}.pvtm i{display:block;height:100%;background:var(--gold);width:100%}
.pvcd{position:absolute;inset:0;display:grid;place-items:center;font-size:120px;font-weight:900;color:var(--g2);background:rgba(251,250,244,.92);z-index:5}
#s-pvp .body{position:relative}
.pvres{display:flex;justify-content:center;align-items:center;gap:14px;margin:10px 0 4px;font-weight:900;font-size:26px}.pvres .pva{width:48px;height:48px}
</style>`);

document.querySelector('#app .toast').insertAdjacentHTML('beforebegin',`
<section class="scr" id="s-pvp" aria-label="PvP jang">
 <div class="rtop"><button class="ib" data-back aria-label="Orqaga">${ic('back')}</button><h2>⚔️ PvP jang</h2><span class="pill" id="pvN"></span></div>
 <div class="body" id="pvB"></div>
</section>`);

GAMES.push(['pvp','⚔️','PvP jang','Boshqa o‘yinchi yoki do‘st bilan bellashing']);
const hgs=$('#hGameS');if(hgs)hgs.textContent=GAMES.length+' ta so‘z o‘yini · +XP';
/* bosh sahifada alohida PvP kartasi */
const hg=$('#hGame');if(hg){hg.insertAdjacentHTML('afterend',`<button class="task gm" id="hPvp"><span class="e">⚔️</span><span class="tx"><b>PvP jang</b><small>Raqib yoki do‘st bilan bellashing · +15 XP</small></span><span class="chv">${ic('chev')}</span></button>`);$('#hPvp').onclick=()=>go('pvp')}
const og=R.games;R.games=()=>{og();const b=$('#gList [data-go="pvp"] .tx small:last-child');if(b){const p=S.pvp;b.textContent=p&&(p.w+p.l+p.d)?`G‘alaba ${p.w} · Durang ${p.d} · Mag‘lub ${p.l}`:'Hali jang qilinmagan'}};

const B=()=>$('#pvB');
const P={st:'lobby'};let ws=null,wsReady=null;
function clearT(){clearTimeout(P.wt);clearInterval(P.wi);clearInterval(P.qi);clearTimeout(P.bt);clearTimeout(P.et);clearTimeout(P.nt)}
function wsSend(o){if(ws&&ws.readyState===1)ws.send(JSON.stringify(o))}
function wsClose(){if(ws){try{ws.onclose=null;ws.close()}catch(e){}ws=null;wsReady=null}}
function connect(){
 if(ws&&ws.readyState===1&&wsReady)return wsReady;
 wsClose();
 wsReady=new Promise((ok,no)=>{let done=false;
  try{ws=new WebSocket(API.replace(/^http/,'ws')+'/pvp')}catch(e){return no(e)}
  const to=setTimeout(()=>{if(!done){done=true;no(new Error('timeout'))}},8000);
  ws.onopen=()=>wsSend({t:'hi',initData:INIT,name:S.name||'',course:COURSE.id});
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}
   if(m.t==='ok'&&!done){done=true;clearTimeout(to);if(m.pvp)S.pvp=Object.assign({w:0,l:0,d:0},S.pvp,{w:Math.max((S.pvp||{}).w||0,m.pvp.w),l:Math.max((S.pvp||{}).l||0,m.pvp.l),d:Math.max((S.pvp||{}).d||0,m.pvp.d)});return ok()}
   if(m.t==='err'&&!done){done=true;clearTimeout(to);return no(new Error(m.m))}
   onMsg(m)};
  ws.onclose=()=>{clearTimeout(to);if(!done){done=true;no(new Error('closed'))}ws=null;wsReady=null;
   if(P.st==='play'&&!P.bot&&!P.opDone){P.opLeft=true;P.opDone=true;toast('Raqib bilan aloqa uzildi');maybeEnd()}
   else if(P.st==='wait'&&!P.bot)toBot();
   else if(P.st==='host'){toast('Server bilan aloqa uzildi');lobby()}};
  ws.onerror=()=>{}});
 return wsReady}

/* ---------- savollar: o'z kursingizdagi tanish so'zlar ---------- */
function makeQs(){const pool=uniq(shuffle(rainPool().filter(w=>w.ru.length<=40&&w.uz.length<=40)),w=>w.uz);
 const pick=pool.slice(0,QN);
 return pick.map(w=>{const d=shuffle(pool.filter(x=>x!==w&&x.uz!==w.uz&&x.ru!==w.ru)).slice(0,3),o=shuffle([w,...d]);
  return{w:w.ru,r:romOf(w.ru),e:w.em||'',o:o.map(x=>cap(x.uz)),a:o.indexOf(w)}})}

/* ---------- ekranlar ---------- */
function lobby(){clearT();P.st='lobby';P.bot=false;$('#pvN').textContent='';const p=S.pvp||{w:0,l:0,d:0};
 B().innerHTML=`<div class="pvhero">⚔️</div><p class="gintro">Bir xil 10 ta so‘z — kim tezroq va to‘g‘riroq topsa, o‘sha yutadi!</p>
 <div class="pvst"><span>🏆 ${p.w}</span><span>🤝 ${p.d}</span><span>💔 ${p.l}</span></div>
 <div class="pvl"><button class="btn" id="pvFind">🎲 Raqib qidirish</button><button class="btn sec" id="pvInv">👥 Do‘stni chaqirish</button><button class="btn sec" id="pvBot">🤖 Tulki-bot bilan</button></div>
 <p class="pvnote">${LIVE?'G‘alaba: +15 XP · Durang: +8 XP · Mag‘lubiyat: +5 XP':TG?'Jonli jang server ulanganda ishlaydi. Hozircha Tulki-bot bilan o‘ynang!':'Jonli jang Telegram ichida ishlaydi. Hozircha Tulki-bot bilan o‘ynang!'}</p>`;
 $('#pvFind').onclick=find;$('#pvInv').onclick=invite;$('#pvBot').onclick=()=>startBot(false);
 if(!LIVE){$('#pvInv').disabled=true;$('#pvInv').style.opacity=.5}}
function waitUI(title,sub,extra=''){B().innerHTML=`<div class="pvw"><div class="big">🦊</div><h3>${title}</h3><p id="pvWs">${sub}</p>${extra}<button class="btn sec" id="pvX" style="margin-top:22px">Bekor qilish</button></div>`;
 $('#pvX').onclick=()=>{wsSend({t:'cancel'});lobby()}}
async function find(){
 if(!LIVE)return startBot(true);
 P.st='wait';waitUI('Raqib qidirilmoqda…','Ulanmoqda…');
 try{await connect()}catch(e){if(P.st==='wait')toBot();return}
 if(P.st!=='wait')return;
 wsSend({t:'find',course:COURSE.id,qs:makeQs()});
 let t=WAIT;const s=()=>{const el=$('#pvWs');if(el)el.textContent=`${COURSE.t.lang} o‘rganayotgan o‘yinchi kutilmoqda · ${t} s`};s();
 P.wi=setInterval(()=>{t--;s();if(t<=0){clearInterval(P.wi);if(P.st==='wait'){wsSend({t:'cancel'});toBot()}}},1000)}
function toBot(){clearT();P.st='wait';toast('Hozir onlayn raqib yo‘q — Tulki-bot bilan o‘ynaysiz 🤖');startBot(true)}
async function invite(){
 P.st='host';waitUI('Do‘stingizni kutyapmiz…','Ulanmoqda…');
 try{await connect()}catch(e){toast('Serverga ulanib bo‘lmadi');return lobby()}
 if(P.st!=='host')return;
 wsSend({t:'host',course:COURSE.id,qs:makeQs()})}
function shareCode(code){
 const link=CFG.app?`https://t.me/${CFG.bot}/${CFG.app}?startapp=pvp_${code}`:`https://t.me/${CFG.bot}?start=pvp_${code}`;
 const txt=`⚔️ Fox Quest'da men bilan ${COURSE.t.fromLang} so‘z jangiga chiq! Kim ko‘proq so‘z biladi?`;
 const u='https://t.me/share/url?url='+encodeURIComponent(link)+'&text='+encodeURIComponent(txt);
 if(TG){try{return W.openTelegramLink(u)}catch(e){}}
 if(navigator.share)navigator.share({text:txt,url:link}).catch(()=>{});else navigator.clipboard.writeText(txt+' '+link).then(()=>toast('Havola nusxalandi 📋'),()=>{})}
async function joinCode(code){
 go('pvp');P.st='join';waitUI('Jangga ulanmoqda…','Do‘stingiz bilan bog‘lanilyapti');
 if(!LIVE){toast('Jonli jang uchun ilovani Telegram ichida oching');return lobby()}
 try{await connect()}catch(e){toast('Serverga ulanib bo‘lmadi');return lobby()}
 wsSend({t:'join',code})}

function onMsg(m){
 if(m.t==='wait')return;
 if(m.t==='code'){P.code=m.code;B().innerHTML=`<div class="pvw"><div class="big">👥</div><h3>Do‘stingizni chaqiring</h3><p>Havolani yuboring — do‘stingiz ochishi bilan jang boshlanadi</p>
   <div class="pvcode">${esc(m.code)}</div><button class="btn" id="pvSh">📨 Havolani yuborish</button><button class="btn sec" id="pvX" style="margin-top:12px">Bekor qilish</button>
   <p class="pvnote">Bu oynani yopmang: do‘stingiz kirguncha kutamiz</p></div>`;
  $('#pvSh').onclick=()=>shareCode(m.code);$('#pvX').onclick=()=>{wsSend({t:'cancel'});lobby()};return}
 if(m.t==='err'){toast(m.m||'Xato');if(P.st!=='play')lobby();return}
 if(m.t==='start'){clearT();if(cur!=='pvp')go('pvp');begin({qs:m.qs,course:m.course,opp:m.opp,at:m.at,bot:false});return}
 if(m.t==='op'&&P.st==='play'){P.opN=m.n;P.opSc=m.sc;if(m.done)P.opDone=true;bars();maybeEnd();return}
 if(m.t==='left'&&P.st==='play'){P.opLeft=true;P.opDone=true;toast('Raqib jangni tark etdi');maybeEnd()}}

/* ---------- jang ---------- */
const BOTN=['Tulki-bot','Ayiqcha-bot','Quyoncha-bot','Boyqush-bot'];
function startBot(auto){clearT();const lv=Math.min(0.85,0.62+((S.pvpBot&&S.pvpBot.w)||0)*0.015);
 begin({qs:makeQs(),course:COURSE.id,opp:{name:'🤖 '+BOTN[Math.random()*BOTN.length|0]},at:Date.now()+(auto?1800:2500),bot:true,acc:lv})}
function begin(o){Object.assign(P,{st:'play',qs:o.qs,course:o.course,opp:o.opp,bot:o.bot,acc:o.acc||.7,i:-1,sc:0,ok:0,opN:0,opSc:0,opOk:0,opDone:false,opLeft:false,myDone:false,lock:false});
 B().innerHTML=`<div class="pvbar">${ava(S.name||'Siz',window.FQ&&FQ.photo)}<span class="tx"><b>${esc(S.name||'Siz')}</b><span class="tr"><i id="pvMy"></i></span></span><span class="sc" id="pvMyS">0</span></div>
 <div class="pvbar op">${ava(o.opp.name,o.opp.photo)}<span class="tx"><b>${esc(o.opp.name)}</b><span class="tr"><i id="pvOp"></i></span></span><span class="sc" id="pvOpS">0</span></div>
 <div class="pvtm"><i id="pvTm"></i></div><div class="mq" id="pvQ"></div><div class="mopts" id="pvO"></div><div class="pvcd" id="pvCd">3</div>`;
 const cd=()=>{const s=Math.ceil((o.at-Date.now())/1000),el=$('#pvCd');if(!el)return;if(s<=0){el.remove();clearInterval(P.wi);next();if(P.bot)botTick()}else el.textContent=s};
 cd();P.wi=setInterval(cd,200)}
function bars(){const set=(i,v)=>{const e=$(i);if(e)e.style.width=v+'%'},tx=(i,v)=>{const e=$(i);if(e)e.textContent=v};
 set('#pvMy',Math.min(QN,P.i+(P.myDone?1:0))/QN*100);set('#pvOp',P.opN/QN*100);tx('#pvMyS',P.sc);tx('#pvOpS',P.opSc);$('#pvN').textContent=Math.min(QN,P.i+1)+'/'+QN}
function next(){clearInterval(P.qi);P.i++;P.lock=false;
 if(P.i>=P.qs.length){P.myDone=true;bars();wsSend({t:'done',sc:P.sc});
  if(!P.opDone)$('#pvQ').innerHTML=`<div class="em">⏳</div><div class="w" style="font-size:22px">${esc(P.opp.name)} tugatishini kutyapmiz…</div>`,$('#pvO').innerHTML='',$('#pvTm').style.width='0';
  P.et=setTimeout(()=>{P.opDone=true;maybeEnd()},20000);return maybeEnd()}
 const q=P.qs[P.i],rtl=P.course==='ar';bars();
 $('#pvQ').innerHTML=`<div class="em">${q.e||'💬'}</div><div class="w"${rtl?' dir="rtl"':''}>${esc(cap(q.w))}</div>${q.r?`<small class="rom">${esc(q.r)}</small>`:''}`;
 $('#pvO').innerHTML=q.o.map((x,i)=>`<button class="opt" data-i="${i}"><span class="ck">${ic('check')}</span>${esc(x)}</button>`).join('');
 if(P.course===COURSE.id)setTimeout(()=>{if(P.st==='play')say(q.w)},150);
 const t0=Date.now();P.t0=t0;const tm=$('#pvTm');
 P.qi=setInterval(()=>{const left=Math.max(0,QT-(Date.now()-t0)/1000);if(tm)tm.style.width=left/QT*100+'%';if(left<=0&&!P.lock)answer(-1)},100);
 $$('#pvO .opt').forEach(b=>b.onclick=()=>answer(+b.dataset.i))}
function answer(k){if(P.lock||P.st!=='play')return;P.lock=true;clearInterval(P.qi);
 const q=P.qs[P.i],ok=k===q.a,left=Math.max(0,QT-(Date.now()-P.t0)/1000);
 if(ok){P.sc+=100+Math.round(50*left/QT);P.ok++}
 $$('#pvO .opt').forEach((y,i)=>{y.disabled=true;if(i===q.a)y.classList.add('ok');else if(i===k){y.classList.add('bad');y.querySelector('.ck').innerHTML=ic('x')}});
 hap(ok?'success':'error');
 if(window.FQ&&FQ.mis&&P.course===COURSE.id){const w=ALLW.find(x=>x.ru===q.w);if(w)FQ.mis(w,ok)}
 wsSend({t:'p',n:P.i+1,ok,sc:P.sc});bars();
 P.nt=setTimeout(()=>{if(P.st==='play')next()},ok?650:1300)}
/* bot: har savolga 2–7 soniyada javob beradi */
function botTick(){if(P.st!=='play'||P.opN>=QN)return;
 P.bt=setTimeout(()=>{if(P.st!=='play')return;const t=2+Math.random()*5,ok=Math.random()<P.acc;
  if(ok){P.opSc+=100+Math.round(50*Math.max(0,QT-t)/QT);P.opOk++}P.opN++;if(P.opN>=QN)P.opDone=true;bars();maybeEnd();botTick()},(2+Math.random()*5)*1000)}
function maybeEnd(){if(P.st!=='play'||!P.myDone||!P.opDone)return;clearT();P.st='end';
 const res=P.opLeft&&!P.bot?1:P.sc>P.opSc?1:P.sc<P.opSc?-1:0;
 const key=P.bot?'pvpBot':'pvp';S[key]=S[key]||{w:0,l:0,d:0};S[key][res>0?'w':res<0?'l':'d']++;
 const xp=P.bot?(res>0?10:res<0?4:6):(res>0?15:res<0?5:8);addXP(xp);if(res>0&&!P.bot){S.coins=(S.coins||0)+5;save()}
 if(res>0)confetti();hap(res>0?'success':res<0?'error':'warning');
 const h=res>0?'G‘alaba! 🏆':res<0?'Mag‘lubiyat 💔':'Durang 🤝';
 sheet(`<div class="res"><div class="em" style="font-size:64px">${res>0?'🏆':res<0?'🦊':'🤝'}</div><h3>${h}</h3>
  <div class="pvres">${ava(S.name||'Siz',window.FQ&&FQ.photo)}<span>${P.sc}</span><span style="color:var(--mute)">:</span><span>${P.opSc}</span>${ava(P.opp.name,P.opp.photo)}</div>
  <p>${P.ok}/${QN} to‘g‘ri javob${P.opLeft&&!P.bot?' · raqib jangni tark etdi':''} · +${xp} XP${res>0&&!P.bot?' · +5 🪙 bonus':''}</p>
  <button class="btn" id="rb">${P.bot?'Yana o‘ynash':'Yangi jang'}</button><button class="btn sec" id="rb2" style="margin-top:12px">O‘yinlar</button></div>`);
 const wasBot=P.bot;$('#rb').onclick=()=>{closeSheet();lobby();if(wasBot)startBot(false);else find()};$('#rb2').onclick=()=>{closeSheet();lobby();back()}}

R.pvp=()=>{if(P.st==='play'||P.st==='join')return;lobby()};
leaveHooks.pvp=()=>{if(P.st==='play'&&!P.myDone)wsSend({t:'cancel'});else if(P.st==='wait'||P.st==='host')wsSend({t:'cancel'});clearT();P.st='lobby';stopSay()};

/* ---------- havola orqali kirish: startapp=pvp_KOD yoki ?pvp=KOD ---------- */
const sp=(TG&&W.initDataUnsafe&&W.initDataUnsafe.start_param)||'',qp=new URLSearchParams(location.search).get('pvp')||'';
const code=((/^pvp_([A-Z0-9]{5})$/.exec(sp)||[])[1]||(/^[A-Z0-9]{5}$/.test(qp)?qp:'')).toUpperCase();
if(code){const tryJoin=()=>{if(cur&&cur!=='splash')joinCode(code);else setTimeout(tryJoin,500)};setTimeout(tryJoin,600)}
})();
