// O‘qish darslari (va Alifbedagi matnli darslar) uchun mini-o‘yin manbasi.
// yn:     «Ha / Yo‘q» — [savol uz, savol ru, to‘g‘rimi, izoh uz?, izoh ru?]
// riddle: rasmli topishmoq — [topishmoq uz, ru, [emoji, javob uz, javob ru], [[emoji, uz, ru], [emoji, uz, ru]]]
// «So‘z ma’nosi» o‘yini darsning mavjud lug‘at savollaridan avtomatik olinadi.
// Savollar qisqa: 4–11 so‘z (generator tekshiradi).

export const READING = {
  // ---------- O‘qish savodxonligi, 1-qism ----------
  "oqish-1-1.oqishni-bilsang": {
    yn: [
      ["She’r qahramoni o‘zi o‘qishni yaxshi ko‘radimi?", "Герой стихотворения любит читать сам?", true, "Ha: «Qanday yaxshi, o‘qishni bilsang o‘zing!»", "Да: «Как хорошо уметь читать самому!»"],
      ["Qahramon kitob o‘qish uchun buvisiga yalinadimi?", "Герой упрашивает бабушку почитать ему?", false, "Yo‘q, u o‘zi o‘qiy oladi.", "Нет, он умеет читать сам."],
    ],
    riddle: ["Tili yo‘q, lekin ko‘p narsani aytib beradi. Bu nima?", "Языка нет, а многое рассказывает. Что это?", ["📕", "Kitob", "Книга"], [["⚽", "To‘p", "Мяч"], ["🪑", "Stul", "Стул"]]],
  },
  "oqish-1-1.sevgan-odamlar-makoni": {
    yn: [
      ["Vatan — inson tug‘ilib o‘sgan joy, shundaymi?", "Родина — место, где человек родился и вырос?", true],
      ["Matnga ko‘ra, Vatan dengizdan boshlanadimi?", "По тексту, Родина начинается с моря?", false, "Yo‘q, Vatan ona tuproqdan boshlanadi.", "Нет, Родина начинается с родной земли."],
    ],
    riddle: ["Unda oilang yashaydi, eshigi va derazasi bor. Bu nima?", "В нём живёт твоя семья, есть дверь и окна. Что это?", ["🏠", "Uy", "Дом"], [["🌳", "Daraxt", "Дерево"], ["🚗", "Mashina", "Машина"]]],
  },
  "oqish-1-1.ozod-diyor": {
    yn: [
      ["She’rda O‘zbekiston ozod diyor deb aytilganmi?", "В стихотворении Узбекистан назван свободным краем?", true],
      ["She’rda O‘zbekiston kichik, sovuq yurt deyilganmi?", "В стихотворении Узбекистан назван маленьким и холодным?", false, "Yo‘q, u ko‘rkam, buyuk Vatan.", "Нет, это красивая, великая Родина."],
    ],
    riddle: ["Shamolda hilpiraydi, yurtimizning ramzi. Bu nima?", "Развевается на ветру, символ нашей страны. Что это?", ["🇺🇿", "Bayroq", "Флаг"], [["🎈", "Shar", "Шарик"], ["🪁", "Varrak", "Воздушный змей"]]],
  },
  "oqish-1-1.vatan-himoyachilari": {
    yn: [
      ["Vatan himoyachilari kuni 14-yanvarda nishonlanadimi?", "День защитников Родины отмечают 14 января?", true],
      ["Vatan himoyachilari kuni yozda nishonlanadimi?", "День защитников Родины отмечают летом?", false, "Yo‘q, 14-yanvarda — qishda.", "Нет, 14 января — зимой."],
    ],
    riddle: ["Yurtni qo‘riqlaydi, forma kiyadi, juda botir. Bu kim?", "Охраняет страну, носит форму, очень смелый. Кто это?", ["🪖", "Askar", "Солдат"], [["👨‍🍳", "Oshpaz", "Повар"], ["🧑‍🎨", "Rassom", "Художник"]]],
  },
  "oqish-1-1.yurt-qalqonlari": {
    yn: [
      ["She’rga ko‘ra, kuch va qudrat birdamlikdami?", "По стихотворению, сила и мощь — в единстве?", true],
      ["Vatanni asrash — bu oddiy o‘yinmi?", "Беречь Родину — это просто игра?", false, "Yo‘q, bu oliy burch.", "Нет, это высший долг."],
    ],
    riddle: ["Jangchini o‘q va zarbadan to‘sib turadi. Bu nima?", "Защищает воина от стрел и ударов. Что это?", ["🛡️", "Qalqon", "Щит"], [["🧸", "Ayiqcha", "Мишка"], ["📏", "Chizg‘ich", "Линейка"]]],
  },
  "oqish-1-1.jonajon-yurtim": {
    yn: [
      ["O‘zbekistonning poytaxti Toshkent shahrimi?", "Столица Узбекистана — город Ташкент?", true],
      ["Registon maydoni Xiva shahrida joylashganmi?", "Площадь Регистан находится в Хиве?", false, "Yo‘q, Registon Samarqandda.", "Нет, Регистан в Самарканде."],
    ],
    riddle: ["Ko‘k gumbazli, baland va juda qadimiy bino. Bu nima?", "Древнее высокое здание с голубым куполом. Что это?", ["🕌", "Madrasa", "Медресе"], [["🏭", "Zavod", "Завод"], ["⛺", "Chodir", "Палатка"]]],
  },
  "oqish-1-1.yurtning-bolagi": {
    yn: [
      ["Qahramon Vatanini yashnatishni orzu qiladimi?", "Герой мечтает, чтобы Родина цвела?", true],
      ["She’rni Qozi Ismoil yozganmi?", "Стихотворение написал Кози Исмоил?", false, "Yo‘q, muallif — Kavsar Turdiyeva.", "Нет, автор — Кавсар Турдиева."],
    ],
    riddle: ["Ko‘kragingda urib turadi, mehr belgisi. Bu nima?", "Бьётся в груди, знак любви. Что это?", ["❤️", "Yurak", "Сердце"], [["⭐", "Yulduz", "Звезда"], ["🌙", "Oy", "Луна"]]],
  },
  "oqish-1-1.olkamda-qish": {
    yn: [
      ["She’rda qish anhorni muz bilan qopladimi?", "В стихотворении зима покрыла арык льдом?", true],
      ["Qishda daraxtlarda mevalar pishadimi?", "Зимой на деревьях созревают фрукты?", false, "Yo‘q, mevalar yozda va kuzda pishadi.", "Нет, фрукты зреют летом и осенью."],
    ],
    riddle: ["Oppoq, sovuq, osmondan parday uchib tushadi. Bu nima?", "Белый, холодный, падает с неба как пух. Что это?", ["❄️", "Qor", "Снег"], [["🍂", "Barg", "Лист"], ["🌸", "Gul", "Цветок"]]],
  },
  "oqish-1-1.kumush-qish": {
    yn: [
      ["Qish dekabr, yanvar va fevral oylarimi?", "Зима — это декабрь, январь и февраль?", true],
      ["Ikkita bir xil qor parchasi bo‘ladimi?", "Бывают ли две одинаковые снежинки?", false, "Yo‘q, har biri boshqacha.", "Нет, каждая снежинка особенная."],
    ],
    riddle: ["Qordan yasaladi, burni esa sabzidan. Bu kim?", "Его лепят из снега, а нос — морковка. Кто это?", ["⛄", "Qorodam", "Снеговик"], [["🧸", "Ayiqcha", "Мишка"], ["🤖", "Robot", "Робот"]]],
  },
  "oqish-1-1.jonivorlar-hayoti": {
    yn: [
      ["Masha qishda chumchuqlarga don sepdimi?", "Маша зимой насыпала воробьям зёрен?", true],
      ["Masha qushlarni faqat bir kun boqdimi?", "Маша кормила птиц только один день?", false, "Yo‘q, bahorgacha boqdi.", "Нет, она кормила их до весны."],
    ],
    riddle: ["Kichkina, kulrang, «chiq-chiriq» deb sayraydi. Bu kim?", "Маленький, серый, чирикает «чик-чирик». Кто это?", ["🐦", "Chumchuq", "Воробей"], [["🐈", "Mushuk", "Кошка"], ["🐄", "Sigir", "Корова"]]],
  },
  "oqish-1-1.laylak-qor": {
    yn: [
      ["She’rda qor dalaning ko‘rpasi deb ataladimi?", "В стихотворении снег назван одеялом полей?", true],
      ["Qor parchalari yerga juda tez tushadimi?", "Снежинки падают на землю очень быстро?", false, "Yo‘q, ular juda sekin tushadi.", "Нет, они падают очень медленно."],
    ],
    riddle: ["Qorda sirpanadi, tepalikdan tez tushadi. Bu nima?", "Скользит по снегу, быстро едет с горки. Что это?", ["🛷", "Chana", "Санки"], [["🚲", "Velosiped", "Велосипед"], ["⛵", "Qayiq", "Лодка"]]],
  },
  "oqish-1-1.qish-voqealari-1": {
    yn: [
      ["Azizvoy Irisvoyni chalib, qorga yiqitdimi?", "Азизвой подставил Ирисвою подножку в снегу?", true],
      ["Bu voqea issiq yoz kunida bo‘lganmi?", "Эта история случилась жарким летом?", false, "Yo‘q, qishda bo‘lgan.", "Нет, зимой."],
      ["Irisvoy hammaning oldida izza bo‘ldimi?", "Ирисвою было стыдно при всех?", true, "Ha, u uyalib ketdi.", "Да, ему стало стыдно."],
    ],
  },
  "oqish-1-1.qish-voqealari-2": {
    yn: [
      ["Irisvoy maktabga uydan yelim olib keldimi?", "Ирисвой принёс из дома в школу клей?", true],
      ["Alam olish uchun yomonlik qilish yaxshimi?", "Хорошо ли делать зло, чтобы отомстить?", false, "Yo‘q, bu yaxshi emas.", "Нет, это нехорошо."],
    ],
    riddle: ["Qog‘ozni qog‘ozga mahkam yopishtirib qo‘yadi. Bu nima?", "Крепко склеивает бумагу с бумагой. Что это?", ["🧴", "Yelim", "Клей"], [["✂️", "Qaychi", "Ножницы"], ["📏", "Chizg‘ich", "Линейка"]]],
  },
  "oqish-1-1.nur-oftob": {
    yn: [
      ["She’rda kitob bilimlarning onasi deyiladimi?", "В стихотворении книга названа матерью знаний?", true],
      ["She’rga ko‘ra, kitobda faqat raqamlar bormi?", "По стихотворению, в книге только цифры?", false, "Yo‘q, unda she’r, ertak, doston bor.", "Нет, в ней стихи, сказки и поэмы."],
    ],
    riddle: ["O‘qituvchi emas, lekin ko‘p narsa o‘rgatadi. Bu nima?", "Не учитель, а многому учит. Что это?", ["📖", "Kitob", "Книга"], [["🍎", "Olma", "Яблоко"], ["👟", "Krossovka", "Кроссовка"]]],
  },
  "oqish-1-1.mutolaa": {
    yn: [
      ["Matnda bobosi har kuni gazeta o‘qiydimi?", "В тексте дедушка каждый день читает газету?", true],
      ["Dadasi ertak kitoblarini yoqtiradimi?", "Папа любит книги сказок?", false, "Yo‘q, avtomobil jurnallarini yoqtiradi.", "Нет, он любит журналы об автомобилях."],
    ],
    riddle: ["Har kuni yangi xabar olib keladi, qog‘ozdan bo‘ladi. Bu nima?", "Каждый день приносит новости, бумажная. Что это?", ["📰", "Gazeta", "Газета"], [["🧸", "O‘yinchoq", "Игрушка"], ["🍞", "Non", "Хлеб"]]],
  },
  "oqish-1-1.aql-yoshda-emas": {
    yn: [
      ["Maqolga ko‘ra, aqlsiz bosh nursiz chiroqmi?", "По пословице, голова без ума — лампа без света?", true],
      ["She’rga ko‘ra, aql oyoqda bo‘ladimi?", "По стихотворению, ум находится в ногах?", false, "Yo‘q, aql boshda.", "Нет, ум — в голове."],
    ],
    riddle: ["Qorong‘ida yonadi, butun xonani yoritadi. Bu nima?", "Горит в темноте, освещает всю комнату. Что это?", ["💡", "Chiroq", "Лампа"], [["🪨", "Tosh", "Камень"], ["🧦", "Paypoq", "Носок"]]],
  },
  "oqish-1-1.eng-yaxshi-sovga": {
    yn: [
      ["Bolalar tug‘ilgan kunda kitobchani talashib qolishdimi?", "Дети на дне рождения поспорили из-за книжки?", true],
      ["Doniyor endi faqat shirinlik sovg‘a qiladimi?", "Дониёр теперь дарит только сладости?", false, "Yo‘q, yaxshi kitob sovg‘a qiladi.", "Нет, он дарит хорошие книги."],
    ],
    riddle: ["Lentasi bor, ichida esa kutilmagan narsa. Bu nima?", "С ленточкой, а внутри — сюрприз. Что это?", ["🎁", "Sovg‘a", "Подарок"], [["🧱", "G‘isht", "Кирпич"], ["🥄", "Qoshiq", "Ложка"]]],
  },
  "oqish-1-1.kitobsevar-bobom": {
    yn: [
      ["Alisher Navoiy buyuk shoir bo‘lganmi?", "Алишер Навои был великим поэтом?", true],
      ["Navoiy yigirma yoshida o‘qishni o‘rganganmi?", "Навои научился читать в двадцать лет?", false, "Yo‘q, besh-olti yoshida she’rlarni yod bilgan.", "Нет, уже в пять-шесть лет знал стихи наизусть."],
    ],
    riddle: ["Qo‘lda ushlanadi, qog‘ozga chiroyli yozadi. Bu nima?", "Её держат в руке, она красиво пишет. Что это?", ["🖊️", "Ruchka", "Ручка"], [["🥕", "Sabzi", "Морковь"], ["🔑", "Kalit", "Ключ"]]],
  },
  "oqish-1-1.buyuk-donishmand": {
    yn: [
      ["Donishmand eng zo‘r narsa kitob deb aytdimi?", "Мудрец сказал, что лучше всего — книга?", true],
      ["Donishmand eng qudratli narsa oltin dedimi?", "Мудрец назвал самым могущественным золото?", false, "Yo‘q, bilim dedi.", "Нет, он сказал — знание."],
    ],
    riddle: ["Boshida toji bor, saroyda yashaydi. Bu kim?", "На голове корона, живёт во дворце. Кто это?", ["👑", "Podsho", "Царь"], [["🧑‍🌾", "Dehqon", "Дехканин"], ["👨‍🍳", "Oshpaz", "Повар"]]],
  },
  "oqish-1-1.kutubxona": {
    yn: [
      ["Kutubxonada juda ko‘p kitob bo‘ladimi?", "В библиотеке очень много книг?", true],
      ["Kitob o‘qish xotirani zaiflashtiradimi?", "Чтение книг ослабляет память?", false, "Yo‘q, xotirani mustahkamlaydi.", "Нет, оно укрепляет память."],
    ],
    riddle: ["Javonlarda kitoblar turadi, o‘qishga beriladi. Bu qayer?", "На полках книги, их дают почитать. Что это за место?", ["📚", "Kutubxona", "Библиотека"], [["🏪", "Do‘kon", "Магазин"], ["🏊", "Hovuz", "Бассейн"]]],
  },
  "oqish-1-1.toza-saqlang": {
    yn: [
      ["Kitobning varag‘ini buklasa bo‘ladimi?", "Можно ли загибать страницы книги?", false, "Yo‘q, kitobni toza saqlash kerak.", "Нет, книгу надо беречь."],
      ["Kitobni toza qo‘l bilan ushlash kerakmi?", "Книгу нужно брать чистыми руками?", true],
    ],
    riddle: ["Kitobni o‘rab, uni kir bo‘lishdan asraydi. Bu nima?", "Оборачивает книгу и бережёт от грязи. Что это?", ["📘", "Muqova", "Обложка"], [["🧤", "Qo‘lqop", "Перчатка"], ["🍽️", "Likopcha", "Тарелка"]]],
  },
  "oqish-1-1.gulbahor": {
    yn: [
      ["She’rda bahor kun va tunni tenglashtiradimi?", "В стихотворении весна уравнивает день и ночь?", true],
      ["Bahorda dehqon hosil yig‘ib oladimi?", "Весной дехканин собирает урожай?", false, "Yo‘q, bahorda urug‘ ekadi.", "Нет, весной он сеет семена."],
    ],
    riddle: ["Yerga ekiladi, undan yashil nihol o‘sib chiqadi. Bu nima?", "Его сажают в землю, из него растёт росток. Что это?", ["🌱", "Urug‘", "Семя"], [["🪨", "Tosh", "Камень"], ["🧊", "Muz", "Лёд"]]],
  },
  "oqish-1-1.koklam": {
    yn: [
      ["Qaldirg‘ochlar bahorning elchilari deyiladimi?", "Ласточек называют вестниками весны?", true],
      ["Bahorda birinchi bo‘lib atirgul ochiladimi?", "Весной первой распускается роза?", false, "Yo‘q, boychechak va binafsha ochiladi.", "Нет, первыми — подснежник и фиалка."],
    ],
    riddle: ["Rang-barang qanotli, guldan gulga uchib yuradi. Bu kim?", "С пёстрыми крыльями, летает с цветка на цветок. Кто это?", ["🦋", "Kapalak", "Бабочка"], [["🐟", "Baliq", "Рыба"], ["🐢", "Toshbaqa", "Черепаха"]]],
  },
  "oqish-1-1.onajonim": {
    yn: [
      ["She’rda onasi tandirda non yopdimi?", "В стихотворении мама пекла хлеб в тандыре?", true],
      ["She’rni Po‘lat Mo‘min yozganmi?", "Стихотворение написал Пулат Мумин?", false, "Yo‘q, Valijon Ahmadjon yozgan.", "Нет, его написал Валижон Ахмаджон."],
    ],
    riddle: ["Dumaloq, issiq, tandirdan chiqadi, dasturxon ko‘rki. Bu nima?", "Круглая, горячая, из тандыра, украшение стола. Что это?", ["🫓", "Non", "Лепёшка"], [["🧀", "Pishloq", "Сыр"], ["🍬", "Konfet", "Конфета"]]],
  },
  "oqish-1-1.qushlar": {
    yn: [
      ["Hikoyada turnalar bahorni olib keldimi?", "В рассказе журавли принесли весну?", true],
      ["Bahorda daryolar muzlab qoladimi?", "Весной реки покрываются льдом?", false, "Yo‘q, bahorda daraxtlar gullaydi.", "Нет, весной деревья цветут."],
    ],
    riddle: ["Qushlar shoxda quradi, ichida jo‘jalari bor. Bu nima?", "Птицы строят на ветке, внутри птенцы. Что это?", ["🪺", "Uya", "Гнездо"], [["🏠", "Uy", "Дом"], ["🧺", "Savat", "Корзина"]]],
  },
  "oqish-1-1.boychechak": {
    yn: [
      ["Boychechak bahorning eng birinchi gulimi?", "Подснежник — самый первый весенний цветок?", true],
      ["Boychechakning guli qizil rangda bo‘ladimi?", "Цветок подснежника красного цвета?", false, "Yo‘q, oq rangda.", "Нет, белого."],
    ],
    riddle: ["Erta bahorda tog‘ni qizil gilamdek qoplaydi. Bu nima?", "Ранней весной покрывает горы красным ковром. Что это?", ["🌷", "Lola", "Тюльпан"], [["🌻", "Kungaboqar", "Подсолнух"], ["🌵", "Kaktus", "Кактус"]]],
  },
  "oqish-1-1.sumalak": {
    yn: [
      ["Samolyotjon sumalakni tatib ko‘rmoqchi edimi?", "Самолётжон хотел попробовать сумаляк?", true],
      ["Sumalak guruchdan pishirib tayyorlanadimi?", "Сумаляк готовят из риса?", false, "Yo‘q, bug‘doydan.", "Нет, из пшеницы."],
    ],
    riddle: ["Osmonda uchadi, qanoti bor, lekin qush emas. Bu nima?", "Летает в небе, есть крылья, но не птица. Что это?", ["✈️", "Samolyot", "Самолёт"], [["🚂", "Poyezd", "Поезд"], ["🚌", "Avtobus", "Автобус"]]],
  },
  "oqish-1-1.borliq-seni-der": {
    yn: [
      ["Mevali daraxtlar ekilgan joy bog‘ deyiladimi?", "Место с фруктовыми деревьями называют садом?", true],
      ["Biz yashaydigan sayyora Mars deb ataladimi?", "Планета, где мы живём, называется Марс?", false, "Yo‘q, Yer.", "Нет, Земля."],
    ],
    riddle: ["Gullar ekilgan, xushbo‘y va chiroyli joy. Bu nima?", "Место, где растут цветы, красивое и душистое. Что это?", ["🌼", "Gulzor", "Цветник"], [["🏜️", "Cho‘l", "Пустыня"], ["🌊", "Dengiz", "Море"]]],
  },
  "oqish-1-1.navroz": {
    yn: [
      ["Navro‘z bayrami 21-martda nishonlanadimi?", "Навруз празднуют 21 марта?", true],
      ["«Navro‘z» so‘zi «eski yil» degani?", "Слово «Навруз» означает «старый год»?", false, "Yo‘q, «yangi kun» degani.", "Нет, оно значит «новый день»."],
    ],
    riddle: ["Katta qozonda tun bo‘yi pishadi, bug‘doydan bo‘ladi. Bu nima?", "Всю ночь варится в казане, из пшеницы. Что это?", ["🍲", "Sumalak", "Сумаляк"], [["🍕", "Pitsa", "Пицца"], ["🍦", "Muzqaymoq", "Мороженое"]]],
  },

  // ---------- O‘qish savodxonligi, 2-qism ----------
  "oqish-1-2.ajdodlar": {
    yn: [
      ["Al-Xorazmiy matematika fani rivojiga hissa qo‘shganmi?", "Аль-Хорезми внёс вклад в математику?", true],
      ["Ibn Sino mashhur sarkarda bo‘lganmi?", "Ибн Сина был знаменитым полководцем?", false, "Yo‘q, u buyuk tabib bo‘lgan.", "Нет, он был великим врачом."],
    ],
    riddle: ["Yer sharining kichik nusxasi, aylanib turadi. Bu nima?", "Маленькая копия земного шара, крутится. Что это?", ["🌍", "Globus", "Глобус"], [["⚽", "To‘p", "Мяч"], ["🍉", "Tarvuz", "Арбуз"]]],
  },
  "oqish-1-2.sohibqiron": {
    yn: [
      ["Amir Temur «Kuch — adolatda» deb aytganmi?", "Амир Темур говорил: «Сила — в справедливости»?", true],
      ["Amir Temur oddiy dehqon bo‘lganmi?", "Амир Темур был простым дехканином?", false, "Yo‘q, sarkarda va adolatli shoh bo‘lgan.", "Нет, он был полководцем и справедливым правителем."],
    ],
    riddle: ["Yoli bor, tez chopadi, sarkarda uni minadi. Bu kim?", "С гривой, быстро скачет, на нём ездит полководец. Кто это?", ["🐎", "Ot", "Конь"], [["🐄", "Sigir", "Корова"], ["🐑", "Qo‘y", "Овца"]]],
  },
  "oqish-1-2.xabar": {
    yn: [
      ["Qadimda kabutarlar xat tashib yurganmi?", "В старину голуби носили письма?", true],
      ["Choparlar xatni piyoda olib borganmi?", "Гонцы-чопары носили письма пешком?", false, "Yo‘q, ular otda chopgan.", "Нет, они скакали на конях."],
    ],
    riddle: ["Ichiga xat solinadi, ustiga manzil yoziladi. Bu nima?", "В него кладут письмо, сверху пишут адрес. Что это?", ["✉️", "Xatjild", "Конверт"], [["🧦", "Paypoq", "Носок"], ["🥛", "Stakan", "Стакан"]]],
  },
  "oqish-1-2.yulduzlar-siri": {
    yn: [
      ["Quyosh Yerga eng yaqin yulduzmi?", "Солнце — ближайшая к Земле звезда?", true],
      ["Eng issiq yulduzlar qora rangda bo‘ladimi?", "Самые горячие звёзды — чёрные?", false, "Yo‘q, oqish va ko‘kimtir bo‘ladi.", "Нет, белые и голубоватые."],
    ],
    riddle: ["Kechasi osmonda miltillaydi, juda ko‘p bo‘ladi. Bu nima?", "Ночью мерцают в небе, их очень много. Что это?", ["⭐", "Yulduzlar", "Звёзды"], [["☁️", "Bulutlar", "Облака"], ["🌈", "Kamalak", "Радуга"]]],
  },
  "oqish-1-2.ulugbek": {
    yn: [
      ["Mirzo Ulug‘bek Samarqandda rasadxona qurdirganmi?", "Мирзо Улугбек построил в Самарканде обсерваторию?", true],
      ["Ulug‘bek Boburning nevarasi bo‘lganmi?", "Улугбек был внуком Бабура?", false, "Yo‘q, Amir Temurning nevarasi.", "Нет, он был внуком Амира Темура."],
    ],
    riddle: ["Uzoqdagi yulduzlarni yaqin qilib ko‘rsatadi. Bu nima?", "Показывает далёкие звёзды близко. Что это?", ["🔭", "Teleskop", "Телескоп"], [["👓", "Ko‘zoynak", "Очки"], ["📷", "Fotoapparat", "Фотоаппарат"]]],
  },
  "oqish-1-2.koinot": {
    yn: [
      ["Yer Quyosh sistemasidagi uchinchi sayyorami?", "Земля — третья планета Солнечной системы?", true],
      ["Fazogirlar koinotga havo sharida uchadimi?", "Космонавты летают в космос на воздушном шаре?", false, "Yo‘q, kosmik kemada uchadi.", "Нет, на космическом корабле."],
    ],
    riddle: ["Olov chiqarib, osmonga, koinotga uchib ketadi. Bu nima?", "С огнём взлетает в небо, в космос. Что это?", ["🚀", "Raketa", "Ракета"], [["🚲", "Velosiped", "Велосипед"], ["🚤", "Qayiq", "Лодка"]]],
  },
  "oqish-1-2.bobur": {
    yn: [
      ["Bobur Andijon shahrida tug‘ilganmi?", "Бабур родился в городе Андижане?", true],
      ["Bobur yetti yoshida taxtga o‘tirganmi?", "Бабур взошёл на престол в семь лет?", false, "Yo‘q, 12 yoshida.", "Нет, в 12 лет."],
    ],
    riddle: ["Oppoq, momiq, osmonda suzib yuradi. Bu nima?", "Белое, пушистое, плывёт по небу. Что это?", ["☁️", "Bulut", "Облако"], [["🐑", "Qo‘y", "Овца"], ["🧻", "Qog‘oz", "Бумага"]]],
  },
  "oqish-1-2.suv-tomchisi": {
    yn: [
      ["Onasi bulutlar suv zarralaridan iborat dedimi?", "Мама сказала, что облака — из капелек воды?", true],
      ["Bulutni qo‘l bilan ushlab olsa bo‘ladimi?", "Можно ли поймать облако рукой?", false, "Yo‘q, u bug‘ holidagi suv.", "Нет, это вода в виде пара."],
    ],
    riddle: ["Bulutdan tomchi-tomchi tushib, yerni sug‘oradi. Bu nima?", "Падает каплями из тучи и поливает землю. Что это?", ["🌧️", "Yomg‘ir", "Дождь"], [["☀️", "Quyosh", "Солнце"], ["🌬️", "Shamol", "Ветер"]]],
  },
  "oqish-1-2.ajoyib-sozlar": {
    yn: [
      ["Hunari bor bolani «ikki qo‘li gul» deyishadimi?", "О мастеровитом ребёнке говорят «золотые руки»?", true],
      ["Qizg‘anchiq odamni «ochiqqo‘l» deb atashadimi?", "Жадного человека называют щедрым?", false, "Yo‘q, qizg‘anchiq bo‘lmagan odamni shunday deyishadi.", "Нет, так говорят о том, кто не жадничает."],
    ],
    riddle: ["Beshta barmog‘i bor, hamma ishni qila oladi. Bu nima?", "У неё пять пальцев, она всё умеет. Что это?", ["✋", "Qo‘l", "Рука"], [["👂", "Quloq", "Ухо"], ["👃", "Burun", "Нос"]]],
  },
  "oqish-1-2.shakardan-shirin": {
    yn: [
      ["Chol o‘tinchilik qilib oilasini boqarmidi?", "Старик кормил семью, заготавливая дрова?", true],
      ["O‘g‘ilning tugunchasida holva bormidi?", "В узелке у сына была халва?", false, "Yo‘q, zog‘ora non bor edi.", "Нет, там была кукурузная лепёшка."],
    ],
    riddle: ["Daraxtdan kesiladi, o‘choqda chirsillab yonadi. Bu nima?", "Их рубят из дерева, они трещат в печи. Что это?", ["🪵", "O‘tin", "Дрова"], [["🧱", "G‘isht", "Кирпич"], ["🧊", "Muz", "Лёд"]]],
  },
  "oqish-1-2.aql-va-boylik": {
    yn: [
      ["Chol merosini kenja o‘g‘liga qoldirdimi?", "Старик оставил наследство младшему сыну?", true],
      ["Kenja o‘g‘ilning oltin uzugi bor edimi?", "У младшего сына было золотое кольцо?", false, "Yo‘q, uning mehnatkash qo‘li va aqlli boshi bor edi.", "Нет, у него были трудолюбивые руки и умная голова."],
    ],
    riddle: ["Barmoqqa taqiladi, oltindan, yaltirab turadi. Bu nima?", "Надевают на палец, из золота, блестит. Что это?", ["💍", "Uzuk", "Кольцо"], [["🧤", "Qo‘lqop", "Перчатка"], ["⌚", "Soat", "Часы"]]],
  },
  "oqish-1-2.zukko": {
    yn: [
      ["«Do‘st do‘stga qalqon» degan maqol bormi?", "Есть пословица «Друг другу — щит»?", true],
      ["Nuqta gapning boshiga qo‘yiladimi?", "Точку ставят в начале предложения?", false, "Yo‘q, gapning oxiriga qo‘yiladi.", "Нет, её ставят в конце."],
    ],
    riddle: ["Yozadi, rasm chizadi, uchini o‘tkirlashadi. Bu nima?", "Пишет, рисует, его затачивают. Что это?", ["✏️", "Qalam", "Карандаш"], [["🍌", "Banan", "Банан"], ["🥄", "Qoshiq", "Ложка"]]],
  },
  "oqish-1-2.harakatda-barakat": {
    yn: [
      ["Chumoli o‘tni o‘chirish uchun suv tashidimi?", "Муравей носил воду, чтобы потушить пожар?", true],
      ["Chumolining ustidan sher kulganmi?", "Над муравьём смеялся лев?", false, "Yo‘q, qarg‘a kuldi.", "Нет, смеялась ворона."],
    ],
    riddle: ["Qop-qora, «qag‘-qag‘» deydi, daraxtga qo‘nadi. Bu kim?", "Чёрная, кричит «кар-кар», садится на дерево. Кто это?", ["🐦‍⬛", "Qarg‘a", "Ворона"], [["🦜", "To‘ti", "Попугай"], ["🐔", "Tovuq", "Курица"]]],
  },
  "oqish-1-2.boychechak-qoshigi": {
    yn: [
      ["«Boychechak» qo‘shig‘i bahorda kuylanadimi?", "Песню «Подснежник» поют весной?", true],
      ["Boychechak kuz faslida ochiladimi?", "Подснежник распускается в осеннее время?", false, "Yo‘q, erta bahorda ochiladi.", "Нет, ранней весной."],
    ],
    riddle: ["Uni kuylaymiz, so‘zlari va kuyi bor. Bu nima?", "Её поют, у неё есть слова и мелодия. Что это?", ["🎵", "Qo‘shiq", "Песня"], [["🍎", "Olma", "Яблоко"], ["🪑", "Stul", "Стул"]]],
  },
  "oqish-1-2.odob-boshi-til": {
    yn: [
      ["«Rahmat» sehrli so‘zlardan biri bo‘ladimi?", "«Спасибо» — одно из волшебных слов?", true],
      ["Odobning boshi «Ket!» degan so‘zmi?", "Начало вежливости — слово «Уходи!»?", false, "Yo‘q, «Assalom».", "Нет, «Ассалом» (здравствуйте)."],
    ],
    riddle: ["Uchrashganda eng birinchi aytiladigan so‘z qaysi?", "Какое слово говорят первым при встрече?", ["👋", "Assalomu alaykum", "Здравствуйте"], [["😴", "Xayrli tun", "Спокойной ночи"], ["🙅", "Yo‘q", "Нет"]]],
  },
  "oqish-1-2.kiyinish-odobi": {
    yn: [
      ["Kiyim ozoda va dazmollangan bo‘lishi kerakmi?", "Одежда должна быть чистой и выглаженной?", true],
      ["Eng qimmatli libos oltindan tikiladimi?", "Самая ценная одежда сшита из золота?", false, "Yo‘q, go‘zal xulq va ezgu ishdan.", "Нет, из хорошего поведения и добрых дел."],
    ],
    riddle: ["Oyoqqa kiyiladi, juft bo‘ladi, bog‘ichi ham bor. Bu nima?", "Надевают на ноги, их пара, есть шнурки. Что это?", ["👟", "Poyabzal", "Обувь"], [["🧢", "Kepka", "Кепка"], ["👕", "Ko‘ylak", "Рубашка"]]],
  },
  "oqish-1-2.odobli-bola": {
    yn: [
      ["Bolaning fikricha, eng mehribon odamlar ota-onami?", "По словам мальчика, самые добрые люди — родители?", true],
      ["Hech qachon xarob bo‘lmaydigan bino saroymi?", "Здание, которое никогда не рушится, — дворец?", false, "Yo‘q, bu — adolat.", "Нет, это справедливость."],
    ],
    riddle: ["Seni eng ko‘p sevadi, mazali ovqat pishiradi. Bu kim?", "Любит тебя больше всех, готовит вкусную еду. Кто это?", ["👩", "Ona", "Мама"], [["🐈", "Mushuk", "Кошка"], ["👮", "Politsiyachi", "Полицейский"]]],
  },
  "oqish-1-2.sher-durroj": {
    yn: [
      ["Durroj ko‘p yolg‘on gapirarmidi?", "Фазан часто говорил неправду?", true],
      ["Oxirida Sher Durrojni qutqarib qoldimi?", "В конце Лев спас фазана?", false, "Yo‘q, Sher unga ishonmadi.", "Нет, Лев ему больше не поверил."],
    ],
    riddle: ["Yoli bor, juda kuchli, hayvonlar shohi. Bu kim?", "С гривой, очень сильный, царь зверей. Кто это?", ["🦁", "Sher", "Лев"], [["🐰", "Quyon", "Заяц"], ["🐭", "Sichqon", "Мышь"]]],
  },
  "oqish-1-2.orastalik": {
    yn: [
      ["Ertalab muzday suvda yuz yuvish kerakmi?", "Утром надо умываться холодной водой?", true],
      ["Orasta bola buyumlarini sochib tashlaydimi?", "Опрятный ребёнок разбрасывает свои вещи?", false, "Yo‘q, tartibli saqlaydi.", "Нет, он держит их в порядке."],
    ],
    riddle: ["Sochni taraydi, tishlari bor, lekin tishlamaydi. Bu nima?", "Расчёсывает волосы, есть зубья, но не кусается. Что это?", ["🪮", "Taroq", "Расчёска"], [["🍴", "Vilka", "Вилка"], ["🔨", "Bolg‘a", "Молоток"]]],
  },
  "oqish-1-2.yomon-odatlar": {
    yn: [
      ["Bola pulini yo‘qotib, qattiq yig‘ladimi?", "Мальчик потерял деньги и горько плакал?", true],
      ["Maqtanchoqlik yaxshi fazilat hisoblanadimi?", "Хвастовство считается хорошим качеством?", false, "Yo‘q, bu yomon odat.", "Нет, это плохая привычка."],
    ],
    riddle: ["Dumaloq, metalldan, uni pul o‘rnida berishadi. Bu nima?", "Круглая, металлическая, ею платят. Что это?", ["🪙", "Tanga", "Монета"], [["🔘", "Tugma", "Пуговица"], ["🍪", "Pechenye", "Печенье"]]],
  },
  "oqish-1-2.maqtanchoq": {
    yn: [
      ["Ola quyon bo‘ridan hammadan oldin qochdimi?", "Пёстрый заяц первым убежал от волка?", true],
      ["Ola quyon bo‘rini yengib qo‘ydimi?", "Пёстрый заяц победил волка?", false, "Yo‘q, u faqat maqtandi.", "Нет, он только хвастался."],
    ],
    riddle: ["Uzun quloqli, sabzi yeydi, sakrab yuradi. Bu kim?", "Длинные уши, ест морковку, прыгает. Кто это?", ["🐰", "Quyon", "Заяц"], [["🐺", "Bo‘ri", "Волк"], ["🐻", "Ayiq", "Медведь"]]],
  },
  "oqish-1-2.vaqt": {
    yn: [
      ["Salimjon hamma ishni o‘z vaqtida qiladimi?", "Салимджон всё делает вовремя?", false, "Yo‘q, uning hech bir ishga «vaqti yo‘q».", "Нет, у него ни на что «нет времени»."],
      ["Kun tartibi salomatlik uchun foydalimi?", "Режим дня полезен для здоровья?", true],
    ],
    riddle: ["«Chiq-chiq» qilib, bizga vaqtni ko‘rsatadi. Bu nima?", "Тикает и показывает нам время. Что это?", ["⏰", "Soat", "Часы"], [["📻", "Radio", "Радио"], ["🔔", "Qo‘ng‘iroq", "Колокольчик"]]],
  },
  "oqish-1-2.yaxshilik": {
    yn: [
      ["Rivoyatga ko‘ra, Suvni sharillagan joydan topsa bo‘ladimi?", "По преданию, Воду можно найти там, где журчит?", true],
      ["Axloqni yo‘qotsak, uni osongina topamizmi?", "Если потерять нравственность, её легко найти?", false, "Yo‘q, uni hech qayerdan topib bo‘lmaydi.", "Нет, её нигде не найти."],
    ],
    riddle: ["Yonadi, issiq beradi, undan tutun chiqadi. Bu nima?", "Горит, греет, от него идёт дым. Что это?", ["🔥", "Olov", "Огонь"], [["💧", "Suv", "Вода"], ["🌬️", "Shamol", "Ветер"]]],
  },
  "oqish-1-2.yoz-soz": {
    yn: [
      ["Yozda kunduzlar uzun bo‘ladimi?", "Летом дни бывают длинными?", true],
      ["Yoz kunlari qor yog‘adimi?", "Летом на улице идёт снег?", false, "Yo‘q, yozda issiq bo‘ladi.", "Нет, летом жарко."],
    ],
    riddle: ["Marjon-marjon shingil, yaproqlari shapaloq. Bu nima?", "Гроздья как бусы, листья как ладошки. Что это?", ["🍇", "Uzum", "Виноград"], [["🥔", "Kartoshka", "Картофель"], ["🥒", "Bodring", "Огурец"]]],
  },
  "oqish-1-2.ichburug": {
    yn: [
      ["Mevani yuvib keyin yeyish kerakmi?", "Фрукты нужно мыть перед едой?", true],
      ["Ovqatdan oldin qo‘l yuvmasa ham bo‘ladimi?", "Можно не мыть руки перед едой?", false, "Yo‘q, qo‘lni albatta yuvish kerak.", "Нет, руки обязательно надо мыть."],
    ],
    riddle: ["Ko‘pik chiqaradi, qo‘llarni toza qiladi. Bu nima?", "Пенится и делает руки чистыми. Что это?", ["🧼", "Sovun", "Мыло"], [["🍫", "Shokolad", "Шоколад"], ["🧸", "Ayiqcha", "Мишка"]]],
  },
  "oqish-1-2.quvnoq-yoz": {
    yn: [
      ["Yoz dam olish uchun soz fasl bo‘ladimi?", "Лето — хорошее время для отдыха?", true],
      ["Ta’tilda har kuni maktabga boriladimi?", "На каникулах каждый день ходят в школу?", false, "Yo‘q, ta’tilda dam olinadi.", "Нет, на каникулах отдыхают."],
    ],
    riddle: ["Po‘sti yashil, ichi qizil, yozda pishadi. Bu nima?", "Корка зелёная, внутри красный, зреет летом. Что это?", ["🍉", "Tarvuz", "Арбуз"], [["🍋", "Limon", "Лимон"], ["🥥", "Kokos", "Кокос"]]],
  },

  // ---------- Alifbe: matnli darslar ----------
  "alifbe-1.salom-maktab": {
    yn: [
      ["She’r qahramoni yetti yoshga to‘lganmi?", "Герою стихотворения исполнилось семь лет?", true],
      ["Qahramon maktabga borishni xohlamaydimi?", "Герой не хочет идти в школу?", false, "Yo‘q, u «Salom, maktab!» deydi.", "Нет, он говорит: «Здравствуй, школа!»"],
    ],
    riddle: ["Kitob va daftar solinadi, yelkaga osiladi. Bu nima?", "В него кладут книги и тетради, носят на спине. Что это?", ["🎒", "Sumka", "Рюкзак"], [["🛏️", "Karavot", "Кровать"], ["🧺", "Savat", "Корзина"]]],
  },
  "alifbe-1.birinchi-sinf": {
    yn: [
      ["Kitob o‘quvchiga o‘rtoq bo‘lishini aytadimi?", "Книга обещает стать другом ученику?", true],
      ["She’rda kitob «Orqada qol!» deydimi?", "В стихотворении книга говорит «Отставай!»?", false, "Yo‘q, «Orqada qolma!» deydi.", "Нет, она говорит: «Не отставай!»"],
    ],
    riddle: ["Unga yozamiz, varaqlari katakli yoki chiziqli. Bu nima?", "В ней пишем, листы в клетку или линейку. Что это?", ["📓", "Daftar", "Тетрадь"], [["🍽️", "Likopcha", "Тарелка"], ["🧦", "Paypoq", "Носок"]]],
  },
  "alifbe-1.soz-va-gap": {
    yn: [
      ["Gap so‘zlardan tuziladi, shundaymi?", "Предложение состоит из слов, верно?", true],
      ["Sabzi daraxtda o‘sadigan mevami?", "Морковь — это фрукт с дерева?", false, "Yo‘q, sabzi — sabzavot.", "Нет, морковь — овощ."],
    ],
    riddle: ["Daraxtda o‘sadi, qizil, dumaloq va shirin. Bu nima?", "Растёт на дереве, красное, круглое и сладкое. Что это?", ["🍎", "Olma", "Яблоко"], [["🥕", "Sabzi", "Морковь"], ["🧅", "Piyoz", "Лук"]]],
  },
  "alifbe-1.bizning-oila": {
    yn: [
      ["She’rda oila kichik vatan deb ataladimi?", "В стихотворении семья названа малой Родиной?", true],
      ["«oila» so‘zida faqat bitta bo‘g‘in bormi?", "В слове «oila» только один слог?", false, "Yo‘q, uchta: o-i-la.", "Нет, три: o-i-la."],
    ],
    riddle: ["Dadangning dadasi, senga ertak aytib beradi. Bu kim?", "Папин папа, рассказывает тебе сказки. Кто это?", ["👴", "Bobo", "Дедушка"], [["👶", "Chaqaloq", "Малыш"], ["👧", "Singil", "Сестрёнка"]]],
  },
  "alifbe-1.qahramonlar": {
    yn: [
      ["Akmal bilan Madina egizak bolalarmi?", "Акмал и Мадина — близнецы?", true],
      ["Aziza musiqa asboblarini chalishni biladimi?", "Азиза умеет играть на инструментах?", false, "Yo‘q, musiqa asboblarini Jasur chaladi.", "Нет, на инструментах играет Жасур."],
    ],
    riddle: ["Torlari bor, chertsang, chiroyli kuy chiqaradi. Bu nima?", "У неё струны, тронешь — звучит мелодия. Что это?", ["🎸", "Gitara", "Гитара"], [["🥁", "Baraban", "Барабан"], ["📕", "Kitob", "Книга"]]],
  },
  "alifbe-1.atrof-olam": {
    yn: [
      ["Palov pishirganda unga sabzi solinadimi?", "Когда готовят плов, кладут морковь?", true],
      ["Sabzi daraxtning shoxida o‘sadimi?", "Морковь растёт на ветке дерева?", false, "Yo‘q, yer tagida o‘sadi.", "Нет, она растёт под землёй."],
    ],
    riddle: ["Yer tagida o‘sadi, to‘q sariq va uzunchoq. Bu nima?", "Растёт под землёй, оранжевая и длинная. Что это?", ["🥕", "Sabzi", "Морковь"], [["🍌", "Banan", "Банан"], ["🍒", "Gilos", "Черешня"]]],
  },
  "alifbe-1.qoshimcha-oqish": {
    yn: [
      ["Kitob non oldida qarzdorman deb aytdimi?", "Книга сказала, что она в долгу перед хлебом?", true],
      ["Qizg‘anchiq it oxirida ikkita suyak oldimi?", "Жадная собака в конце получила две кости?", false, "Yo‘q, o‘z suyagidan ham ajraldi.", "Нет, она лишилась и своей кости."],
    ],
    riddle: ["«Vov-vov» deydi, uyimizni qo‘riqlab turadi. Bu kim?", "Говорит «гав-гав», охраняет наш дом. Кто это?", ["🐕", "It", "Собака"], [["🐈", "Mushuk", "Кошка"], ["🐓", "Xo‘roz", "Петух"]]],
  },
};
