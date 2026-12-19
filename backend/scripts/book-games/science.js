// Tabiiy fanlar, 1-sinf (Y. V. Malikova) — har bir dars uchun mini-o‘yinlar.
// yn:     [savol uz, savol ru, to‘g‘rimi, izoh uz?, izoh ru?]   — «Ha / Yo‘q»
// riddle: [topishmoq uz, ru, [emoji, javob uz, ru], [[emoji, uz, ru], [emoji, uz, ru]]]
// choice: [savol uz, ru, [uz, ru, emoji?], [[uz, ru, emoji?], [uz, ru, emoji?]], izoh uz?, izoh ru?]
// Savollar darslik mundarijasidagi mavzular bo‘yicha, 1-sinf bilimi doirasida tuzilgan.

export const SCIENCE = {
  // ---- I qism ----
  "tabiiy-fanlar-1-1.ozim-haqimda": {
    yn: [
      ["Har bir odamning o‘z ismi bo‘ladi.", "У каждого человека есть своё имя.", true],
      ["Odam ko‘zi bilan tovushni eshitadi.", "Человек слышит звуки глазами.", false, "Tovushni quloq bilan eshitamiz.", "Звуки мы слышим ушами."],
    ],
    riddle: ["Ikki og‘ayni tog‘ ortida, bir-birini ko‘rmaydi. Bu nima?", "Два брата за горой, друг друга не видят. Что это?", ["👂", "Quloqlar", "Уши"], [["✋", "Qo‘llar", "Руки"], ["👃", "Burun", "Нос"]]],
    choice: ["Odam qaysi a’zosi bilan hid biladi?", "Чем человек чувствует запахи?", ["Burun bilan", "Носом", "👃"], [["Quloq bilan", "Ушами", "👂"], ["Qo‘l bilan", "Руками", "✋"]], "Hidni burun bilan bilamiz.", "Запахи мы чувствуем носом."],
  },
  "tabiiy-fanlar-1-1.maktabga-yol": {
    yn: [
      ["Ko‘chani yashil chiroq yonganda kesib o‘tamiz.", "Улицу переходим, когда горит зелёный свет.", true],
      ["Qizil chiroq yonganda yo‘lga chiqish mumkin.", "Когда горит красный свет, можно выходить на дорогу.", false, "Qizil chiroqda to‘xtab kutamiz.", "На красный свет мы стоим и ждём."],
    ],
    riddle: ["Maktabga olib boradi, ichida kitoblar, yelkada turadi.", "Носят в школу, внутри книги, висит на спине.", ["🎒", "Sumka", "Рюкзак"], [["🧺", "Savat", "Корзина"], ["📻", "Radio", "Радио"]]],
    choice: ["Yo‘lni qayerdan kesib o‘tish kerak?", "Где нужно переходить дорогу?", ["Piyodalar yo‘lagidan", "По пешеходному переходу"], [["Istalgan joydan", "Где угодно"], ["Mashinalar orasidan", "Между машинами"]], "Yo‘lni faqat piyodalar yo‘lagidan kesib o‘tamiz.", "Дорогу переходим только по пешеходному переходу."],
  },
  "tabiiy-fanlar-1-1.sinfda": {
    yn: [
      ["Sinfda doska, parta va stullar bor.", "В классе есть доска, парты и стулья.", true],
      ["Darsda parta ustida uxlash kerak.", "На уроке нужно спать на парте.", false, "Darsda diqqat bilan tinglaymiz.", "На уроке мы внимательно слушаем."],
    ],
    riddle: ["Sinf oldida turadi, ustiga bo‘r bilan yozamiz.", "Висит перед классом, на ней пишем мелом.", ["🪧", "Doska", "Доска"], [["📕", "Kitob", "Книга"], ["🪑", "Stul", "Стул"]]],
    choice: ["Uy vazifasini qaysi narsaga yozamiz?", "В чём мы пишем домашнее задание?", ["Daftarga", "В тетради", "📓"], [["Sumkaga", "В рюкзаке", "🎒"], ["Eshikka", "На двери", "🚪"]], "Vazifani daftarga yozamiz.", "Задание мы пишем в тетради."],
  },
  "tabiiy-fanlar-1-1.osimliklar": {
    yn: [
      ["O‘simliklar o‘sishi uchun suv va quyosh kerak.", "Растениям для роста нужны вода и солнце.", true],
      ["Daraxtning ildizi shoxlarida o‘sadi.", "Корни дерева растут на его ветках.", false, "Ildiz yer ostida bo‘ladi.", "Корни находятся под землёй."],
    ],
    riddle: ["Yozda yashil, kuzda sariq, qishda yerda yotadi.", "Летом зелёный, осенью жёлтый, зимой лежит на земле.", ["🍂", "Barg", "Лист"], [["🌸", "Gul", "Цветок"], ["🪨", "Tosh", "Камень"]]],
    choice: ["Rasmlarga qarang: qaysi biri o‘simlik?", "Посмотри на картинки: что из этого растение?", ["Kungaboqar", "Подсолнух", "🌻"], [["Mushuk", "Кошка", "🐱"], ["Tosh", "Камень", "🪨"]], "Kungaboqar — o‘simlik, u yerda o‘sadi.", "Подсолнух — растение, он растёт из земли."],
  },
  "tabiiy-fanlar-1-1.hayvonlar": {
    yn: [
      ["Baliqlar suvda yashaydi va suzadi.", "Рыбы живут в воде и плавают.", true],
      ["Sigir — bu yovvoyi o‘rmon hayvoni.", "Корова — это дикое лесное животное.", false, "Sigir — uy hayvoni.", "Корова — домашнее животное."],
    ],
    riddle: ["Uzun quloq, kalta dum, sabzini yaxshi ko‘radi.", "Длинные уши, короткий хвост, любит морковку.", ["🐰", "Quyon", "Заяц"], [["🐺", "Bo‘ri", "Волк"], ["🐱", "Mushuk", "Кошка"]]],
    choice: ["Qaysi hayvon havoda ucha oladi?", "Какое животное умеет летать?", ["Qush", "Птица", "🐦"], [["Sigir", "Корова", "🐄"], ["Baliq", "Рыба", "🐟"]], "Qushning qanoti bor, u uchadi.", "У птицы есть крылья, она летает."],
  },
  "tabiiy-fanlar-1-1.ormon-otloq": {
    yn: [
      ["O‘rmonda daraxtlar juda ko‘p bo‘ladi.", "В лесу очень много деревьев.", true],
      ["O‘tloqda baliqlar suzib yuradi.", "На лугу плавают рыбы.", false, "O‘tloqda o‘t, gullar va hasharotlar bor.", "На лугу трава, цветы и насекомые."],
    ],
    riddle: ["Guldan gulga uchadi, qanotlari rang-barang.", "Летает с цветка на цветок, крылья разноцветные.", ["🦋", "Kapalak", "Бабочка"], [["🐢", "Toshbaqa", "Черепаха"], ["🐟", "Baliq", "Рыба"]]],
    choice: ["O‘rmonda qaysi hayvon yashaydi?", "Какое животное живёт в лесу?", ["Ayiq", "Медведь", "🐻"], [["Delfin", "Дельфин", "🐬"], ["Sigir", "Корова", "🐄"]], "Ayiq o‘rmonda yashaydi.", "Медведь живёт в лесу."],
  },
  "tabiiy-fanlar-1-1.hayvonot-bogi": {
    yn: [
      ["Hayvonot bog‘ida turli hayvonlar parvarish qilinadi.", "В зоопарке ухаживают за разными животными.", true],
      ["Hayvonot bog‘ida hayvonlarga istalgan ovqatni berish mumkin.", "В зоопарке можно давать животным любую еду.", false, "Hayvonlarni faqat qarovchilar boqadi.", "Животных кормят только смотрители."],
    ],
    riddle: ["Burni uzun, quloqlari katta, eng og‘ir hayvon.", "Нос длинный, уши большие, самое тяжёлое животное.", ["🐘", "Fil", "Слон"], [["🦁", "Sher", "Лев"], ["🐒", "Maymun", "Обезьяна"]]],
    choice: ["Qaysi hayvonni «hayvonlar shohi» deyishadi?", "Кого называют «царём зверей»?", ["Sher", "Лев", "🦁"], [["Fil", "Слон", "🐘"], ["Bo‘ri", "Волк", "🐺"]], "Sherni hayvonlar shohi deyishadi.", "Льва называют царём зверей."],
  },
  "tabiiy-fanlar-1-1.kuz": {
    yn: [
      ["Kuzda daraxtlarning barglari sarg‘ayib to‘kiladi.", "Осенью листья на деревьях желтеют и опадают.", true],
      ["Kuzda daraxtlarda yangi gullar ochiladi.", "Осенью на деревьях распускаются новые цветы.", false, "Gullar bahorda ochiladi.", "Цветы распускаются весной."],
    ],
    riddle: ["Shingil-shingil, shirin-shirin, kuzda pishadi. Bu nima?", "Висит гроздьями, сладкий, созревает осенью. Что это?", ["🍇", "Uzum", "Виноград"], [["🥕", "Sabzi", "Морковь"], ["🍌", "Banan", "Банан"]]],
    choice: ["Kuzdan keyin qaysi fasl keladi?", "Какое время года наступает после осени?", ["Qish", "Зима", "❄️"], [["Bahor", "Весна", "🌸"], ["Yoz", "Лето", "☀️"]], "Kuzdan keyin qish keladi.", "После осени наступает зима."],
  },
  "tabiiy-fanlar-1-1.vaqt-hafta": {
    yn: [
      ["Bir haftada yetti kun bor.", "В одной неделе семь дней.", true],
      ["Dushanbadan keyin yakshanba keladi.", "После понедельника идёт воскресенье.", false, "Dushanbadan keyin seshanba keladi.", "После понедельника идёт вторник."],
    ],
    riddle: ["Tiq-tiq qiladi, vaqtni aytadi, devorda osiladi.", "Тикают, время говорят, на стене висят.", ["⏰", "Soat", "Часы"], [["📻", "Radio", "Радио"], ["🔔", "Qo‘ng‘iroq", "Звонок"]]],
    choice: ["Haftaning birinchi kuni qaysi kun?", "Какой день недели самый первый?", ["Dushanba", "Понедельник"], [["Juma", "Пятница"], ["Shanba", "Суббота"]], "Hafta dushanbadan boshlanadi.", "Неделя начинается с понедельника."],
  },
  "tabiiy-fanlar-1-1.fasllar": {
    yn: [
      ["Bir yilda to‘rtta fasl bor.", "В году четыре времени года.", true],
      ["Yozda hamma yoqni qor qoplaydi.", "Летом всё вокруг покрыто снегом.", false, "Qor qishda yog‘adi.", "Снег идёт зимой."],
    ],
    riddle: ["Qor eriydi, gullar ochiladi, qushlar qaytib keladi.", "Снег тает, цветы цветут, птицы возвращаются.", ["🌸", "Bahor", "Весна"], [["❄️", "Qish", "Зима"], ["🍂", "Kuz", "Осень"]]],
    choice: ["Qaysi faslda havo eng issiq bo‘ladi?", "В какое время года жарче всего?", ["Yozda", "Летом", "☀️"], [["Qishda", "Зимой", "❄️"], ["Kuzda", "Осенью", "🍂"]], "Eng issiq fasl — yoz.", "Самое жаркое время года — лето."],
  },
  "tabiiy-fanlar-1-1.qishga-tayyorlanish": {
    yn: [
      ["Ayiq qishda uyquga ketadi.", "Медведь зимой впадает в спячку.", true],
      ["Qishda hamma qushlar uyquga ketadi.", "Зимой все птицы впадают в спячку.", false, "Ba’zi qushlar issiq o‘lkalarga uchib ketadi.", "Некоторые птицы улетают в тёплые края."],
    ],
    riddle: ["Qishga yong‘oq yig‘adi, daraxtda yashaydi, dumi momiq.", "Запасает орехи на зиму, живёт на дереве, хвост пушистый.", ["🐿️", "Olmaxon", "Белка"], [["🐺", "Bo‘ri", "Волк"], ["🐟", "Baliq", "Рыба"]]],
    choice: ["Kuzda daraxtlar nimasini to‘kadi?", "Что сбрасывают деревья осенью?", ["Barglarini", "Листья", "🍂"], [["Tanasini", "Ствол", "🪵"], ["Ildizini", "Корни", "🌱"]], "Kuzda daraxtlar barglarini to‘kadi.", "Осенью деревья сбрасывают листья."],
  },
  "tabiiy-fanlar-1-1.qish-hodisalari": {
    yn: [
      ["Qishda daryo va ko‘llar muzlaydi.", "Зимой реки и озёра замерзают.", true],
      ["Qorbobo issiq quyoshda ham erimaydi.", "Снеговик не тает даже на тёплом солнце.", false, "Qor quyoshda eriydi.", "На солнце снег тает."],
    ],
    riddle: ["Osmondan oppoq yulduzchalar tushadi, qo‘lda eriydi.", "С неба падают белые звёздочки, тают в руке.", ["❄️", "Qor parchasi", "Снежинка"], [["⭐", "Yulduz", "Звезда"], ["🌧️", "Yomg‘ir", "Дождь"]]],
    choice: ["Qordan nima yasash mumkin?", "Что можно слепить из снега?", ["Qorbobo", "Снеговика", "⛄"], [["Non", "Хлеб", "🍞"], ["G‘isht", "Кирпич", "🧱"]], "Qordan qorbobo yasaymiz.", "Из снега лепят снеговика."],
  },
  "tabiiy-fanlar-1-1.suv-holatlari": {
    yn: [
      ["Suv sovuqda muzga aylanadi.", "На холоде вода превращается в лёд.", true],
      ["Muz issiq xonada qattiqroq bo‘lib qoladi.", "В тёплой комнате лёд становится твёрже.", false, "Muz issiqda eriydi va suvga aylanadi.", "В тепле лёд тает и становится водой."],
    ],
    riddle: ["Qattiq, sovuq, shaffof; issiqda suvga aylanadi.", "Твёрдый, холодный, прозрачный; в тепле становится водой.", ["🧊", "Muz", "Лёд"], [["🪨", "Tosh", "Камень"], ["🧀", "Pishloq", "Сыр"]]],
    choice: ["Qaynayotgan choynakdan nima ko‘tariladi?", "Что поднимается от кипящего чайника?", ["Bug‘", "Пар", "☁️"], [["Muz", "Лёд", "🧊"], ["Tosh", "Камень", "🪨"]], "Qaynagan suv bug‘ga aylanadi.", "Кипящая вода превращается в пар."],
  },
  "tabiiy-fanlar-1-1.tabiat-hodisalari": {
    yn: [
      ["Yomg‘irdan keyin osmonda kamalak chiqishi mumkin.", "После дождя на небе может появиться радуга.", true],
      ["Momaqaldiroqda daraxt tagida turish xavfsiz.", "Во время грозы безопасно стоять под деревом.", false, "Momaqaldiroqda daraxt tagida turish xavfli.", "Во время грозы стоять под деревом опасно."],
    ],
    riddle: ["Yetti rangli ko‘prik osmonda, yomg‘irdan keyin chiqadi.", "Семицветный мост на небе, появляется после дождя.", ["🌈", "Kamalak", "Радуга"], [["☁️", "Bulut", "Облако"], ["🌙", "Oy", "Луна"]]],
    choice: ["Daraxt shoxlarini nima tebratadi?", "Что качает ветки деревьев?", ["Shamol", "Ветер", "🌬️"], [["Olov", "Огонь", "🔥"], ["Oy", "Луна", "🌙"]], "Shoxlarni shamol tebratadi.", "Ветки качает ветер."],
  },

  // ---- II qism ----
  "tabiiy-fanlar-1-2.qogoz": {
    yn: [
      ["Qog‘oz daraxt yog‘ochidan tayyorlanadi.", "Бумагу делают из древесины деревьев.", true],
      ["Qog‘ozni isrof qilsak, daraxtlar ko‘payadi.", "Если тратить бумагу зря, деревьев станет больше.", false, "Qog‘ozni tejasak, daraxtlarni asraymiz.", "Бережём бумагу — бережём деревья."],
    ],
    riddle: ["Varaqlari bor, ichida rasmlar va ertaklar bor.", "Есть страницы, а внутри картинки и сказки.", ["📖", "Kitob", "Книга"], [["🪑", "Stul", "Стул"], ["⚽", "To‘p", "Мяч"]]],
    choice: ["Qaysi narsa qog‘ozdan yasalgan?", "Какой предмет сделан из бумаги?", ["Daftar", "Тетрадь", "📓"], [["Qoshiq", "Ложка", "🥄"], ["Krossovka", "Кроссовки", "👟"]], "Daftar qog‘ozdan yasaladi.", "Тетрадь делают из бумаги."],
  },
  "tabiiy-fanlar-1-2.idishlar": {
    yn: [
      ["Biz choyni choynakda damlaymiz.", "Мы завариваем чай в чайнике.", true],
      ["Sho‘rvani vilka bilan ichish qulay.", "Суп удобно есть вилкой.", false, "Sho‘rvani qoshiq bilan ichamiz.", "Суп едят ложкой."],
    ],
    riddle: ["Qorni katta, burni bor, choy quyib beradi.", "Животик большой, есть носик, наливает чай.", ["🫖", "Choynak", "Чайник"], [["🥄", "Qoshiq", "Ложка"], ["🧺", "Savat", "Корзина"]]],
    choice: ["Ovqat qaysi idishda pishiriladi?", "В какой посуде варят еду?", ["Qozonda", "В кастрюле", "🍲"], [["Stakanda", "В стакане", "🥛"], ["Vilkada", "На вилке", "🍴"]], "Ovqatni qozonda pishiramiz.", "Еду варят в кастрюле."],
  },
  "tabiiy-fanlar-1-2.non": {
    yn: [
      ["Non bug‘doy unidan pishiriladi.", "Хлеб пекут из пшеничной муки.", true],
      ["Nonni yerga tashlasa ham bo‘ladi.", "Хлеб можно бросать на землю.", false, "Nonni e’zozlaymiz, yerga tashlamaymiz.", "Хлеб берегут и на землю не бросают."],
    ],
    riddle: ["Dalada o‘sadi, tegirmonda un bo‘ladi, tandirda non bo‘ladi.", "Растёт в поле, на мельнице мукой станет, в печи хлебом.", ["🌾", "Bug‘doy", "Пшеница"], [["🥕", "Sabzi", "Морковь"], ["🌻", "Kungaboqar", "Подсолнух"]]],
    choice: ["Nonni qaysi kasb egasi pishiradi?", "Человек какой профессии печёт хлеб?", ["Novvoy", "Пекарь"], [["Haydovchi", "Водитель"], ["Shifokor", "Врач"]], "Nonni novvoy pishiradi.", "Хлеб печёт пекарь."],
  },
  "tabiiy-fanlar-1-2.uyda": {
    yn: [
      ["Karavotda uxlaymiz, stulda esa o‘tiramiz.", "На кровати спим, а на стуле сидим.", true],
      ["Muzlatgich ovqatni issiq qilib beradi.", "Холодильник делает еду горячей.", false, "Muzlatgich ovqatni sovuq saqlaydi.", "Холодильник хранит еду холодной."],
    ],
    riddle: ["Kechasi yonadi, xonani yoritadi, tugmasi bor.", "Ночью горит, комнату освещает, есть выключатель.", ["💡", "Chiroq", "Лампа"], [["🪑", "Stul", "Стул"], ["🛏️", "Karavot", "Кровать"]]],
    choice: ["Kechasi biz qaysi narsada uxlaymiz?", "На чём мы спим ночью?", ["Karavotda", "На кровати", "🛏️"], [["Stulda", "На стуле", "🪑"], ["Savatda", "В корзине", "🧺"]], "Kechasi karavotda uxlaymiz.", "Ночью мы спим на кровати."],
  },
  "tabiiy-fanlar-1-2.transport": {
    yn: [
      ["Samolyot odamlarni osmonda olib uchadi.", "Самолёт перевозит людей по небу.", true],
      ["Kema temir yo‘lda yuradi.", "Корабль ездит по железной дороге.", false, "Kema suvda suzadi, poyezd relsda yuradi.", "Корабль плавает по воде, поезд ездит по рельсам."],
    ],
    riddle: ["Uzun-uzun, vagonlari bor, relsda yuradi. Bu nima?", "Длинный-длинный, есть вагоны, едет по рельсам. Что это?", ["🚂", "Poyezd", "Поезд"], [["🚌", "Avtobus", "Автобус"], ["⛵", "Qayiq", "Лодка"]]],
    choice: ["Qaysi transport suvda suzadi?", "Какой транспорт плавает по воде?", ["Qayiq", "Лодка", "⛵"], [["Mashina", "Машина", "🚗"], ["Velosiped", "Велосипед", "🚲"]], "Qayiq suvda suzadi.", "Лодка плавает по воде."],
  },
  "tabiiy-fanlar-1-2.xavfsiz-uy": {
    yn: [
      ["Gugurt bilan o‘ynash juda xavfli.", "Играть со спичками очень опасно.", true],
      ["Rozetkaga barmoq tiqsa bo‘ladi.", "В розетку можно совать пальцы.", false, "Rozetka xavfli: tok urishi mumkin.", "Розетка опасна: может ударить током."],
    ],
    riddle: ["Issiq, yorug‘, kuydiradi, u bilan o‘ynamang!", "Горячий, яркий, обжигает — с ним не играй!", ["🔥", "Olov", "Огонь"], [["💧", "Suv", "Вода"], ["🧸", "O‘yinchoq", "Игрушка"]]],
    choice: ["Yong‘in chiqsa, qaysi raqamga qo‘ng‘iroq qilinadi?", "По какому номеру звонят при пожаре?", ["101", "101"], [["103", "103"], ["102", "102"]], "Yong‘in xizmati raqami — 101.", "Номер пожарной службы — 101."],
  },
  "tabiiy-fanlar-1-2.kocha": {
    yn: [
      ["Svetoforning yashil chirog‘ida yo‘ldan o‘tamiz.", "Дорогу переходим на зелёный сигнал светофора.", true],
      ["Yo‘l chetida to‘p o‘ynash xavfsiz.", "Играть в мяч у дороги безопасно.", false, "Yo‘l yaqinida o‘ynash xavfli.", "Играть возле дороги опасно."],
    ],
    riddle: ["Uch ko‘zi bor: qizil, sariq, yashil. Bu nima?", "Три глаза: красный, жёлтый, зелёный. Что это?", ["🚦", "Svetofor", "Светофор"], [["🚌", "Avtobus", "Автобус"], ["💡", "Chiroq", "Лампа"]]],
    choice: ["Sariq chiroq yonsa, nima qilamiz?", "Что делаем, когда горит жёлтый свет?", ["Kutib turamiz", "Стоим и ждём"], [["Yuguramiz", "Бежим"], ["O‘tib ketamiz", "Переходим"]], "Sariq chiroqda tayyorlanib kutamiz.", "На жёлтый свет мы стоим и готовимся."],
  },
  "tabiiy-fanlar-1-2.transportda": {
    yn: [
      ["Mashinada xavfsizlik kamarini taqib o‘tiramiz.", "В машине мы пристёгиваемся ремнём безопасности.", true],
      ["Avtobus derazasidan qo‘lni chiqarish mumkin.", "Из окна автобуса можно высовывать руку.", false, "Derazadan qo‘l chiqarish xavfli.", "Высовывать руку из окна опасно."],
    ],
    riddle: ["Katta, bekatda to‘xtaydi, ko‘p odamni tashiydi.", "Большой, стоит на остановке, возит много людей.", ["🚌", "Avtobus", "Автобус"], [["✈️", "Samolyot", "Самолёт"], ["🚲", "Velosiped", "Велосипед"]]],
    choice: ["Biz avtobusga qayerdan chiqamiz?", "Где мы садимся в автобус?", ["Bekatdan", "На остановке"], [["Yo‘l o‘rtasidan", "Посреди дороги"], ["Istalgan joydan", "Где угодно"]], "Avtobusga bekatdan chiqamiz.", "В автобус садятся на остановке."],
  },
  "tabiiy-fanlar-1-2.telefon": {
    yn: [
      ["Telefon orqali uzoqdagi odam bilan gaplashamiz.", "По телефону мы говорим с человеком издалека.", true],
      ["Notanish odamga uy manzilini aytish kerak.", "Незнакомому человеку нужно сказать свой адрес.", false, "Notanishlarga manzil aytilmaydi.", "Незнакомым адрес не говорят."],
    ],
    riddle: ["Jiringlaydi, gapiradi, cho‘ntakda yuradi. Bu nima?", "Звенит, разговаривает, живёт в кармане. Что это?", ["📱", "Telefon", "Телефон"], [["📻", "Radio", "Радио"], ["⌚", "Soat", "Часы"]]],
    choice: ["Tez yordamni chaqirish raqami qaysi?", "Какой номер у скорой помощи?", ["103", "103"], [["101", "101"], ["102", "102"]], "Tez yordam raqami — 103.", "Номер скорой помощи — 103."],
  },
  "tabiiy-fanlar-1-2.gigiyena": {
    yn: [
      ["Ovqatdan oldin qo‘lni sovunlab yuvamiz.", "Перед едой моем руки с мылом.", true],
      ["Tishni haftada bir marta yuvish yetarli.", "Чистить зубы раз в неделю достаточно.", false, "Tishni har kuni ertalab va kechqurun yuvamiz.", "Зубы чистим каждый день утром и вечером."],
    ],
    riddle: ["Ko‘pik chiqaradi, qo‘lni toza qiladi, suvda kichrayadi.", "Пенится, руки отмывает, в воде становится меньше.", ["🧼", "Sovun", "Мыло"], [["🧀", "Pishloq", "Сыр"], ["🍬", "Konfet", "Конфета"]]],
    choice: ["Tishni nima bilan tozalaymiz?", "Чем мы чистим зубы?", ["Tish cho‘tkasi", "Зубной щёткой", "🪥"], [["Taroq", "Расчёской", "🪮"], ["Qoshiq", "Ложкой", "🥄"]], "Tishni tish cho‘tkasi bilan tozalaymiz.", "Зубы чистят зубной щёткой."],
  },
  "tabiiy-fanlar-1-2.taomlar": {
    yn: [
      ["Meva va sabzavotlar sog‘liq uchun foydali.", "Фрукты и овощи полезны для здоровья.", true],
      ["Ko‘p konfet yesak, tishlar mustahkam bo‘ladi.", "Если есть много конфет, зубы будут крепкими.", false, "Ko‘p shirinlik tishlarni buzadi.", "Много сладкого портит зубы."],
    ],
    riddle: ["Uzun, to‘q sariq, yerda o‘sadi, quyon yaxshi ko‘radi.", "Длинная, оранжевая, растёт в земле, её любит заяц.", ["🥕", "Sabzi", "Морковь"], [["🍕", "Pitsa", "Пицца"], ["🍫", "Shokolad", "Шоколад"]]],
    choice: ["Qaysi taom sog‘liq uchun eng foydali?", "Какая еда самая полезная для здоровья?", ["Olma", "Яблоко", "🍎"], [["Konfet", "Конфета", "🍬"], ["Shokolad", "Шоколад", "🍫"]], "Olma — foydali meva.", "Яблоко — полезный фрукт."],
  },
  "tabiiy-fanlar-1-2.uyqu": {
    yn: [
      ["Uxlaganimizda tanamiz dam oladi.", "Когда мы спим, наше тело отдыхает.", true],
      ["Kechasi uzoq telefon o‘ynash foydali.", "Долго играть в телефон ночью полезно.", false, "Kechasi o‘z vaqtida uxlash kerak.", "Ночью нужно вовремя ложиться спать."],
    ],
    riddle: ["Kechasi osmonda chiqadi, goh yarim, goh to‘lin.", "Ночью на небе бывает то половинкой, то круглой.", ["🌙", "Oy", "Луна"], [["☀️", "Quyosh", "Солнце"], ["🌈", "Kamalak", "Радуга"]]],
    choice: ["Birinchi sinf o‘quvchisi necha soat uxlashi kerak?", "Сколько часов должен спать первоклассник?", ["10 soat", "10 часов"], [["3 soat", "3 часа"], ["20 soat", "20 часов"]], "Bolalarga 10 soatcha uyqu kerak.", "Детям нужно спать около 10 часов."],
  },
  "tabiiy-fanlar-1-2.sport": {
    yn: [
      ["Har kuni badantarbiya qilish foydali.", "Делать зарядку каждый день полезно.", true],
      ["Sport bilan shug‘ullansak, tez kasal bo‘lamiz.", "Если заниматься спортом, мы быстро заболеем.", false, "Sport tanani chiniqtiradi.", "Спорт закаляет организм."],
    ],
    riddle: ["Dumaloq, sakraydi, uni oyoq bilan tepishadi.", "Круглый, прыгает, его пинают ногой.", ["⚽", "To‘p", "Мяч"], [["🍉", "Tarvuz", "Арбуз"], ["🎈", "Shar", "Шарик"]]],
    choice: ["Rasmlarga qarang: qaysi biri sport turi?", "Посмотри на картинки: что из этого спорт?", ["Suzish", "Плавание", "🏊"], [["Uxlash", "Сон", "😴"], ["Pitsa yeyish", "Есть пиццу", "🍕"]], "Suzish — sport turi.", "Плавание — вид спорта."],
  },
  "tabiiy-fanlar-1-2.soglik": {
    yn: [
      ["Toza havoda sayr qilish sog‘liq uchun foydali.", "Гулять на свежем воздухе полезно для здоровья.", true],
      ["Kasal bo‘lsak, shifokorga bormaslik kerak.", "Если заболели, к врачу ходить не нужно.", false, "Kasal bo‘lsak, shifokorga boramiz.", "Если заболели, идём к врачу."],
    ],
    riddle: ["Oq xalat kiyadi, bemorlarni davolaydi. Bu kim?", "Носит белый халат, лечит больных. Кто это?", ["🧑‍⚕️", "Shifokor", "Врач"], [["👮", "Politsiyachi", "Полицейский"], ["🧑‍🌾", "Dehqon", "Фермер"]]],
    choice: ["Sog‘lom bo‘lish uchun nima qilish kerak?", "Что нужно делать, чтобы быть здоровым?", ["Sport bilan shug‘ullanish", "Заниматься спортом"], [["Kun bo‘yi uxlash", "Спать весь день"], ["Faqat shirinlik yeyish", "Есть только сладкое"]], "Sport va to‘g‘ri ovqat sog‘liqni saqlaydi.", "Спорт и правильная еда берегут здоровье."],
  },
};
