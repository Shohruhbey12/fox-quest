/* ============================================================
   RUS TILI KURSI (courses/index.js dagi COURSES.ru shu faylni yuklaydi)
   Bu yerda faqat shu tilga xos narsalar: lug'at, alifbo, suhbatlar,
   sayohat shaharlari (CITIES), xarita tugunlari va mini xarita chegarasi.
   Maydon nomi `ru` — tarixiy: "o'rganilayotgan tildagi matn" degani
   (boshqa kurslarda ham shu nom ishlatiladi, masalan en kursida ru:'apple').
   Yordamchilar (W, SS, vL, dL, bL, qL, tL, topic, big) index.html da.
   ============================================================ */
const VOC={
 A1:{topic:'Mevalar va ovqat',quiz:'Salomlashish',w:W([['яблоко','olma','yab-la-ka','🍎'],['банан','banan','ba-nan','🍌'],['апельсин','apelsin','a-pil-sin','🍊'],['груша','nok','gru-sha','🍐'],['виноград','uzum','vi-na-grat','🍇'],['арбуз','tarvuz','ar-bus','🍉'],['вишня','olcha','vish-nya','🍒'],['клубника','qulupnay','klub-ni-ka','🍓'],['хлеб','non','xlep','🍞'],['молоко','sut','ma-la-ko','🥛'],['вода','suv','va-da','💧'],['чай','choy','chay','🍵'],['сыр','pishloq','sir','🧀'],['яйцо','tuxum','yay-tso','🥚'],['мясо','go‘sht','mya-sa','🥩']])},
 A2:{topic:'Oila va uy',quiz:'Oila',w:W([['мама','ona','ma-ma','👩'],['папа','ota','pa-pa','👨'],['брат','aka-uka','brat','👦'],['сестра','opa-singil','sis-tra','👧'],['бабушка','buvi','ba-bush-ka','👵'],['дедушка','bobo','de-dush-ka','👴'],['дом','uy','dom','🏠'],['кошка','mushuk','kosh-ka','🐈'],['собака','it','sa-ba-ka','🐕'],['семья','oila','sim-ya','👪']])},
 B1:{topic:'Shahar va sayohat',quiz:'Sayohat',w:W([['город','shahar','go-rat','🏙️'],['улица','ko‘cha','u-li-tsa','🛣️'],['поезд','poyezd','po-yist','🚆'],['самолёт','samolyot','sa-ma-lyot','✈️'],['билет','chipta','bi-let','🎫'],['гостиница','mehmonxona','gas-ti-ni-tsa','🏨'],['вокзал','vokzal','vag-zal','🚉'],['магазин','do‘kon','ma-ga-zin','🏪'],['больница','shifoxona','bal-ni-tsa','🏥'],['деньги','pul','den-gi','💵']])},
 B2:{topic:'Ish va o‘qish',quiz:'Ish',w:W([['работа','ish','ra-bo-ta','💼'],['врач','shifokor','vrach','🩺'],['учитель','o‘qituvchi','u-chi-tel','🧑‍🏫'],['компьютер','kompyuter','kam-pyu-ter','💻'],['книга','kitob','kni-ga','📖'],['университет','universitet','u-ni-ver-si-tet','🎓'],['встреча','uchrashuv','fstre-cha','🤝'],['зарплата','maosh','zar-pla-ta','💰'],['письмо','xat','pis-mo','✉️'],['задача','vazifa','za-da-cha','📝']])},
 C1:{topic:'Tushunchalar',quiz:'Tushunchalar',w:W([['свобода','erkinlik','sva-bo-da','🕊️'],['успех','muvaffaqiyat','us-pex','🏆'],['опыт','tajriba','o-pit','🧪'],['решение','qaror','ri-she-ni-ye','⚖️'],['будущее','kelajak','bu-du-shi-ye','🔭'],['знание','bilim','zna-ni-ye','🧠'],['мечта','orzu','mich-ta','🌠'],['природа','tabiat','pri-ro-da','🌿']])},
 C2:{topic:'Iboralar',quiz:'Iboralar',w:W([['водить за нос','aldab yurmoq','va-dit za nos','👃'],['как по маслу','hammasi silliq','kak pa mas-lu','🧈'],['вешать нос','tushkunlikka tushmoq','ve-shat nos','😔'],['на седьмом небе','juda baxtli','na sid-mom ne-be','☁️'],['гора с плеч','yuk yengillashdi','ga-ra s plech','⛰️'],['душа в душу','ahil-inoq','du-sha v du-shu','💞'],['с иголочки','yangi-yangi','s i-go-lach-ki','🪡'],['бить баклуши','bekorchilik qilmoq','bit bak-lu-shi','🪵']])}
};
const PHR=[['Привет!','Salom!'],['Спасибо!','Rahmat!'],['Пожалуйста!','Iltimos!'],['До свидания!','Xayr!'],['Да','Ha'],['Нет','Yo‘q'],['Извините','Kechirasiz'],['Как дела?','Ishlaringiz qalay?'],['Доброе утро!','Xayrli tong!'],['Спокойной ночи!','Xayrli tun!']].map(([ru,uz])=>({ru,uz}));
const ABC=[['А','a','арбуз','tarvuz'],['Б','b','банан','banan'],['В','v','вода','suv'],['Г','g','город','shahar'],['Д','d','дом','uy'],['Е','ye','еда','ovqat'],['Ё','yo','ёж','tipratikan'],['Ж','j','журнал','jurnal'],['З','z','зебра','zebra'],['И','i','игра','o‘yin'],['Й','y (qisqa)','йогурт','yogurt'],['К','k','кот','mushuk'],['Л','l','лимон','limon'],['М','m','мама','ona'],['Н','n','нос','burun'],['О','o','окно','deraza'],['П','p','папа','ota'],['Р','r','рыба','baliq'],['С','s','сок','sharbat'],['Т','t','торт','tort'],['У','u','утро','tong'],['Ф','f','фрукт','meva'],['Х','x','хлеб','non'],['Ц','ts','цирк','sirk'],['Ч','ch','чай','choy'],['Ш','sh','школа','maktab'],['Щ','sh’ (yumshoq)','щука','cho‘rtan baliq'],['Ъ','qattiqlik belgisi','подъезд','podyezd'],['Ы','i (qalin)','сыр','pishloq'],['Ь','yumshatish belgisi','соль','tuz'],['Э','e','экран','ekran'],['Ю','yu','юбка','yubka'],['Я','ya','яблоко','olma']].map(([L,s,w,uz])=>({L,s,w,uz}));
const TALK=[
 [{ru:'Привет! Как тебя зовут?',uz:'Salom! Isming nima?',ans:'Меня зовут '+'…',k:['зовут','меня','я ']},
  {ru:'Очень приятно! Как дела?',uz:'Juda yoqimli! Ishlaring qalay?',ans:'Хорошо, спасибо!',k:['хорош','нормаль','отлич','спасибо','плохо']},
  {ru:'Откуда ты?',uz:'Qayerdansan?',ans:'Я из Узбекистана.',k:['из','узбекистан','ташкент']},
  {ru:'Ты любишь чай?',uz:'Choyni yaxshi ko‘rasanmi?',ans:'Да, люблю!',k:['да','нет','люблю']}],
 [{ru:'Здравствуй! У тебя есть брат или сестра?',uz:'Salom! Aka-uka yoki opa-singling bormi?',ans:'Да, у меня есть брат.',k:['есть','нет','брат','сестр']},
  {ru:'Где ты живёшь?',uz:'Qayerda yashaysan?',ans:'Я живу в Ташкенте.',k:['живу','в ']},
  {ru:'Что ты делаешь вечером?',uz:'Kechqurun nima qilasan?',ans:'Вечером я читаю книгу.',k:['я ','читаю','смотрю','играю','отдыхаю']},
  {ru:'Отлично! До встречи!',uz:'Zo‘r! Ko‘rishguncha!',ans:'До встречи!',k:['до','пока','встреч','свидан']}],
 [{ru:'Добрый день! Куда вы едете?',uz:'Xayrli kun! Qayerga ketyapsiz?',ans:'Я еду в Москву.',k:['еду','в ','лечу']},
  {ru:'У вас есть билет?',uz:'Chiptangiz bormi?',ans:'Да, вот мой билет.',k:['да','билет','вот']},
  {ru:'Как долго вы будете в городе?',uz:'Shaharda qancha vaqt bo‘lasiz?',ans:'Одну неделю.',k:['недел','день','дня','дней','месяц']},
  {ru:'Хорошей поездки!',uz:'Safaringiz yaxshi o‘tsin!',ans:'Спасибо большое!',k:['спасибо']}]
];
/* A1 qo'shimcha mavzular va mashqlar */
const A1S={
 greet:W([['привет','salom','pri-vet','👋'],['здравствуйте','assalomu alaykum','zdrast-vuy-tye','🙋'],['спасибо','rahmat','spa-si-ba','🙏'],['пожалуйста','iltimos','pa-zha-lus-ta','🤲'],['до свидания','xayr','da svi-da-ni-ya','🚶'],['да','ha','da','✅'],['нет','yo‘q','net','❌'],['извините','kechirasiz','iz-vi-ni-tye','😅'],['доброе утро','xayrli tong','dob-ra-ye ut-ra','🌅'],['спокойной ночи','xayrli tun','spa-koy-noy no-chi','🌙']]),
 num:W([['один','bir','a-din','1️⃣'],['два','ikki','dva','2️⃣'],['три','uch','tri','3️⃣'],['четыре','to‘rt','chi-ti-ri','4️⃣'],['пять','besh','pyat','5️⃣'],['шесть','olti','shest','6️⃣'],['семь','yetti','syem','7️⃣'],['восемь','sakkiz','vo-sim','8️⃣'],['девять','to‘qqiz','de-vit','9️⃣'],['десять','o‘n','de-sit','🔟']]),
 col:W([['красный','qizil','kras-niy','🔴'],['синий','ko‘k','si-niy','🔵'],['зелёный','yashil','zi-lyo-niy','🟢'],['жёлтый','sariq','zhol-tiy','🟡'],['белый','oq','be-liy','⚪'],['чёрный','qora','chor-niy','⚫'],['оранжевый','to‘q sariq','a-ran-zhe-viy','🟠'],['коричневый','jigarrang','ka-rich-ni-viy','🟤'],['фиолетовый','binafsha','fi-a-le-ta-viy','🟣']]),
 ani:W([['корова','sigir','ka-ro-va','🐄'],['лошадь','ot','lo-shat','🐎'],['курица','tovuq','ku-ri-tsa','🐔'],['птица','qush','pti-tsa','🐦'],['медведь','ayiq','mid-vet','🐻'],['лиса','tulki','li-sa','🦊'],['заяц','quyon','za-yats','🐇'],['волк','bo‘ri','volk','🐺'],['мышь','sichqon','mish','🐭'],['рыба','baliq','ri-ba','🐟']]),
 sch:W([['ручка','ruchka','ruch-ka','🖊️'],['карандаш','qalam','ka-ran-dash','✏️'],['тетрадь','daftar','tit-rat','📓'],['стул','stul','stul','🪑'],['сумка','sumka','sum-ka','👜'],['дверь','eshik','dver','🚪'],['окно','deraza','ak-no','🪟'],['школа','maktab','shko-la','🏫'],['урок','dars','u-rok','📚'],['ученик','o‘quvchi','u-chi-nik','🧑‍🎓']])
};
/* shaharlar bo'yicha gaplar (gap tuzish mashqi) */
const SEN={
 spb:SS([['У меня два брата.','Mening ikkita akam bor.'],['Мне десять лет.','Men o‘n yoshdaman.'],['Здесь три окна.','Bu yerda uchta deraza bor.'],['Я вижу пять птиц.','Men beshta qushni ko‘ryapman.']]),
 nnov:SS([['Небо синее.','Osmon ko‘k.'],['Трава зелёная.','O‘t yashil.'],['Моя сумка чёрная.','Mening sumkam qora.'],['Это красное яблоко.','Bu qizil olma.']]),
 qozon:SS([['Я люблю чай.','Men choyni yaxshi ko‘raman.'],['Я пью воду.','Men suv ichaman.'],['Я ем хлеб и сыр.','Men non va pishloq yeyman.'],['Я пью молоко.','Men sut ichaman.']]),
 sibir:SS([['Это большой медведь.','Bu katta ayiq.'],['Лиса живёт в лесу.','Tulki o‘rmonda yashaydi.'],['У меня есть кошка.','Mening mushugim bor.'],['Рыба плавает.','Baliq suzadi.']]),
 nsk:SS([['Где моя ручка?','Mening ruchkam qayerda?'],['Это моя школа.','Bu mening maktabim.'],['У меня есть тетрадь.','Mening daftarim bor.'],['Учитель в классе.','O‘qituvchi sinfda.']])
};
const SENT=[...Object.values(SEN).flat(),...SS([['Это моя мама.','Bu mening onam.'],['Как тебя зовут?','Isming nima?'],['Я живу в Ташкенте.','Men Toshkentda yashayman.']])];
const A1ALL=[...VOC.A1.w,...A1S.greet,...A1S.num,...A1S.col,...A1S.ani,...A1S.sch];
/* Rossiya bo'ylab sayohat: har shahar — bitta mavzu. x,y — img/russia.webp dagi joyi (%), lon/lat — mini xarita uchun */
const CITIES=[
 {id:'moskva',lv:'A1',name:'Moskva',ru:'Москва',topic:'Salomlashish',lon:37.6,lat:55.8,fact:'Moskva metrosida 250 dan ortiq bekat bor. Ba’zi bekatlari saroyga o‘xshaydi!',
  L:[{t:'alif',name:'Rus alifbosi',sub:'33 ta harf va talaffuz',em:'flag_ru',xp:20},vL(A1S.greet,'Salomlashish'),dL(A1S.greet,'Salomlashish'),tL(0),qL(PHR,'Salomlashish')]},
 {id:'spb',lv:'A1',name:'Sankt-Peterburg',ru:'Санкт-Петербург',topic:'Raqamlar 1–10',lon:30.3,lat:59.9,fact:'Sankt-Peterburgda 300 dan ortiq ko‘prik bor. Uni “Shimoliy Venetsiya” deb atashadi.',L:topic(A1S.num,'Raqamlar',SEN.spb)},
 {id:'nnov',lv:'A1',name:'Nijniy Novgorod',ru:'Нижний Новгород',topic:'Ranglar',lon:44,lat:56.3,fact:'Nijniy Novgorod Volga va Oka daryolari qo‘shiladigan joyda qurilgan. Uning qizil Kremli 500 yoshdan oshgan.',L:topic(A1S.col,'Ranglar',SEN.nnov)},
 {id:'qozon',lv:'A1',name:'Qozon',ru:'Казань',topic:'Mevalar va ovqat',lon:49.1,lat:55.8,fact:'Qozon Kremlidagi Qul Sharif masjidi — Rossiyadagi eng katta masjidlardan biri.',L:topic(VOC.A1.w,'Mevalar va ovqat',SEN.qozon)},
 {id:'sibir',lv:'A1',name:'Sibir o‘rmoni',ru:'Тайга',topic:'Hayvonlar',lon:75,lat:58.5,fact:'Sibir taygasi — dunyodagi eng katta o‘rmon. Unda ayiq, bo‘ri, tulki va quyonlar yashaydi.',L:topic(A1S.ani,'Hayvonlar',SEN.sibir)},
 {id:'nsk',lv:'A1',name:'Novosibirsk',ru:'Новосибирск',topic:'Maktab',lon:82.9,lat:55,fact:'Novosibirsk opera teatri — Rossiyadagi eng katta teatr binosi.',L:topic(A1S.sch,'Maktab',SEN.nsk)},
 {id:'baykal',lv:'A1',name:'Baykal ko‘li',ru:'Байкал',topic:'A1 yakuniy sinovi',lon:108,lat:53.5,fact:'Baykal — dunyodagi eng chuqur ko‘l (1642 m). Unda dunyo chuchuk suvining qariyb beshdan bir qismi bor.',
  L:[dL(A1ALL,'Takrorlash (hammasi)'),{t:'quiz',name:'Yakuniy test: A1',sub:'12 ta savol',em:'trophy',xp:0,pool:A1ALL,n:12}]},
 {id:'ulan',lv:'A2',name:'Ulan-Ude',ru:'Улан-Удэ',topic:'Oila va uy',lon:107.6,lat:51.8,fact:'Ulan-Ude yaqinidagi Ivolginsk datsani — Rossiyadagi buddaviylikning asosiy markazi.',L:big('A2','Oila va uy',1)},
 {id:'yakutsk',lv:'B1',name:'Yakutsk',ru:'Якутск',topic:'Shahar va sayohat',lon:129.7,lat:62,fact:'Yakutsk — dunyodagi eng sovuq katta shahar: qishda −40 °C dan ham sovuq bo‘ladi.',L:big('B1','Shahar va sayohat',2)},
 {id:'kamch',lv:'B2',name:'Kamchatka',ru:'Камчатка',topic:'Ish va o‘qish',lon:158.6,lat:53,fact:'Kamchatkada 300 ga yaqin vulqon bor, ulardan 29 tasi hozir ham faol.',L:big('B2','Ish va o‘qish',2)},
 {id:'xab',lv:'C1',name:'Xabarovsk',ru:'Хабаровск',topic:'Tushunchalar',lon:135,lat:48.5,fact:'Xabarovskdagi Amur daryosi ko‘prigi 5000 rubllik pul qog‘ozida tasvirlangan.',L:big('C1','Tushunchalar',2)},
 {id:'vlad',lv:'C2',name:'Vladivostok',ru:'Владивосток',topic:'Iboralar',lon:131.9,lat:43.1,fact:'Vladivostok — Trans-Sibir temir yo‘lining oxirgi bekati. Moskvadan 9288 km!',L:big('C2','Iboralar',2)}
];
const NODES=[[30.55,92.51],[69.45,84.51],[30.55,76.5],[69.45,68.5],[30.55,60.49],[69.45,52.49],[30.55,44.48],[69.45,36.48],[30.55,28.47],[69.45,20.47],[30.55,12.46],[69.45,4.46]];
CITIES.forEach((c,i)=>{[c.x,c.y]=NODES[i]});
/* darajalar: A1 = Moskva (12 tuman × 30 mashq), A2–C2 = keyingi shaharlar */
const LVMAP={moskva:'A1',spb:'A2',nnov:'A2',qozon:'B1',sibir:'B1',nsk:'B2',baykal:'B2',ulan:'C1',yakutsk:'C1',kamch:'C2',xab:'C2',vlad:'C2'};
CITIES.forEach(c=>c.lv=LVMAP[c.id]);
CITIES[0].topic='12 tuman · 360 mashq';CITIES[0].L=[];
/* Moskva tumanlari (data/a1.js). x,y — img/moscow_map.webp dagi joyi (%) */
const MNODE=[[30.6,92.57],[69.4,84.65],[30.6,76.72],[69.4,68.8],[30.6,60.88],[69.4,52.96],[30.6,45.03],[69.4,37.11],[30.6,29.19],[69.4,21.26],[30.6,13.34],[69.4,5.42]];

