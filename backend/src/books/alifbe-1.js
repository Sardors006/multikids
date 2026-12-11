// Alifbe, 1-sinf (N. K. Azizova, «Novda Edutainment», 2023).
// Har bir dars (har bir harf) — alohida mavzu. Savol yozuvi: [savol, to‘g‘ri javob, [noto‘g‘ri javoblar], izoh];
// matn L("o‘zbekcha", "по-русски") yoki ikkala tilda bir xil bo‘lsa oddiy satr.
// Misol so‘zlar o‘zbek harflarini o‘rgatgani uchun ruschada ham o‘zbekcha qoldirilgan.
import { L } from "./l.js";

const UNLI = L("Unli", "Гласный");
const UNDOSH = L("Undosh", "Согласный");

/** «[x] tovushi qanday tovush?» */
const kind = (t, vowel) => [
  L(`[${t}] tovushi qanday tovush?`, `Какой звук [${t}] — гласный или согласный?`),
  vowel ? UNLI : UNDOSH,
  [vowel ? UNDOSH : UNLI, L("Harf birikmasi", "Буквосочетание"), L("Tutuq belgisi", "Апостроф")],
  vowel
    ? L(`[${t}] cho‘zib aytiladi, havo to‘siqsiz chiqadi — u unli.`, `[${t}] тянется, воздух проходит без преград — это гласный.`)
    : L(`[${t}] aytilganda havo to‘siqqa uchraydi — u undosh.`, `При [${t}] воздух встречает преграду — это согласный.`),
];

/** «Qaysi so‘z «X» harfi bilan boshlanadi?» */
const starts = (h, word, wrong) => [
  L(`Qaysi so‘z «${h}» harfi bilan boshlanadi?`, `Какое слово начинается с буквы «${h}»?`),
  word,
  wrong,
  L(`«${word}» so‘zi «${h}» harfi bilan boshlanadi.`, `Слово «${word}» начинается с буквы «${h}».`),
];

/** Bitta harf darsi. */
const letter = (id, lesson, h, questions) => ({
  id,
  lesson,
  title: L(`[${h.toLowerCase()}] tovushi. ${h} harfi`, `Звук [${h.toLowerCase()}]. Буква ${h}`),
  questions,
});

