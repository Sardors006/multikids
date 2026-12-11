// O‘qish savodxonligi, 1-sinf, II qism (U. Aydarova, N. Azizova, «Novda Edutainment», 2023).
// Har bir dars — alohida mavzu. Savol yozuvi: [savol, to‘g‘ri javob, [noto‘g‘ri javoblar], izoh];
// matn L("o‘zbekcha", "по-русски") yoki ikkala tilda bir xil bo‘lsa oddiy satr.
import { L } from "./l.js";

export default {
  id: "oqish-1-2",
  title: L("O‘qish savodxonligi", "Литературное чтение"),
  part: L("2-qism", "Часть 2"),
  grade: 1,
  subject: "reading",
  authors: "U. Aydarova, N. Azizova",
  sections: [
    {
      id: "kim-nima",
      title: L("U — kim, bu — nima?", "Кто это, что это?"),
      topics: [
        {
          id: "ajdodlar",
          lesson: 1,
          title: L("Ajdodlar — bizning faxrimiz", "Предки — наша гордость"),
          questions: [
            [L("«Ajdod» so‘zining ma’nosi nima?", "Что значит слово «ajdod»?"), L("Ota-bobolar", "Предки"), [L("Do‘stlar", "Друзья"), L("Qo‘shnilar", "Соседи"), L("O‘quvchilar", "Ученики")], L("Izohli lug‘atda: ajdod — ota-bobolar.", "В словаре: ajdod — предки.")],
            [L("Qaysi bobomiz matematika fani asoslariga hissa qo‘shgan?", "Кто из наших предков внёс вклад в основы математики?"), L("Al-Xorazmiy", "Аль-Хорезми"), [L("Amir Temur", "Амир Темур"), L("Bobur", "Бабур"), L("Ibn Sino", "Ибн Сина")], L("«Al-Xorazmiy — matematika fani asoslariga hissa qo‘shgan.»", "«Аль-Хорезми внёс вклад в основы математики».")],
            [L("Sharqda dastlabki globuslardan birini kim yaratgan?", "Кто создал один из первых глобусов на Востоке?"), L("Abu Rayhon Beruniy", "Абу Райхан Беруни"), [L("Alisher Navoiy", "Алишер Навои"), L("Mirzo Ulug‘bek", "Мирзо Улугбек"), L("Al-Xorazmiy", "Аль-Хорезми")], L("Globusni bobomiz Abu Rayhon Beruniy yaratgan.", "Глобус создал наш предок Абу Райхан Беруни.")],
            [L("Tibbiyot ilmiga ulkan hissa qo‘shgan bobomiz kim?", "Кто из наших предков внёс огромный вклад в медицину?"), L("Abu Ali ibn Sino", "Абу Али ибн Сина"), [L("Amir Temur", "Амир Темур"), L("Beruniy", "Беруни"), L("Bobur", "Бабур")], L("Ibn Sino — buyuk tabib.", "Ибн Сина — великий врач.")],
          ],
        },
        {
          id: "sohibqiron",
          lesson: 2,
          title: L("Olamga mashhur Sohibqiron", "Всемирно известный Сохибкиран"),
          questions: [
            [L("Amir Temur kim bo‘lgan?", "Кем был Амир Темур?"), L("Sarkarda, adolatli shoh", "Полководцем, справедливым правителем"), [L("Shoir va rassom", "Поэтом и художником"), L("Tabib", "Врачом"), L("Dehqon", "Дехканином")], L("«Amir Temur — sarkarda, adolatli shoh, davlat arbobi bo‘lgan.»", "«Амир Темур был полководцем, справедливым правителем и государственным деятелем».")],
            [L("«Sohibqiron» so‘zi nimani anglatadi?", "Что значит слово «Сохибкиран»?"), L("Qudratli hukmdor", "Могущественный правитель"), [L("Kambag‘al odam", "Бедный человек"), L("Yosh bola", "Маленький ребёнок"), L("Savdogar", "Торговец")], L("Sohibqiron — Amir Temurning sharafli unvoni.", "Сохибкиран — почётный титул Амира Темура.")],
            [L("Amir Temur o‘gitini to‘ldiring: «Kuch — ...da.»", "Дополните завет Амира Темура: «Сила — в …»."), L("adolat", "справедливости"), [L("boylik", "богатстве"), L("qilich", "мече"), L("oltin", "золоте")], L("Amir Temur o‘giti: «Kuch — adolatda.»", "Завет Амира Темура: «Сила — в справедливости».")],
            [L("Amir Temur o‘giti: «Birliksiz ... bo‘lmas.»", "Завет Амира Темура: «Без единства не бывает …»."), L("kuch", "силы"), [L("non", "хлеба"), L("uy", "дома"), L("bog‘", "сада")], L("«Birliksiz kuch bo‘lmas.»", "«Без единства нет силы».")],
          ],
        },
        {
          id: "xabar",
          lesson: 3,
          title: L("Siz xabarni qanday jo‘natasiz?", "Как вы отправляете весточку?"),
          questions: [
            [L("Telefon ixtiro qilinmasdan oldin xatlarni qaysi qushlar tashigan?", "Какие птицы носили письма до изобретения телефона?"), L("Kabutarlar", "Голуби"), [L("Qarg‘alar", "Вороны"), L("Laylaklar", "Аисты"), L("Tovuslar", "Павлины")], L("Xat tashuvchi kabutarlar uzoq joylarga xabar olib borgan.", "Почтовые голуби доставляли вести в дальние края.")],
            [L("Shoshilinch xabarlarni yetkazgan otliq xabarchilar qanday atalgan?", "Как называли конных гонцов со срочными вестями?"), L("Choparlar", "Гонцы (чопары)"), [L("Kotiblar", "Писари"), L("Sarkardalar", "Полководцы"), L("Dehqonlar", "Дехкане")], L("«Ularni choparlar deb atashgan.»", "«Их называли чопарами (гонцами)».")],
            [L("«Xatjild» nima?", "Что такое «xatjild»?"), L("Xat solinadigan qog‘oz paket", "Конверт для письма"), [L("Kitob muqovasi", "Обложка книги"), L("Telefon", "Телефон"), L("Pochta qutisi", "Почтовый ящик")], L("Izohli lug‘atda: xatjild — ichiga xat solinadigan qog‘oz paket.", "В словаре: xatjild — бумажный пакет для письма, конверт.")],
          ],
        },
        {
          id: "yulduzlar-siri",
          lesson: 4,
          title: L("Yulduzlar siri", "Тайна звёзд"),
          questions: [
            [L("Yerga eng yaqin yulduz qaysi?", "Какая звезда ближе всего к Земле?"), L("Quyosh", "Солнце"), [L("Oy", "Луна"), L("Mars", "Марс"), L("Qutb yulduzi", "Полярная звезда")], L("«Quyosh — Yerga eng yaqin bo‘lgan sariq rangdagi yulduz.»", "«Солнце — ближайшая к Земле жёлтая звезда».")],
            [L("Eng issiq yulduzlar qanday rangda bo‘ladi?", "Какого цвета самые горячие звёзды?"), L("Oqish va ko‘kimtir", "Белые и голубоватые"), [L("Qizil", "Красные"), L("Sariq", "Жёлтые"), L("Qora", "Чёрные")], L("Matnda: eng issiq yulduzlar oqish va ko‘kimtir rangda.", "В тексте: самые горячие звёзды — белые и голубоватые.")],
            [L("«Osmon» so‘zining ma’nodoshi qaysi?", "Какой синоним у слова «osmon» (небо)?"), L("Samo", "Samo (небосвод)"), [L("Zamin", "Zamin (земля)"), L("Daryo", "Daryo (река)"), L("Tog‘", "Tog‘ (гора)")], L("Izohli lug‘atda: osmon — samo, falak, ko‘k.", "В словаре: osmon — samo, falak, ko‘k.")],
          ],
        },
        {
          id: "ulugbek",
          lesson: 5,
          title: L("Yulduzlar ilmini o‘rgangan bobom", "Дед, изучавший звёзды"),
          questions: [
            [L("Mirzo Ulug‘bek kimning nevarasi bo‘lgan?", "Чьим внуком был Мирзо Улугбек?"), L("Amir Temurning", "Амира Темура"), [L("Boburning", "Бабура"), L("Navoiyning", "Навои"), L("Beruniyning", "Беруни")], L("«U Amir Temurning nevarasi bo‘lgan.»", "«Он был внуком Амира Темура».")],
            [L("Mirzo Ulug‘bek Samarqandda nima qurdirgan?", "Что построил Мирзо Улугбек в Самарканде?"), L("Rasadxona", "Обсерваторию"), [L("Bozor", "Базар"), L("Ko‘prik", "Мост"), L("Bog‘", "Сад")], L("Rasadxonada osmon, oy, yulduzlarni kuzatgan.", "В обсерватории он наблюдал небо, Луну и звёзды.")],
            [L("Rivoyatda yo‘qolgan daftar topilgach, ikki daftarni solishtirishdi. Natija qanday bo‘ldi?", "В предании, когда нашлась пропавшая тетрадь, две тетради сравнили. Что вышло?"), L("Hech qanday farq topilmadi", "Никакой разницы не нашли"), [L("Ko‘p xato bor edi", "Было много ошибок"), L("Yarmi yo‘q edi", "Половины не было"), L("Daftarlar boshqa-boshqa edi", "Тетради были совсем разные")], L("Ulug‘bek hammasini yoddan aytib bergan edi.", "Улугбек всё восстановил по памяти.")],
          ],
        },
        {
          id: "koinot",
          lesson: 6,
          title: L("Koinotga parvozlar", "Полёты в космос"),
          questions: [
            [L("Yer Quyosh sistemasida nechanchi o‘rinda turadi?", "Какая по счёту Земля в Солнечной системе?"), L("Uchinchi", "Третья"), [L("Birinchi", "Первая"), L("Beshinchi", "Пятая"), L("O‘ninchi", "Десятая")], L("«U Quyosh sistemasida uchinchi o‘rinda turadi.»", "«Она третья в Солнечной системе».")],
            [L("«Zuhro» qaysi sayyoraning nomi?", "Какую планету называют «Зухро»?"), L("Venera", "Венера"), [L("Mars", "Марс"), L("Yupiter", "Юпитер"), L("Saturn", "Сатурн")], L("Izohli lug‘atda: Zuhro — Venera sayyorasi.", "В словаре: Зухро — планета Венера.")],
            [L("Fazogirlar koinotga nima yordamida parvoz qiladilar?", "На чём космонавты летают в космос?"), L("Kosmik kema", "На космическом корабле"), [L("Samolyot", "На самолёте"), L("Havo shari", "На воздушном шаре"), L("Vertolyot", "На вертолёте")], L("«Ular kosmik kema yordamida koinotga parvoz qiladilar.»", "«Они летают в космос на космическом корабле».")],
          ],
        },
        {
          id: "bobur",
          lesson: 7,
          title: L("Zahiriddin Muhammad Bobur", "Захириддин Мухаммад Бабур"),
          questions: [
            [L("Zahiriddin Muhammad Bobur qaysi shaharda tug‘ilgan?", "В каком городе родился Захириддин Мухаммад Бабур?"), L("Andijonda", "В Андижане"), [L("Samarqandda", "В Самарканде"), L("Buxoroda", "В Бухаре"), L("Toshkentda", "В Ташкенте")], L("«U Andijon shahrida tug‘ilgan.»", "«Он родился в городе Андижан».")],
            [L("Bobur necha yoshida taxtga o‘tirgan?", "Во сколько лет Бабур взошёл на престол?"), L("12 yoshida", "В 12 лет"), [L("7 yoshida", "В 7 лет"), L("20 yoshida", "В 20 лет"), L("15 yoshida", "В 15 лет")], L("Otasidan so‘ng 12 yoshida taxtga o‘tirgan.", "После смерти отца он взошёл на престол в 12 лет.")],
            [L("Bobur kim bo‘lgan?", "Кем был Бабур?"), L("Podshoh, shoir, olim", "Правителем, поэтом, учёным"), [L("Faqat dehqon", "Только дехканином"), L("Savdogar", "Торговцем"), L("Chopar", "Гонцом")], L("«Zahiriddin Muhammad Bobur — podshoh, shoir, olim bo‘lgan.»", "«Захириддин Мухаммад Бабур был правителем, поэтом и учёным».")],
            [L("Bobur qaysi mamlakatda shohlik qilgan?", "В какой стране правил Бабур?"), L("Hindistonda", "В Индии"), [L("Misrda", "В Египте"), L("Xitoyda", "В Китае"), L("Turkiyada", "В Турции")], L("«Hindistonda shohlik qilgan.»", "«Он правил в Индии».")],
          ],
        },
        {
          id: "suv-tomchisi",
          lesson: 8,
          title: L("Suv tomchisining sayohati", "Путешествие капельки"),
          questions: [
            [L("«Ona sabog‘i» matnida onasining aytishicha, bulutlar nimadan iborat?", "Из чего, по словам мамы в тексте «Урок мамы», состоят облака?"), L("Suv zarralaridan", "Из капелек воды"), [L("Paxtadan", "Из хлопка"), L("Tutundan", "Из дыма"), L("Qumdan", "Из песка")], L("«Ular suv zarralari-ku. Faqat bug‘ holatida.»", "«Это же капельки воды, только в виде пара».")],
            [L("Suv bug‘lanib, osmonda nima hosil qiladi?", "Что образует в небе испарившаяся вода?"), L("Bulut", "Облако"), [L("Kamalak", "Радугу"), L("Tog‘", "Гору"), L("Daryo", "Реку")], L("Suv tomchilari birlashib, bulut hosil bo‘ladi.", "Капельки воды собираются вместе и образуют облако.")],
            [L("Eng baland bulutlar qanday ataladi?", "Как называются самые высокие облака?"), L("Nurlanuvchi bulutlar", "Серебристые (светящиеся) облака"), [L("Yomg‘irli bulutlar", "Дождевые облака"), L("To‘p-to‘p bulutlar", "Кучевые облака"), L("Qat-qat bulutlar", "Слоистые облака")], L("«Eng baland bulutlar “nurlanuvchi bulutlar” deb ataladi.»", "«Самые высокие облака называются светящимися».")],
          ],
        },
        {
          id: "ajoyib-sozlar",
          lesson: 9,
          title: L("Ajoyib so‘zlar", "Удивительные слова"),
          questions: [
            [L("Hunari bor bolani qanday deyishadi?", "Как говорят о ребёнке, у которого есть ремесло?"), L("«Ikki qo‘li gul»", "«Золотые руки»"), [L("«Qo‘li kalta»", "«Руки коротки»"), L("«Qattiqqo‘l»", "«Строгий»"), L("«Ochiqqo‘l»", "«Щедрый»")], L("She’rda: «Hunari bor bolani — “Ikki qo‘li gul” derlar.»", "В стихотворении: «О мастеровитом ребёнке говорят — “золотые руки”».")],
            [L("Qizg‘anchiq bo‘lmagan odamni qanday deyishadi?", "Как называют человека, который не жадничает?"), L("Ochiqqo‘l", "Щедрый (ochiqqo‘l)"), [L("Qattiqqo‘l", "Строгий"), L("Qo‘li kalta", "Бедный"), L("Qo‘li shirin", "Умелый")], L("«Qizg‘anchiq bo‘lmasa kim, uni “ochiqqo‘l” derlar.»", "«Кто не жадный — того называют щедрым».")],
            [L("«Tanbeh» so‘zining ma’nosi nima?", "Что значит слово «tanbeh»?"), L("Koyish, ogohlantirish", "Выговор, предупреждение"), [L("Maqtov", "Похвала"), L("Sovg‘a", "Подарок"), L("Qo‘shiq", "Песня")], L("Izohli lug‘atda: tanbeh — koyish, ogohlantirish.", "В словаре: tanbeh — выговор, предупреждение.")],
          ],
        },
        { id: "kim-nima-takror", lesson: 10, review: true, title: L("Bo‘lim yuzasidan takrorlash: U — kim, bu — nima?", "Повторение раздела «Кто это, что это?»") },
      ],
    },
    {
      id: "xalq-ijodi",
      title: L("Xalq og‘zaki ijodi", "Устное народное творчество"),
      topics: [
        {
          id: "shakardan-shirin",
          lesson: 1,
          title: L("Ertaklar — yaxshilikka yetaklar: «Shakardan shirin»", "Сказки ведут к добру: «Слаще сахара»"),
          questions: [
            [L("«Shakardan shirin» ertagida chol oilasini qanday boqardi?", "Чем кормил семью старик в сказке «Слаще сахара»?"), L("O‘tinchilik qilib", "Рубил и продавал дрова"), [L("Baliq tutib", "Ловил рыбу"), L("Savdo qilib", "Торговал"), L("Non yopib", "Пёк хлеб")], L("«Kambag‘al chol o‘z oilasini o‘tinchilik qilib boqarkan.»", "«Бедный старик кормил семью, заготавливая дрова».")],
            [L("O‘g‘il tugunchani ochganda nima topdi?", "Что нашёл сын, развязав узелок?"), L("Zog‘ora non", "Кукурузную лепёшку"), [L("Holva", "Халву"), L("Shakar", "Сахар"), L("Olma", "Яблоко")], L("Tugunchada holva emas, zog‘ora non bor edi.", "В узелке была не халва, а кукурузная лепёшка.")],
            [L("Onasi nega zog‘ora non mazali tuyulganini aytdi?", "Почему, по словам мамы, лепёшка показалась вкусной?"), L("Mehnat qilib yeyilgan non shakardan shirin", "Хлеб, заработанный трудом, слаще сахара"), [L("Non yangi edi", "Хлеб был свежий"), L("Unga shakar qo‘shilgan", "В него добавили сахар"), L("O‘g‘il kasal edi", "Сын был болен")], L("«Mehnat qilib yeyilgan non shakardan shirin bo‘ladi!»", "«Хлеб, добытый трудом, слаще сахара!»")],
            [L("«Zog‘ora non» nimadan tayyorlanadi?", "Из чего пекут «zog‘ora non»?"), L("Makkajo‘xori unidan", "Из кукурузной муки"), [L("Guruchdan", "Из риса"), L("Kartoshkadan", "Из картофеля"), L("Shakardan", "Из сахара")], L("Izohli lug‘atda: zog‘ora non — makkajo‘xori unidan.", "В словаре: zog‘ora non — лепёшка из кукурузной муки.")],
          ],
        },
        {
          id: "aql-va-boylik",
          lesson: 2,
          title: L("Ertaklardan ol saboq: «Aql va boylik»", "Учись у сказок: «Ум и богатство»"),
          questions: [
            [L("«Aql va boylik» ertagida chol merosini kimga qoldirdi?", "Кому старик оставил наследство в сказке «Ум и богатство»?"), L("Kenja o‘g‘liga", "Младшему сыну"), [L("Katta o‘g‘liga", "Старшему сыну"), L("O‘rtancha o‘g‘liga", "Среднему сыну"), L("Qo‘shnisiga", "Соседу")], L("Kenja o‘g‘lida mehnatkash qo‘l, botir yurak va aqlli bosh bor edi.", "У младшего сына были трудолюбивые руки, смелое сердце и умная голова.")],
            [L("Kenja o‘g‘il otasiga nimasi borligini aytdi?", "Что, по словам младшего сына, у него есть?"), L("Mehnatkash qo‘l, botir yurak, aqlli bosh", "Трудолюбивые руки, смелое сердце, умная голова"), [L("Oltin uzuk", "Золотое кольцо"), L("Zarbof chopon", "Халат с золотым шитьём"), L("Qimmatbaho kamar", "Дорогой пояс")], L("«Lekin mehnatkash qo‘lim, botir yuragim, aqlli boshim bor.»", "«Зато у меня трудолюбивые руки, смелое сердце и умная голова».")],
            [L("«Davlatmand» so‘zining ma’nosi nima?", "Что значит слово «davlatmand»?"), L("Boyligi ko‘p", "Богатый"), [L("Kambag‘al", "Бедный"), L("Aqlli", "Умный"), L("Kuchli", "Сильный")], L("Izohli lug‘atda: davlatmand — boyligi ko‘p.", "В словаре: davlatmand — богатый.")],
            [L("«Zarbof» so‘zi nimani bildiradi?", "Что значит слово «zarbof»?"), L("Zar qo‘shib to‘qilgan", "Тканный с золотой нитью"), [L("Paxtadan tikilgan", "Сшитый из хлопка"), L("Eski", "Старый"), L("Yirtilgan", "Рваный")], L("Izohli lug‘atda: zarbof — zar qo‘shib to‘qilgan.", "В словаре: zarbof — тканный с золотом.")],
          ],
        },
        {
          id: "zukko",
          lesson: 3,
          title: L("Zukko bo‘lgin, bolajon: topishmoq va maqollar", "Будь смекалистым: загадки и пословицы"),
          questions: [
            [L("Topishmoq: «Oq yer ochdim, qora bug‘doy sochdim.» Bu nima?", "Загадка: «Открыл белое поле, посеял чёрную пшеницу». Что это?"), L("Yozuv (qog‘ozga yozish)", "Письмо (запись на бумаге)"), [L("Dala", "Поле"), L("Non", "Хлеб"), L("Qor", "Снег")], L("Oq qog‘ozga qora harflar yoziladi.", "На белой бумаге пишут чёрные буквы.")],
            [L("Topishmoq: «Tariqday kichkina xol, gapni tugatar darhol.» Bu nima?", "Загадка: «Маленькая, как просо, точка — сразу кончает фразу». Что это?"), L("Nuqta", "Точка"), [L("Vergul", "Запятая"), L("Harf", "Буква"), L("Qalam", "Карандаш")], L("Gap oxirida nuqta qo‘yiladi.", "В конце предложения ставят точку.")],
            [L("Topishmoq: «O‘zi bir kichik narsa, kerak bo‘lar har darsda, chizib qo‘ysang noto‘g‘ri, yo‘q qiladi birpasda.» Bu nima?", "Загадка: «Маленькая вещь, нужна на каждом уроке; нарисуешь неверно — мигом сотрёт». Что это?"), L("O‘chirg‘ich", "Ластик"), [L("Qalam", "Карандаш"), L("Chizg‘ich", "Линейка"), L("Daftar", "Тетрадь")], L("O‘chirg‘ich noto‘g‘ri chiziqni o‘chiradi.", "Ластик стирает неверную линию.")],
            [L("Maqolni to‘ldiring: «Do‘st do‘stga ...»", "Дополните пословицу: «Друг для друга — …»."), L("qalqon", "щит"), [L("dushman", "враг"), L("mehmon", "гость"), L("begona", "чужой")], L("«Do‘st do‘stga qalqon.»", "«Друг другу — щит».")],
            [L("Maqolni to‘ldiring: «Bola aziz, ... undan aziz.»", "Дополните пословицу: «Ребёнок дорог, а … ещё дороже»."), L("odobi", "его воспитанность"), [L("o‘yinchog‘i", "его игрушка"), L("kiyimi", "его одежда"), L("uyi", "его дом")], L("«Bola aziz, odobi undan aziz.»", "«Ребёнок дорог, а его воспитанность — ещё дороже».")],
          ],
        },
        {
          id: "harakatda-barakat",
          lesson: 4,
          title: L("Rivoyatda ibrat bor: «Harakatda barakat»", "В предании — урок: «В труде — благо»"),
          questions: [
            [L("«Harakatda barakat» rivoyatida o‘rmonga nima bo‘ldi?", "Что случилось с лесом в предании «В труде — благо»?"), L("O‘t ketdi", "Начался пожар"), [L("Suv bosdi", "Его затопило"), L("Qor yog‘di", "Пошёл снег"), L("Daraxtlar gulladi", "Деревья зацвели")], L("«Bir o‘rmonga o‘t ketibdi.»", "«В одном лесу начался пожар».")],
            [L("Rivoyatda kim hovuchida suv tashib, o‘tni o‘chirmoqchi bo‘ldi?", "Кто в предании носил воду в горсти, чтобы потушить пожар?"), L("Chumoli", "Муравей"), [L("Qarg‘a", "Ворона"), L("Quyon", "Заяц"), L("Sher", "Лев")], L("Chumoli hovuchida suv olib ketayotgan edi.", "Муравей нёс воду в горсти.")],
            [L("Chumolining ustidan kim kuldi?", "Кто смеялся над муравьём?"), L("Qarg‘a", "Ворона"), [L("Bo‘ri", "Волк"), L("Tulki", "Лиса"), L("Ayiq", "Медведь")], L("Qarg‘a chumolining ustidan kuldi.", "Над муравьём смеялась ворона.")],
            [L("Chumolini yana qanday atashadi?", "Как ещё называют муравья?"), L("Qumursqa", "Qumursqa"), [L("Ninachi", "Ninachi (стрекоза)"), L("Chigirtka", "Chigirtka (кузнечик)"), L("Kapalak", "Kapalak (бабочка)")], L("Izohli lug‘atda: chumolini qumursqa deb ham aytishadi.", "В словаре: муравья называют также qumursqa.")],
          ],
        },
        {
          id: "boychechak-qoshigi",
          lesson: 5,
          title: L("Qo‘shiqqa bo‘lamiz jo‘r: «Boychechak»", "Споём вместе: «Подснежник»"),
          questions: [
            [L("«Boychechak» qo‘shig‘i qaysi faslda kuylanadi?", "В какое время года поют песню «Подснежник»?"), L("Bahorda", "Весной"), [L("Qishda", "Зимой"), L("Yozda", "Летом"), L("Kuzda", "Осенью")], L("Boychechak — bahor guli.", "Подснежник — весенний цветок.")],
            [L("«Qatalab chiqqan» iborasi nimani bildiradi?", "Что значит выражение «qatalab chiqqan»?"), L("Yorib chiqqan", "Пробился наружу"), [L("Uchib ketgan", "Улетел"), L("Sinib qolgan", "Сломался"), L("Qurib qolgan", "Засох")], L("Izohli lug‘atda: qatalab chiqqan — yorib chiqqan.", "В словаре: qatalab chiqqan — пробился.")],
            [L("«Baxmal» so‘zining ma’nodoshi qaysi?", "Какой синоним у слова «baxmal» (бархат)?"), L("Duxoba", "Duxoba (вельвет)"), [L("Paxta", "Paxta (хлопок)"), L("Charm", "Charm (кожа)"), L("Ipak qurti", "Ipak qurti (шелкопряд)")], L("Izohli lug‘atda: baxmal — duxoba.", "В словаре: baxmal — duxoba.")],
          ],
        },
        { id: "xalq-ijodi-takror", lesson: 6, review: true, title: L("Bo‘lim yuzasidan takrorlash: Xalq og‘zaki ijodi", "Повторение раздела «Устное народное творчество»") },
      ],
    },
    {
      id: "odob",
      title: L("Go‘zal xulq, orastalik", "Хорошее поведение и опрятность"),
      topics: [
        {
          id: "odob-boshi-til",
          lesson: 1,
          title: L("Odobning boshi — til", "Вежливость начинается со слова"),
          questions: [
            [L("«So‘z sehri» she’riga ko‘ra, odob boshi qaysi so‘z?", "Какое слово, по стихотворению «Волшебство слова», — начало вежливости?"), L("«Assalom»", "«Assalom» (Здравствуйте)"), [L("«Xayr»", "«Xayr» (До свидания)"), L("«Rahmat»", "«Rahmat» (Спасибо)"), L("«Kechirasiz»", "«Kechirasiz» (Извините)")], L("«Qanday yaxshi so‘z-kalom, odob boshi “Assalom”.»", "«Какое хорошее слово — начало вежливости “Ассалом”».")],
            [L("Qaysi biri sehrli so‘z?", "Какое из слов — волшебное?"), L("Rahmat", "Спасибо"), [L("Ket", "Уходи"), L("Yo‘q", "Нет"), L("Jim", "Молчи")], L("Sehrli so‘zlar: assalom, rahmat, marhamat, xo‘p...", "Волшебные слова: здравствуйте, спасибо, пожалуйста…")],
            [L("Yusuf Xos Hojib shirin so‘zni nimaga o‘xshatgan?", "С чем Юсуф Хас Хаджиб сравнил доброе слово?"), L("Zilol suvga", "С чистой водой"), [L("Shakarga", "С сахаром"), L("Quyoshga", "С солнцем"), L("Gulga", "С цветком")], L("«Shirin so‘z zilol suvga o‘xshaydi.»", "«Доброе слово подобно чистой воде».")],
            [L("«Zilol» so‘zining ma’nosi nima?", "Что значит слово «zilol»?"), L("Toza", "Чистый"), [L("Iflos", "Грязный"), L("Sovuq", "Холодный"), L("Shirin", "Сладкий")], L("Izohli lug‘atda: zilol — toza.", "В словаре: zilol — чистый.")],
          ],
        },
        {
          id: "kiyinish-odobi",
          lesson: 2,
          title: L("Kiyinish odobi", "Как правильно одеваться"),
          questions: [
            [L("Ardasher Bobak aytgan eng qimmatli libos matosi nimadan iborat?", "Из чего, по словам Ардашера Бобака, сделана ткань самой ценной одежды?"), L("Go‘zal xulq va ezgu ishdan", "Из хорошего поведения и добрых дел"), [L("Oltin va kumushdan", "Из золота и серебра"), L("Ipak va baxmaldan", "Из шёлка и бархата"), L("Paxtadan", "Из хлопка")], L("«Matosi go‘zal xulq va ezgu ishdan, ipi esa murosa va sabrdan.»", "«Ткань её — хорошее поведение и добрые дела, а нити — согласие и терпение».")],
            [L("Eng qimmatli libosning ipi nimadan iborat?", "Из чего нити самой ценной одежды?"), L("Murosa va sabrdan", "Из согласия и терпения"), [L("Oltindan", "Из золота"), L("Ipakdan", "Из шёлка"), L("Jundan", "Из шерсти")], L("«...ipi esa murosa va sabrdan iborat bo‘ladi.»", "«…а нити — из согласия и терпения».")],
            [L("«G‘oyat» so‘zining ma’nosi nima?", "Что значит слово «g‘oyat»?"), L("Juda", "Очень"), [L("Sekin", "Медленно"), L("Kam", "Мало"), L("Hech", "Совсем не")], L("Izohli lug‘atda: g‘oyat — juda.", "В словаре: g‘oyat — очень.")],
            [L("Kiyinish odobiga ko‘ra, kiyim qanday bo‘lishi kerak?", "Какой должна быть одежда по правилам?"), L("Ozoda va dazmollangan", "Чистой и выглаженной"), [L("G‘ijim va kir", "Мятой и грязной"), L("Faqat qimmatbaho", "Только дорогой"), L("Juda katta", "Очень большой")], L("«Kiyimingiz ozoda va dazmollangan bo‘lsin.»", "«Пусть ваша одежда будет чистой и выглаженной».")],
          ],
        },
        {
          id: "odobli-bola",
          lesson: 3,
          title: L("Odobli bola", "Воспитанный ребёнок"),
          questions: [
            [L("Luqmoni Hakimga bola odobning ko‘rki nimada dedi?", "В чём, по словам мальчика Лукману Хакиму, красота вежливости?"), L("«Assalomu alaykum»da", "В приветствии «Ассалому алейкум»"), [L("Chiroyli kiyimda", "В красивой одежде"), L("Boylikda", "В богатстве"), L("Kuchda", "В силе")], L("«— Odobning ko‘rki nimada? — Assalomu alaykumdadir.»", "«— В чём красота вежливости? — В приветствии».")],
            [L("Bolaning javobiga ko‘ra, odamlarning eng mehriboni kim?", "Кто, по ответу мальчика, самые добрые люди?"), L("Ota-ona", "Родители"), [L("Do‘stlar", "Друзья"), L("Qo‘shnilar", "Соседи"), L("O‘qituvchi", "Учитель")], L("«Ota-ona. Ularni hurmat qilish har bir farzandning burchidir.»", "«Родители. Уважать их — долг каждого ребёнка».")],
            [L("Hech qachon xarob bo‘lmaydigan bino nima?", "Какое здание никогда не разрушится?"), L("Adolat", "Справедливость"), [L("Saroy", "Дворец"), L("Qal’a", "Крепость"), L("Minora", "Минарет")], L("«Ul qanday binodurki, hech xarob bo‘lmas? — Adolat.»", "«Что это за здание, которое никогда не рушится? — Справедливость».")],
            [L("«Dialog» nima?", "Что такое диалог?"), L("Ikki kishi o‘rtasidagi suhbat", "Разговор двух людей"), [L("She’r", "Стихотворение"), L("Ertak", "Сказка"), L("Topishmoq", "Загадка")], L("Yodda tuting: dialog — ikki kishi o‘rtasidagi suhbat.", "Запомните: диалог — разговор двух людей.")],
          ],
        },
        {
          id: "sher-durroj",
          lesson: 4,
          title: L("Rostgo‘ylik — inson ko‘rki: «Sher bilan Durroj»", "Честность украшает: «Лев и фазан»"),
          questions: [
            [L("«Sher bilan Durroj» asarini kim yozgan?", "Кто написал «Лев и фазан» («Sher bilan Durroj»)?"), L("Alisher Navoiy", "Алишер Навои"), [L("Abdulla Avloniy", "Абдулла Авлони"), L("Kavsar Turdiyeva", "Кавсар Турдиева"), L("Muhiddin Omon", "Мухиддин Омон")], L("Asar muallifi — Alisher Navoiy.", "Автор произведения — Алишер Навои.")],
            [L("Durrojning qanday yomon odati bor edi?", "Какая плохая привычка была у фазана?"), L("Yolg‘onchi edi", "Он был лгуном"), [L("Dangasa edi", "Был ленивым"), L("Ochko‘z edi", "Был жадным"), L("Qo‘rqoq edi", "Был трусливым")], L("«Durroj yolg‘onchi edi.»", "«Фазан был лгуном».")],
            [L("Nega Sher Durrojga yordamga kelmadi?", "Почему лев не пришёл на помощь фазану?"), L("Durroj yolg‘ondan chaqiryapti deb o‘yladi", "Подумал, что фазан опять зовёт понарошку"), [L("Uxlab qolgan edi", "Уснул"), L("Kasal edi", "Был болен"), L("Uzoqda edi", "Был далеко")], L("Durroj o‘z yolg‘onining qurboni bo‘ldi.", "Фазан стал жертвой собственной лжи.")],
            [L("«Durroj» qaysi qushning boshqa nomi?", "Как по-другому называют птицу «durroj»?"), L("Qirg‘ovul", "Фазан (qirg‘ovul)"), [L("Kaptar", "Голубь"), L("Burgut", "Орёл"), L("Bulbul", "Соловей")], L("Izohli lug‘atda: durroj — qirg‘ovul.", "В словаре: durroj — фазан.")],
            [L("«Ahil» so‘zining ma’nodoshi qaysi?", "Какой синоним у слова «ahil» (дружный)?"), L("Inoq", "Inoq (дружный)"), [L("Urishqoq", "Urishqoq (драчливый)"), L("Yolg‘iz", "Yolg‘iz (одинокий)"), L("Dangasa", "Dangasa (ленивый)")], L("Izohli lug‘atda: ahil — inoq.", "В словаре: ahil — inoq.")],
            [L("Maqolni to‘ldiring: «Yolg‘onning umri — ...»", "Дополните пословицу: «Век лжи — …»."), L("qisqa", "короток"), [L("uzun", "долог"), L("shirin", "сладок"), L("baland", "высок")], L("«Yolg‘onning umri qisqa.»", "«У лжи короткий век».")],
          ],
        },
        {
          id: "orastalik",
          lesson: 5,
          title: L("Orastalik qanday soz", "Как хороша опрятность"),
          questions: [
            [L("«Orasta bo‘ling!» she’ri muallifi kim?", "Кто автор стихотворения «Будьте опрятны!»?"), L("Muhiddin Omon", "Мухиддин Омон"), [L("Shukur Sa’dulla", "Шукур Саъдулла"), L("Dilshod Rajab", "Дилшод Раджаб"), L("Qambar O‘tayev", "Камбар Утаев")], L("She’rni Muhiddin Omon yozgan.", "Стихотворение написал Мухиддин Омон.")],
            [L("«Chog‘» so‘zining ma’nosi nima?", "Что значит слово «chog‘»?"), L("Shod, xursand", "Радостный, весёлый"), [L("Xafa", "Грустный"), L("Charchagan", "Усталый"), L("Och", "Голодный")], L("Izohli lug‘atda: chog‘ — shod, xursand.", "В словаре: chog‘ — радостный.")],
            [L("She’rga ko‘ra, sahar uyqudan turib nima qilish kerak?", "Что, по стихотворению, нужно делать, проснувшись утром?"), L("Muzday suvga yuz yuvish", "Умываться холодной водой"), [L("Yana uxlash", "Снова спать"), L("Televizor ko‘rish", "Смотреть телевизор"), L("Shirinlik yeyish", "Есть сладости")], L("«Sahar turib uyqudan, muzday suvga yuz yuvmoq.»", "«Встав утром, умыться холодной водой».")],
            [L("Orastalik nimada namoyon bo‘ladi?", "В чём проявляется опрятность?"), L("Ozodalik, kiyinish, odob va tartibda", "В чистоте, одежде, поведении и порядке"), [L("Faqat boylikda", "Только в богатстве"), L("Faqat bo‘yda", "Только в росте"), L("Baland ovozda", "В громком голосе")], L("«Orastalik insonning ozodaligi, kiyinishi, odob-axloqi... buyumlarini tartibli saqlashida» ko‘rinadi.", "«Опрятность видна в чистоте человека, его одежде, поведении… в порядке в его вещах».")],
          ],
        },
        {
          id: "yomon-odatlar",
          lesson: 6,
          title: L("Yomon odatlardan saqlaning", "Берегитесь плохих привычек"),
          questions: [
            [L("Abdulla Avloniy hikoyasida bola nega yana ham ko‘proq yig‘ladi?", "Почему мальчик в рассказе Абдуллы Авлони заплакал ещё сильнее?"), L("Pul yo‘qolmaganida ikki tiyin bo‘lardi deb", "Решил, что иначе у него было бы две монетки"), [L("Pul kam deb", "Ему было мало денег"), L("Onasi urishadi deb", "Боялся, что мама поругает"), L("Qorni och edi", "Был голоден")], L("Bola ochko‘zlik qildi: «hozir pulim ikki tiyin bo‘lar edi».", "Мальчик пожадничал: «Сейчас у меня было бы две монетки».")],
            [L("«Illat» so‘zining ma’nosi nima?", "Что значит слово «illat»?"), L("Yomon odat, nuqson", "Плохая привычка, порок"), [L("Yaxshi xulq", "Хорошее поведение"), L("Sovg‘a", "Подарок"), L("Bayram", "Праздник")], L("Izohli lug‘atda: illat — yomon odat, nuqson.", "В словаре: illat — порок, плохая привычка.")],
            [L("Qaysi so‘z yaxshi fazilatni bildiradi?", "Какое слово обозначает хорошее качество?"), L("Mehribon", "Добрый"), [L("Dangasa", "Ленивый"), L("Maqtanchoq", "Хвастливый"), L("Yolg‘onchi", "Лживый")], L("Mehribonlik — yaxshi fazilat.", "Доброта — хорошее качество.")],
          ],
        },
        {
          id: "maqtanchoq",
          lesson: 7,
          title: L("Maqtanchoq bo‘lmang", "Не хвастайтесь"),
          questions: [
            [L("«Maqtanchoq quyon» ertagida bo‘ri kelganda ola quyon nima qildi?", "Что сделал пёстрый заяц, когда пришёл волк, в сказке «Хвастливый заяц»?"), L("Hammadan oldin qochdi", "Убежал раньше всех"), [L("Bo‘rini tepdi", "Лягнул волка"), L("Bo‘ri bilan do‘stlashdi", "Подружился с волком"), L("Uxlab qoldi", "Уснул")], L("«Ola quyon hammadan oldin o‘zini eshikka uribdi.»", "«Пёстрый заяц первым бросился к двери».")],
            [L("«Kerilmoq» so‘zining ma’nosi nima?", "Что значит слово «kerilmoq»?"), L("Maqtanmoq", "Хвастаться"), [L("Yig‘lamoq", "Плакать"), L("Uxlamoq", "Спать"), L("Qochmoq", "Убегать")], L("Izohli lug‘atda: kerilmoq — maqtanmoq.", "В словаре: kerilmoq — хвастаться.")],
            [L("Maqolni to‘ldiring: «Maqtanchoq — pand yeydi, kamtarin — ... yeydi.»", "Дополните пословицу: «Хвастун получает урок, а скромный — …»."), L("qand", "сахар (qand)"), [L("non", "хлеб"), L("olma", "яблоко"), L("palov", "плов")], L("«Maqtanchoq — pand yeydi, kamtarin — qand yeydi.»", "«Хвастун получает урок, а скромный — сахар».")],
          ],
        },
        {
          id: "vaqt",
          lesson: 8,
          title: L("Vaqtdan unumli foydalaning", "Цените время"),
          questions: [
            [L("«Fursat — g‘animat» she’ridagi Salimjonning nimaga «vaqti yo‘q»?", "На что «нет времени» у Салимджона из стихотворения «Fursat — g‘animat»?"), L("Hech bir ishga", "Ни на что"), [L("Faqat o‘yinga", "Только на игры"), L("Faqat uyquga", "Только на сон"), L("Faqat ovqatga", "Только на еду")], L("Salimjon kun tartibiga rioya qilmasdi.", "Салимджон не соблюдал режим дня.")],
            [L("«Fursat — g‘animat» she’ri muallifi kim?", "Кто автор стихотворения «Fursat — g‘animat»?"), L("Shukur Sa’dulla", "Шукур Саъдулла"), [L("Muhiddin Omon", "Мухиддин Омон"), L("Alisher Navoiy", "Алишер Навои"), L("Po‘lat Mo‘min", "Пулат Мумин")], L("She’rni Shukur Sa’dulla yozgan.", "Стихотворение написал Шукур Саъдулла.")],
            [L("«Fursat» so‘zining ma’nosi nima?", "Что значит слово «fursat»?"), L("Vaqt", "Время"), [L("Uy", "Дом"), L("Kitob", "Книга"), L("O‘yin", "Игра")], L("Izohli lug‘atda: fursat — vaqt.", "В словаре: fursat — время.")],
            [L("Abdulla Avloniyga ko‘ra, intizom nima?", "Что такое дисциплина по Абдулле Авлони?"), L("Har bir ishni o‘z vaqtida tartibi bilan qilish", "Делать каждое дело вовремя и по порядку"), [L("Ko‘p uxlash", "Много спать"), L("Tez yugurish", "Быстро бегать"), L("Ko‘p o‘ynash", "Много играть")], L("«Intizom — qiladigan ishlarimizning har birini o‘z vaqtida tartibi bilan qilishdir.»", "«Дисциплина — делать каждое своё дело вовремя и по порядку».")],
          ],
        },
        {
          id: "yaxshilik",
          lesson: 9,
          title: L("Yaxshilik qilish — odob-axloqdandir", "Делать добро — часть воспитанности"),
          questions: [
            [L("Rivoyatda Suv, Olov va Axloqdan qaysi biri yo‘qolsa, topib bo‘lmaydi?", "Кого из Воды, Огня и Нравственности нельзя найти, если потерять?"), L("Axloq", "Нравственность"), [L("Suv", "Воду"), L("Olov", "Огонь"), L("Hech biri", "Никого")], L("«Meni yo‘qotsangiz, izlab yurmang. Hech qayerdan topa olmaysiz...»", "«Если потеряете меня — не ищите. Нигде не найдёте…»")],
            [L("Rivoyatga ko‘ra, Olovni qayerdan topish mumkin?", "Где, по преданию, можно найти Огонь?"), L("Tutun ko‘ringan joydan", "Там, где виден дым"), [L("Sharillash ovozidan", "По журчанию"), L("Daraxt ostidan", "Под деревом"), L("Kitobdan", "В книге")], L("«Qayerda tutun ko‘rsangiz, men o‘sha joyda bo‘laman.»", "«Где увидите дым — там я и буду».")],
            [L("Rivoyatga ko‘ra, Suvni qayerdan topish mumkin?", "Где, по преданию, можно найти Воду?"), L("Sharillash ovozi eshitilgan joydan", "Там, где слышно журчание"), [L("Tutun chiqqan joydan", "Там, где дым"), L("Tog‘ cho‘qqisidan", "На вершине горы"), L("Hech qayerdan", "Нигде")], L("«Qayerda sharillash ovozini eshitsangiz, men o‘sha yerda bo‘laman.»", "«Где услышите журчание — там я и буду».")],
          ],
        },
        { id: "odob-takror", lesson: 10, review: true, title: L("Bo‘lim yuzasidan takrorlash: Odob", "Повторение раздела «Воспитанность»") },
      ],
    },
    {
      id: "yoz",
      title: L("Yoz — o‘tadi soz", "Лето — весёлая пора"),
      topics: [
        {
          id: "yoz-soz",
          lesson: 1,
          title: L("Yoz — naqadar soz", "Как хорошо летом"),
          questions: [
            [L("Matnga ko‘ra, yoz qachon boshlanadi?", "Когда, по тексту, начинается лето?"), L("Qulupnay, tut, gilos pishib tugagach", "Когда отходят клубника, тутовник и черешня"), [L("Qor yoqqanda", "Когда выпадает снег"), L("Barglar to‘kilganda", "Когда опадают листья"), L("Boychechak ochilganda", "Когда цветёт подснежник")], L("Bahor ne’matlari tugagach yoz boshlanadi.", "Лето начинается, когда кончаются весенние плоды.")],
            [L("Yozda kechalar va kunduzlar qanday bo‘ladi?", "Какие летом ночи и дни?"), L("Kechalar qisqa, kunduzlar uzun", "Ночи короткие, дни длинные"), [L("Kechalar uzun, kunduzlar qisqa", "Ночи длинные, дни короткие"), L("Teng bo‘ladi", "Одинаковые"), L("Faqat kecha bo‘ladi", "Бывает только ночь")], L("«Kechalar qisqa, kunduzlar uzun bo‘ladi.»", "«Ночи короткие, а дни длинные».")],
            [L("Matnda uzumning qaysi navlari tilga olingan?", "Какие сорта винограда упомянуты в тексте?"), L("Chillaki va husayni", "Чиллаки и хусайни"), [L("Kishmish va qora", "Кишмиш и чёрный"), L("Oq va qizil", "Белый и красный"), L("Toifi va rizamat", "Тайфи и ризамат")], L("«Bog‘larda chillaki uzumlar... Anjirlar-u husayni uzumlar pishib...»", "«В садах виноград чиллаки… поспевают инжир и хусайни…»")],
            [L("«Choshgoh» nima?", "Что такое «choshgoh»?"), L("Quyosh ancha ko‘tarilib qolgan vaqt", "Время, когда солнце уже высоко"), [L("Yarim tun", "Полночь"), L("Erta tong", "Раннее утро"), L("Kech oqshom", "Поздний вечер")], L("Izohli lug‘atda: choshgoh — quyosh ancha ko‘tarilgan vaqt.", "В словаре: choshgoh — время, когда солнце поднялось высоко.")],
            [L("Topishmoq: «Marjon-marjon, yumaloq, yaproqlari shapaloq.» Bu nima?", "Загадка: «Бусы-бусы круглые, а листья — как ладошки». Что это?"), L("Uzum", "Виноград"), [L("Olma", "Яблоко"), L("Tarvuz", "Арбуз"), L("O‘rik", "Абрикос")], L("Uzum shingillari marjonga o‘xshaydi.", "Гроздья винограда похожи на бусы.")],
            [L("Maqolni to‘ldiring: «Yoz mevasi — qish ...»", "Дополните пословицу: «Летние фрукты — зимняя …»."), L("xazinasi", "сокровищница"), [L("sovug‘i", "стужа"), L("qori", "снег"), L("kiyimi", "одежда")], L("«Yoz mevasi — qish xazinasi.»", "«Летние фрукты — зимняя сокровищница».")],
          ],
        },
        {
          id: "ichburug",
          lesson: 2,
          title: L("Mevalar g‘arq pishgan mahalda", "Когда поспевают фрукты"),
          questions: [
            [L("«Ichburug‘» she’rida mikroblar qayerda yashirinib turibdi?", "Где прячутся микробы в стихотворении «Ichburug‘»?"), L("Artilmagan olmada", "На немытом яблоке"), [L("Toza suvda", "В чистой воде"), L("Kitobda", "В книге"), L("Quyoshda", "На солнце")], L("«Mana, qarang, turibmiz artilmagan olmada.»", "«Вот, смотрите, мы сидим на немытом яблоке».")],
            [L("Ichburug‘ bilan og‘rimaslik uchun nima qilish kerak?", "Что нужно делать, чтобы не заболеть?"), L("Qo‘lni yuvish, mevani yuvib yeyish", "Мыть руки и фрукты"), [L("Ko‘lmak suvda cho‘milish", "Купаться в луже"), L("Yuvilmagan meva yeyish", "Есть немытые фрукты"), L("Qo‘lni yuvmaslik", "Не мыть руки")], L("Gigiyena qoidalariga amal qilish kerak.", "Нужно соблюдать правила гигиены.")],
            [L("«Anoyimas» so‘zining ma’nosi nima?", "Что значит слово «anoyimas»?"), L("Sodda emas", "Не простак, хитрый"), [L("Kichkina", "Маленький"), L("Mehribon", "Добрый"), L("Sekin", "Медленный")], L("Izohli lug‘atda: anoyimas — sodda emas.", "В словаре: anoyimas — не простак.")],
          ],
        },
        {
          id: "quvnoq-yoz",
          lesson: 3,
          title: L("Quvnoq o‘tsin go‘zal yoz", "Пусть лето будет весёлым"),
          questions: [
            [L("«Ta’tilda» she’ri muallifi kim?", "Кто автор стихотворения «На каникулах»?"), L("Ne’matullo Zoirov", "Неъматулло Зоиров"), [L("Qutlibeka Rahimboyeva", "Кутлибека Рахимбаева"), L("Muazzam Ibrohimova", "Муаззам Иброхимова"), L("Shukur Sa’dulla", "Шукур Саъдулла")], L("She’rni Ne’matullo Zoirov yozgan.", "Стихотворение написал Неъматулло Зоиров.")],
            [L("«G‘amxo‘r» so‘zining ma’nosi nima?", "Что значит слово «g‘amxo‘r»?"), L("Qayg‘uradigan", "Заботливый"), [L("Xafa", "Грустный"), L("Dangasa", "Ленивый"), L("Qo‘pol", "Грубый")], L("Izohli lug‘atda: g‘amxo‘r — qayg‘uradigan.", "В словаре: g‘amxo‘r — заботливый.")],
            [L("Maqolni to‘ldiring: «Yoz — dam olishga ...»", "Дополните пословицу: «Лето для отдыха — …»."), L("soz", "в самый раз"), [L("yomon", "плохо"), L("sovuq", "холодно"), L("qiyin", "трудно")], L("«Yoz — dam olishga soz.»", "«Лето — самое время отдыхать».")],
            [L("Topishmoq: «To‘kinlikda noz-ne’mat, qaysi fasl, ayt, Hikmat?» Javobni toping.", "Загадка: «Всего вдоволь, полно угощений — какое это время года?»"), L("Yoz", "Лето"), [L("Qish", "Зима"), L("Bahor", "Весна"), L("Hech biri", "Ни одно")], L("Yozda meva-sabzavot mo‘l bo‘ladi.", "Летом много фруктов и овощей.")],
            [L("«Ne’mat» so‘zining ma’nosi nima?", "Что значит слово «ne’mat»?"), L("Tabiat in’om etgan yeguliklar", "Дары природы, угощения"), [L("Kiyimlar", "Одежда"), L("O‘yinchoqlar", "Игрушки"), L("Kitoblar", "Книги")], L("Izohli lug‘atda: ne’mat — tabiat in’om etgan yeguliklar.", "В словаре: ne’mat — дары природы.")],
          ],
        },
        { id: "yoz-takror", lesson: 4, review: true, title: L("O‘tilganlarni mustahkamlash: Yoz", "Закрепление пройденного: «Лето»") },
      ],
    },
  ],
};