/* mini xarita: mamlakat chegarasi (lon/lat) va proeksiya oynasi */
const OUTLINE=[[28,60],[30,69.5],[41,67],[44,68.5],[53,68.5],[60,69.8],[67,68.5],[73,72.5],[80,73.5],[87,75],[100,77.5],[112,74],[127,73.5],[140,72.5],[150,71.5],[160,70],[170,70],[180,68.5],[180,65],[174,62],[163,58],[162,55],[156,51],[156,57],[150,59.5],[142,59],[137,54],[141,52],[140,48],[131,43],[133,46.5],[127,50],[120,53],[108,50],[98,50.5],[88,49.5],[80,51],[70,54.5],[61,51],[52,51],[47,47],[48,42.5],[40,43.5],[38,47],[33,52],[28,56]];
const MAP_BOX={lon0:26,lonW:156,lat0:79,latH:38};
/* ot jinslari (grammatika belgisi) */
const GEN={m:'Мужской род (он)',f:'Женский род (она)',n:'Средний род (оно)'};
/* markaziy shahar (A1 tumanlari xaritasi) va suhbatdagi o'zini tanishtirish */
const HUB='moskva';
const HELLO='Привет!';
const SELF_RE=/^(меня зовут)\s+(.+)$/i;
const SELF_INTRO=n=>'Меня зовут '+(n||'Шохрух')+'.';