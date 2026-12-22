/* XITOY TILI — A1 qo‘shimcha darslari (A1ADD, courses/lvx.js): har tumanga 6 ta yangi dars
   + ulardan avtomatik mashqlar. Format data/a1.js bilan bir xil; '_' — so‘zlar orasidagi chegara. */
A1ADD(HD([
/* 1. Tyananmen — ieroglif va ohanglar */
['Suv kaliti 氵|河=daryo=🏞️;海=dengiz=🌊;湖=ko‘l=💧;洗=yuvmoq=🧼||氵 — “suv” kaliti (uchta tomchi). U suvga bog‘liq ierogliflarda uchraydi: 河, 海, 湖, 洗.|河海湖洗',
 'Tana ierogliflari|手=qo‘l=✋;目=ko‘z=👁️;耳=quloq=👂;心=yurak=❤️;足=oyoq=🦶||目 — ko‘zning rasmi (yon tomonga burilgan). 心 — yurak, his-tuyg‘u ierogliflarida ham uchraydi.|手目耳心足',
 'Hayvon ierogliflari|牛=sigir=🐄;羊=qo‘y=🐑;鸟=qush=🐦;鱼=baliq=🐟||鱼 — baliq rasmi: tepada boshi, pastda dumi (灬 — suzgichlar).|牛羊鸟鱼',
 'Yo‘nalish ierogliflari|上=yuqori=⬆️;下=past=⬇️;出=chiqmoq=🚪;入=kirmoq=➡️||上 va 下 — chiziq ustida va ostida nuqta. 出口 — chiqish, 入口 — kirish.|上下出入',
 'Ohang juftliklari|卖=sotmoq (mài)=💰;汤=sho‘rva (tāng)=🍲;糖=qand (táng)=🍬;书=kitob (shū)=📖||买 (mǎi) — sotib olmoq, 卖 (mài) — sotmoq. Bitta tovush, boshqa ohang — butunlay boshqa ma’no!',
 'Ohang o‘zgarishi|不对=noto‘g‘ri (bú duì)=❌;一个=bitta (yí gè)=☝️;一天=bir kun (yì tiān)=📅;老虎=yo‘lbars (láohǔ)=🐯||Ikkita 3-ohang ketma-ket kelsa, birinchisi 2-ohangda aytiladi: nǐ hǎo → ní hǎo. 不 4-ohang oldidan bú bo‘ladi.'],
/* 2. Vanfujing — salomlashish va tanishuv */
['Tanishtirish|这是=bu=👉;认识=tanishmoq=🤝;高兴=xursand=😊;介绍=tanishtirmoq=🗣️|这_是_我_的_*朋友。=Bu mening do‘stim.=老师,学生;认识_你_很_高兴！=Siz bilan tanishganimdan xursandman!;我_来_介绍_一下。=Tanishtirib qo‘yay.',
 'Murojaat|先生=janob=🤵;女士=xonim=👩‍💼;小姐=qiz (murojaat)=👩;同学=sinfdosh=🧑‍🎓|王_*先生，_您好！=Van janob, assalomu alaykum!=苹果,桌子;同学们_好！=Salom, sinfdoshlar!|Familiya oldinda keladi: 王先生 — Van janob, 李女士 — Li xonim.',
 'Telefon raqami|号码=raqam=🔢;手机号=telefon raqami=📱;零=nol=0️⃣;多少=qancha=❓|你_的_手机号_是_*多少？=Telefon raqaming qancha?=很,也;我_的_号码_是_一三九。=Mening raqamim bir-uch-to‘qqiz.|Telefon raqamida 1 ko‘pincha yāo deb aytiladi.',
 'Darsda|懂=tushunmoq=💡;慢=sekin=🐢;再=yana=🔁;一遍=bir marta=1️⃣|我_不_*懂。=Tushunmadim.=吗,的;请_再_说_一遍。=Iltimos, yana bir marta ayting.;请_说_慢_一点。=Sekinroq gapiring, iltimos.',
 'Qayerda yashaysan?|住=yashamoq=🏠;地址=manzil=📍;哪里=qayerda=❓;附近=yaqinida=📌|你_*住_在_哪里？=Qayerda yashaysan?=吃,喝;我_住_在_学校_附近。=Men maktab yaqinida yashayman.',
 'Xushmuomalalik|欢迎=xush kelibsiz=🤗;辛苦了=charchamang=💪;麻烦=bezovta qilmoq=🙏;慢走=yaxshi boring=👋|*欢迎_来_中国！=Xitoyga xush kelibsiz!=再见,晚安;您_辛苦了！=Charchamang!;麻烦_你_了！=Sizni bezovta qildim!'],
/* 3. Baraban minorasi — sonlar va vaqt */
['Chorak va kam|刻=chorak=🕒;差=kam=➖;一刻=chorak soat=🕐;三刻=uch chorak=🕘|现在_三_点_一_*刻。=Hozir soat uchdan chorak o‘tdi.=个,本;差_五_分_八_点。=Sakkizga besh daqiqa kam.|一刻 — 15 daqiqa, 三刻 — 45 daqiqa. 差 — “kam”: 差五分八点 — sakkizga besh daqiqa kam.',
 'Sanoq so‘zlari|个=dona (umumiy)=🔢;本=dona (kitob)=📘;杯=stakan=🥛;张=varaq=📄|我_要_一_*杯_咖啡。=Menga bir stakan qahva.=本,张;桌子_上_有_三_本_书。=Stol ustida uchta kitob bor.|Son va ot orasiga sanoq so‘zi qo‘yiladi: 一个人, 三本书, 一杯茶.',
 'Tug‘ilgan kun|蛋糕=tort=🍰;礼物=sovg‘a=🎁;几月几号=qaysi sana=📅;过=nishonlamoq=🎉|这_是_给_你_的_*礼物。=Bu senga sovg‘a.=米饭,电视;你_的_生日_是_几月几号？=Tug‘ilgan kuning qachon?',
 'Vaqt birliklari|小时=soat (davomiylik)=⏳;星期=hafta=🗓️;秒=soniya=⏱️;时间=vaqt=🕰️|一_天_有_二十四_个_*小时。=Bir kunda yigirma to‘rt soat bor.=星期,秒;一_个_星期_有_七_天。=Bir haftada yetti kun bor.;我_没有_时间。=Vaqtim yo‘q.',
 'Ko‘p va oz|多=ko‘p=➕;少=oz=➖;很多=juda ko‘p=📈;一点儿=ozgina=🤏|这里_人_很_*多。=Bu yerda odam ko‘p.=吗,呢;我_会_说_一点儿_汉语。=Men ozgina xitoycha gapiraman.',
 'Tartib sonlar|第一=birinchi=🥇;第二=ikkinchi=🥈;第三=uchinchi=🥉;最后=oxirgi=🏁|今天_是_我_*第一_天_上班。=Bugun ishdagi birinchi kunim.=多少,什么;这_是_最后_一_个。=Bu oxirgisi.|Tartib son: 第 + son. 第一 — birinchi, 第十 — o‘ninchi.'],
/* 4. Xutunlar — oila */
['Qarindoshlar|叔叔=amaki=👨;阿姨=xola=👩;舅舅=tog‘a=👨‍🦱;姑姑=amma=👩‍🦰|我_的_*叔叔_是_医生。=Amakim shifokor.=桌子,米饭;阿姨，_您好！=Xola, assalomu alaykum!|阿姨 — notanish katta ayolga ham hurmat bilan shunday murojaat qilinadi.',
 'Er-xotin va bolalar|丈夫=er=🤵;妻子=xotin=👰;儿子=o‘g‘il=👦;女儿=qiz=👧|我_有_一_个_*儿子。=Mening bitta o‘g‘lim bor.=苹果,咖啡;她_的_女儿_很_可爱。=Uning qizi juda yoqimtoy.',
 'Turmush|结婚=uylanmoq=💍;单身=bo‘ydoq=🙋;婚礼=to‘y=💒;男朋友=yigit (sevgili)=💑|你_*结婚_了_吗？=Uylanganmisan?=很,也;我_还_是_单身。=Men hali bo‘ydoqman.',
 'Uy hayvonlari|狗=it=🐶;猫=mushuk=🐱;小鸟=qushcha=🐦;养=boqmoq=🏡|我_家_有_一_只_*猫。=Uyimizda bitta mushuk bor.=书,茶;你_养_狗_吗？=It boqasanmi?|Hayvonlar uchun sanoq so‘zi 只: 一只猫, 两只狗.',
 'Qo‘shni va mehmon|邻居=qo‘shni=🏘️;客人=mehmon=🧳;同事=hamkasb=💼;大家=hamma=👥|我_的_*邻居_很_热情。=Qo‘shnim juda mehmondo‘st.=米饭,电视;今天_家里_有_客人。=Bugun uyda mehmonlar bor.',
 'Soch va ko‘z|头发=soch=💇;眼睛=ko‘z=👀;长=uzun=📏;短=qisqa=✂️|她_的_头发_很_*长。=Uning sochi juda uzun.=吃,去;他_的_眼睛_很_大。=Uning ko‘zlari katta.'],
/* 5. Syheyuan — uy va buyumlar */
['Oshxona buyumlari|锅=qozon=🍳;碗=kosa=🥣;盘子=likopcha=🍽️;杯子=stakan=🥛|*碗_在_桌子_上。=Kosa stol ustida.=天气,音乐;杯子_里_有_水。=Stakanda suv bor.',
 'Hojatxona va ko‘zgu|洗手间=hojatxona=🚻;毛巾=sochiq=🧺;镜子=ko‘zgu=🪞;牙刷=tish cho‘tka=🪥|请问，_*洗手间_在_哪儿？=Kechirasiz, hojatxona qayerda?=天气,音乐;镜子_在_门_后面。=Ko‘zgu eshik orqasida.',
 'Texnika|电脑=kompyuter=💻;空调=konditsioner=❄️;灯=chiroq=💡;洗衣机=kir yuvish mashinasi=🧺|请_开_*灯。=Iltimos, chiroqni yoqing.=茶,饭;我_的_电脑_是_新_的。=Mening kompyuterim yangi.',
 'Bino va qavat|楼=bino=🏢;层=qavat=🏬;电梯=lift=🛗;楼梯=zinapoya=🪜|我_家_在_*五_层。=Uyim beshinchi qavatda.=吗,呢;我们_坐_电梯_吧。=Liftda chiqaylik.',
 'Uy ishlari|打扫=tozalamoq=🧹;洗碗=idish yuvmoq=🍽️;洗衣服=kir yuvmoq=👕;帮=yordam bermoq=🤝|我_每天_*打扫_房间。=Men har kuni xonani tozalayman.=吃,喝;我_帮_妈妈_洗碗。=Onamga idish yuvishda yordam beraman.',
 'Og‘ir va yengil|重=og‘ir=🏋️;轻=yengil=🪶;圆=dumaloq=⚪;方=kvadrat=🟥|这_个_包_很_*重。=Bu sumka juda og‘ir.=吃,去;桌子_是_圆_的。=Stol dumaloq.'],
/* 6. Beyhay — grammatika */
['Qiyoslash: 比|比=…dan (qiyos)=⚖️;更=yanada=⬆️;一样=bir xil=🟰;最=eng=🏆|我_*比_他_高。=Men undan balandman.=吗,呢;我们_一样_大。=Biz tengdoshmiz.;这_个_最_好。=Bu eng yaxshisi.|A 比 B + sifat: 我比他高 — men undan balandman. Bu yerda 很 ishlatilmaydi!',
 'Joy: ichida va ustida|里=ichida=📦;上=ustida=⬆️;下=ostida=⬇️;外=tashqarida=🚪|猫_*在_桌子_下。=Mushuk stol ostida.=是,有;书_在_包_里。=Kitob sumka ichida.|Joy: 在 + narsa + 里/上/下 — 在包里 (sumka ichida).',
 'Bog‘lovchilar|还是=yoki (savolda)=❓;或者=yoki=🔀;但是=lekin=↔️;因为=chunki=💡;所以=shuning uchun=➡️|你_喝_茶_*还是_咖啡？=Choy ichasanmi yoki qahva?=也,都;因为_下雨，_所以_我_不_去。=Yomg‘ir yog‘gani uchun bormayman.|Savol gapda “yoki” — 还是, darak gapda — 或者.',
 'Tajriba: 过|过=…gan (tajriba)=✅;去过=borgan=✈️;吃过=yegan=🍽️;从来=hech qachon=🚫|我_*去过_北京。=Men Pekinda bo‘lganman.=很,吗;你_吃过_烤鸭_吗？=Pekin o‘rdagini yeganmisan?|过 fe’ldan keyin keladi va “qachondir qilganman” ma’nosini beradi.',
 'Kerak: 应该|应该=…ish kerak=👉;需要=kerak=🧾;必须=albatta kerak=⚠️;不用=shart emas=🙅|我_*应该_早_睡。=Erta uxlashim kerak.=吗,呢;你_不用_来。=Kelishing shart emas.',
 'Bir oz: 看看|看看=ko‘rib chiqmoq=👀;试试=sinab ko‘rmoq=🧪;想想=o‘ylab ko‘rmoq=💭;一下=bir oz=🤏|我_*看看。=Bir ko‘rib chiqay.=吗,呢;你_试试_这_个。=Buni sinab ko‘r.;让_我_想想。=O‘ylab ko‘ray.|Fe’lni takrorlash (看看) yoki 一下 qo‘shish “bir oz, bir marta” ma’nosini beradi.'],
/* 7. Osmon ibodatxonasi — fe’llar */
['Bilmoq va o‘ylamoq|知道=bilmoq=💡;觉得=deb o‘ylamoq=💭;记得=eslamoq=🧠;忘=unutmoq=🙈|我_*知道_了。=Tushundim.=很,也;我_觉得_汉语_很_有意思。=Menimcha, xitoy tili juda qiziq.',
 'Ochmoq va yopmoq|开=ochmoq=🔓;关=yopmoq=🔒;用=ishlatmoq=🛠️;找=qidirmoq=🔍|请_*关_门。=Eshikni yoping, iltimos.=很,也;我_用_手机_学习_汉语。=Telefon orqali xitoycha o‘rganaman.;你_找_什么？=Nima qidiryapsan?',
 'Bermoq va olmoq|给=bermoq=🎁;拿=olmoq=✋;送=sovg‘a qilmoq=💝;借=qarzga olmoq=🤲|请_*给_我_一_杯_水。=Iltimos, menga bir stakan suv bering.=很,也;我_可以_借_你_的_笔_吗？=Qalamingni olib tursam bo‘ladimi?',
 'Boshlamoq va tugatmoq|开始=boshlamoq=▶️;完=tugatmoq=🏁;准备=tayyorlanmoq=🧳;休息=dam olmoq=🛋️|上课_*开始_了。=Dars boshlandi.=很,也;我_累_了，_想_休息。=Charchadim, dam olmoqchiman.',
 'Rejalar|计划=reja=🗺️;旅行=sayohat=✈️;假期=ta’til=🏖️;以后=kelajakda=⏩|假期_我_要_去_*旅行。=Ta’tilda sayohatga boraman.=很,也;以后_我_想_当_老师。=Kelajakda o‘qituvchi bo‘lmoqchiman.',
 'Kechagi kunim|醒=uyg‘onmoq=⏰;然后=keyin=➡️;以前=oldin=⏪;到家=uyga yetmoq=🏠|我_昨天_七_点_*醒_了。=Kecha soat yettida uyg‘ondim.=很,也;然后_我_去_上班。=Keyin ishga bordim.;我_十_点_到家。=Soat o‘nda uyga yetdim.'],
/* 8. Syanmen — ovqat */
['Shirinliklar|巧克力=shokolad=🍫;冰淇淋=muzqaymoq=🍦;饼干=pechene=🍪;蜂蜜=asal=🍯|我_很_喜欢_*巧克力。=Shokoladni juda yaxshi ko‘raman.=很,也;孩子们_想_吃_冰淇淋。=Bolalar muzqaymoq yemoqchi.',
 'Go‘sht va baliq|肉=go‘sht=🥩;鸡肉=tovuq go‘shti=🍗;牛肉=mol go‘shti=🥩;鱼=baliq=🐟|我_想_吃_*牛肉。=Mol go‘shti yemoqchiman.=很,也;这_条_鱼_很_新鲜。=Bu baliq juda yangi.',
 'Xitoycha nonushta|面包=non=🍞;粥=bo‘tqa=🥣;豆浆=soya suti=🥛;油条=yutyao (qovurilgan xamir)=🥖|早饭_我_喝_*豆浆。=Nonushtada soya suti ichaman.=很,也;中国人_早上_常_吃_油条。=Xitoyliklar ertalab ko‘pincha yutyao yeydi.',
 'Do‘konda|斤=jin (yarim kilo)=⚖️;袋子=paket=🛍️;收银台=kassa=🧾;找钱=qaytim bermoq=🪙|我_要_两_*斤_苹果。=Ikki jin olma bering.=很,也;这_是_找_您_的_钱。=Mana qaytimingiz.|1 斤 = 500 gramm. Xitoy bozorida narx ko‘pincha bir jin uchun yoziladi.',
 'Ziravorlar|盐=tuz=🧂;醋=sirka=🍶;酱油=soya sousi=🥢;辣椒=qalampir=🌶️|请_*少_放_辣椒。=Iltimos, qalampirni kam soling.=很,也;我_不_要_盐。=Tuz kerak emas.',
 'Choy turlari|绿茶=ko‘k choy=🍵;红茶=qora choy=☕;热水=issiq suv=♨️;冰=muz=🧊|我_喜欢_喝_*绿茶。=Ko‘k choyni yoqtiraman.=很,也;请_给_我_一_杯_热水。=Iltimos, bir stakan issiq suv bering.|红茶 — so‘zma-so‘z “qizil choy”, lekin bu bizdagi qora choy.'],
/* 9. Xouhay — kundalik hayot */
['Maktabda|学校=maktab=🏫;考试=imtihon=📝;作业=uy vazifasi=📓;上课=darsga kirmoq=👩‍🏫|明天_我_有_*考试。=Ertaga imtihonim bor.=很,也;我_晚上_写_作业。=Kechqurun uy vazifasini yozaman.',
 'Ish kuni|公司=kompaniya=🏢;工作=ishlamoq=💼;开会=majlis qilmoq=👥;下班=ishdan chiqmoq=🏠|我_在_*公司_工作。=Men kompaniyada ishlayman.=很,也;我_六_点_下班。=Soat oltida ishdan chiqaman.',
 'Dam olish kuni|电影=kino=🎬;公园=bog‘=🌳;逛街=aylanib yurmoq=🛍️;玩=o‘ynamoq=🎮|周末_我们_去_看_*电影_吧。=Dam olish kuni kino ko‘raylik.=很,也;孩子们_在_公园_玩。=Bolalar bog‘da o‘ynayapti.',
 'Shifokorda|感冒=shamollash=🤧;发烧=isitma=🤒;药=dori=💊;肚子=qorin=🫃|我_*感冒_了。=Shamollab qoldim.=很,也;你_要_多_喝_水。=Ko‘p suv ichishing kerak.;我_肚子_疼。=Qornim og‘riyapti.',
 'Uyqu|困=uyqusi kelmoq=🥱;早=erta=🌅;晚=kech=🌙;做梦=tush ko‘rmoq=💭|我_很_*困。=Uyqum kelyapti.=吗,呢;我_每天_睡_得_很_晚。=Har kuni kech uxlayman.',
 'Telefon va internet|上网=internetga kirmoq=💻;微信=WeChat=💬;照片=rasm=🖼️;发=jo‘natmoq=📤|我_给_你_发_*照片。=Senga rasm jo‘nataman.=很,也;你_有_微信_吗？=WeChating bormi?|Xitoyda eng mashhur messenjer — 微信 (WeChat).'],
/* 10. Pekin vokzali — shahar va transport */
['Mehmonxonada|酒店=mehmonxona=🏨;房卡=xona kartasi=🔑;预订=bron qilmoq=📋;前台=qabulxona=🛎️|我_*预订_了_一_个_房间。=Men bitta xona bron qildim.=很,也;前台_在_一_楼。=Qabulxona birinchi qavatda.',
 'Pul|钱=pul=💵;人民币=yuan=💴;换钱=pul almashtirmoq=💱;刷卡=karta bilan to‘lamoq=💳|我_想_*换钱。=Pul almashtirmoqchiman.=很,也;可以_刷卡_吗？=Karta bilan to‘lasa bo‘ladimi?|Xitoy puli — 人民币 (yuan). Og‘zaki nutqda 块 deyiladi.',
 'Pochta|邮局=pochta=📮;寄=jo‘natmoq=📤;信=xat=✉️;快递=kuryer posilkasi=📦|我_要_*寄_一_封_信。=Bitta xat jo‘natmoqchiman.=很,也;我_的_快递_到_了。=Posilkam keldi.',
 'Aeroportda|机场=aeroport=🛫;护照=pasport=🛂;行李=yuk=🧳;登机=samolyotga chiqmoq=🎫|请_给_我_看看_您_的_*护照。=Pasportingizni ko‘rsating.=很,也;我们_去_机场_吧。=Aeroportga boraylik.',
 'Dunyo tomonlari|东=sharq=➡️;西=g‘arb=⬅️;南=janub=⬇️;北=shimol=⬆️|北京_在_中国_的_*北_边。=Pekin Xitoyning shimolida.=很,也;火车站_在_东_边。=Vokzal sharq tomonda.|北京 — “Shimoliy poytaxt”, 南京 — “Janubiy poytaxt”.',
 'Do‘konlar|商店=do‘kon=🏪;书店=kitob do‘koni=📚;药店=dorixona=💊;咖啡馆=kafe=☕|附近_有_*药店_吗？=Yaqinda dorixona bormi?=很,也;书店_在_银行_旁边。=Kitob do‘koni bank yonida.'],
/* 11. Yozgi saroy — muloqot */
['Uchrashuv belgilash|见面=uchrashmoq=🤝;什么时候=qachon=❓;方便=qulay=👌;约=kelishmoq=📅|我们_什么时候_*见面？=Qachon uchrashamiz?=很,也;明天_下午_你_方便_吗？=Ertaga tushdan keyin qulaymi?',
 'Ruxsat so‘rash|拍照=suratga olmoq=📸;坐下=o‘tirmoq=🪑;进来=kirmoq=🚪;抽烟=chekmoq=🚬|这里_可以_*拍照_吗？=Bu yerda suratga olsa bo‘ladimi?=很,也;请_坐下。=O‘tiring, iltimos.;这里_不_能_抽烟。=Bu yerda chekish mumkin emas.',
 'Maslahat|建议=maslahat=💡;办法=chora=🛠️;主意=fikr=💭;试=sinamoq=🧪|这_是_一_个_好_*主意！=Bu yaxshi fikr!=很,也;你_有_什么_办法_吗？=Biror chorang bormi?',
 'Bayramlar|春节=Bahor bayrami=🧧;中秋节=Oy bayrami=🥮;红包=qizil konvert=🧧;放假=ta’tilga chiqmoq=🏖️|*春节_快乐！=Bahor bayrami muborak!=吗,呢;春节_的_时候_大家_都_放假。=Bahor bayramida hamma dam oladi.|春节 — Xitoy Yangi yili. Bolalarga 红包 — pul solingan qizil konvert beriladi.',
 'Kayfiyat|开心=quvnoq=😄;紧张=hayajonlangan=😰;害怕=qo‘rqmoq=😱;无聊=zerikarli=🥱|今天_我_很_*开心。=Bugun juda xursandman.=吗,呢;我_有点儿_紧张。=Biroz hayajondaman.',
 'Xabar yozish|消息=xabar=💬;马上=hozir=⚡;收到=olmoq (qabul qilmoq)=📥;回复=javob bermoq=↩️|我_*马上_回复_你。=Hozir senga javob beraman.=吗,呢;你_收到_我_的_消息_了_吗？=Xabarimni oldingmi?'],
/* 12. Buyuk devor — sayohat va yakun */
['Sayohat rejasi|导游=gid=🧑‍🏫;游客=sayyoh=🧳;长城=Buyuk devor=🧱;门票=kirish chiptasi=🎟️|我们_明天_去_*长城。=Ertaga Buyuk devorga boramiz.=吗,呢;门票_多少钱？=Kirish chiptasi necha pul?',
 'Muzeyda|博物馆=muzey=🏛️;历史=tarix=📜;古老=qadimiy=⏳;有名=mashhur=⭐|故宫_很_*有名。=Gugun saroyi juda mashhur.=吗,呢;中国_的_历史_很_长。=Xitoy tarixi juda uzun.',
 'Suratga olish|相机=fotoapparat=📷;拍=suratga olmoq=📸;好看=chiroyli=😍;风景=manzara=🏞️|这里_的_风景_真_*好看！=Bu yerning manzarasi juda chiroyli!=吗,呢;能_帮_我_拍_一_张_吗？=Meni bir suratga olib bera olasizmi?',
 'Esdalik sovg‘alari|纪念品=esdalik=🎁;便宜点儿=arzonroq=🪙;太贵了=juda qimmat=💸;砍价=savdolashmoq=🤝|这_个_*纪念品_多少钱？=Bu esdalik necha pul?=吗,呢;太贵了，_便宜点儿_吧！=Juda qimmat, arzonroq qiling!',
 'Xayrlashuv|一路平安=oq yo‘l=✈️;想念=sog‘inmoq=🥺;回来=qaytib kelmoq=🔁;保重=o‘zingizni asrang=💪|祝_你_*一路平安！=Sizga oq yo‘l!=吗,呢;我_会_想念_你_的。=Seni sog‘inaman.;保重！=O‘zingizni asrang!',
 'Men haqimda hikoya||我_叫_阿里，_我_是_*乌兹别克斯坦_人。=Mening ismim Ali, men o‘zbekistonlikman.=吗,呢;我_在_塔什干_学习_汉语。=Men Toshkentda xitoy tilini o‘rganaman.;我_喜欢_中国_菜。=Xitoy taomlarini yoqtiraman.']
]));
