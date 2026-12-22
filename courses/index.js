/* ============================================================
   FOX QUEST — KURSLAR REESTRI
   Har bir til = bitta kurs: o'z darslar fayllari, Piper ovozi, xaritasi,
   sayohat shaharlari va progress kaliti (localStorage).
   Yangi kurs qo'shish:
     1) courses/<id>/course.js  — VOC, PHR, ABC, TALK, CITIES, NODES, MNODE,
        OUTLINE, MAP_BOX, GEN, HUB, HELLO, SELF_RE, SELF_INTRO (ru kursidagidek)
     2) courses/<id>/data/*.js  — darslar (data/a1.js formatida)
     3) courses/<id>/audio/     — tools/make_audio.py bilan Piper ovozlari + index.js
     4) courses/<id>/img/       — xarita (map.webp), markaziy shahar xaritasi, city/*.webp
     5) quyida ready:true qiling.
   ============================================================ */
(function(){
const LV=['a2','b1','b2','c1','c2','a2x','b1x','b2x','c1x','c2x'];
/* tayyor bo'lmagan kurs uchun standart tuzilma (fayllar hali yo'q) */
const plan=(id,o)=>Object.assign({id,ready:false,dir:'ltr',
 storageKey:'fox-quest-'+id+'-v1',
 scripts:['courses/'+id+'/course.js','courses/'+id+'/audio/index.js','courses/'+id+'/data/a1.js',...LV.map(f=>'courses/'+id+'/data/'+f+'.js')],
 audioDir:'courses/'+id+'/audio/',
 img:{map:'courses/'+id+'/img/map.webp',hub:'courses/'+id+'/img/hub_map.webp',city:'courses/'+id+'/img/city/'}},o);
/* sinov kursi: bitta course.js + bitta data.js, rasm va Piper audio hali yo'q: xarita courses/mapart.js da chiziladi, ovoz — brauzerniki */
const demo=id=>({ready:true,demo:true,
 scripts:['courses/'+id+'/course.js','courses/'+id+'/data.js','courses/mapart.js'],
 img:{map:'',hub:'',city:'courses/'+id+'/img/city/',banner:'courses/'+id+'/img/banner.webp?v=1'},abcIcon:'i_book'});
/* to'liq kurs (A1–C2): rasm yo'q (xarita chiziladi), ovoz — Piper (tools/make_course_audio.py → audio/index.js),
   audiosi yo'q matnlar uchun brauzer ovozi.
   courses/lvx.js — x-fayllar uchun LVADD/LVMIX (yangi darslar + yozish/tinglash mashqlari) */
const full=(id,a1x)=>({...demo(id),
 scripts:['courses/'+id+'/course.js','courses/'+id+'/audio/index.js',...['a1','a2','b1','b2','c1','c2'].map(f=>'courses/'+id+'/data/'+f+'.js'),'courses/lvx.js',
  ...['a2x','b1x','b2x','c1x','c2x',...(a1x?['a1x']:[])].map(f=>'courses/'+id+'/data/'+f+'.js'),'courses/mapart.js']});

window.COURSES={
 ru:{id:'ru',ready:true,dir:'ltr',
  name:'Rus tili',native:'Русский',badge:'RU',flag:'linear-gradient(#fff 0 33%,#1c57c8 33% 66%,#d8262e 66%)',flagDark:1,
  bcp47:'ru-RU',voiceRe:/svetlana|dariya/i,
  piper:{voice:'ru_RU-irina-medium',alt:'ru_RU-dmitri-medium',tool:'tools/make_audio.py'},
  /* eski fayllar joyida qoladi — progress kaliti ham o'zgarmaydi */
  storageKey:'rus-ilova-v1',
  scripts:['courses/ru/course.js','audio/index.js','data/a1.js',...LV.map(f=>'data/'+f+'.js')],
  audioDir:'audio/',
  img:{map:'img/russia.webp?v=4',hub:'img/moscow_map.webp?v=1',city:'img/city/',banner:'courses/ru/img/banner.webp?v=1'},
  abcIcon:'flag_ru',
  t:{lang:'Rus tili',adj:'ruscha',inLang:'Rus tilida',fromLang:'rus tilidan',abc:'Rus alifbosi',abcN:33,
     hub:'Moskva',hubGen:'Moskvaning',end:'Vladivostok',endDat:'Vladivostokka',country:'Rossiya',countryAcc:'butun Rossiyani'}},

 en:plan('en',{...full('en'),name:'Ingliz tili',native:'English',badge:'EN',flag:'#1f3f8f',
  bcp47:'en-GB',voiceRe:/libby|sonia|ryan/i,keepCase:['I'],
  piper:{voice:'en_GB-alba-medium',alt:'en_US-lessac-medium'},
  t:{lang:'Ingliz tili',adj:'inglizcha',inLang:'Ingliz tilida',fromLang:'ingliz tilidan',abc:'Ingliz alifbosi',abcN:26,
     hub:'London',hubGen:'Londonning',end:'Edinburg',endDat:'Edinburgga',country:'Britaniya',countryAcc:'butun Britaniyani'}}),

 tr:plan('tr',{...full('tr'),name:'Turk tili',native:'Türkçe',badge:'TR',flag:'#e30a17',
  bcp47:'tr-TR',voiceRe:/emel|ahmet/i,keepCase:[],
  piper:{voice:'tr_TR-dfki-medium',alt:'tr_TR-fahrettin-medium'},
  t:{lang:'Turk tili',adj:'turkcha',inLang:'Turk tilida',fromLang:'turk tilidan',abc:'Turk alifbosi',abcN:29,
     hub:'Istanbul',hubGen:'Istanbulning',end:'Van',endDat:'Vanga',country:'Turkiya',countryAcc:'butun Turkiyani'}}),

 /* arab tili: o'ngdan chapga (RTL) — index.html <html data-tdir="rtl"> orqali */
 ar:plan('ar',{...full('ar',1),name:'Arab tili',cityImg:'?v=1',native:'العربية',badge:'AR',flag:'#0b7a3b',dir:'rtl',
  bcp47:'ar-SA',voiceRe:/hamed|zariyah|naayf/i,keepCase:[],
  piper:{voice:'ar_JO-kareem-medium'},
  font:'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@500;700&display=swap',
  t:{lang:'Arab tili',adj:'arabcha',inLang:'Arab tilida',fromLang:'arab tilidan',abc:'Arab alifbosi',abcN:28,
     hub:'Qohira',hubGen:'Qohiraning',end:'Marrakash',endDat:'Marrakashga',country:'Arab dunyosi',countryAcc:'butun Arab dunyosini'}}),

 /* xitoy tili: alifbo o'rniga ieroglif, so'zlar orasida bo'sh joy yo'q, o'qilishi — pinyin (course.js dagi ROM) */
 zh:plan('zh',{...(c=>(c.scripts.splice(1,0,'courses/zh/data/py.js'),c))(full('zh',1)),name:'Xitoy tili',cityImg:'?v=1',native:'中文',badge:'中',flag:'#de2910',
  bcp47:'zh-CN',voiceRe:/xiaoxiao|yunxi|huihui|yaoyao|kangkang/i,keepCase:[],piper:{voice:'zh_CN-huayan-medium'},
  t:{lang:'Xitoy tili',adj:'xitoycha',inLang:'Xitoy tilida',fromLang:'xitoy tilidan',abc:'Xitoy ierogliflari',abcN:20,abcUnit:'ta ieroglif',
     abcDesc:'Xitoy tilida alifbo yo‘q: har bir ieroglif bitta bo‘g‘in va ma’no. Boshlash uchun 20 ta asosiy ieroglif va ularning o‘qilishi (pinyin).',
     hub:'Pekin',hubGen:'Pekinning',end:'Shanxay',endDat:'Shanxayga',country:'Xitoy',countryAcc:'butun Xitoyni'}})
};
window.COURSE_ORDER=['ru','en','tr','ar','zh'];

/* faol kurs: localStorage 'fq-course' (tayyor bo'lmasa — ru) */
let id;try{id=localStorage.getItem('fq-course')}catch(e){}
if(!COURSES[id]||!COURSES[id].ready)id='ru';
const C=window.COURSE=COURSES[id];
const h=document.documentElement;
h.dataset.course=C.id;h.dataset.tdir=C.dir;
if(C.font)document.write('<link rel="stylesheet" href="'+C.font+'">');
/* kurs fayllarini tartib bilan yuklash */
window.COURSE_SCRIPTS=C.scripts.map(s=>s+(s.includes('?')?'&':'?')+'v='+Date.now());
})();
