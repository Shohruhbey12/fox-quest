/* ============================================================
   XITOY TILI — TO‘LIQ KURS (A1–C2)
   Format courses/ru/course.js bilan bir xil. Maydon nomi `ru` —
   "o'rganilayotgan tildagi matn" degani (bu yerda xitoycha, soddalashtirilgan ieroglif).
   Xitoy yozuvida so'zlar orasida bo'sh joy yo'q. Gap tuzish mashqlari so'zlarni
   bo'sh joydan ajratadi, shuning uchun gaplarda so'zlar `_` bilan ajratib yoziladi:
   H() uni deyarli ko'rinmas "hair space"ga aylantiradi (HD — butun tuzilma uchun).
   Pinyin: ROM(matn) — data/py.js dagi PYW (so'z) va PYC (ieroglif) lug'atlaridan;
   py.js ni tools/zh_pinyin.js yaratadi (pinyin-pro, kontekstga qarab ohang).
   Darslar: data/a1.js (Pekin tumanlari), data/a2..c2.js (shaharlar), data/*x.js (qo'shimcha).
   ============================================================ */
const H=s=>typeof s==='string'?s.replace(/_/g,'\u200A'):s;
const HD=o=>typeof o==='string'?H(o):Array.isArray(o)?o.map(HD):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,HD(v)])):o;
const HAN=/[\u3400-\u9fff]/g;
const ROM=t=>String(t).split(/[\s\u200A_]+/).map(w=>{const h=(w.match(HAN)||[]).join('');if(!h)return'';
 return(window.PYW&&PYW[h])||[...h].map(c=>(window.PYC&&PYC[c])||'').join('')}).filter(Boolean).join(' ');