export default {
  id: "alifbe-1",
  title: L("Alifbe", "Букварь (Alifbe)"),
  part: null,
  grade: 1,
  subject: "native-language",
  authors: "N. K. Azizova",
  sections: [
    {
      id: "tayyorlov",
      title: L("Alifbegacha: maktab, so‘z va gap", "Добукварный период: школа, слово, предложение"),
      topics: [
        {
          id: "salom-maktab",
          lesson: 1,
          title: L("Salom, maktab!", "Здравствуй, школа!"),
          questions: [
            [L("«Salom, maktab» she’ri muallifi kim?", "Кто автор стихотворения «Salom, maktab» («Здравствуй, школа»)?"), "Zahro Hasanova", ["Anvar Obidjon", "Kavsar Turdiyeva", "G‘afur G‘ulom"], L("She’rni Zahro Hasanova yozgan.", "Стихотворение написала Захро Хасанова.")],
            [L("She’r qahramoni necha yoshga to‘lib maktabga keldi?", "Сколько лет исполнилось герою стихотворения, когда он пришёл в школу?"), L("Yetti", "Семь"), [L("Besh", "Пять"), L("O‘n", "Десять"), L("To‘qqiz", "Девять")], L("«Yetti yoshga to‘ldim men, maktab sari keldim men.»", "«Мне исполнилось семь — и я пришёл в школу».")],
            [L("«O‘zbekiston» («Aziz o‘lkam, o‘zing ko‘rkam») she’ri muallifi kim?", "Кто автор стихотворения «O‘zbekiston» («Мой дорогой край»)?"), "Anvar Obidjon", ["Zahro Hasanova", "Qambar Ota", "Abdulla Avloniy"], L("She’rni Anvar Obidjon yozgan.", "Стихотворение написал Анвар Обиджон.")],
          ],
        },
        {
          id: "birinchi-sinf",
          lesson: 2,
          title: L("Men — birinchi sinf o‘quvchisi", "Я — первоклассник"),
          questions: [
            [L("«O‘quvchimga tilaklarim» she’ri muallifi kim?", "Кто автор стихотворения «O‘quvchimga tilaklarim» («Пожелания ученику»)?"), "Kavsar Turdiyeva", ["Zahro Hasanova", "Anvar Obidjon", "Qambar Ota"], L("She’rni Kavsar Turdiyeva yozgan.", "Стихотворение написала Кавсар Турдиева.")],
            [L("She’rda kitob o‘quvchiga kim bo‘lishini aytadi?", "Кем, по стихотворению, книга будет для ученика?"), L("O‘rtoq, o‘qishda hamroh", "Другом и спутником в учёбе"), [L("O‘qituvchi", "Учителем"), L("Qo‘shni", "Соседом"), L("Mehmon", "Гостем")], L("«Men — senga o‘rtoq, o‘qishda hamroh.»", "«Я тебе — друг, в учёбе — спутник».")],
            [L("She’rda kitob o‘quvchiga qaysi so‘zni yozishni tilaydi?", "Какое слово книга желает научиться писать ученику?"), L("«Vatan»", "«Vatan» (Родина)"), [L("«Maktab»", "«Maktab» (школа)"), L("«Ona»", "«Ona» (мама)"), L("«Kitob»", "«Kitob» (книга)")], L("«O‘rganib oz-oz, “Vatan” so‘zin yoz.»", "«Учись понемногу — напиши слово “Vatan”».")],
          ],
        },
        {
          id: "soz-va-gap",
          lesson: 3,
          title: L("So‘z va gap", "Слово и предложение"),
          questions: [
            [L("Gap nimalardan tuziladi?", "Из чего состоит предложение?"), L("So‘zlardan", "Из слов"), [L("Faqat harflardan", "Только из букв"), L("Raqamlardan", "Из цифр"), L("Rasmlardan", "Из картинок")], L("Gap so‘zlardan tuziladi.", "Предложение состоит из слов.")],
            [L("Ortiqchasini toping: olma, nok, uzum, sabzi.", "Найдите лишнее: olma, nok, uzum, sabzi."), L("sabzi", "sabzi (морковь)"), [L("olma", "olma (яблоко)"), L("nok", "nok (груша)"), L("uzum", "uzum (виноград)")], L("Sabzi — sabzavot, qolganlari — mevalar.", "Морковь — овощ, остальное — фрукты.")],
            [L("Olma, nok, uzumni bitta so‘z bilan qanday ataymiz?", "Как одним словом назвать яблоко, грушу и виноград?"), L("Mevalar", "Фрукты"), [L("Sabzavotlar", "Овощи"), L("Gullar", "Цветы"), L("O‘yinchoqlar", "Игрушки")], L("Ular — mevalar.", "Это фрукты.")],
          ],
        },
        {
          id: "bizning-oila",
          lesson: 4,
          title: L("Bizning oila. So‘zlarni bo‘g‘inlarga bo‘lish", "Наша семья. Деление слов на слоги"),
          questions: [
            [L("«Oilam» she’rida bola o‘zini nimaga o‘xshatadi?", "С чем сравнивает себя ребёнок в стихотворении «Oilam» («Моя семья»)?"), L("Jilg‘aga", "С ручейком"), [L("Daryoga", "С рекой"), L("Tog‘ga", "С горой"), L("Daraxtga", "С деревом")], L("«Men jilg‘aman, u — daryo.»", "«Я — ручеёк, она (семья) — река».")],
            [L("She’rni to‘ldiring: «Oila — kichik ...»", "Дополните строку: «Семья — моя малая …»."), L("vatanim", "Родина"), [L("uyim", "дом"), L("bog‘im", "сад"), L("maktabim", "школа")], L("«Oila — kichik vatanim.»", "«Семья — моя малая Родина».")],
            [L("«oila» so‘zida nechta bo‘g‘in bor?", "Сколько слогов в слове «oila» (семья)?"), L("3 ta", "3"), [L("2 ta", "2"), L("1 ta", "1"), L("4 ta", "4")], L("o-i-la — 3 bo‘g‘in.", "o-i-la — 3 слога.")],
          ],
        },
        {
          id: "qahramonlar",
          lesson: 5,
          title: L("Alifbe qahramonlari bilan tanishuv", "Знакомство с героями букваря"),
          questions: [
            [L("Alifbe qahramonlari Akmal va Madina kim bo‘ladi?", "Кем приходятся друг другу Акмал и Мадина?"), L("Egizaklar", "Близнецы"), [L("Qo‘shnilar", "Соседи"), L("Opa-singil", "Сёстры"), L("Begonalar", "Незнакомцы")], L("«Biz Akmal bilan egizaklarmiz.»", "«Мы с Акмалом — близнецы».")],
            [L("Alifbe qahramonlaridan qaysi biri musiqa asboblarini chalishni biladi?", "Кто из героев букваря умеет играть на музыкальных инструментах?"), "Jasur", ["Aziza", "Akmal", "Madina"], L("Jasur musiqa asboblarini chaladi.", "Жасур играет на музыкальных инструментах.")],
            [L("Aziza nimani yaxshi ko‘radi?", "Что любит Азиза?"), L("Matematika va sportni", "Математику и спорт"), [L("Musiqani", "Музыку"), L("Rasm chizishni", "Рисовать"), L("Uxlashni", "Спать")], L("«Men matematika va sportni yaxshi ko‘raman.»", "«Я люблю математику и спорт».")],
            [L("Akmal nimaga qiziqadi?", "Чем интересуется Акмал?"), L("Atrofimizdagi olamni o‘rganishga", "Изучать окружающий мир"), [L("Futbolga", "Футболом"), L("Musiqaga", "Музыкой"), L("Pazandalikka", "Кулинарией")], L("«Men atrofimizdagi olamni o‘rganishga qiziqaman.»", "«Мне интересно изучать окружающий мир».")],
          ],
        },
        {
          id: "atrof-olam",
          lesson: 6,
          title: L("Men va atrofimizdagi olam", "Я и окружающий мир"),
          questions: [
            [L("Topishmoq: «Yer tagida yetilar, palov pishmaydi usiz.» Bu nima?", "Загадка: «Зреет под землёй, без неё плов не сваришь». Что это?"), L("Sabzi", "Морковь"), [L("Kartoshka", "Картофель"), L("Piyoz", "Лук"), L("Lavlagi", "Свёкла")], L("Palovning asosiy masalliqlaridan biri — sabzi.", "Морковь — один из главных продуктов для плова.")],
            [L("«sabzi» so‘zi bo‘g‘inlarga qanday bo‘linadi?", "Как разделить на слоги слово «sabzi»?"), "sab-zi", ["sa-bzi", "s-abzi", "sabz-i"], L("Ikki unli — ikki bo‘g‘in: sab-zi.", "Две гласные — два слога: sab-zi.")],
            [L("Qaysi biri sabzavot?", "Что из этого — овощ?"), L("sabzi", "sabzi (морковь)"), [L("olma", "olma (яблоко)"), L("nok", "nok (груша)"), L("uzum", "uzum (виноград)")], L("Sabzi yerda o‘sadigan sabzavot.", "Морковь — овощ, растущий в земле.")],
          ],
        },
      ],
    },
    {
      id: "harflar-1",
      title: L("Harflar: O, T, A, N, I, L, M, U, D, K", "Буквы: O, T, A, N, I, L, M, U, D, K"),
      topics: [
        letter("o", 7, "O", [
          [L("Alifbeda birinchi o‘rganiladigan harf qaysi?", "Какую букву изучают в букваре первой?"), "O", ["A", "B", "T"], L("Birinchi harf darsi: [o] tovushi. O o harfi.", "Первый урок букв: звук [o], буква O.")],
          kind("o", true),
          [L("«O» harfining shakli nimaga o‘xshaydi?", "На что похожа буква «O»?"), L("To‘lin oyga", "На полную луну"), [L("Narvonga", "На лестницу"), L("Qaychiga", "На ножницы"), L("Ilmoqqa", "На крючок")], L("«“O”ning shakli o‘xshaydi to‘lin oyga, quyoshga.»", "«Буква O похожа на полную луну и на солнце».")],
          [L("Dunyodagi eng aziz inson qaysi so‘z bilan aytiladi va «O» harfidan boshlanadi?", "Как называют самого дорогого человека — слово на букву «O»?"), L("Ona", "Ona (мама)"), [L("Ota", "Ota (папа)"), L("Opa", "Opa (сестра)"), L("O‘rtoq", "O‘rtoq (друг)")], L("«“Ona” deymiz hammamiz.»", "«Все мы говорим: “Ona” (мама)».")],
        ]),
        letter("t", 8, "T", [
          kind("t", false),
          [L("«T» harfining qalpog‘ini olib qo‘ysak, qaysi raqamga o‘xshaydi?", "На какую цифру похожа буква «T» без «шапочки»?"), "1", ["0", "7", "8"], L("«Agar uni olib qo‘ysangiz, birga o‘xshab qolar.»", "«Если её снять — буква станет похожа на единицу».")],
          starts("T", "tarvuz", ["olma", "nok", "uzum"]),
        ]),
        letter("a", 9, "A", [
          kind("a", true),
          [L("[a] tovushini aytganda og‘iz qanday bo‘ladi?", "Каким бывает рот, когда произносим [a]?"), L("Katta ochiladi", "Широко открыт"), [L("Yopiq bo‘ladi", "Закрыт"), L("Lablar cho‘ziladi", "Губы вытянуты"), L("Tishlar yopiladi", "Зубы сомкнуты")], L("«Og‘zingizni katta ochib, erkin talaffuz qiling.»", "«Широко откройте рот и произнесите свободно».")],
          [L("Qaysi ism «A» harfi bilan boshlanadi?", "Какое имя начинается с буквы «A»?"), "Akmal", ["Madina", "Jasur", "Bilol"], L("«Akmal, Aziza, Ali men bilan boshlanadi.»", "«Akmal, Aziza, Ali начинаются с меня».")],
        ]),
        letter("n", 10, "N", [
          kind("n", false),
          [L("«N» harfini qanday yasash mumkin?", "Как можно составить букву «N»?"), L("Ikki ustun orasiga qiya ustun tirab", "Поставить наклонную палочку между двумя столбиками"), [L("Doira chizib", "Нарисовать круг"), L("Ilmoq chizib", "Нарисовать крючок"), L("Bitta nuqta qo‘yib", "Поставить точку")], L("«Ikki ustun orasiga qiya ustun tiragin.»", "«Между двумя столбиками поставь наклонный».")],
          [L("«N» harfidan qaysi muqaddas ne’mat nomi boshlanadi?", "Название какого святого дара начинается с «N»?"), L("Non", "Non (хлеб)"), [L("Olma", "Olma (яблоко)"), L("Suv", "Suv (вода)"), L("Tuz", "Tuz (соль)")], L("«“N”dan boshlanar non.»", "«С буквы N начинается non — хлеб».")],
        ]),
        letter("i", 11, "I", [
          kind("i", true),
          [L("[i] tovushini aytganda lablar qanday bo‘ladi?", "Какими бывают губы, когда произносим [i]?"), L("Jilmaygandek", "Как в улыбке"), [L("Naychaga o‘xshab", "Трубочкой"), L("Katta ochilgan", "Широко открыты"), L("Yopiq", "Сомкнуты")], L("«Lablaringizni jilmaygan holatdagidek...»", "«Губы — как при улыбке…»")],
          [L("Qaysi ism «I» harfi bilan boshlanadi?", "Какое имя начинается с буквы «I»?"), "Ikrom", ["Olim", "Umid", "Elbek"], L("«Ikrom, Ilhom so‘zlarini mendan boshlash kerakdir.»", "«Ikrom и Ilhom начинаются с меня».")],
        ]),
        letter("l", 12, "L", [
          kind("l", false),
          [L("Qaysi narsa «L» harfiga o‘xshatilgan?", "С чем сравнивают букву «L»?"), L("Boltacha", "С топориком"), [L("Qulf", "С замком"), L("Soyabon", "С зонтиком"), L("Qaychi", "С ножницами")], L("«Boltacha o‘tin yorib... “L”ga o‘xshar ekan.»", "«Топорик колет дрова… и похож на L».")],
          starts("L", "lola", ["olma", "gul", "non"]),
        ]),
        letter("m", 13, "M", [
          kind("m", false),
          [L("Qaysi hayvonning ovozi «M» tovushisiz chiqmas edi?", "Голос какого животного не получился бы без звука «M»?"), L("Sigir («Mu-u»)", "Корова («Му-у»)"), [L("It", "Собака"), L("Mushuk", "Кошка"), L("Qo‘y", "Овца")], L("«“Mu-u” deyishga yordam bermasam, yurar edi sigir ham unsiz.»", "«Если бы я не помогал говорить “Му-у”, корова была бы безмолвной».")],
          starts("M", "mushuk", ["it", "ot", "qo‘y"]),
        ]),
        letter("u", 14, "U", [
          kind("u", true),
          [L("[u] tovushini aytganda lablar qanday bo‘ladi?", "Какими бывают губы, когда произносим [u]?"), L("Naychaga o‘xshab oldinga chiqadi", "Вытянуты вперёд трубочкой"), [L("Katta ochiladi", "Широко открыты"), L("Jilmayadi", "Улыбаются"), L("Yopiq turadi", "Сомкнуты")], L("«Lablaringizni oldinga naychaga o‘xshatib chiqargan holda...»", "«Вытяните губы вперёд трубочкой…»")],
          [L("«U» harfi nimaga o‘xshatilgan?", "С чем сравнивают букву «U»?"), L("Qulf qorniga", "С дужкой замка"), [L("Oyga", "С луной"), L("Bolg‘aga", "С молотком"), L("Narvonga", "С лестницей")], L("«O‘rtasiga nuqta qo‘ysak, o‘xshaydi qulf qorniga.»", "«Если поставить точку посередине — похожа на замок».")],
          starts("U", "uzum", ["olma", "nok", "anor"]),
        ]),
        letter("d", 15, "D", [
          kind("d", false),
          [L("[d] tovushini aytganda til uchi qayerga tiraladi?", "Куда упирается кончик языка, когда произносим [d]?"), L("Yuqori tishlarga", "В верхние зубы"), [L("Pastki labga", "В нижнюю губу"), L("Tanglayning orqasiga", "В заднюю часть нёба"), L("Hech qayerga", "Никуда")], L("«Tilning uchini yuqori tishlarga tirab...»", "«Упритесь кончиком языка в верхние зубы…»")],
          [L("Qaysi dengiz jonivori «D» harfidan boshlanadi?", "Какой морской житель начинается на «D»?"), L("Delfin", "Дельфин (delfin)"), [L("Kit", "Кит (kit)"), L("Baliq", "Рыба (baliq)"), L("Akula", "Акула (akula)")], L("«Delfin — mohir dengizchi.»", "«Дельфин — искусный мореплаватель».")],
        ]),
        letter("k", 16, "K", [
          kind("k", false),
          [L("«Malik bilan Kamol — aka-uka. Malik Kamoldan katta.» Kim aka?", "«Малик и Камол — братья. Малик старше Камола». Кто старший брат?"), "Malik", ["Kamol", L("Ikkalasi", "Оба"), L("Hech biri", "Никто")], L("Kattasi aka bo‘ladi.", "Старший — это ака (старший брат).")],
          starts("K", "kitob", ["daftar", "qalam", "ruchka"]),
        ]),
        { id: "harflar-1-takror", lesson: 17, review: true, title: L("Takrorlash: O, T, A, N, I, L, M, U, D, K", "Повторение: O, T, A, N, I, L, M, U, D, K") },
      ],
    },
    {
      id: "harflar-2",
      title: L("Harflar: O‘, B, E, Y, R, Q", "Буквы: O‘, B, E, Y, R, Q"),
      topics: [
        letter("o-tutuq", 18, "O‘", [
          kind("o‘", true),
          [L("«O‘» harfi qaysi harfga belgi qo‘shilganiga o‘xshaydi?", "На какую букву со значком похожа «O‘»?"), "O", ["U", "G", "E"], L("«Belgimni olsangiz gar, o‘zim “O”ga o‘xshayman.»", "«Если убрать мой значок — я похожа на O».")],
          [L("«ot» so‘zidagi O ga belgi qo‘shsak qaysi so‘z bo‘ladi?", "Какое слово получится, если к O в слове «ot» добавить значок?"), "o‘t", ["ut", "at", "et"], L("«Otda belgi bo‘lsa gar, maysa, o‘t bo‘lib qolar.»", "«Если у ot будет значок — получится o‘t (трава)».")],
          starts("O‘", "o‘rik", ["olma", "uzum", "anor"]),
        ]),
        letter("b", 19, "B", [
          kind("b", false),
          [L("[b] tovushini aytganda lablar qanday bo‘ladi?", "Что делают губы, когда произносим [b]?"), L("Birlashib, birdan ochiladi", "Смыкаются и резко открываются"), [L("Doim ochiq turadi", "Всегда открыты"), L("Naychaga o‘xshaydi", "Вытянуты трубочкой"), L("Jilmayadi", "Улыбаются")], L("«Lablaringizni bir-biriga biriktiring. Havo chiqishi bilan birdaniga oching.»", "«Сомкните губы и резко откройте их вместе с воздухом».")],
          [L("Qaysi so‘zlar «B» harfidan boshlanadi?", "Какие слова начинаются с буквы «B»?"), "bodring, banan", ["olma, uzum", "nok, gilos", "tarvuz, qovun"], L("«Bodring, banan so‘zlari “B” harfidan boshlanadi.»", "«Bodring (огурец), banan начинаются с B».")],
        ]),
        letter("e", 20, "E", [
          kind("e", true),
          [L("«E» harfi qanday paydo bo‘lgan deyiladi?", "Как, по стихотворению, появилась буква «E»?"), L("Narvonchaning ustuni tushib", "У лесенки упал один столбик"), [L("Oyning yarmidan", "Из половинки луны"), L("Ilmoqdan", "Из крючка"), L("Qaychidan", "Из ножниц")], L("«Bitta ustuni tushib, “E” harfiga aylanibdi.»", "«Один столбик упал — и получилась буква E».")],
          starts("E", "eshik", ["deraza", "uy", "tom"]),
        ]),
        letter("y", 21, "Y", [
          kind("y", false),
          [L("Ayri shox daraxtda qaysi harfni eslatadi?", "Какую букву напоминает раздвоенная ветка?"), "Y", ["T", "O", "S"], L("«Daraxtlarda “Y” harfi... Ayri shox — shoxlar ayri.»", "«На деревьях — буква Y… раздвоенная ветка».")],
          starts("Y", "yulduz", ["oy", "quyosh", "osmon"]),
        ]),
        letter("r", 22, "R", [
          kind("r", false),
          [L("[r] tovushini aytganda til uchi nima qiladi?", "Что делает кончик языка при звуке [r]?"), L("Ko‘tarilib titraydi", "Поднимается и дрожит"), [L("Pastga tushadi", "Опускается"), L("Tishlarga tegmaydi", "Не касается зубов"), L("Lablarga tegadi", "Касается губ")], L("«Til uchi ko‘tariladi va titraydi.»", "«Кончик языка поднимается и дрожит».")],
          starts("R", "rasm", ["kitob", "daftar", "qalam"]),
        ]),
        letter("q", 23, "Q", [
          kind("q", false),
          [L("«Q» harfi qaysi harflarga o‘xshaydi, lekin dumi bor?", "На какие буквы похожа «Q», только с хвостиком?"), L("O va O‘", "O и O‘"), [L("T va N", "T и N"), L("S va Z", "S и Z"), L("B va D", "B и D")], L("«“O” va “O‘”ga o‘xshar shaklim... Dumim bor quyonchadek.»", "«Я похожа на O и O‘… а хвостик — как у зайчика».")],
          [L("Yo‘qolib borayotgan hayvon va o‘simliklar qaysi kitobga yoziladi?", "В какую книгу записывают исчезающих животных и растения?"), L("Qizil kitobga", "В Красную книгу"), [L("Alifbega", "В букварь"), L("Lug‘atga", "В словарь"), L("Daftarga", "В тетрадь")], L("«Qizil kitob — noyob kitob.»", "«Красная книга — редкая книга».")],
          [L("Tez aytishni to‘ldiring: «Qora qarg‘a qorga ...»", "Дополните скороговорку: «Qora qarg‘a qorga ...» («Чёрная ворона на снег …»)."), L("qo‘ndi", "qo‘ndi (села)"), [L("uchdi", "uchdi (полетела)"), L("yugurdi", "yugurdi (побежала)"), L("yiqildi", "yiqildi (упала)")], L("«Qora qarg‘a qorga qo‘ndi.»", "«Чёрная ворона села на снег».")],
        ]),
        { id: "harflar-2-takror", lesson: 24, review: true, title: L("Takrorlash: O‘, B, E, Y, R, Q", "Повторение: O‘, B, E, Y, R, Q") },
      ],
    },
    {
      id: "harflar-3",
      title: L("Harflar: S, Z, V, P, G, G‘, H", "Буквы: S, Z, V, P, G, G‘, H"),
      topics: [
        letter("s", 25, "S", [
          [L("«S» harfining bo‘ynini davom ettirsak qaysi raqam bo‘ladi?", "Какая цифра получится, если продолжить «шейку» буквы «S»?"), "8", ["6", "3", "0"], L("«Davom ettirsa uni, sakkiz bo‘lib qoladi.»", "«Если её продолжить — получится восьмёрка».")],
          [L("Qaysi shahar «dunyoga mashhur shahar» deb aytilgan?", "Какой город назван «всемирно известным»?"), L("Samarqand", "Самарканд"), [L("Zarafshon", "Зарафшан"), L("Sirdaryo", "Сырдарья"), L("Surxon", "Сурхан")], L("«Samarqand — dunyoga mashhur shahar.»", "«Самарканд — всемирно известный город».")],
          [L("«Sirkda» matnida qaysi hayvonlar sonlarni sanadi?", "Какие животные считали числа в тексте «В цирке»?"), L("To‘ti va it", "Попугай и собака"), [L("Arslon", "Лев"), L("Maymun", "Обезьяна"), L("Yo‘lbars", "Тигр")], L("«To‘ti bilan it sonlarni sanadi.»", "«Попугай и собака считали числа».")],
        ]),
        letter("z", 26, "Z", [
          kind("z", false),
          [L("Qaysi harfni yonboshlatsak «Z»ga o‘xshaydi?", "Какую букву, если положить набок, похожа на «Z»?"), "N", ["M", "T", "L"], L("«“N”ni qanday ushlasang, “Z”ga o‘xshaydi ozroq?»", "«Как держать N, чтобы она была немного похожа на Z?»")],
          [L("Maqolni to‘ldiring: «Oz so‘zla — ... so‘zla.»", "Дополните пословицу: «Говори мало — говори …»."), L("soz", "хорошо (soz)"), [L("ko‘p", "много"), L("tez", "быстро"), L("baland", "громко")], L("«Oz so‘zla — soz so‘zla.»", "«Говори мало, но хорошо».")],
        ]),
        letter("v", 27, "V", [
          [L("«V» harfiga qarab qaysi o‘yinchoq eslanadi?", "Какую игрушку напоминает буква «V»?"), L("Varrak", "Воздушного змея (varrak)"), [L("Koptok", "Мяч"), L("Qo‘g‘irchoq", "Куклу"), L("Mashina", "Машинку")], L("«“V”ga qarab deymiz varrak.»", "«Глядя на V, говорим: varrak (воздушный змей)».")],
          [L("«Musavvir» kim?", "Кто такой «musavvir»?"), L("Rassom", "Художник"), [L("Shoir", "Поэт"), L("Dehqon", "Дехканин"), L("Haydovchi", "Водитель")], L("«Musavvir — rassom.»", "«Musavvir — художник».")],
          [L("Poyezdlar keladigan va jo‘naydigan joy qanday ataladi?", "Как называется место, откуда отправляются и куда прибывают поезда?"), L("Vokzal", "Вокзал"), [L("Aeroport", "Аэропорт"), L("Bozor", "Базар"), L("Kutubxona", "Библиотека")], L("Vokzal — V harfi bilan boshlanadi.", "Vokzal начинается с буквы V.")],
        ]),
        letter("p", 28, "P", [
          kind("p", false),
          starts("P", "palov", ["somsa", "lag‘mon", "manti"]),
          [L("«Ipak qurti» ertagida ipak qurti nimaga aylandi?", "В кого превратился шелкопряд в сказке «Ipak qurti»?"), L("Kapalakka", "В бабочку"), [L("Qushga", "В птицу"), L("Chumoliga", "В муравья"), L("Gulga", "В цветок")], L("«Endi u ipak qurti emas, kapalak ekan.»", "«Теперь это был не шелкопряд, а бабочка».")],
        ]),
        letter("g", 29, "G", [
          kind("g", false),
          [L("Boshqotirmadagi «g-u-r-u-ch» — qanday ekin?", "«g-u-r-u-ch» (рис) из головоломки — что это за культура?"), L("Donli ekin", "Зерновая"), [L("Meva", "Фрукт"), L("Gul", "Цветок"), L("Daraxt", "Дерево")], L("«Guruch — donli ekin.»", "«Рис — зерновая культура».")],
          [L("«Gulzorda» matnida Aziza onasiga nima yasadi?", "Что сделала Азиза для мамы в тексте «В цветнике»?"), L("Guldasta", "Букет"), [L("Tort", "Торт"), L("Rasm", "Рисунок"), L("Qog‘oz qush", "Бумажную птичку")], L("«U o‘z gullaridan onasiga guldasta yasadi.»", "«Из своих цветов она собрала маме букет».")],
        ]),
        letter("g-tutuq", 30, "G‘", [
          [L("«G‘» harfi qanday yoziladi?", "Как пишется буква «G‘»?"), L("G harfi yoniga teskari vergul qo‘yib", "Букву G со значком-запятой"), [L("O harfiga dum qo‘shib", "O с хвостиком"), L("S ni egib", "Изогнув S"), L("N ni yotqizib", "Положив N набок")], L("«“G” harfining qoshiga qo‘ysang teskari vergul.»", "«Поставь рядом с G перевёрнутую запятую».")],
          [L("«G‘alaba» matnida G‘ulom qaysi sport bilan shug‘ullanadi?", "Каким спортом занимается Гулом в тексте «Победа»?"), L("Boks", "Боксом"), [L("Gimnastika", "Гимнастикой"), L("Futbol", "Футболом"), L("Suzish", "Плаванием")], L("«G‘ulom boks, Marg‘uba esa gimnastika to‘garagiga qatnaydi.»", "«Гулом ходит на бокс, а Маргуба — на гимнастику».")],
          starts("G‘", "g‘oz", ["gul", "qush", "o‘rdak"]),
        ]),
        letter("h", 31, "H", [
          [L("«H» harfi nimaga o‘xshatilgan?", "С чем сравнивают букву «H»?"), L("Narvonchaga", "С лесенкой"), [L("Qulfga", "С замком"), L("Oyga", "С луной"), L("Varrakka", "Со змеем")], L("«Narvonchaga o‘xshaydi “H” harfiga qarasak.»", "«Буква H похожа на лесенку».")],
          [L("Qaysi biri sehrli so‘z?", "Какое из слов — волшебное?"), L("Rahmat", "Rahmat (спасибо)"), [L("Ket", "Ket (уходи)"), L("Bilmayman", "Bilmayman (не знаю)"), L("Yo‘q", "Yo‘q (нет)")], L("Sehrli so‘zlar: Assalomu alaykum, Rahmat, Uzr, Marhamat.", "Волшебные слова: здравствуйте, спасибо, извините, пожалуйста.")],
          [L("Maqolni to‘ldiring: «Harakat, harakatda ...»", "Дополните пословицу: «Двигайся — в движении …»."), L("barakat", "благо (barakat)"), [L("sovuq", "холод"), L("uyqu", "сон"), L("qor", "снег")], L("«Harakat, harakatda barakat.»", "«В движении — благо».")],
        ]),
        { id: "harflar-3-takror", lesson: 32, review: true, title: L("Takrorlash: S, Z, V, P, G, G‘, H", "Повторение: S, Z, V, P, G, G‘, H") },
      ],
    },
    {
      id: "harflar-4",
      title: L("Harflar: Sh, F, Ch, J, X, ng va tutuq belgisi", "Буквы: Sh, F, Ch, J, X, ng и апостроф"),
      topics: [
        letter("sh", 33, "Sh", [
          [L("«Sh» harfi qaysi ikki harf do‘stlashib hosil bo‘ladi?", "Из каких двух букв получается «Sh»?"), L("S va H", "S и H"), [L("C va H", "C и H"), L("N va G", "N и G"), L("S va Z", "S и Z")], L("«“S” do‘stlashdi “H” bilan.»", "«S подружилась с H».")],
          [L("Sharq va G‘arbni bog‘lagan karvon yo‘li qanday ataladi?", "Как называется караванный путь, соединивший Восток и Запад?"), L("Buyuk ipak yo‘li", "Великий шёлковый путь"), [L("Katta yo‘l", "Большая дорога"), L("Temir yo‘l", "Железная дорога"), L("Oltin yo‘l", "Золотой путь")], L("«Buyuk ipak yo‘li — Sharq va G‘arbni ilk bor bog‘lagan karvon yo‘li.»", "«Великий шёлковый путь — первый караванный путь, соединивший Восток и Запад».")],
          starts("Sh", "shamol", ["olma", "nok", "suv"]),
        ]),
        letter("f", 34, "F", [
          kind("f", false),
          [L("Qaysi hayvon nomi «F» harfi bilan boshlanadi?", "Название какого животного начинается с «F»?"), L("Fil", "Слон (fil)"), [L("Ot", "Лошадь (ot)"), L("Sher", "Лев (sher)"), L("Bo‘ri", "Волк (bo‘ri)")], L("«Fil» — F harfi bilan.", "«Fil» (слон) начинается с F.")],
          [L("Favvoralar kuni qachon?", "Когда День фонтанов?"), L("1-may", "1 мая"), [L("1-iyun", "1 июня"), L("21-mart", "21 марта"), L("1-sentabr", "1 сентября")], L("«1-may — Favvoralar kuni.»", "«1 мая — День фонтанов».")],
        ]),
        letter("ch", 35, "Ch", [
          [L("Cho‘mich, chelak va choynak qaysi harfdan boshlanadi?", "С какой буквы начинаются cho‘mich, chelak и choynak?"), "Ch", ["Sh", "J", "S"], L("«Cho‘mich, chelak va choynak “Ch”dan boshlanar.»", "«Половник, ведро и чайник начинаются с Ch».")],
          [L("Chorvoq, Chimyon, Chirchiq so‘zlari nega bosh harf bilan yozilgan?", "Почему Chorvoq, Chimyon, Chirchiq пишутся с заглавной буквы?"), L("Ular joy nomlari", "Это названия мест"), [L("Ular uzun so‘zlar", "Это длинные слова"), L("Ular gap oxirida", "Они в конце предложения"), L("Ular hayvon nomlari", "Это клички животных")], L("Joy nomlari bosh harf bilan yoziladi.", "Названия мест пишутся с заглавной буквы.")],
          [L("Ot bolasi qanday ataladi?", "Как называют детёныша лошади?"), L("Toychoq", "Жеребёнок (toychoq)"), [L("Qo‘zichoq", "Ягнёнок"), L("Bo‘taloq", "Верблюжонок"), L("Buzoqcha", "Телёнок")], L("«Ot bolasi toychoq.»", "«Детёныш лошади — toychoq».")],
          [L("Tuya bolasi qanday ataladi?", "Как называют детёныша верблюда?"), L("Bo‘taloq", "Верблюжонок (bo‘taloq)"), [L("Toychoq", "Жеребёнок"), L("Uloqcha", "Козлёнок"), L("Kuchukcha", "Щенок")], L("«Tuya bolasi bo‘taloq.»", "«Детёныш верблюда — bo‘taloq».")],
          [L("Qo‘y bolasi qanday ataladi?", "Как называют детёныша овцы?"), L("Qo‘zichoq", "Ягнёнок (qo‘zichoq)"), [L("Uloqcha", "Козлёнок"), L("Buzoqcha", "Телёнок"), L("Mushukcha", "Котёнок")], L("«Qo‘y bolasi qo‘zichoq.»", "«Детёныш овцы — qo‘zichoq».")],
        ]),
        letter("j", 36, "J", [
          [L("J harfi necha xil talaffuz qilinadi?", "Сколькими способами произносится буква J?"), L("Ikki xil", "Двумя"), [L("Bir xil", "Одним"), L("Uch xil", "Тремя"), L("To‘rt xil", "Четырьмя")], L("[j] — portlab (jo‘ja), sirg‘alib (jirafa).", "[j] — твёрдо (jo‘ja) и мягко (jirafa).")],
          [L("Topishmoq: «Yashash joyi Afrika, bo‘yni uzun u tikka.» Bu nima?", "Загадка: «Живёт в Африке, длинная шея торчит вверх». Кто это?"), L("Jirafa", "Жираф"), [L("Fil", "Слон"), L("Tuya", "Верблюд"), L("Zebra", "Зебра")], L("Jirafaning bo‘yni eng uzun.", "У жирафа самая длинная шея.")],
          [L("«Jozibador kuy» matnida Jasur qaysi asbobga qiziqib qoldi?", "Каким инструментом заинтересовался Жасур в тексте «Чарующая мелодия»?"), L("G‘ijjak", "Гиджак"), [L("Doira", "Дойра"), L("Rubob", "Рубаб"), L("Nay", "Най")], L("«Musiqa darsida g‘ijjak asbobini ko‘rib qiziqib qoldi.»", "«На уроке музыки он увидел гиджак и заинтересовался».")],
        ]),
        letter("x", 37, "X", [
          [L("«X» harfi nimani yodga soladi?", "Что напоминает буква «X»?"), L("Qaychini", "Ножницы"), [L("Qulfni", "Замок"), L("Narvonni", "Лестницу"), L("Soyabonni", "Зонтик")], L("«“X” harfi bizga yodga solar qaychini.»", "«Буква X напоминает нам ножницы».")],
          [L("Topishmoq: «Boshi taroq, dumi o‘roq.» Bu nima?", "Загадка: «Голова — гребешок, хвост — серп». Кто это?"), L("Xo‘roz", "Петух (xo‘roz)"), [L("Tovuq", "Курица"), L("Quyon", "Заяц"), L("Mushuk", "Кошка")], L("Xo‘rozning toji taroqqa, dumi o‘roqqa o‘xshaydi.", "Гребень петуха похож на расчёску, а хвост — на серп.")],
          [L("«Muz saroyi» matnida qaysi o‘yin «mardlar o‘yini» deyilgan?", "Какую игру в тексте «Ледовый дворец» называют игрой смелых?"), L("Xokkey", "Хоккей"), [L("Futbol", "Футбол"), L("Shaxmat", "Шахматы"), L("Tennis", "Теннис")], L("«Xokkey — bu mardlar o‘yini.»", "«Хоккей — игра смелых».")],
          starts("X", "xurmo", ["olma", "nok", "anor"]),
        ]),
        {
          id: "ng",
          lesson: 38,
          title: L("[ng] tovushi. ng harfi", "Звук [ng]. Буквосочетание ng"),
          questions: [
            [L("«ng» qaysi ikki harfdan iborat?", "Из каких двух букв состоит «ng»?"), L("N va G", "N и G"), [L("N va K", "N и K"), L("S va H", "S и H"), L("C va H", "C и H")], L("«“N” va “G”ning juftligi.»", "«Пара N и G».")],
            [L("«ng» so‘z boshida keladimi?", "Бывает ли «ng» в начале слова?"), L("Yo‘q, kelmaydi", "Нет, не бывает"), [L("Ha, doim", "Да, всегда"), L("Faqat ismlarda", "Только в именах"), L("Faqat gap boshida", "Только в начале предложения")], L("ng so‘z o‘rtasida yoki oxirida keladi: tong, dengiz.", "ng бывает в середине или в конце слова: tong, dengiz.")],
            [L("Issiq ranglar qaysilar?", "Какие цвета называют тёплыми?"), L("Sariq, zarg‘aldoq, qizil", "Жёлтый, оранжевый, красный"), [L("Ko‘k, yashil, binafsha", "Синий, зелёный, фиолетовый"), L("Oq, qora", "Белый, чёрный"), L("Kulrang, jigarrang", "Серый, коричневый")], L("«Sariq, zarg‘aldoq, qizil — issiq ranglar.»", "«Жёлтый, оранжевый, красный — тёплые цвета».")],
            [L("Sovuq ranglar qaysilar?", "Какие цвета называют холодными?"), L("Binafsha, ko‘k, yashil", "Фиолетовый, синий, зелёный"), [L("Sariq, qizil", "Жёлтый, красный"), L("Zarg‘aldoq, qizil", "Оранжевый, красный"), L("Oltin, sariq", "Золотой, жёлтый")], L("«Binafsharang, ko‘k, yashil esa sovuq ranglardir.»", "«Фиолетовый, синий и зелёный — холодные цвета».")],
          ],
        },
        {
          id: "tutuq-belgisi",
          lesson: 39,
          title: L("Tutuq belgisi", "Апостроф (тутук белгиси)"),
          questions: [
            [L("Tutuq belgisi tovushni bildiradimi?", "Обозначает ли апостроф звук?"), L("Yo‘q, bildirmaydi", "Нет, не обозначает"), [L("Ha, unli tovushni", "Да, гласный"), L("Ha, undosh tovushni", "Да, согласный"), L("Ikki tovushni", "Два звука")], L("«Tutuq belgisi tovushni bildirmaydi.»", "«Апостроф не обозначает звука».")],
            [L("Qaysi so‘zda tutuq belgisi bor?", "В каком слове есть апостроф?"), "she’r", ["sher", "shahar", "shamol"], L("She’r, a’lo, ma’no, e’lon — tutuq belgisi bilan.", "She’r, a’lo, ma’no, e’lon пишутся с апострофом.")],
            [L("Tutuq belgisidan oldin kelgan unli qanday aytiladi?", "Как произносится гласная перед апострофом?"), L("Biroz cho‘ziq", "Немного протяжно"), [L("Juda qisqa", "Очень коротко"), L("Aytilmaydi", "Не произносится"), L("Shivirlab", "Шёпотом")], L("«Tutuq belgisidan oldin kelgan unli tovushni biroz cho‘ziq... talaffuz qiling.»", "«Гласную перед апострофом произносите немного протяжно».")],
          ],
        },
        { id: "harflar-4-takror", lesson: 40, review: true, title: L("Takrorlash: Sh, F, Ch, J, X, ng, tutuq belgisi", "Повторение: Sh, F, Ch, J, X, ng, апостроф") },
      ],
    },
    {
      id: "alifbo",
      title: L("Alifboni o‘rganamiz", "Изучаем алфавит"),
      topics: [
        {
          id: "alifbo-takror",
          lesson: 41,
          title: L("Alifbo", "Алфавит"),
          questions: [
            [L("Alifbedagi unli tovushlar qaysi qatorda berilgan?", "В каком ряду даны гласные из букваря?"), "o, a, i, u, o‘, e", ["t, n, l, m, d, k", "b, y, r, q, s, z", "sh, ch, ng, x, j, f"], L("Alifbedagi 6 ta unli: o, a, i, u, o‘, e.", "6 гласных букваря: o, a, i, u, o‘, e.")],
            [L("O‘zbek alifbosida nechta harf bor?", "Сколько букв в узбекском алфавите?"), L("29 ta", "29"), [L("30 ta", "30"), L("26 ta", "26"), L("33 ta", "33")], L("O‘zbek alifbosida 29 ta harf bor.", "В узбекском алфавите 29 букв.")],
            [L("Alifbeda nechta unli harf o‘rganiladi?", "Сколько гласных букв изучают в букваре?"), L("6 ta", "6"), [L("5 ta", "5"), L("10 ta", "10"), L("24 ta", "24")], L("Unlilar: o, a, i, u, o‘, e.", "Гласные: o, a, i, u, o‘, e.")],
          ],
        },
        {
          id: "topishmoqlar",
          lesson: 42,
          title: L("Mittivoylarga topishmoqlar", "Загадки для малышей"),
          questions: [
            [L("Topishmoq: «Shakarda bor, tuzda yo‘q, shoyida bor, bo‘zda yo‘q.» Qaysi harf?", "Загадка: «В shakar есть, в tuz нет; в shoyi есть, в bo‘z нет». Какая буква?"), "Sh", ["Ch", "S", "Z"], L("Shakar, shoyi — Sh harfi.", "Shakar, shoyi — буква Sh.")],
            [L("Topishmoq: «Chang‘ida bor, dorda yo‘q, chuqurda bor, g‘orda yo‘q.» Qaysi harf?", "Загадка: «В chang‘i есть, в dor нет; в chuqur есть, в g‘or нет». Какая буква?"), "Ch", ["Sh", "J", "G‘"], L("Chang‘i, chuqur — Ch harfi.", "Chang‘i, chuqur — буква Ch.")],
            [L("Topishmoq: «Kengda bor-u, torda yo‘q, changda bor, dutorda yo‘q.» Qaysi harf?", "Загадка: «В keng есть, в tor нет; в chang есть, в dutor нет». Какая буква?"), "ng", ["n", "g", "k"], L("Keng, chang — ng.", "Keng, chang — ng.")],
            [L("Topishmoq: «Fazoda bor, yerda yo‘q, filda bor-u, sherda yo‘q.» Qaysi harf?", "Загадка: «В fazo есть, в yer нет; в fil есть, в sher нет». Какая буква?"), "F", ["V", "Z", "Sh"], L("Fazo, fil — F harfi.", "Fazo, fil — буква F.")],
          ],
        },
        {
          id: "qoshimcha-oqish",
          lesson: 43,
          title: L("Qo‘shimcha o‘qish", "Дополнительное чтение"),
          questions: [
            [L("«Non bilan Kitob» asarida Kitob qaysi narsa oldida qarzdorman dedi?", "Перед чем, по словам Книги, она в долгу в произведении «Хлеб и Книга»?"), L("Non", "Перед хлебом"), [L("Suv", "Перед водой"), L("Aql", "Перед умом"), L("Oltin", "Перед золотом")], L("«Men non oldida qarzdorman, — javob qildi Kitob.»", "«Я в долгу перед хлебом», — ответила Книга.")],
            [L("«Non bilan Kitob» asari muallifi kim?", "Кто автор произведения «Хлеб и Книга»?"), "Abdulla Avloniy", ["G‘afur G‘ulom", "Anvar Obidjon", "Qambar Ota"], L("Asar muallifi — Abdulla Avloniy.", "Автор — Абдулла Авлони.")],
            [L("«Qizg‘anchiq it» ertagida it suvda nimani ko‘rdi?", "Что увидела собака в воде в сказке «Жадная собака»?"), L("O‘zining aksini", "Своё отражение"), [L("Baliqni", "Рыбу"), L("Boshqa suyakni", "Другую кость"), L("Mushukni", "Кошку")], L("Suvdagi it — uning o‘z aksi edi.", "Собака в воде была её собственным отражением.")],
            [L("Qizg‘anchiq it oxirida nima bo‘ldi?", "Чем закончилось для жадной собаки?"), L("Suyagidan ham ajraldi", "Лишилась и своей кости"), [L("Ikkita suyak oldi", "Получила две кости"), L("Do‘st topdi", "Нашла друга"), L("Suvda suzib ketdi", "Уплыла")], L("Ochko‘zlik tufayli suyak suvga tushib ketdi.", "Из-за жадности кость упала в воду.")],
            [L("«Buni toping, qizlarim» she’ri muallifi kim?", "Кто автор стихотворения «Угадайте, дочки»?"), "G‘afur G‘ulom", ["Abdulla Avloniy", "Tursunboy Adashboyev", "Zahro Hasanova"], L("She’r G‘afur G‘ulomniki.", "Стихотворение написал Гафур Гулям.")],
            [L("«O‘qishni bilsang o‘zing» she’ri muallifi kim?", "Кто автор стихотворения «Если умеешь читать сам»?"), "Tursunboy Adashboyev", ["Po‘lat Mo‘min", "Qambar Ota", "Anvar Obidjon"], L("She’r muallifi — Tursunboy Adashboyev.", "Автор — Турсунбой Адашбоев.")],
            [L("«Yangi yil salomi» she’ri muallifi kim?", "Кто автор стихотворения «Новогодний привет»?"), "Qambar Ota", ["G‘afur G‘ulom", "Zahro Hasanova", "Kavsar Turdiyeva"], L("She’rni Qambar Ota yozgan.", "Стихотворение написал Камбар Ота.")],
          ],
        },
      ],
    },
  ],
};
