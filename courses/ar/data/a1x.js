/* ARAB TILI — A1 qo‘shimcha darslari (A1ADD, courses/lvx.js): har tumanga 5 ta yangi dars
   + ulardan avtomatik mashqlar (yangi so‘zlarni yozish, yangi gaplarni tinglash).
   Format data/a1.js bilan bir xil: 'Sarlavha|so‘zlar|gaplar|qoida' */
A1ADD([
/* 1. Al-Azhar — alifbo va o‘qish */
['Qisqa unlilar|كتب=yozdi=✍️;جلس=o‘tirdi=🪑;ذهب=bordi=🚶;فتح=ochdi=🔓||Qisqa unlilar harakat belgilari bilan ko‘rsatiladi: fatha (ـَ) — a, kasra (ـِ) — i, damma (ـُ) — u. Masalan: كَتَبَ — kataba (yozdi). Kundalik matnlarda ular yozilmaydi.',
 'Sukun va shadda|بنت=qiz=👧;أم=ona=👩;سكر=shakar=🍬;قطة=mushuk=🐱||Sukun (ـْ) — unli yo‘q: بِنْت [bint]. Shadda (ـّ) — harf ikki marta aytiladi: سُكَّر [sukkar], قِطَّة [qiṭṭa].',
 'Hamza|أب=ota=👨;أخ=aka=👦;سؤال=savol=❓;ماء=suv=💧||Hamza (ء) — qisqa to‘xtash tovushi. U alif (أ), vov (ؤ), yo (ئ) ustida yoki yolg‘iz (ء) yoziladi.',
 'Lām-alif|لا=yo‘q=❌;سلام=tinchlik=🕊️;ولد=bola=👦;لبن=qatiq=🥛||Lām va alif yonma-yon kelsa, maxsus shaklda yoziladi: ل + ا = لا. Masalan: سلام [salām].',
 'Arabcha ismlar|محمد=Muhammad=👨;فاطمة=Fotima=👩;علي=Ali=🧔;مريم=Maryam=👧;يوسف=Yusuf=👦||Ko‘p o‘zbek ismlari arabchadan kelgan: Muhammad, Fotima, Ali, Maryam, Yusuf.'],
/* 2. Xon al-Xalili — salomlashish va tanishuv */
['Tanishtirish|هذا=bu (erkak)=👉;هذه=bu (ayol)=👉;صديق=do‘st=🧑‍🤝‍🧑;زميل=hamkasb=💼|*هذا صديقي سمير.=Bu mening do‘stim Samir.=هذه,هي;هذه صديقتي ليلى.=Bu mening dugonam Laylo.;تشرفنا!=Tanishganimdan xursandman!|Erkakni tanishtirganda هذا, ayolni — هذه deymiz.',
 'Murojaat shakllari|سيد=janob=🤵;سيدة=xonim=👩‍💼;أستاذ=ustoz=👨‍🏫;آنسة=qiz (murojaat)=👩|صباح الخير يا *أستاذ!=Xayrli tong, ustoz!=كتاب,بيت;شكرا يا سيدة سارة.=Rahmat, Sora xonim.|Murojaatdan oldin يا qo‘yiladi: يا أستاذ! (Ustoz!)',
 'Yoshing nechada?|عمر=yosh=🎂;سنة=yil=📅;كم=qancha=❓;عمري=mening yoshim=🙋|كم *عمرك؟=Yoshing nechada?=اسمك,بيتك;عمري عشرون سنة.=Men yigirma yoshdaman.|Yoshni كم عمرك؟ deb so‘raymiz. Javob: عمري … سنة.',
 'Darsda|أفهم=tushunaman=💡;لا أفهم=tushunmayman=😕;مرة أخرى=yana bir marta=🔁;ببطء=sekin=🐢|*لا أفهم، مرة أخرى من فضلك.=Tushunmadim, yana bir marta, iltimos.=نعم,هل;تكلم ببطء من فضلك.=Sekinroq gapiring, iltimos.;ماذا يعني هذا؟=Bu nimani anglatadi?|Tushunmasangiz, uyalmang: لا أفهم [lā afham] deng.',
 'Manzil va telefon|عنوان=manzil=🏠;هاتف=telefon=📱;رقم=raqam=🔢;بريد إلكتروني=elektron pochta=📧|ما *رقم هاتفك؟=Telefon raqaming qanday?=اسم,باب;عنواني في طشقند.=Manzilim Toshkentda.'],
/* 3. Qohira minorasi — sonlar, vaqt va sana */
['Yarim va chorak|نصف=yarim=🕧;ربع=chorak=🕒;إلا=…ta kam=➖;تماما=rosa=🎯|الساعة الثالثة *والنصف.=Soat uch yarim.=والربع,إلا;الساعة الخامسة إلا ربعا.=Soat beshga chorak kam.;الساعة الثانية تماما.=Soat rosa ikki.|Soatda “yarim” — والنصف, “chorak o‘tdi” — والربع, “chorak kam” — إلا ربعا.',
 'Bugun, kecha, ertaga|اليوم=bugun=📅;أمس=kecha=⏪;غدا=ertaga=⏩;الآن=hozir=⏱️|أنا مشغول *اليوم.=Men bugun bandman.=كتاب,قلم;ذهبت إلى السوق أمس.=Kecha bozorga bordim.;أين أنت الآن؟=Hozir qayerdasan?',
 'Tug‘ilgan kun|عيد ميلاد=tug‘ilgan kun=🎂;هدية=sovg‘a=🎁;كعكة=tort=🍰;شمعة=sham=🕯️|عيد ميلاد *سعيد!=Tug‘ilgan kuning muborak!=كتاب,باب;هذه هدية لك.=Bu senga sovg‘a.|Tabrik: عيد ميلاد سعيد! [‘īd mīlād sa‘īd]',
 'Nechta? كم|طالب=talaba=🧑‍🎓;ساعة=soat=⏰;يوم=kun=☀️;فصل=sinf=🏫|*كم طالبا في الفصل؟=Sinfda nechta talaba bor?=ماذا,أين;كم ساعة في اليوم؟=Bir kunda necha soat bor?|كم dan keyin ot birlikda va -an (ـًا) bilan keladi: كم طالبًا؟',
 'Vaqt birliklari|دقيقة=daqiqa=⏱️;أسبوع=hafta=🗓️;شهر=oy=📆;ثانية=soniya=⏲️|انتظر *دقيقة من فضلك.=Bir daqiqa kuting, iltimos.=شمس,باب;في السنة اثنا عشر شهرا.=Bir yilda o‘n ikki oy bor.'],
/* 4. Zamolik — oila va insonlar */
['Qarindoshlar|عم=amaki=👨;خال=tog‘a=👨‍🦱;عمة=amma=👩;خالة=xola=👩‍🦰|*عمي طبيب.=Amakim shifokor.=بيتي,قلمي;خالتي تسكن في القاهرة.=Xolam Qohirada yashaydi.|Ota tomondagi va ona tomondagi qarindoshlar farqlanadi: عم — otaning akasi, خال — onaning akasi.',
 'Bolalar|ابن=o‘g‘il=👦;طفل=bola=🧒;رضيع=chaqaloq=👶;أطفال=bolalar=👧|عندي *ابن وبنت.=Mening bir o‘g‘lim va bir qizim bor.=قلم,باب;الطفل يلعب.=Bola o‘ynayapti.',
 'Turmush|متزوج=uylangan=💍;أعزب=bo‘ydoq=🙋‍♂️;عرس=to‘y=💒;زوجة=xotin=👰|هل أنت *متزوج؟=Uylanganmisan?=كتاب,شمس;أنا أعزب.=Men bo‘ydoqman.;العرس يوم الخميس.=To‘y payshanba kuni.',
 'Uy hayvonlari|كلب=it=🐶;عصفور=qushcha=🐦;سمكة=baliqcha=🐠;أرنب=quyon=🐰|عندي *قطة صغيرة.=Mening kichkina mushugim bor.=قلم,شمس;الكلب في الحديقة.=It bog‘da.',
 'Qo‘shnilar|جار=qo‘shni=🏘️;ضيف=mehmon=🧳;ناس=odamlar=👥;لطيف=yoqimli=😊|جارنا *لطيف جدا.=Qo‘shnimiz juda yoqimli.=كتاب,شمس;عندنا ضيوف اليوم.=Bugun bizda mehmonlar bor.'],
/* 5. Tahrir — uy, buyumlar va ranglar */
['Oshxona|مطبخ=oshxona=🍳;ثلاجة=muzlatgich=🧊;فرن=duxovka=♨️;حوض=rakovina=🚰|الحليب في *الثلاجة.=Sut muzlatgichda.=الشمس,المدرسة;أمي في المطبخ.=Onam oshxonada.',
 'Hammom|حمام=hammom=🛁;صابون=sabun=🧼;منشفة=sochiq=🧺;مرآة=oyna (ko‘zgu)=🪞|أين *الصابون؟=Sabun qayerda?=الشمس,القمر;المنشفة في الحمام.=Sochiq hammomda.',
 'Texnika|تلفاز=televizor=📺;حاسوب=kompyuter=💻;مصباح=chiroq=💡;شاحن=quvvatlagich=🔌|أشاهد *التلفاز مساء.=Kechqurun televizor ko‘raman.=الخبز,الماء;الحاسوب على المكتب.=Kompyuter yozuv stolida.',
 'Bino va qavat|شقة=kvartira=🏢;طابق=qavat=🏬;مصعد=lift=🛗;درج=zinapoya=🪜|أسكن في *شقة كبيرة.=Katta kvartirada yashayman.=قطة,سمكة;شقتي في الطابق الثالث.=Kvartiram uchinchi qavatda.',
 'Shakl va o‘lcham|واسع=keng=↔️;ضيق=tor=↕️;دائري=dumaloq=⚪;مربع=kvadrat=🟥|الغرفة *واسعة.=Xona keng.=كتاب,قلم;الشارع ضيق.=Ko‘cha tor.;الطاولة دائرية.=Stol dumaloq.'],
/* 6. Salohiddin qal’asi — grammatika */
['Siniq ko‘plik|كتب=kitoblar=📚;بيوت=uylar=🏘️;أولاد=bolalar=👦;رجال=erkaklar=👨|هذه *كتب جديدة.=Bular yangi kitoblar.=كتاب,قلم;في الشارع بيوت كثيرة.=Ko‘chada uylar ko‘p.|Ko‘p otlar ko‘plikda ichki shaklini o‘zgartiradi: كتاب → كتب, بيت → بيوت, ولد → أولاد. Ularni yod olish kerak.',
 'Bor: هناك|هناك=bor (u yerda)=👉;يوجد=mavjud=✔️;لا يوجد=yo‘q=✖️;كثير=ko‘p=➕|*هناك مطعم قريب.=Yaqinda restoran bor.=هنا,أين;لا يوجد ماء.=Suv yo‘q.|“Bor” — هناك yoki يوجد; “yo‘q” — لا يوجد.',
 'Qiyoslash|أكبر=kattaroq=🐘;أصغر=kichikroq=🐭;أحسن=yaxshiroq=👍;من=…dan=➡️|القاهرة *أكبر من الإسكندرية.=Qohira Iskandariyadan kattaroq.=كتاب,بيت;أخي أصغر مني.=Ukam mendan kichik.|Qiyosiy daraja أفعل shaklida: كبير → أكبر, صغير → أصغر. Keyin من (…dan) keladi.',
 'Predlog + olmosh|لي=meniki=🙋;معي=men bilan=🤝;عندك=senda=👉;فيه=unda=📦|هذا الكتاب *لي.=Bu kitob meniki.=أنا,هو;هل معك قلم؟=Yoningda qalam bormi?|Predloglarga olmosh qo‘shimchasi qo‘shiladi: لـ + ي = لي, مع + ي = معي.',
 'Ikkilik son|كتابان=ikkita kitob=📚;ولدان=ikki bola=👦;بنتان=ikki qiz=👧;يدان=ikki qo‘l=🙌|عندي *كتابان.=Menda ikkita kitob bor.=كتب,كتاب;في البيت ثلاث غرف.=Uyda uchta xona bor.|Ikkita narsa uchun maxsus shakl — -ān: كتاب → كتابان. 3–10 dan keyin ot ko‘plikda keladi.'],
/* 7. Ibn Tulun masjidi — fe’llar va zamonlar */
['Yoqtirish va xohlash|أحب=yaxshi ko‘raman=❤️;أريد=xohlayman=🙏;أفضل=afzal ko‘raman=⭐;أكره=yomon ko‘raman=👎|*أحب القهوة كثيرا.=Qahvani juda yaxshi ko‘raman.=أنا,هل;أريد أن أشرب الماء.=Suv ichmoqchiman.;أفضل الشاي.=Choyni afzal ko‘raman.',
 'Qila olaman / kerak|أستطيع=qila olaman=💪;يجب=kerak=❗;ممكن=mumkin=👌;ممنوع=mumkin emas=🚫|*أستطيع أن أسبح.=Men suza olaman.=ماذا,أين;يجب أن أدرس اليوم.=Bugun o‘qishim kerak.;التدخين ممنوع.=Chekish mumkin emas.|أن + hozirgi zamon fe’li: أستطيع أن أقرأ (o‘qiy olaman).',
 'Ochish, yopish, yuvish|أفتح=ochaman=🔓;أغلق=yopaman=🔒;أغسل=yuvaman=🧼;أنظف=tozalayman=🧹|*أغسل يدي قبل الأكل.=Ovqatdan oldin qo‘limni yuvaman.=أفتح,أغلق;أنظف غرفتي يوم الجمعة.=Juma kuni xonamni tozalayman.',
 'Kelajak rejalari|سوف=…adi (kelasi zamon)=🔮;عطلة=ta’til=🏖️;سفر=safar=✈️;زيارة=ziyorat=🏡|*سأسافر إلى مصر غدا.=Ertaga Misrga jo‘nayman.=سافرت,أسافر;سوف أزور جدتي في العطلة.=Ta’tilda buvimni ziyorat qilaman.|Kelasi zamon: fe’l oldiga سـ yoki سوف qo‘shiladi: سأسافر, سوف أسافر.',
 'Kechagi kunim|استيقظت=uyg‘ondim=⏰;ذهبت=bordim=🚶;رجعت=qaytdim=🏠;نمت=uxladim=😴|*استيقظت في السابعة.=Soat yettida uyg‘ondim.=كتاب,بيت;رجعت إلى البيت مساء.=Kechqurun uyga qaytdim.;نمت مبكرا.=Erta uxladim.'],
/* 8. Al-Mu’izz ko‘chasi — ovqat, bozor va restoran */
['Shirinliklar|حلوى=shirinlik=🍬;عسل=asal=🍯;شوكولاتة=shokolad=🍫;بسكويت=pechene=🍪|*العسل حلو جدا.=Asal juda shirin.=الملح,الماء;أحب الشوكولاتة.=Shokoladni yaxshi ko‘raman.',
 'Go‘sht va baliq|لحم=go‘sht=🥩;دجاج=tovuq=🍗;سمك=baliq=🐟;بيض=tuxum=🥚|لا آكل *اللحم.=Men go‘sht yemayman.=الماء,الشاي;الدجاج لذيذ.=Tovuq mazali.;السمك طازج.=Baliq yangi.',
 'Idishlar|صحن=likopcha=🍽️;كوب=stakan=🥛;ملعقة=qoshiq=🥄;سكين=pichoq=🔪;شوكة=sanchqi=🍴|أعطني *ملعقة من فضلك.=Menga qoshiq bering, iltimos.=شمس,قمر;الكوب على الطاولة.=Stakan stol ustida.',
 'Nonushta|فطور=nonushta=🍳;جبن=pishloq=🧀;زبدة=sariyog‘=🧈;مربى=murabbo=🍓|آكل *الجبن في الفطور.=Nonushtada pishloq yeyman.=القلم,الباب;أشرب الشاي مع الفطور.=Nonushta bilan choy ichaman.',
 'Do‘konda|دكان=do‘kon=🏪;كيس=paket=🛍️;كيلو=kilo=⚖️;طماطم=pomidor=🍅|أريد *كيلو طماطم.=Bir kilo pomidor xohlayman.=كتاب,باب;هل عندك كيس؟=Paketingiz bormi?'],
/* 9. Nil sohili — kundalik hayot */
['O‘qish|جامعة=universitet=🎓;امتحان=imtihon=📝;واجب=uy vazifasi=📓;دفتر=daftar=📒|عندي *امتحان غدا.=Ertaga imtihonim bor.=قطة,شمس;أكتب الواجب مساء.=Kechqurun uy vazifasini yozaman.',
 'Ish kuni|عمل=ish=💼;مكتب=ofis=🏢;مدير=boshliq=👔;اجتماع=yig‘ilish=👥|أذهب إلى *العمل بالسيارة.=Ishga mashinada boraman.=الشمس,القمر;عندي اجتماع في العاشرة.=Soat o‘nda yig‘ilishim bor.',
 'Dam olish kunlari|نزهة=sayr=🌳;سينما=kino=🎬;أصدقاء=do‘stlar=👫;حديقة=bog‘=🌷|نذهب إلى *السينما يوم الجمعة.=Juma kuni kinoga boramiz.=الماء,الخبز;في العطلة أزور أصدقائي.=Dam olishda do‘stlarimni ziyorat qilaman.|Arab davlatlarida dam olish kunlari ko‘pincha juma va shanba.',
 'Dorixonada|مريض=kasal=🤒;دواء=dori=💊;صيدلية=dorixona=🏥;حرارة=harorat=🌡️|أنا *مريض اليوم.=Bugun kasalman.=كتاب,باب;عندي حرارة.=Haroratim bor.;خذ الدواء بعد الأكل.=Dorini ovqatdan keyin iching.',
 'Uyqu va dam|نوم=uyqu=😴;سرير=karavot=🛏️;متعب=charchagan=🥱;راحة=dam olish=🛋️|أنا *متعب جدا.=Men juda charchadim.=سرير,باب;أنام في العاشرة.=Soat o‘nda uxlayman.'],
/* 10. Ramses vokzali — shahar va transport */
['Mehmonxonada|فندق=mehmonxona=🏨;حجز=bron=📋;مفتاح=kalit=🔑;استقبال=qabulxona=🛎️|عندي *حجز باسم أحمد.=Ahmad nomiga bronim bor.=قلم,باب;أين المفتاح؟=Kalit qayerda?',
 'Pul va bank|بنك=bank=🏦;مال=pul=💵;جنيه=funt (Misr puli)=💷;صراف آلي=bankomat=🏧|أين *البنك؟=Bank qayerda?=الكلب,الشاي;الصراف الآلي قريب من الفندق.=Bankomat mehmonxonaga yaqin.|Misr puli — جنيه مصري (Misr funti).',
 'Pochta|بريد=pochta=📮;رسالة=xat=✉️;طابع=marka=📬;طرد=posilka=📦|أريد أن أرسل *رسالة.=Xat jo‘natmoqchiman.=شجرة,قطة;مكتب البريد مغلق.=Pochta yopiq.',
 'Aeroportda|مطار=aeroport=🛫;جواز سفر=pasport=🛂;حقيبة=chamadon=🧳;رحلة=reys=✈️|هذه *حقيبتي.=Bu mening chamadonim.=قلمي,كتابي;الرحلة إلى القاهرة في الساعة الثامنة.=Qohiraga reys soat sakkizda.',
 'Dunyo tomonlari|شمال=shimol=⬆️;جنوب=janub=⬇️;شرق=sharq=➡️;غرب=g‘arb=⬅️|أسوان في *جنوب مصر.=Asvon Misrning janubida.=كتاب,بيت;الإسكندرية في شمال مصر.=Iskandariya Misrning shimolida.'],
/* 11. Al-Azhar bog‘i — muloqot */
['Uchrashuv belgilash|موعد=uchrashuv=📅;متى=qachon=❓;مناسب=qulay=👌;مشغول=band=⛔|*متى نلتقي؟=Qachon uchrashamiz?=كتاب,قلم;هل الساعة الخامسة مناسبة؟=Soat besh qulaymi?;آسف، أنا مشغول غدا.=Kechirasiz, ertaga bandman.',
 'Ruxsat so‘rash|هل يمكن=mumkinmi=🙋;أجلس=o‘tiraman=🪑;أدخل=kiraman=🚪;تفضل=marhamat=🤲|هل يمكن أن *أجلس هنا؟=Shu yerga o‘tirsam maylimi?=كتاب,شمس;تفضل، ادخل.=Marhamat, kiring.',
 'Maslahat|نصيحة=maslahat=💡;أنصحك=maslahat beraman=🗣️;فكرة=fikr=💭;جيد=yaxshi=👍|*أنصحك بزيارة الأهرام.=Ehromlarni ziyorat qilishni maslahat beraman.=كتاب,بيت;هذه فكرة جيدة!=Bu yaxshi fikr!',
 'Bayramlar|عيد=bayram=🎉;رمضان=Ramazon=🌙;عيد الفطر=Ramazon hayiti=🕌;مبارك=muborak=✨|*رمضان كريم!=Ramazon muborak!=كتاب,باب;عيد مبارك!=Hayit muborak!;كل عام وأنتم بخير!=Har yili sog‘-omon bo‘linglar!|Bayram tabriki: كل عام وأنتم بخير — “har yili yaxshilikda bo‘linglar”.',
 'Xabar yuborish|إنترنت=internet=🌐;صورة=rasm=🖼️;أرسل=jo‘nataman=📤;انتظر=kut=⏳|*أرسل لك الصورة الآن.=Hozir senga rasmni jo‘nataman.=كتاب,بيت;انتظر قليلا من فضلك.=Biroz kuting, iltimos.'],
/* 12. Giza ehromlari — sayohat va yakun */
['Sayohat rejasi|خطة=reja=🗺️;سائح=sayyoh=🧳;مرشد=gid=🧑‍🏫;برنامج=dastur=📋|عندنا *خطة لكل يوم.=Bizda har kun uchun reja bor.=قطة,كرة;المرشد يتكلم العربية والإنجليزية.=Gid arabcha va inglizcha gapiradi.',
 'Muzeyda|متحف=muzey=🏛️;تمثال=haykal=🗿;قديم=qadimiy=⏳;تاريخ=tarix=📜|المتحف المصري *قديم جدا.=Misr muzeyi juda qadimiy.=كتاب,باب;هذا التمثال من مصر القديمة.=Bu haykal qadimgi Misrdan.',
 'Suratga olish|كاميرا=kamera=📷;أصور=suratga olaman=📸;جميل=chiroyli=😍;منظر=manzara=🏞️|هل يمكن أن *أصور هنا؟=Bu yerda suratga olsam bo‘ladimi?=كتاب,شمس;المنظر جميل جدا!=Manzara juda chiroyli!',
 'Esdalik sovg‘alari|تذكار=esdalik=🎁;غالي=qimmat=💸;رخيص=arzon=🪙;بكم=necha pul=❓|*بكم هذا التذكار؟=Bu esdalik necha pul?=كتاب,قلم;هذا غالي جدا!=Bu juda qimmat!',
 'Xayrlashuv|وداعا=alvido=👋;اشتقت=sog‘indim=🥺;سأعود=qaytib kelaman=🔁;رحلة سعيدة=oq yo‘l=✈️|*سأعود إلى مصر إن شاء الله.=Inshoalloh, Misrga qaytib kelaman.=كتاب,بيت;رحلة سعيدة يا صديقي!=Oq yo‘l, do‘stim!']
]);