const VOC={
 A1:{topic:'Ovqat',quiz:'Ovqat',w:W([['苹果','olma','píngguǒ','🍎'],['香蕉','banan','xiāngjiāo','🍌'],['米饭','guruch oshi','mǐfàn','🍚'],['面条','lag‘mon','miàntiáo','🍜'],['面包','non','miànbāo','🍞'],['水','suv','shuǐ','💧'],['牛奶','sut','niúnǎi','🥛'],['茶','choy','chá','🍵'],['鸡蛋','tuxum','jīdàn','🥚'],['饺子','chuchvara','jiǎozi','🥟']])},
 A2:{topic:'Oila va uy',quiz:'Oila',w:W([['妈妈','ona','māma','👩'],['爸爸','ota','bàba','👨'],['哥哥','aka','gēge','👦'],['姐姐','opa','jiějie','👧'],['奶奶','buvi','nǎinai','👵'],['爷爷','bobo','yéye','👴'],['家','uy, oila','jiā','🏠'],['厨房','oshxona','chúfáng','🍳'],['房间','xona','fángjiān','🛏️'],['花园','bog‘','huāyuán','🌳']])},
 B1:{topic:'Shahar va sayohat',quiz:'Sayohat',w:W([['城市','shahar','chéngshì','🏙️'],['街道','ko‘cha','jiēdào','🛣️'],['火车','poyezd','huǒchē','🚆'],['飞机','samolyot','fēijī','✈️'],['车票','chipta','chēpiào','🎫'],['车站','bekat','chēzhàn','🚉'],['酒店','mehmonxona','jiǔdiàn','🏨'],['行李','yuk','xíngli','🧳'],['地图','xarita','dìtú','🗺️'],['旅行','sayohat','lǚxíng','🧭']])},
 B2:{topic:'Ish va o‘qish',quiz:'Ish',w:W([['工作','ish','gōngzuò','💼'],['医生','shifokor','yīshēng','🩺'],['老师','o‘qituvchi','lǎoshī','🧑‍🏫'],['电脑','kompyuter','diànnǎo','💻'],['工资','maosh','gōngzī','💵'],['会议','yig‘ilish','huìyì','🤝'],['同事','hamkasb','tóngshì','🧑‍💼'],['经理','rahbar','jīnglǐ','👔'],['研究','tadqiqot','yánjiū','🔬'],['毕业','bitirmoq','bìyè','🎓']])},
 C1:{topic:'Tushunchalar',quiz:'Tushunchalar',w:W([['自由','erkinlik','zìyóu','🕊️'],['成功','muvaffaqiyat','chénggōng','🏆'],['经验','tajriba','jīngyàn','🧪'],['决定','qaror','juédìng','⚖️'],['未来','kelajak','wèilái','🔮'],['社会','jamiyat','shèhuì','👥'],['证据','dalil','zhèngjù','🔎'],['观点','fikr, nuqtai nazar','guāndiǎn','💭'],['结果','natija','jiéguǒ','➡️'],['平等','tenglik','píngděng','🟰']])},
 C2:{topic:'Iboralar (chengyu)',quiz:'Iboralar',w:W([['熟能生巧','mashq mahoratga olib keladi','shú néng shēng qiǎo','🏋️'],['一石二鸟','bir o‘q bilan ikki quyon','yì shí èr niǎo','🐦'],['入乡随俗','qaysi elga borsang, o‘sha elning qalpog‘ini kiy','rù xiāng suí sú','🏘️'],['马马虎虎','o‘rtacha, shunchaki','mǎmǎhūhū','🐴'],['画蛇添足','ortiqcha ish bilan buzmoq','huà shé tiān zú','🐍'],['半途而废','ishni yarim yo‘lda tashlamoq','bàn tú ér fèi','🛑'],['对牛弹琴','bekorga gapirmoq','duì niú tán qín','🐄'],['一举两得','bir ish bilan ikki foyda','yì jǔ liǎng dé','✌️'],['守株待兔','omadni kutib o‘tirmoq','shǒu zhū dài tù','🐇'],['亡羊补牢','kech bo‘lsa ham tuzatmoq','wáng yáng bǔ láo','🐑']])}
};
const PHR=SS([['你好！','Salom!'],['谢谢！','Rahmat!'],['请','Iltimos'],['再见！','Xayr!'],['是','Ha'],['不是','Yo‘q'],['对不起','Kechirasiz'],['你好吗？','Ahvolingiz qalay?'],['早上好！','Xayrli tong!'],['晚安！','Xayrli tun!'],['不客气！','Arzimaydi!'],['明天见！','Ertaga ko‘rishguncha!'],['认识你很高兴！','Tanishganimdan xursandman!'],['没关系','Hechqisi yo‘q']]);
/* "alifbo" o'rniga 20 ta asosiy ieroglif: belgi, pinyin, misol so'z, tarjimasi */
const ABC=[['一','yī — bir','一个','bitta'],['二','èr — ikki','二月','fevral'],['三','sān — uch','三天','uch kun'],['人','rén — odam','中国人','xitoylik'],['口','kǒu — og‘iz','门口','eshik oldi'],['大','dà — katta','大学','universitet'],['小','xiǎo — kichik','小猫','mushukcha'],['山','shān — tog‘','火山','vulqon'],['水','shuǐ — suv','喝水','suv ichmoq'],['火','huǒ — olov','火车','poyezd'],['木','mù — daraxt','木头','yog‘och'],['日','rì — quyosh, kun','生日','tug‘ilgan kun'],['月','yuè — oy','月亮','oy (osmonda)'],['中','zhōng — o‘rta','中国','Xitoy'],['天','tiān — osmon, kun','今天','bugun'],['女','nǚ — ayol','女儿','qiz (farzand)'],['子','zǐ — bola','儿子','o‘g‘il'],['手','shǒu — qo‘l','手机','telefon'],['心','xīn — yurak','小心','ehtiyot bo‘l'],['门','mén — eshik','开门','eshikni ochmoq']].map(([L,s,w,uz])=>({L,s,w,uz}));
const TALK=[
 [{ru:'你好！你叫什么名字？',uz:'Salom! Isming nima?',ans:'我叫……',k:['我叫','名字','我是']},
  {ru:'认识你很高兴！你好吗？',uz:'Tanishganimdan xursandman! Ahvoling qalay?',ans:'我很好，谢谢！',k:['好','谢谢','不错']},
  {ru:'你是哪国人？',uz:'Qaysi davlatdansan?',ans:'我是乌兹别克斯坦人。',k:['乌兹别克','塔什干','人']},
  {ru:'你今年多大？',uz:'Bu yil necha yoshdasan?',ans:'我二十岁。',k:['岁']},
  {ru:'你喜欢喝茶吗？',uz:'Choy ichishni yoqtirasanmi?',ans:'喜欢！',k:['喜欢','不','是']}],
 [{ru:'你有哥哥或者姐姐吗？',uz:'Akang yoki opang bormi?',ans:'我有一个哥哥。',k:['有','没有','哥哥','姐姐']},
  {ru:'你住在哪儿？',uz:'Qayerda yashaysan?',ans:'我住在塔什干。',k:['住','在']},
  {ru:'你做什么工作？',uz:'Nima ish qilasan?',ans:'我是学生。',k:['学生','工作','老师','医生']},
  {ru:'周末你喜欢做什么？',uz:'Dam olish kunlari nima qilishni yoqtirasan?',ans:'我喜欢看书和散步。',k:['喜欢','看书','散步','运动']},
  {ru:'明天见！',uz:'Ertaga ko‘rishguncha!',ans:'明天见！',k:['见','再见']}],
 [{ru:'下午好！你去哪儿？',uz:'Xayrli kun! Qayerga ketyapsan?',ans:'我去北京。',k:['去','北京','上海']},
  {ru:'你来过中国吗？',uz:'Xitoyga kelganmisan?',ans:'没有，这是第一次。',k:['没有','来过','第一次']},
  {ru:'你有票吗？',uz:'Chipting bormi?',ans:'有，这是我的票。',k:['有','票']},
  {ru:'你想看什么？',uz:'Nimani ko‘rmoqchisan?',ans:'我想看长城。',k:['想','看','长城']},
  {ru:'一路平安！',uz:'Yo‘lingiz bexatar bo‘lsin!',ans:'谢谢！',k:['谢谢']}]
];
const SENT=SS([['这_是_我_妈妈。','Bu mening onam.'],['你_叫_什么_名字？','Isming nima?'],['我_住_在_塔什干。','Men Toshkentda yashayman.'],['我_有_两个_哥哥。','Mening ikkita akam bor.'],['天空_是_蓝色_的。','Osmon ko‘k.'],['我_每天_早上_喝_茶。','Har tong choy ichaman.'],['车站_在_哪儿？','Bekat qayerda?'],['去年_我_去_了_北京。','O‘tgan yili Pekinga bordim.'],['他_在_看_书。','U kitob o‘qiyapti.'],['我们_去_博物馆。','Biz muzeyga ketyapmiz.'],['我_从来_没_去过_西藏。','Hech qachon Tibetga bormaganman.'],['如果_下雨，我们_就_在家。','Yomg‘ir yog‘sa, uyda qolamiz.'],['这_座_寺庙_有_一千_年_了。','Bu ibodatxona ming yillik.'],['我_想_要_一_杯_咖啡。','Bir chashka qahva xohlayman.'],['他_在_这儿_工作_很多_年_了。','U bu yerda ko‘p yildan beri ishlaydi.'],['学_中文_能_打开_很多_门。','Xitoy tilini o‘rganish ko‘p eshiklarni ochadi.']].map(([a,b])=>[H(a),b]));
/* sayohat: Pekin (A1 markazi) → Shanxay. lon/lat — mini xarita uchun. Mavzu bosqichlar sonidan avtomatik yoziladi */
const CITIES=[
 {id:'pekin',name:'Pekin',ru:'北京',topic:'',lon:116.4,lat:39.9,fact:'Pekindagi Taqiqlangan shahar — dunyodagi eng katta saroy majmuasi, unda 900 dan ortiq bino bor.',L:[]},
 {id:'xian',name:'Sian',ru:'西安',topic:'',lon:108.94,lat:34.34,fact:'Sian — Buyuk Ipak yo‘lining sharqiy boshlanish nuqtasi, Samarqand va Buxoro bilan bog‘langan.',L:[]},
 {id:'luoyang',name:'Loyang',ru:'洛阳',topic:'',lon:112.45,lat:34.62,fact:'Loyang — Xitoyning to‘rtta qadimiy poytaxtidan biri, bu yerda 1500 yildan ortiq tarixga ega Lunmen g‘orlari bor.',L:[]},
 {id:'chengdu',name:'Chengdu',ru:'成都',topic:'',lon:104.07,lat:30.67,fact:'Chengdu — katta pandalar vatani, bu yerda maxsus panda ilmiy markazi bor.',L:[]},
 {id:'chongqing',name:'Chunsin',ru:'重庆',topic:'',lon:106.55,lat:29.56,fact:'Chunsin tog‘lar ustiga qurilgan: bu yerda metro poyezdi turar-joy binosining ichidan o‘tadi.',L:[]},
 {id:'guilin',name:'Guilin',ru:'桂林',topic:'',lon:110.29,lat:25.27,fact:'Guilin atrofidagi ohaktosh tog‘lar 20 yuanlik pul qog‘ozida tasvirlangan.',L:[]},
 {id:'guangzhou',name:'Guanchjou',ru:'广州',topic:'',lon:113.26,lat:23.13,fact:'Guanchjou — dengiz Ipak yo‘lining qadimiy porti, har yili bu yerda Kanton yarmarkasi o‘tadi.',L:[]},
 {id:'xiamen',name:'Syamin',ru:'厦门',topic:'',lon:118.09,lat:24.48,fact:'Syamin yonidagi Gulanyu orolida mashinalar yurmaydi, uni “pianino oroli” deb atashadi.',L:[]},
 {id:'hangzhou',name:'Xanchjou',ru:'杭州',topic:'',lon:120.15,lat:30.27,fact:'Xanchjoudagi G‘arbiy ko‘l asrlar davomida xitoy shoir va rassomlarini ilhomlantirgan.',L:[]},
 {id:'nanjing',name:'Nankin',ru:'南京',topic:'',lon:118.8,lat:32.06,fact:'Nankin shahar devori — dunyodagi eng uzun saqlanib qolgan shahar devorlaridan biri (25 km dan ortiq).',L:[]},
 {id:'suzhou',name:'Suchjou',ru:'苏州',topic:'',lon:120.62,lat:31.3,fact:'Suchjou kanallari va klassik bog‘lari tufayli “Sharq Venetsiyasi” deb ataladi.',L:[]},
 {id:'shanghai',name:'Shanxay',ru:'上海',topic:'',lon:121.47,lat:31.23,fact:'Shanxay — Xitoyning eng yirik shahri, uning porti dunyodagi eng gavjum port.',L:[]}
];
const NODES=[[30.55,92.51],[69.45,84.51],[30.55,76.5],[69.45,68.5],[30.55,60.49],[69.45,52.49],[30.55,44.48],[69.45,36.48],[30.55,28.47],[69.45,20.47],[30.55,12.46],[69.45,4.46]];
CITIES.forEach((c,i)=>{[c.x,c.y]=NODES[i]});
const LVMAP={pekin:'A1',xian:'A2',luoyang:'A2',chengdu:'B1',chongqing:'B1',guilin:'B2',guangzhou:'B2',xiamen:'C1',hangzhou:'C1',nanjing:'C2',suzhou:'C2',shanghai:'C2'};
CITIES.forEach(c=>c.lv=LVMAP[c.id]);
CITIES[0].topic='12 tuman · 144 mashq';CITIES[0].L=[];
/* Pekin tumanlari (data/a1.js dagi A1MSK) */
const MNODE=[[30.6,92.57],[69.4,84.65],[30.6,76.72],[69.4,68.8],[30.6,60.88],[69.4,52.96],[30.6,45.03],[69.4,37.11],[30.6,29.19],[69.4,21.26],[30.6,13.34],[69.4,5.42]];
/* mini xarita: Xitoy (juda taxminiy chegara) */
const OUTLINE=[[73.5,39.5],[80,45],[87,49],[90.5,47.5],[96,43],[106,42],[111,45],[116,47.5],[119.5,50],[121.5,53.3],[126,52.8],[131,47.8],[134.7,48.3],[131,43],[129.5,42.5],[124.5,40],[121.5,39],[119,37.5],[122.5,37],[120.5,34.5],[122,31],[121.5,28],[119.5,25.5],[116,22.7],[111,21.5],[109.7,18.3],[108,21.6],[106,22.8],[101.5,21.3],[98.5,24],[97.5,28],[92,27.8],[88,27.9],[85,28.5],[81,30],[78.5,32.5],[75.5,35.5]];
const MAP_BOX={lon0:71,lonW:66,lat0:55,latH:38};
/* chizilgan xarita (courses/mapart.js): yashil yer, bambuk va qarag‘aylar */
const MAP_ART={g:['#8fd86a','#7ccb5a'],trees:['round','pine','bamboo'],ponds:2,
 lm:{pekin:['palace'],xian:['pagoda',{n:6,c:'#c9a86a',r:'#8a6b3e',w:24,dw:2.6}],luoyang:['arch',{c:'#d8c4a0',d:'#8a5a3a',dome:0}],chengdu:['panda'],chongqing:['mountain'],
  guilin:['karst'],guangzhou:['tower'],xiamen:['lighthouse'],hangzhou:['lake',{pagoda:1}],nanjing:['castle'],suzhou:['bridge'],shanghai:['skyline']},
 hub:{lm:[['palace'],['skyline'],['tower'],['pagoda',{n:3,w:22}],['palace'],['lake',{pagoda:1}],['pagoda',{n:3,w:22}],['arch',{c:'#d8c4a0',d:'#b8342b',dome:0}],['lake'],['tower'],['lake',{pagoda:1}],['castle']],
  river:1,roofs:['#b8342b','#e6b23a','#4a6f8a']}};
const GEN={m:'—',f:'—',n:'—'};
const HUB='pekin';
const HELLO='你好！';
const SELF_RE=/^(我叫)\s*(.+)$/;
const SELF_INTRO=n=>'我叫'+(n||'沙赫鲁赫')+'。';
