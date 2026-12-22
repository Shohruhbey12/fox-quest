/* ============================================================
   ARAB TILI — TO‘LIQ KURS (A1–C2)
   Format courses/ru/course.js bilan bir xil. Maydon nomi `ru` —
   "o'rganilayotgan tildagi matn" degani (bu yerda arabcha, harakatsiz).
   Arabcha matn o'ngdan chapga: <html data-tdir="rtl"> (courses/index.js).
   Darslar: data/a1.js (Qohira tumanlari), data/a2..c2.js (shaharlar), data/*x.js (qo'shimcha).
   Xarita courses/mapart.js da chiziladi, ovoz — Piper (audio/index.js) yoki brauzer ovozi.
   ============================================================ */
const VOC={
 A1:{topic:'Ovqat',quiz:'Ovqat',w:W([['تفاح','olma','tuffāh','🍎'],['موز','banan','mawz','🍌'],['برتقال','apelsin','burtuqāl','🍊'],['عنب','uzum','inab','🍇'],['خبز','non','xubz','🍞'],['ماء','suv','mā’','💧'],['حليب','sut','halīb','🥛'],['شاي','choy','shāy','🍵'],['بيض','tuxum','bayd','🥚'],['جبن','pishloq','jubn','🧀']])},
 A2:{topic:'Oila va uy',quiz:'Oila',w:W([['أم','ona','umm','👩'],['أب','ota','ab','👨'],['أخ','aka-uka','ax','👦'],['أخت','opa-singil','uxt','👧'],['جدة','buvi','jadda','👵'],['جد','bobo','jadd','👴'],['بيت','uy','bayt','🏠'],['مطبخ','oshxona','matbax','🍳'],['غرفة','xona','g‘urfa','🛏️'],['حديقة','bog‘','hadīqa','🌳']])},
 B1:{topic:'Shahar va sayohat',quiz:'Sayohat',w:W([['مدينة','shahar','madīna','🏙️'],['شارع','ko‘cha','shāri‘','🛣️'],['قطار','poyezd','qitār','🚆'],['طائرة','samolyot','tā’ira','✈️'],['تذكرة','chipta','tazkira','🎫'],['محطة','bekat','mahatta','🚉'],['فندق','mehmonxona','funduq','🏨'],['حقيبة','sumka','haqība','🧳'],['خريطة','xarita','xarīta','🗺️'],['رحلة','safar','rihla','🧭']])},
 B2:{topic:'Ish va o‘qish',quiz:'Ish',w:W([['عمل','ish','amal','💼'],['طبيب','shifokor','tabīb','🩺'],['معلم','o‘qituvchi','mu‘allim','🧑‍🏫'],['حاسوب','kompyuter','hāsūb','💻'],['راتب','maosh','rātib','💵'],['اجتماع','yig‘ilish','ijtimā‘','🤝'],['زميل','hamkasb','zamīl','🧑‍💼'],['موعد','muddat','maw‘id','📅'],['بحث','tadqiqot','bahs','🔬'],['شهادة','diplom','shahāda','🎓']])},
 C1:{topic:'Tushunchalar',quiz:'Tushunchalar',w:W([['حرية','erkinlik','hurriyya','🕊️'],['نجاح','muvaffaqiyat','najāh','🏆'],['تجربة','tajriba','tajriba','🧪'],['قرار','qaror','qarār','⚖️'],['مستقبل','kelajak','mustaqbal','🔮'],['مجتمع','jamiyat','mujtama‘','👥'],['دليل','dalil','dalīl','🔎'],['رأي','fikr','ra’y','💭'],['نتيجة','natija','natīja','➡️'],['مساواة','tenglik','musāwāt','🟰']])},
 C2:{topic:'Maqol va iboralar',quiz:'Iboralar',w:W([['الصبر مفتاح الفرج','sabr — najot kaliti','as-sabru miftāhu-l-faraj','🗝️'],['الوقت من ذهب','vaqt — oltin','al-waqtu min zahab','⏳'],['العلم نور','bilim — nur','al-ilmu nūr','💡'],['على قدم وساق','qizg‘in davom etmoq','alā qadamin wa sāq','🏃'],['بين عشية وضحاها','bir kechada','bayna ashiyyatin wa duhāhā','🌙'],['يد واحدة لا تصفق','yakka qo‘l qarsak chalmas','yadun wāhida lā tusaffiq','👏'],['في نهاية المطاف','oxir-oqibat','fī nihāyati-l-matāf','🏁'],['رب ضارة نافعة','har yomonlikda yaxshilik bor','rubba dārratin nāfi‘a','🍀'],['من جد وجد','kim intilsa, topadi','man jadda wajad','💪'],['لكل مجتهد نصيب','har mehnatkashning ulushi bor','li-kulli mujtahidin nasīb','🏆']])}
};
const PHR=SS([['مرحبا!','Salom!'],['شكرا!','Rahmat!'],['من فضلك','Iltimos'],['مع السلامة!','Xayr!'],['نعم','Ha'],['لا','Yo‘q'],['آسف','Kechirasiz'],['كيف حالك؟','Ahvolingiz qalay?'],['صباح الخير!','Xayrli tong!'],['تصبح على خير!','Xayrli tun!'],['عفوا!','Arzimaydi!'],['إلى اللقاء!','Ko‘rishguncha!'],['تشرفنا!','Tanishganimdan xursandman!'],['السلام عليكم!','Assalomu alaykum!']]);
/* alifbo: harf, o'qilishi, misol so'z, tarjimasi (arab harflarida katta-kichik yo'q) */
const ABC=[['ا','alif','أسد','sher'],['ب','bā','باب','eshik'],['ت','tā','تفاح','olma'],['ث','sā (th)','ثعلب','tulki'],['ج','jīm','جمل','tuya'],['ح','hā (bo‘g‘iz)','حليب','sut'],['خ','xā','خبز','non'],['د','dāl','دب','ayiq'],['ذ','zāl (dh)','ذئب','bo‘ri'],['ر','rā','رمان','anor'],['ز','zāy','زرافة','jirafa'],['س','sīn','سمك','baliq'],['ش','shīn','شمس','quyosh'],['ص','sād (qattiq)','صقر','lochin'],['ض','dād (qattiq)','ضفدع','qurbaqa'],['ط','tā (qattiq)','طائرة','samolyot'],['ظ','zā (qattiq)','ظرف','konvert'],['ع','ayn','عين','ko‘z'],['غ','g‘ayn','غزال','ohu'],['ف','fā','فيل','fil'],['ق','qāf','قمر','oy'],['ك','kāf','كتاب','kitob'],['ل','lām','ليمون','limon'],['م','mīm','موز','banan'],['ن','nūn','نجمة','yulduz'],['ه','hā (yengil)','هلال','hilol'],['و','vāv','وردة','atirgul'],['ي','yā','يد','qo‘l']].map(([L,s,w,uz])=>({L,s,w,uz}));
const TALK=[
 [{ru:'مرحبا! ما اسمك؟',uz:'Salom! Isming nima?',ans:'اسمي …',k:['اسمي','انا','أنا']},
  {ru:'تشرفنا! كيف حالك؟',uz:'Tanishganimdan xursandman! Ahvoling qalay?',ans:'بخير، شكرا!',k:['بخير','الحمد','شكرا','جيد']},
  {ru:'من أين أنت؟',uz:'Qayerdansan?',ans:'أنا من أوزبكستان.',k:['من','أوزبكستان','طشقند']},
  {ru:'كم عمرك؟',uz:'Necha yoshdasan?',ans:'عمري عشرون سنة.',k:['عمري','سنة']},
  {ru:'هل تحب الشاي؟',uz:'Choyni yaxshi ko‘rasanmi?',ans:'نعم، أحب الشاي!',k:['نعم','لا','أحب']}],
 [{ru:'أهلا! هل عندك أخ أو أخت؟',uz:'Salom! Aka-uka yoki opa-singling bormi?',ans:'نعم، عندي أخ.',k:['نعم','لا','عندي','أخ','أخت']},
  {ru:'أين تسكن؟',uz:'Qayerda yashaysan?',ans:'أسكن في طشقند.',k:['أسكن','في']},
  {ru:'ماذا تعمل؟',uz:'Nima ish qilasan?',ans:'أنا طالب.',k:['طالب','طالبة','أعمل','معلم','طبيب']},
  {ru:'ماذا تحب أن تفعل في العطلة؟',uz:'Dam olish kunida nima qilishni yaxshi ko‘rasan?',ans:'أحب القراءة والمشي.',k:['أحب','القراءة','المشي','الرياضة']},
  {ru:'إلى اللقاء!',uz:'Ko‘rishguncha!',ans:'إلى اللقاء!',k:['لقاء','سلامة']}],
 [{ru:'مساء الخير! إلى أين تسافر؟',uz:'Xayrli kech! Qayerga safar qilyapsiz?',ans:'أسافر إلى القاهرة.',k:['أسافر','إلى']},
  {ru:'هل زرت مصر من قبل؟',uz:'Ilgari Misrga kelganmisiz?',ans:'لا، هذه أول مرة.',k:['لا','نعم','أول','زرت']},
  {ru:'هل عندك تذكرة؟',uz:'Chiptangiz bormi?',ans:'نعم، هذه تذكرتي.',k:['نعم','تذكرة','تذكرتي']},
  {ru:'ماذا تريد أن ترى هناك؟',uz:'U yerda nimani ko‘rishni xohlaysiz?',ans:'أريد أن أرى الأهرام.',k:['أريد','أرى','الأهرام']},
  {ru:'رحلة سعيدة!',uz:'Safaringiz yaxshi o‘tsin!',ans:'شكرا جزيلا!',k:['شكرا']}]
];
const SENT=SS([['هذه أمي.','Bu mening onam.'],['ما اسمك؟','Isming nima?'],['أسكن في طشقند.','Men Toshkentda yashayman.'],['عندي أخوان.','Mening ikki akam bor.'],['السماء زرقاء.','Osmon ko‘k.'],['أشرب الشاي كل صباح.','Har tong choy ichaman.'],['أين المحطة؟','Bekat qayerda?'],['سافرت إلى القاهرة في السنة الماضية.','O‘tgan yili Qohiraga bordim.'],['هو يقرأ كتابا.','U kitob o‘qiyapti.'],['نحن ذاهبون إلى المتحف.','Biz muzeyga ketyapmiz.'],['لم أزر المغرب أبدا.','Hech qachon Marokashga bormaganman.'],['إذا نزل المطر سنبقى في البيت.','Yomg‘ir yog‘sa, uyda qolamiz.'],['بني هذا المسجد قبل ألف سنة.','Bu masjid ming yil oldin qurilgan.'],['أريد فنجان قهوة.','Bir piyola qahva xohlayman.'],['يعمل هنا منذ سنوات.','U bu yerda yillardan beri ishlaydi.'],['تعلم العربية يفتح أبوابا كثيرة.','Arab tilini o‘rganish ko‘p eshiklarni ochadi.']]);
/* sayohat: Qohira (A1 markazi) → Marrakash. lon/lat — mini xarita uchun. Mavzu bosqichlar sonidan avtomatik yoziladi */
const CITIES=[
 {id:'qohira',name:'Qohira',ru:'القاهرة',topic:'',lon:31.24,lat:30.04,fact:'Qohira — Afrika va Arab dunyosidagi eng katta shaharlardan biri, uning yonida Giza ehromlari turibdi.',L:[]},
 {id:'iskand',name:'Iskandariya',ru:'الإسكندرية',topic:'',lon:29.92,lat:31.2,fact:'Iskandariyaga miloddan avvalgi 331-yilda Iskandar Zulqarnayn asos solgan.',L:[]},
 {id:'luksor',name:'Luksor',ru:'الأقصر',topic:'',lon:32.64,lat:25.69,fact:'Luksor — qadimgi Fiva shahri o‘rnida, Karnak ibodatxonasi dunyodagi eng katta ibodatxona majmualaridan.',L:[]},
 {id:'amman',name:'Amman',ru:'عمان',topic:'',lon:35.93,lat:31.95,fact:'Amman tepaliklar ustiga qurilgan, markazida qadimgi Rim amfiteatri saqlangan.',L:[]},
 {id:'petra',name:'Petra',ru:'البتراء',topic:'',lon:35.44,lat:30.33,fact:'Petra — pushti qoyaga o‘yib qurilgan qadimgi Nabatiylar shahri.',L:[]},
 {id:'bayrut',name:'Bayrut',ru:'بيروت',topic:'',lon:35.5,lat:33.89,fact:'Bayrut — O‘rtayer dengizi bo‘yidagi qadimiy shahar, ortida Livan tog‘lari ko‘tariladi.',L:[]},
 {id:'dubay',name:'Dubay',ru:'دبي',topic:'',lon:55.27,lat:25.2,fact:'Dubaydagi Burj Xalifa — dunyodagi eng baland bino (828 m).',L:[]},
 {id:'abudabi',name:'Abu-Dabi',ru:'أبوظبي',topic:'',lon:54.37,lat:24.45,fact:'Abu-Dabidagi Shayx Zoyid masjidi 82 ta oq gumbazga ega.',L:[]},
 {id:'maskat',name:'Masqat',ru:'مسقط',topic:'',lon:58.41,lat:23.59,fact:'Masqat — Ummon poytaxti, uni tog‘lar va qadimiy qal’alar o‘rab turadi.',L:[]},
 {id:'tunis',name:'Tunis',ru:'تونس',topic:'',lon:10.18,lat:36.8,fact:'Tunis yaqinida qadimgi Karfagen shahrining xarobalari bor.',L:[]},
 {id:'fes',name:'Fes',ru:'فاس',topic:'',lon:-5.0,lat:34.03,fact:'Fesdagi al-Qarawiyyin 859-yilda ochilgan va dunyodagi eng qadimgi universitet hisoblanadi.',L:[]},
 {id:'marr',name:'Marrakash',ru:'مراكش',topic:'',lon:-7.99,lat:31.63,fact:'Marrakashdagi Jamaa al-Fna maydoni kechqurun katta ochiq bozorga aylanadi.',L:[]}
];
const NODES=[[30.55,92.51],[69.45,84.51],[30.55,76.5],[69.45,68.5],[30.55,60.49],[69.45,52.49],[30.55,44.48],[69.45,36.48],[30.55,28.47],[69.45,20.47],[30.55,12.46],[69.45,4.46]];
CITIES.forEach((c,i)=>{[c.x,c.y]=NODES[i]});
const LVMAP={qohira:'A1',iskand:'A2',luksor:'A2',amman:'B1',petra:'B1',bayrut:'B2',dubay:'B2',abudabi:'C1',maskat:'C1',tunis:'C2',fes:'C2',marr:'C2'};
CITIES.forEach(c=>c.lv=LVMAP[c.id]);
CITIES[0].topic='12 tuman · 145 mashq';CITIES[0].L=[];
/* Qohira tumanlari (data/a1.js dagi A1MSK) */
const MNODE=[[30.6,92.57],[69.4,84.65],[30.6,76.72],[69.4,68.8],[30.6,60.88],[69.4,52.96],[30.6,45.03],[69.4,37.11],[30.6,29.19],[69.4,21.26],[30.6,13.34],[69.4,5.42]];
/* mini xarita: Arab dunyosi (juda taxminiy chegara) */
const OUTLINE=[[-17,21],[-13,27.5],[-9.8,29.5],[-6,35.8],[0,35.9],[10,37.3],[11,33.5],[20,31],[25,31.5],[32,31.3],[35.5,33.5],[36,36.8],[42,37.2],[48,30],[56.3,26.2],[59.8,22.5],[52,16.5],[43,12.7],[36.5,13.5],[24,20],[16,23.5],[12,23.5],[4,19],[-5,16],[-12,15]];
const MAP_BOX={lon0:-19,lonW:81,lat0:40,latH:30};
/* chizilgan xarita (courses/mapart.js): sahro — qum rangli yer, palmalar */
const MAP_ART={g:['#f1d796','#e6c77a'],trees:['palm'],ponds:2,dense:.42,r:['#c9a35a','#e9cf8e'],flowers:['#d9b46a','#c7a05a'],
 lm:{qohira:['pyramids'],iskand:['lighthouse'],luksor:['columns',{n:6}],amman:['columns',{ruin:1}],petra:['arch',{c:'#e2a07e',d:'#a8563a',dome:0}],bayrut:['mountain',{snow:1}],
  dubay:['tower'],abudabi:['dome',{m:4,c:'#f4f1ea',b:'#efe8da'}],maskat:['castle',{hill:1}],tunis:['arch'],fes:['arch',{c:'#e8d3a8',d:'#2f6fb3',dome:0}],marr:['minaret']},
 hub:{lm:[['dome',{m:2,c:'#d9c08a',b:'#efe3c6'}],['arch',{c:'#e8d3a8',d:'#8a4a2a',dome:0}],['tower'],['skyline'],['columns',{flat:1,n:6}],['castle'],['minaret'],['arch',{c:'#e8d3a8',d:'#8a4a2a'}],['lake'],['skyline'],['dome',{m:4,c:'#d9c08a',b:'#efe3c6'}],['pyramids']],
  river:1,roofs:['#d9b47a','#c9925a','#e3c58f']}};
const GEN={m:'Muzakkar (مذكر)',f:'Muannas (مؤنث)',n:'—'};
const HUB='qohira';
const HELLO='مرحبا!';
const SELF_RE=/^(اسمي)\s+(.+)$/;
const SELF_INTRO=n=>'اسمي '+(n||'شهرخ')+'.';
