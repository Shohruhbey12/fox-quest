/* ============================================================
   TURK TILI — TO‘LIQ KURS (A1–C2)
   Format courses/ru/course.js bilan bir xil. Maydon nomi `ru` —
   "o'rganilayotgan tildagi matn" degani (bu yerda turkcha).
   Darslar: data/a1.js (Istanbul tumanlari), data/a2..c2.js (shaharlar), data/*x.js (qo'shimcha).
   Rasm va Piper audio hali yo'q: xarita courses/mapart.js da chiziladi, ovoz — brauzer ovozi.
   ============================================================ */
/* Turkchada I↔ı va İ↔i juft: oddiy toLowerCase 'I' ni 'i' qilib qo'yadi.
   Kurs sahifa yuklanishida tanlanadi (almashtirishda sahifa qayta yuklanadi),
   shuning uchun faqat shu kursda harf o'zgarishini turkcha qoidaga o'tkazamiz. */
(()=>{const P=String.prototype,lo=P.toLowerCase,up=P.toUpperCase;
 P.toLowerCase=function(){return lo.call(String(this).replace(/I/g,'ı').replace(/İ/g,'i'))};
 P.toUpperCase=function(){return up.call(String(this).replace(/i/g,'İ').replace(/ı/g,'I'))}})();
