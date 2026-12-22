/* ============================================================
   INGLIZ TILI — TO‘LIQ KURS (A1–C2)
   Format courses/ru/course.js bilan bir xil. Maydon nomi `ru` —
   "o'rganilayotgan tildagi matn" degani (bu yerda inglizcha).
   Darslar: data/a1.js (London tumanlari), data/a2..c2.js (shaharlar), data/*x.js (qo'shimcha).
   Rasm va Piper audio hali yo'q: xarita courses/mapart.js da chiziladi, ovoz — brauzer ovozi.
   ============================================================ */
const VOC={
 A1:{topic:'Mevalar va ovqat',quiz:'Ovqat',w:W([['apple','olma','ep-l','🍎'],['banana','banan','bə-naa-nə','🍌'],['orange','apelsin','o-rinj','🍊'],['grapes','uzum','greyps','🍇'],['bread','non','bred','🍞'],['water','suv','vo-tə','💧'],['milk','sut','milk','🥛'],['tea','choy','tii','🍵'],['egg','tuxum','eg','🥚'],['cheese','pishloq','chiiz','🧀']])},
 A2:{topic:'Oila va uy',quiz:'Oila',w:W([['mother','ona','ma-zə','👩'],['father','ota','faa-zə','👨'],['brother','aka-uka','bra-zə','👦'],['sister','opa-singil','sis-tə','👧'],['grandmother','buvi','gren-ma-zə','👵'],['grandfather','bobo','gren-faa-zə','👴'],['house','uy','haus','🏠'],['kitchen','oshxona','ki-chin','🍳'],['bedroom','yotoqxona','bed-ruum','🛏️'],['garden','bog‘','gaa-dn','🌳']])},
 B1:{topic:'Shahar va sayohat',quiz:'Sayohat',w:W([['city','shahar','si-ti','🏙️'],['street','ko‘cha','striit','🛣️'],['train','poyezd','treyn','🚆'],['plane','samolyot','pleyn','✈️'],['ticket','chipta','ti-kit','🎫'],['station','bekat','stey-shn','🚉'],['hotel','mehmonxona','hou-tel','🏨'],['luggage','yuk','la-gij','🧳'],['map','xarita','mep','🗺️'],['journey','safar','djö-ni','🧭']])},
 B2:{topic:'Ish va o‘qish',quiz:'Ish',w:W([['job','ish','djob','💼'],['doctor','shifokor','dok-tə','🩺'],['teacher','o‘qituvchi','tii-chə','🧑‍🏫'],['computer','kompyuter','kəm-pyuu-tə','💻'],['salary','maosh','se-lə-ri','💷'],['meeting','yig‘ilish','mii-ting','🤝'],['colleague','hamkasb','ko-liig','🧑‍💼'],['deadline','muddat','ded-layn','📅'],['research','tadqiqot','ri-söch','🔬'],['degree','diplom','di-grii','🎓']])},
 C1:{topic:'Tushunchalar',quiz:'Tushunchalar',w:W([['freedom','erkinlik','frii-dəm','🕊️'],['success','muvaffaqiyat','sək-ses','🏆'],['experience','tajriba','iks-pi-ri-əns','🧪'],['decision','qaror','di-si-jn','⚖️'],['future','kelajak','fyuu-chə','🔮'],['society','jamiyat','sə-say-ə-ti','👥'],['evidence','dalil','e-vi-dəns','🔎'],['perspective','nuqtai nazar','pə-spek-tiv','🔭'],['consequence','oqibat','kon-si-kwəns','➡️'],['equality','tenglik','i-kwo-li-ti','🟰']])},
 C2:{topic:'Iboralar',quiz:'Iboralar',w:W([['piece of cake','juda oson','piis əv keyk','🍰'],['break the ice','muzni eritmoq','breyk zi ays','🧊'],['under the weather','tobi yo‘q','an-də zə we-zə','🤒'],['once in a blue moon','juda kam','wans in ə bluu muun','🌕'],['in a nutshell','qisqasi','in ə nat-shel','🥜'],['hit the books','qattiq o‘qimoq','hit zə buks','📚'],['spill the beans','sirni ochmoq','spil zə biinz','🫘'],['the last straw','sabr kosasi to‘ldi','zə laast stroo','🥤'],['call it a day','ishni tugatmoq','kool it ə dey','🌇'],['against all odds','hamma narsaga qaramay','ə-genst ool odz','🍀']])}
};
const PHR=SS([['Hello!','Salom!'],['Thank you!','Rahmat!'],['Please!','Iltimos!'],['Goodbye!','Xayr!'],['Yes','Ha'],['No','Yo‘q'],['Sorry','Kechirasiz'],['How are you?','Ahvolingiz qalay?'],['Good morning!','Xayrli tong!'],['Good night!','Xayrli tun!'],['Excuse me!','Kechirasiz!'],['See you later!','Keyinroq ko‘rishamiz!'],['Nice to meet you!','Tanishganimdan xursandman!'],['You’re welcome!','Arzimaydi!']]);
/* alifbo: harf, o'qilishi, misol so'z, tarjimasi */
const ABC=[['A','ey','apple','olma'],['B','bii','ball','to‘p'],['C','sii','cat','mushuk'],['D','dii','dog','it'],['E','ii','egg','tuxum'],['F','ef','fish','baliq'],['G','djii','girl','qiz'],['H','eych','house','uy'],['I','ay','ice','muz'],['J','djey','juice','sharbat'],['K','key','key','kalit'],['L','el','lemon','limon'],['M','em','milk','sut'],['N','en','nose','burun'],['O','ou','orange','apelsin'],['P','pii','pen','ruchka'],['Q','kyuu','queen','qirolicha'],['R','aa','rain','yomg‘ir'],['S','es','sun','quyosh'],['T','tii','tea','choy'],['U','yuu','umbrella','soyabon'],['V','vii','van','furgon'],['W','dabl-yuu','water','suv'],['X','eks','box','quti'],['Y','vay','yes','ha'],['Z','zed','zebra','zebra']].map(([L,s,w,uz])=>({L,s,w,uz}));
const TALK=[
 [{ru:'Hi! What is your name?',uz:'Salom! Isming nima?',ans:'My name is …',k:['name','my','i am','i\'m']},
  {ru:'Nice to meet you! How are you?',uz:'Tanishganimdan xursandman! Ahvoling qalay?',ans:'I am fine, thank you!',k:['fine','good','great','ok','thank']},
  {ru:'Where are you from?',uz:'Qayerdansan?',ans:'I am from Uzbekistan.',k:['from','uzbekistan','tashkent']},
  {ru:'How old are you?',uz:'Necha yoshdasan?',ans:'I am twenty years old.',k:['years','old','i am','i\'m']},
  {ru:'Do you like tea?',uz:'Choyni yoqtirasanmi?',ans:'Yes, I do!',k:['yes','no','like','do']}],
 [{ru:'Hello! Do you have a brother or a sister?',uz:'Salom! Aka-uka yoki opa-singling bormi?',ans:'Yes, I have a brother.',k:['yes','no','have','brother','sister']},
  {ru:'Where do you live?',uz:'Qayerda yashaysan?',ans:'I live in Tashkent.',k:['live','in ']},
  {ru:'What do you do?',uz:'Nima ish qilasan?',ans:'I am a student.',k:['student','work','teacher','i am','i\'m']},
  {ru:'What do you like doing at the weekend?',uz:'Dam olish kunlari nima qilishni yoqtirasan?',ans:'I like reading and walking.',k:['like','love','enjoy','play','read']},
  {ru:'See you soon!',uz:'Ko‘rishguncha!',ans:'See you!',k:['see','bye','goodbye']}],
 [{ru:'Good afternoon! Where are you going?',uz:'Xayrli kun! Qayerga ketyapsiz?',ans:'I am going to London.',k:['going','to ','london']},
  {ru:'Have you ever been to Britain before?',uz:'Ilgari Britaniyada bo‘lganmisiz?',ans:'No, this is my first time.',k:['no','yes','first','been','never']},
  {ru:'Do you have a ticket?',uz:'Chiptangiz bormi?',ans:'Yes, here is my ticket.',k:['yes','ticket','here']},
  {ru:'What would you like to see there?',uz:'U yerda nimani ko‘rishni xohlaysiz?',ans:'I would like to see Big Ben.',k:['would','like','see','want','visit']},
  {ru:'Have a nice trip!',uz:'Safaringiz yaxshi o‘tsin!',ans:'Thank you very much!',k:['thank']}]
];
const SENT=SS([['This is my mother.','Bu mening onam.'],['What is your name?','Isming nima?'],['I live in Tashkent.','Men Toshkentda yashayman.'],['I have two brothers.','Mening ikkita akam bor.'],['The sky is blue.','Osmon ko‘k.'],['I drink tea every morning.','Har tong choy ichaman.'],['Where is the station?','Bekat qayerda?'],['I went to London last year.','O‘tgan yili Londonga bordim.'],['She is reading a book.','U kitob o‘qiyapti.'],['We are going to the museum.','Biz muzeyga ketyapmiz.'],['I have never been to Scotland.','Men hech qachon Shotlandiyada bo‘lmaganman.'],['If it rains, we will stay at home.','Yomg‘ir yog‘sa, uyda qolamiz.'],['The bridge was built in 1864.','Ko‘prik 1864-yilda qurilgan.'],['I would like a cup of coffee.','Bir piyola qahva olmoqchiman.'],['He has been working here for years.','U bu yerda yillardan beri ishlaydi.'],['Learning English opens many doors.','Ingliz tilini o‘rganish ko‘p eshiklarni ochadi.']]);
/* sayohat: London (A1 markazi) → Edinburg. lon/lat — mini xarita uchun. Mavzu (topic) bosqichlar sonidan avtomatik yoziladi */
const CITIES=[
 {id:'london',name:'London',ru:'London',topic:'',lon:-0.13,lat:51.5,fact:'Londondagi Big Ben soati 1859-yildan beri vaqtni ko‘rsatib kelmoqda.',L:[]},
 {id:'oxford',name:'Oksford',ru:'Oxford',topic:'',lon:-1.26,lat:51.75,fact:'Oksford — ingliz tilida so‘zlashuvchi dunyodagi eng qadimgi universitet shahri.',L:[]},
 {id:'cambr',name:'Kembrij',ru:'Cambridge',topic:'',lon:0.12,lat:52.2,fact:'Kembrij universitetida Nyuton va Darvin tahsil olgan.',L:[]},
 {id:'bath',name:'Bat',ru:'Bath',topic:'',lon:-2.36,lat:51.38,fact:'Bat shahridagi issiq buloqlardan rimliklar 2000 yil oldin foydalanishgan.',L:[]},
 {id:'bristol',name:'Bristol',ru:'Bristol',topic:'',lon:-2.6,lat:51.45,fact:'Bristoldagi Klifton osma ko‘prigi 1864-yilda ochilgan va daryodan 75 metr balandda turadi.',L:[]},
 {id:'cardiff',name:'Kardiff',ru:'Cardiff',topic:'',lon:-3.18,lat:51.48,fact:'Kardiff — Uels poytaxti, bu yerda yo‘l belgilari ikki tilda yoziladi.',L:[]},
 {id:'liver',name:'Liverpul',ru:'Liverpool',topic:'',lon:-2.98,lat:53.41,fact:'Liverpul — “Bitlz” guruhining vatani va mashhur port shahri.',L:[]},
 {id:'manch',name:'Manchester',ru:'Manchester',topic:'',lon:-2.24,lat:53.48,fact:'Manchesterda 1830-yilda dunyodagi birinchi yo‘lovchi temir yo‘li bekatlaridan biri ochilgan.',L:[]},
 {id:'york',name:'York',ru:'York',topic:'',lon:-1.08,lat:53.96,fact:'York shahar devorlari — Angliyadagi eng uzun saqlanib qolgan o‘rta asr devorlari.',L:[]},
 {id:'lakes',name:'Ko‘llar o‘lkasi',ru:'Lake District',topic:'',lon:-3.05,lat:54.45,fact:'Ko‘llar o‘lkasi — Angliyaning eng katta milliy bog‘i, shoir Vordsvortning vatani.',L:[]},
 {id:'glasgow',name:'Glazgo',ru:'Glasgow',topic:'',lon:-4.25,lat:55.86,fact:'Glazgo — Shotlandiyaning eng katta shahri, bir paytlar kemasozlik markazi bo‘lgan.',L:[]},
 {id:'edin',name:'Edinburg',ru:'Edinburgh',topic:'',lon:-3.19,lat:55.95,fact:'Edinburg qal’asi qadimgi so‘ngan vulqon qoyasi ustiga qurilgan.',L:[]}
];
const NODES=[[30.55,92.51],[69.45,84.51],[30.55,76.5],[69.45,68.5],[30.55,60.49],[69.45,52.49],[30.55,44.48],[69.45,36.48],[30.55,28.47],[69.45,20.47],[30.55,12.46],[69.45,4.46]];
CITIES.forEach((c,i)=>{[c.x,c.y]=NODES[i]});
const LVMAP={london:'A1',oxford:'A2',cambr:'A2',bath:'B1',bristol:'B1',cardiff:'B2',liver:'B2',manch:'C1',york:'C1',lakes:'C2',glasgow:'C2',edin:'C2'};
CITIES.forEach(c=>c.lv=LVMAP[c.id]);
CITIES[0].topic='12 tuman · 360 mashq';CITIES[0].L=[];
/* London tumanlari (data/a1.js dagi A1MSK) */
const MNODE=[[30.6,92.57],[69.4,84.65],[30.6,76.72],[69.4,68.8],[30.6,60.88],[69.4,52.96],[30.6,45.03],[69.4,37.11],[30.6,29.19],[69.4,21.26],[30.6,13.34],[69.4,5.42]];
/* mini xarita: Buyuk Britaniya (taxminiy chegara) */
const OUTLINE=[[-5.7,50],[-3.5,50.3],[-1,50.7],[1.4,51.2],[1.7,52.7],[0.3,53.4],[-0.1,54.5],[-1.6,55.6],[-2,57.6],[-3.3,58.6],[-5,58.6],[-6.2,57.5],[-5.6,56.3],[-5,55],[-3,54.9],[-3.4,54],[-3,53.3],[-4.6,52.8],[-4.2,52.2],[-5.2,51.7],[-3,51.4],[-4.2,51.2]];
const MAP_BOX={lon0:-13,lonW:20,lat0:59.5,latH:10};
/* chizilgan xarita (courses/mapart.js): yer rangi, daraxtlar, har shahar yonidagi bino */
const MAP_ART={g:['#8fd86a','#7ccb5a'],trees:['round','round','pine'],ponds:2,
 lm:{london:['bigben'],oxford:['dome',{c:'#8f969d',b:'#e8d6a4',m:0}],cambr:['church'],bath:['columns',{flat:1,n:6}],bristol:['bridge'],cardiff:['castle'],
  liver:['clock'],manch:['stadium'],york:['church'],lakes:['lake'],glasgow:['tower'],edin:['castle',{hill:1}]},
 hub:{lm:[['bigben'],['arch'],['clock'],['castle'],['columns',{flat:1,n:5}],['skyline'],['dome',{c:'#8f969d',b:'#e8d6a4',m:0}],['columns',{n:4}],['arch'],['clock'],['skyline'],['lake']],
  river:1,roofs:['#b5523b','#8a5a44','#5f7898','#c0504d']}};
const GEN={m:'Masculine (he)',f:'Feminine (she)',n:'Neuter (it)'};
const HUB='london';
const HELLO='Hello!';
const SELF_RE=/^(my name is)\s+(.+)$/i;
const SELF_INTRO=n=>'My name is '+(n||'Shohrukh')+'.';