const VOC={
 A1:{topic:'Ovqat',quiz:'Ovqat',w:W([['elma','olma','el-ma','🍎'],['muz','banan','muz','🍌'],['portakal','apelsin','por-ta-kal','🍊'],['üzüm','uzum','ü-züm','🍇'],['ekmek','non','ek-mek','🍞'],['su','suv','su','💧'],['süt','sut','süt','🥛'],['çay','choy','chay','🍵'],['yumurta','tuxum','yu-mur-ta','🥚'],['peynir','pishloq','pey-nir','🧀']])},
 A2:{topic:'Oila va uy',quiz:'Oila',w:W([['anne','ona','an-ne','👩'],['baba','ota','ba-ba','👨'],['abi','aka','a-bi','👦'],['abla','opa','ab-la','👧'],['büyükanne','buvi','bü-yük-an-ne','👵'],['büyükbaba','bobo','bü-yük-ba-ba','👴'],['ev','uy','ev','🏠'],['mutfak','oshxona','mut-fak','🍳'],['yatak odası','yotoqxona','ya-tak o-da-sı','🛏️'],['bahçe','bog‘','bah-che','🌳']])},
 B1:{topic:'Shahar va sayohat',quiz:'Sayohat',w:W([['şehir','shahar','she-hir','🏙️'],['sokak','ko‘cha','so-kak','🛣️'],['tren','poyezd','tren','🚆'],['uçak','samolyot','u-chak','✈️'],['bilet','chipta','bi-let','🎫'],['istasyon','bekat','is-tas-yon','🚉'],['otel','mehmonxona','o-tel','🏨'],['bavul','chamadon','ba-vul','🧳'],['harita','xarita','ha-ri-ta','🗺️'],['yolculuk','safar','yol-ju-luk','🧭']])},
 B2:{topic:'Ish va o‘qish',quiz:'Ish',w:W([['iş','ish','ish','💼'],['doktor','shifokor','dok-tor','🩺'],['öğretmen','o‘qituvchi','ö-ret-men','🧑‍🏫'],['bilgisayar','kompyuter','bil-gi-sa-yar','💻'],['maaş','maosh','ma-ash','💵'],['toplantı','yig‘ilish','top-lan-tı','🤝'],['meslektaş','hamkasb','mes-lek-tash','🧑‍💼'],['son tarih','muddat','son ta-rih','📅'],['araştırma','tadqiqot','a-rash-tır-ma','🔬'],['diploma','diplom','dip-lo-ma','🎓']])},
 C1:{topic:'Tushunchalar',quiz:'Tushunchalar',w:W([['özgürlük','erkinlik','öz-gür-lük','🕊️'],['başarı','muvaffaqiyat','ba-sha-rı','🏆'],['deneyim','tajriba','de-ne-yim','🧪'],['karar','qaror','ka-rar','⚖️'],['gelecek','kelajak','ge-le-jek','🔮'],['toplum','jamiyat','top-lum','👥'],['kanıt','dalil','ka-nıt','🔎'],['bakış açısı','nuqtai nazar','ba-kısh a-chı-sı','🔭'],['sonuç','oqibat','so-nuch','➡️'],['eşitlik','tenglik','e-shit-lik','🟰']])},
 C2:{topic:'Iboralar',quiz:'Iboralar',w:W([['çocuk oyuncağı','juda oson','cho-juk o-yun-ja-ı','🧸'],['buzları eritmek','muzni eritmoq','buz-la-rı e-rit-mek','🧊'],['keyfi yok','tobi yo‘q','key-fi yok','🤒'],['kırk yılda bir','juda kam','kırk yıl-da bir','🌕'],['kısacası','qisqasi','kı-sa-ja-sı','🥜'],['dört gözle beklemek','intizorlik bilan kutmoq','dört göz-le bek-le-mek','👀'],['ağzından kaçırmak','og‘zidan gullab qo‘ymoq','a-zın-dan ka-chır-mak','🫢'],['bardağı taşıran damla','sabr kosasini to‘ldirgan tomchi','bar-da-ı ta-shı-ran dam-la','🥤'],['pes etmek','taslim bo‘lmoq','pes et-mek','🏳️'],['her şeye rağmen','hamma narsaga qaramay','her she-ye ra-men','🍀']])}
};
const PHR=SS([['Merhaba!','Salom!'],['Teşekkür ederim!','Rahmat!'],['Lütfen','Iltimos'],['Hoşça kal!','Xayr!'],['Evet','Ha'],['Hayır','Yo‘q'],['Özür dilerim','Kechirasiz'],['Nasılsınız?','Ahvolingiz qalay?'],['Günaydın!','Xayrli tong!'],['İyi geceler!','Xayrli tun!'],['Affedersiniz!','Kechirasiz!'],['Görüşürüz!','Ko‘rishguncha!'],['Memnun oldum!','Tanishganimdan xursandman!'],['Rica ederim!','Arzimaydi!']]);
/* alifbo: harf, o'qilishi, misol so'z, tarjimasi (29 harf) */
const ABC=[['A','a','arı','ari'],['B','be','balık','baliq'],['C','je (j)','cep','cho‘ntak'],['Ç','che (ch)','çiçek','gul'],['D','de','deniz','dengiz'],['E','e','ev','uy'],['F','fe','fil','fil'],['G','ge','gemi','kema'],['Ğ','yumshoq ge','dağ','tog‘'],['H','he','halı','gilam'],['I','ı (qisqa)','ılık','iliq'],['İ','i','inek','sigir'],['J','je (zh)','jilet','ustara'],['K','ke','kedi','mushuk'],['L','le','limon','limon'],['M','me','masa','stol'],['N','ne','nar','anor'],['O','o','okul','maktab'],['Ö','ö','ördek','o‘rdak'],['P','pe','para','pul'],['R','re','renk','rang'],['S','se','saat','soat'],['Ş','she (sh)','şapka','shlyapa'],['T','te','top','to‘p'],['U','u','uçak','samolyot'],['Ü','ü','üzüm','uzum'],['V','ve','vazo','guldon'],['Y','ye','yıldız','yulduz'],['Z','ze','zeytin','zaytun']].map(([L,s,w,uz])=>({L,s,w,uz}));
const TALK=[
 [{ru:'Merhaba! Adın ne?',uz:'Salom! Isming nima?',ans:'Benim adım …',k:['adım','benim','ben']},
  {ru:'Memnun oldum! Nasılsın?',uz:'Tanishganimdan xursandman! Ahvoling qalay?',ans:'İyiyim, teşekkürler!',k:['iyi','teşekkür','sağ ol','fena değil']},
  {ru:'Nerelisin?',uz:'Qayerliksan?',ans:'Özbekistanlıyım.',k:['özbek','taşkent','den','dan']},
  {ru:'Kaç yaşındasın?',uz:'Necha yoshdasan?',ans:'Yirmi yaşındayım.',k:['yaşında','yaş']},
  {ru:'Çay sever misin?',uz:'Choyni yaxshi ko‘rasanmi?',ans:'Evet, çok severim!',k:['evet','hayır','sever']}],
 [{ru:'Selam! Kardeşin var mı?',uz:'Salom! Aka-uka yoki opa-singling bormi?',ans:'Evet, bir erkek kardeşim var.',k:['evet','hayır','var','yok','kardeş']},
  {ru:'Nerede yaşıyorsun?',uz:'Qayerda yashaysan?',ans:'Taşkent’te yaşıyorum.',k:['yaşıyorum','taşkent']},
  {ru:'Ne iş yapıyorsun?',uz:'Nima ish qilasan?',ans:'Öğrenciyim.',k:['öğrenci','çalışıyorum','öğretmen','doktor']},
  {ru:'Hafta sonu ne yapmayı seversin?',uz:'Dam olish kunlari nima qilishni yaxshi ko‘rasan?',ans:'Kitap okumayı ve yürüyüş yapmayı severim.',k:['sever','okumak','okumayı','yürü','oyna']},
  {ru:'Görüşürüz!',uz:'Ko‘rishguncha!',ans:'Görüşürüz!',k:['görüşürüz','hoşça','güle']}],
 [{ru:'İyi günler! Nereye gidiyorsunuz?',uz:'Xayrli kun! Qayerga ketyapsiz?',ans:'İstanbul’a gidiyorum.',k:['gidiyorum','istanbul','ankara']},
  {ru:'Daha önce Türkiye’ye geldiniz mi?',uz:'Ilgari Turkiyaga kelganmisiz?',ans:'Hayır, ilk kez geliyorum.',k:['hayır','evet','ilk','geldim']},
  {ru:'Biletiniz var mı?',uz:'Chiptangiz bormi?',ans:'Evet, işte biletim.',k:['evet','bilet']},
  {ru:'Orada ne görmek istersiniz?',uz:'U yerda nimani ko‘rishni xohlaysiz?',ans:'Ayasofya’yı görmek isterim.',k:['görmek','ister','gezmek']},
  {ru:'İyi yolculuklar!',uz:'Safaringiz yaxshi o‘tsin!',ans:'Çok teşekkür ederim!',k:['teşekkür','sağ ol']}]
];
const SENT=SS([['Bu benim annem.','Bu mening onam.'],['Adın ne?','Isming nima?'],['Taşkent’te yaşıyorum.','Men Toshkentda yashayman.'],['İki erkek kardeşim var.','Ikkita akam bor.'],['Gökyüzü mavi.','Osmon ko‘k.'],['Her sabah çay içerim.','Har tong choy ichaman.'],['İstasyon nerede?','Bekat qayerda?'],['Geçen yıl İstanbul’a gittim.','O‘tgan yili Istanbulga bordim.'],['O bir kitap okuyor.','U kitob o‘qiyapti.'],['Müzeye gidiyoruz.','Biz muzeyga ketyapmiz.'],['Hiç Van’a gitmedim.','Hech qachon Vanga bormaganman.'],['Yağmur yağarsa evde kalırız.','Yomg‘ir yog‘sa, uyda qolamiz.'],['Bu cami 1616’da yapıldı.','Bu masjid 1616-yilda qurilgan.'],['Bir fincan kahve istiyorum.','Bir piyola qahva xohlayman.'],['Yıllardır burada çalışıyor.','U bu yerda yillardan beri ishlaydi.'],['Türkçe öğrenmek birçok kapı açar.','Turk tilini o‘rganish ko‘p eshiklarni ochadi.']]);
/* sayohat: Istanbul (A1 markazi) → Van. lon/lat — mini xarita uchun. Mavzu (topic) bosqichlar sonidan avtomatik yoziladi */
const CITIES=[
 {id:'istanbul',name:'Istanbul',ru:'İstanbul',topic:'',lon:28.98,lat:41.01,fact:'Istanbul ikki qit’ada — Yevropa va Osiyoda joylashgan, ularni Bosfor bo‘g‘ozi ajratib turadi.',L:[]},
 {id:'bursa',name:'Bursa',ru:'Bursa',topic:'',lon:29.06,lat:40.19,fact:'Bursa — Usmonlilar davlatining birinchi poytaxti bo‘lgan.',L:[]},
 {id:'izmir',name:'Izmir',ru:'İzmir',topic:'',lon:27.14,lat:38.42,fact:'Izmir — Egey dengizi bo‘yidagi Turkiyaning uchinchi yirik shahri.',L:[]},
 {id:'antalya',name:'Antaliya',ru:'Antalya',topic:'',lon:30.71,lat:36.9,fact:'Antaliya — O‘rtayer dengizi sohilidagi kurort, Turkiyaning “turizm poytaxti”.',L:[]},
 {id:'pamukk',name:'Pamukkale',ru:'Pamukkale',topic:'',lon:29.12,lat:37.92,fact:'Pamukkale — “paxta qal’asi”: oppoq ohak terassalari issiq buloq suvidan hosil bo‘lgan.',L:[]},
 {id:'konya',name:'Ko‘nya',ru:'Konya',topic:'',lon:32.49,lat:37.87,fact:'Ko‘nya — Saljuqiylar poytaxti va Jaloliddin Rumiy (Mavlono) shahri.',L:[]},
 {id:'kapad',name:'Kapadokya',ru:'Kapadokya',topic:'',lon:34.83,lat:38.64,fact:'Kapadokyadagi “jin mo‘rilari” — vulqon tufidan shamol yo‘nib chiqargan qoyalar.',L:[]},
 {id:'ankara',name:'Anqara',ru:'Ankara',topic:'',lon:32.85,lat:39.93,fact:'Anqara 1923-yildan beri Turkiya poytaxti.',L:[]},
 {id:'safran',name:'Safranbolu',ru:'Safranbolu',topic:'',lon:32.69,lat:41.25,fact:'Safranbolu — Usmonli yog‘och uylari saqlangan shaharcha, YUNESKO merosi.',L:[]},
 {id:'trabzon',name:'Trabzon',ru:'Trabzon',topic:'',lon:39.72,lat:41.0,fact:'Trabzon — Qora dengiz bo‘yidagi qadimiy port, choy plantatsiyalari bilan mashhur.',L:[]},
 {id:'erzurum',name:'Erzurum',ru:'Erzurum',topic:'',lon:41.27,lat:39.9,fact:'Erzurum — 1900 metr balandlikdagi shahar, Turkiyaning eng sovuq shaharlaridan biri.',L:[]},
 {id:'van',name:'Van',ru:'Van',topic:'',lon:43.38,lat:38.5,fact:'Van ko‘li — Turkiyadagi eng katta ko‘l, suvi sho‘r va sodali.',L:[]}
];
const NODES=[[30.55,92.51],[69.45,84.51],[30.55,76.5],[69.45,68.5],[30.55,60.49],[69.45,52.49],[30.55,44.48],[69.45,36.48],[30.55,28.47],[69.45,20.47],[30.55,12.46],[69.45,4.46]];
CITIES.forEach((c,i)=>{[c.x,c.y]=NODES[i]});
const LVMAP={istanbul:'A1',bursa:'A2',izmir:'A2',antalya:'B1',pamukk:'B1',konya:'B2',kapad:'B2',ankara:'C1',safran:'C1',trabzon:'C2',erzurum:'C2',van:'C2'};
CITIES.forEach(c=>c.lv=LVMAP[c.id]);
CITIES[0].topic='12 tuman · 260 mashq';CITIES[0].L=[];
/* Istanbul tumanlari (data/a1.js dagi A1MSK) */
const MNODE=[[30.6,92.57],[69.4,84.65],[30.6,76.72],[69.4,68.8],[30.6,60.88],[69.4,52.96],[30.6,45.03],[69.4,37.11],[30.6,29.19],[69.4,21.26],[30.6,13.34],[69.4,5.42]];
/* mini xarita: Turkiya (taxminiy chegara) */
const OUTLINE=[[26,41.9],[28,42],[29,41.25],[31.2,41.1],[33.3,42],[35.2,42],[38.3,40.9],[41.5,41.5],[43.5,41.1],[44.8,39.7],[44.3,37.2],[42.4,37.1],[40,36.9],[37,36.7],[36.1,35.8],[35.9,36.9],[34.6,36.8],[32.8,36.1],[30.6,36.7],[29.1,36.6],[27.3,37],[26.3,38.3],[26.1,39.5],[26.2,40.1]];
const MAP_BOX={lon0:24,lonW:22.5,lat0:44.5,latH:11};
/* chizilgan xarita (courses/mapart.js): yer rangi, daraxtlar, har shahar yonidagi bino */
const MAP_ART={g:['#9bd96e','#86cc5c'],trees:['round','cypress','pine'],ponds:2,
 lm:{istanbul:['dome',{m:4,c:'#5d7fa8'}],bursa:['mountain',{snow:1}],izmir:['clock'],antalya:['lighthouse'],pamukk:['columns',{n:4}],konya:['dome',{m:1,c:'#3f9a7a'}],
  kapad:['balloons'],ankara:['columns',{flat:1,n:6}],safran:['arch',{c:'#efe2c8',d:'#8a5a44'}],trabzon:['castle',{hill:1}],erzurum:['minaret'],van:['lake']},
 hub:{lm:[['dome',{m:6,c:'#5d7fa8'}],['tower'],['clock'],['dome',{m:2,c:'#5d7fa8'}],['castle'],['arch',{c:'#efe2c8',d:'#b5523b',dome:1}],['dome',{m:4,c:'#5d7fa8'}],['arch'],['dome',{m:2,c:'#3f9a7a'}],['skyline'],['arch'],['lake']],
  river:1,roofs:['#c8553d','#d9763c','#b5523b']}};
const GEN={m:'—',f:'—',n:'—'};
const HUB='istanbul';
const HELLO='Merhaba!';
const SELF_RE=/^(benim adım|adım)\s+(.+)$/i;
const SELF_INTRO=n=>'Benim adım '+(n||'Şahruh')+'.';
