// Ona tili, 1-sinf, I qism (D. Sh. Yuldasheva, «Novda Edutainment», 2023).
// Har bir dars — alohida mavzu; savollar darslikdagi «Yodda tuting!» qoidalari va mashqlari asosida.
// Savol yozuvi: [savol, to‘g‘ri javob, [noto‘g‘ri javoblar], izoh]; matn L("o‘zbekcha", "по-русски")
// yoki ikkala tilda bir xil bo‘lsa oddiy satr (masalan, o‘zbekcha so‘z namunalari).
import { L } from "./l.js";

export default {
  id: "ona-tili-1-1",
  title: L("Ona tili", "Родной язык"),
  part: L("1-qism", "Часть 1"),
  grade: 1,
  subject: "native-language",
  authors: "D. Sh. Yuldasheva",
  sections: [
    {
      id: "til-nutq",
      title: L("Ona tili, matn va nutq", "Родной язык, текст и речь"),
      topics: [
        {
          id: "ona-tili-nima",
          lesson: 1,
          title: L("Kirish. Ona tili nima?", "Введение. Что такое родной язык?"),
          questions: [
            [L("O‘zbekiston Respublikasining davlat tili qaysi?", "Какой язык — государственный в Республике Узбекистан?"), L("O‘zbek tili", "Узбекский"), [L("Ingliz tili", "Английский"), L("Rus tili", "Русский"), L("Turk tili", "Турецкий")], L("«O‘zbek tili — O‘zbekiston Respublikasining davlat tili.»", "«Узбекский язык — государственный язык Республики Узбекистан».")],
            [L("Gapni to‘ldiring: «... — bu o‘zbek xalqining ona tilidir.»", "Дополните: «… — родной язык узбекского народа»."), L("O‘zbek tili", "Узбекский язык"), [L("Yapon tili", "Японский язык"), L("Ingliz tili", "Английский язык"), L("Rus tili", "Русский язык")], L("O‘zbek xalqining ona tili — o‘zbek tili.", "Родной язык узбекского народа — узбекский.")],
            [L("Maqolni to‘ldiring: «Tilingda bo‘lsa boling, kulib turar ...»", "Дополните пословицу: «Если на языке мёд (доброе слово), тебе улыбнётся …»."), L("iqboling", "удача (iqboling)"), [L("qo‘ling", "рука"), L("yo‘ling", "дорога"), L("bog‘ing", "сад")], L("«Tilingda bo‘lsa boling, kulib turar iqboling.»", "«Будет мёд на языке — улыбнётся удача».")],
          ],
        },
        {
          id: "matn-gap",
          lesson: 2,
          title: L("Matn va gap", "Текст и предложение"),
          questions: [
            [L("Matn nimalardan tuziladi?", "Из чего состоит текст?"), L("Gaplardan", "Из предложений"), [L("Harflardan", "Из букв"), L("Raqamlardan", "Из цифр"), L("Rasmlardan", "Из картинок")], L("«Matn gaplardan tuziladi.»", "«Текст состоит из предложений».")],
            [L("Mazmunan bog‘langan ikki yoki undan ortiq gap nima deyiladi?", "Как называются два и более предложения, связанные по смыслу?"), L("Matn", "Текст"), [L("So‘z", "Слово"), L("Bo‘g‘in", "Слог"), L("Harf", "Буква")], L("Qoida: mazmunan bog‘langan ikki yoki undan ortiq gap — matn.", "Правило: два и более связанных по смыслу предложения — это текст.")],
            [L("Har bir gap nimani ifodalaydi?", "Что выражает каждое предложение?"), L("Tugallangan fikrni", "Законченную мысль"), [L("Bitta tovushni", "Один звук"), L("Bitta harfni", "Одну букву"), L("Raqamni", "Число")], L("«Har bir gap biror tugallangan fikrni ifodalaydi.»", "«Каждое предложение выражает законченную мысль».")],
            [L("Qaysi biri matn hisoblanmaydi?", "Что из этого НЕ является текстом?"), L("Bitta so‘z", "Одно слово"), [L("Ertak", "Сказка"), L("Hikoya", "Рассказ"), L("She’r", "Стихотворение")], L("Bitta so‘z matn emas — matn gaplardan tuziladi.", "Одно слово — не текст: текст состоит из предложений.")],
          ],
        },
        {
          id: "til-va-nutq",
          lesson: 3,
          title: L("Til va nutq", "Язык и речь"),
          questions: [
            [L("Yer yuzidagi tirik mavjudotlardan qaysi biri nutqqa ega?", "Какое живое существо на Земле обладает речью?"), L("Faqat inson", "Только человек"), [L("It", "Собака"), L("Qushlar", "Птицы"), L("Mushuk", "Кошка")], L("«Ulardan faqat insongina nutqqa ega.»", "«Из них речью обладает только человек».")],
            [L("Biz eshitayotgan yoki talaffuz qilayotgan nutq qanday nutq?", "Как называется речь, которую мы слышим и произносим?"), L("Og‘zaki nutq", "Устная речь"), [L("Yozma nutq", "Письменная речь"), L("Ifodali gap", "Выразительное предложение"), L("Rasm", "Рисунок")], L("Og‘zaki nutq og‘iz orqali ifoda etiladi.", "Устная речь передаётся голосом.")],
            [L("Biz o‘qiydigan yoki yozadigan nutq qanday ataladi?", "Как называется речь, которую мы читаем и пишем?"), L("Yozma nutq", "Письменная речь"), [L("Og‘zaki nutq", "Устная речь"), L("Qo‘shiq", "Песня"), L("Imo-ishora", "Жесты")], L("Yozishda harflar va yozma belgilardan foydalanamiz.", "При письме мы пользуемся буквами и знаками.")],
            [L("«Og‘zaki» so‘zi qaysi so‘zdan olingan?", "От какого слова образовано «og‘zaki» (устный)?"), L("Og‘iz", "Og‘iz (рот)"), [L("Og‘ir", "Og‘ir (тяжёлый)"), L("Og‘a", "Og‘a (брат)"), L("Oq", "Oq (белый)")], L("«“Og‘zaki” so‘zi “og‘iz” degan so‘zdan olingan.»", "«Слово “og‘zaki” образовано от слова “og‘iz” — рот».")],
            [L("Nutqda asosiy vazifani nima bajaradi?", "Что выполняет главную роль в речи?"), L("So‘zlar", "Слова"), [L("Rasmlar", "Картинки"), L("Raqamlar", "Цифры"), L("Ranglar", "Цвета")], L("«Nutqda asosiy vazifani so‘zlar bajaradi.»", "«Главную роль в речи выполняют слова».")],
            [L("«Qaynar xumcha», «Ochil dasturxon», «Ur to‘qmoq» qaysi ertakdan?", "Из какой сказки «Кипящий горшочек», «Скатерть, накройся», «Дубинка, бей»?"), L("«Laylakvoy» ertagidan", "Из сказки «Лайлаквой»"), [L("«Zumrad va Qimmat»", "«Зумрад и Киммат»"), L("«Uch cho‘chqacha»", "«Три поросёнка»"), L("«Sholg‘om»", "«Репка»")], L("Ertakda Laylakvoy sehrli buyumlar beradi.", "В сказке Лайлаквой дарит волшебные вещи.")],
          ],
        },
        {
          id: "tovush-va-harf",
          lesson: 4,
          title: L("Tovush va harf", "Звук и буква"),
          questions: [
            [L("O‘zbek tilida nechta tovush bor?", "Сколько звуков в узбекском языке?"), L("30 ta", "30"), [L("29 ta", "29"), L("24 ta", "24"), L("6 ta", "6")], L("Qoida: o‘zbek tilida 30 ta tovush bor.", "Правило: в узбекском языке 30 звуков.")],
            [L("Tovushlarni nima qilamiz?", "Что мы делаем со звуками?"), L("Talaffuz qilamiz va eshitamiz", "Произносим и слышим"), [L("Yozamiz va ko‘ramiz", "Пишем и видим"), L("Chizamiz", "Рисуем"), L("Sanaymiz", "Считаем")], L("Tovushlarni talaffuz qilamiz va eshitamiz.", "Звуки мы произносим и слышим.")],
            [L("So‘zdagi bitta harfni o‘zgartirsak nima bo‘ladi?", "Что будет, если в слове изменить одну букву?"), L("So‘zning ma’nosi o‘zgaradi", "Изменится смысл слова"), [L("Hech narsa o‘zgarmaydi", "Ничего не изменится"), L("So‘z yo‘qoladi", "Слово исчезнет"), L("Gap hosil bo‘ladi", "Получится предложение")], L("Bitta tovush (harf) o‘zgarsa, ma’no o‘zgaradi yoki yangi so‘z hosil bo‘ladi.", "Если изменить один звук (букву), меняется смысл или получается новое слово.")],
            [L("«ayiq» so‘zi boshiga qaysi harfni qo‘shsak, yangi so‘z hosil bo‘ladi?", "Какую букву добавить в начало слова «ayiq», чтобы получилось новое слово?"), L("q (qayiq)", "q (qayiq — лодка)"), ["b", "m", "s"], L("Darslik namunasi: ayiq — qayiq.", "Пример из учебника: ayiq (медведь) — qayiq (лодка).")],
            [L("«zirak» so‘zidan bitta harfni olib tashlasak qaysi so‘z hosil bo‘ladi?", "Какое слово получится, если убрать из «zirak» одну букву?"), "zira", ["zir", "rak", "irak"], L("Darslik namunasi: zirak — zira.", "Пример из учебника: zirak — zira.")],
          ],
        },
        {
          id: "harf-nima",
          lesson: 5,
          title: L("Harf nima?", "Что такое буква?"),
          questions: [
            [L("O‘zbek tilida nechta harf bor?", "Сколько букв в узбекском языке?"), L("29 ta", "29"), [L("30 ta", "30"), L("33 ta", "33"), L("26 ta", "26")], L("Qoida: o‘zbek tilida 29 ta harf bor.", "Правило: в узбекском языке 29 букв.")],
            [L("Harflarni nima qilamiz?", "Что мы делаем с буквами?"), L("Yozamiz, ko‘ramiz va o‘qiymiz", "Пишем, видим и читаем"), [L("Faqat eshitamiz", "Только слышим"), L("Faqat kuylaymiz", "Только поём"), L("Hidlaymiz", "Нюхаем")], L("Harflarni yozamiz, ko‘ramiz va o‘qiymiz.", "Буквы мы пишем, видим и читаем.")],
            [L("«bol» so‘ziga bitta harf qo‘shib yangi so‘z hosil qiling.", "Добавьте к «bol» одну букву, чтобы получилось новое слово."), "bola", ["bolt", "bolo", "bolq"], L("bol + a = bola.", "bol + a = bola (ребёнок).")],
            [L("«datafr» harflarini to‘g‘ri joylasak qaysi so‘z chiqadi?", "Какое слово получится, если правильно расставить буквы «datafr»?"), "daftar", ["fatar", "dafra", "tafdar"], L("d-a-f-t-a-r.", "d-a-f-t-a-r (daftar — тетрадь).")],
          ],
        },
        {
          id: "alifbo",
          lesson: 6,
          title: L("O‘zbek alifbosi", "Узбекский алфавит"),
          questions: [
            [L("Alifbo nima?", "Что такое алфавит?"), L("Ma’lum tartibda joylashgan harflar ketma-ketligi", "Буквы, расположенные в определённом порядке"), [L("Kitoblar ro‘yxati", "Список книг"), L("So‘zlar to‘plami", "Набор слов"), L("Raqamlar qatori", "Ряд чисел")], L("Qoida: alifbo — ma’lum tartibda joylashgan harflar ketma-ketligi.", "Правило: алфавит — это буквы в определённом порядке.")],
            [L("O‘zbek alifbosida nechta harf birikmasi bor?", "Сколько буквосочетаний в узбекском алфавите?"), L("3 ta (ch, sh, ng)", "3 (ch, sh, ng)"), [L("1 ta", "1"), L("5 ta", "5"), L("Yo‘q", "Ни одного")], L("Alifboda 3 ta harf birikmasi bor: ch, sh, ng.", "В алфавите 3 буквосочетания: ch, sh, ng.")],
            [L("Qaysi so‘z o‘ngdan ham, chapdan ham bir xil o‘qiladi?", "Какое слово читается одинаково слева направо и справа налево?"), "qovoq", ["qalam", "kitob", "bola"], L("Quduq, qovoq, kiyik — ikki tomondan bir xil o‘qiladi.", "Quduq, qovoq, kiyik читаются одинаково с обеих сторон.")],
            [L("Boshqotirma: «Bir to‘p bilan 11 kishi o‘ynaydigan sport turi.»", "Головоломка: «Вид спорта, где 11 человек играют одним мячом»."), L("Futbol", "Футбол"), [L("Shaxmat", "Шахматы"), L("Kurash", "Борьба"), L("Suzish", "Плавание")], L("Futbol jamoasida 11 nafar o‘yinchi bo‘ladi.", "В футбольной команде 11 игроков.")],
          ],
        },
        { id: "til-nutq-takror", lesson: 7, review: true, title: L("Takrorlash: til, nutq, tovush va harf", "Повторение: язык, речь, звук и буква") },
      ],
    },
    {
      id: "unlilar",
      title: L("Unli tovushlar", "Гласные звуки"),
      topics: [
        {
          id: "unli-tovushlar",
          lesson: 8,
          title: L("Unli tovushlar", "Гласные звуки"),
          questions: [
            [L("O‘zbek tilida nechta unli tovush bor?", "Сколько гласных звуков в узбекском языке?"), L("6 ta", "6"), [L("5 ta", "5"), L("10 ta", "10"), L("24 ta", "24")], L("Unli tovushlar: a, o, i, e, u, o‘.", "Гласные: a, o, i, e, u, o‘.")],
            [L("Unli tovushlar to‘g‘ri berilgan qatorni toping.", "Найдите ряд, где перечислены только гласные."), "a, o, i, u, o‘, e", ["a, o, d, u, e, p", "r, q, s, j, d, v", "o‘, k, i, sh, t, m"], L("Unlilar: a, o, i, e, u, o‘.", "Гласные: a, o, i, e, u, o‘.")],
            [L("Havo og‘izdan to‘siqsiz chiqib hosil bo‘ladigan tovushlar qanday ataladi?", "Как называются звуки, при которых воздух выходит изо рта без преград?"), L("Unli tovushlar", "Гласные"), [L("Undosh tovushlar", "Согласные"), L("Harf birikmalari", "Буквосочетания"), L("Tutuq belgisi", "Апостроф")], L("Qoida: to‘siqqa uchramay chiqqan tovushlar — unlilar.", "Правило: звуки, проходящие без преград, — гласные.")],
            [L("Bo‘g‘in hosil qiladigan tovushlar qaysilar?", "Какие звуки образуют слог?"), L("Unli tovushlar", "Гласные"), [L("Undosh tovushlar", "Согласные"), L("Hammasi", "Все"), L("Hech biri", "Никакие")], L("«Unli tovushlar bo‘g‘in hosil qiladi.»", "«Гласные звуки образуют слог».")],
            [L("Topishmoq: «Olti qondosh, birodar yashaydi bir varaqda.» Ular nima?", "Загадка: «Шесть родных братьев живут на одной странице». Кто они?"), L("Unli harflar", "Гласные буквы"), [L("Undosh harflar", "Согласные буквы"), L("Raqamlar", "Цифры"), L("Rangli qalamlar", "Цветные карандаши")], L("Oltita unli: a, o, i, e, u, o‘.", "Шесть гласных: a, o, i, e, u, o‘.")],
          ],
        },
        {
          id: "a-o",
          lesson: 9,
          title: L("A va O unlisi", "Гласные A и O"),
          questions: [
            [L("Qaysi so‘zda faqat a unlisi bor?", "В каком слове есть только гласная a?"), "kalta", ["bola", "olma", "kitob"], L("k-a-l-t-a: ikkala unli ham a.", "k-a-l-t-a: обе гласные — a.")],
            [L("Qaysi so‘zda faqat o unlisi bor?", "В каком слове есть только гласная o?"), "qovoq", ["bola", "arra", "kitob"], L("q-o-v-o-q: ikkala unli ham o.", "q-o-v-o-q: обе гласные — o.")],
            [L("«ona» so‘zi qaysi unli bilan boshlanadi?", "С какой гласной начинается слово «ona» (мама)?"), "o", ["a", "u", "e"], L("O-na: birinchi tovush — o.", "O-na: первый звук — o.")],
            [L("«olma» so‘zida qaysi unlilar bor?", "Какие гласные есть в слове «olma» (яблоко)?"), "o, a", ["a, a", "o, o", "u, a"], L("ol-ma: o va a.", "ol-ma: o и a.")],
          ],
        },
        {
          id: "i-u",
          lesson: 10,
          title: L("I va U unlisi", "Гласные I и U"),
          questions: [
            [L("Qaysi so‘zda faqat i unlisi bor?", "В каком слове есть только гласная i?"), "kiyik", ["uzum", "qishloq", "tulki"], L("ki-yik: ikkala unli ham i.", "ki-yik: обе гласные — i.")],
            [L("Qaysi so‘zda faqat u unlisi bor?", "В каком слове есть только гласная u?"), "uzum", ["kiyik", "tulki", "olma"], L("u-zum: ikkala unli ham u.", "u-zum: обе гласные — u.")],
            [L("«mehr», «sehr», «umr» so‘zlarida qisqa i eshitilsa ham yoziladimi?", "Пишется ли краткое i в словах «mehr», «sehr», «umr», хотя оно слышится?"), L("Yo‘q, yozilmaydi", "Нет, не пишется"), [L("Ha, yoziladi", "Да, пишется"), L("Faqat bosh harfda", "Только с заглавной буквы"), L("Ikki marta yoziladi", "Пишется дважды")], L("Qoida: qator undoshlar orasidagi qisqa i yozilmaydi.", "Правило: краткое i между согласными не пишется.")],
            [L("Qaysi so‘z to‘g‘ri yozilgan?", "Какое слово написано правильно?"), "turp", ["turup", "tirip", "turpu"], L("«Turp» so‘zida qisqa u eshitilsa ham yozilmaydi.", "В слове «turp» (редька) краткое u слышится, но не пишется.")],
          ],
        },
        {
          id: "o-e",
          lesson: 11,
          title: L("O‘ va E unlisi", "Гласные O‘ и E"),
          questions: [
            [L("Qaysi so‘z o‘ unlisi bilan boshlanadi?", "Какое слово начинается с гласной o‘?"), "o‘rik", ["olma", "uzum", "eshik"], L("O‘-rik: birinchi tovush — o‘.", "O‘-rik (абрикос): первый звук — o‘.")],
            [L("Qaysi so‘z e unlisi bilan boshlanadi?", "Какое слово начинается с гласной e?"), "eshik", ["o‘rik", "ari", "ilon"], L("E-shik: birinchi tovush — e.", "E-shik (дверь): первый звук — e.")],
            [L("«o‘t» va «ot» so‘zlari nimasi bilan farq qiladi?", "Чем отличаются слова «o‘t» (трава) и «ot» (лошадь)?"), L("o‘ va o unlilari bilan", "Гласными o‘ и o"), [L("Undoshlari bilan", "Согласными"), L("Harflar soni bilan", "Количеством букв"), L("Hech nimasi bilan", "Ничем")], L("Bitta unli o‘zgarsa, so‘z ma’nosi o‘zgaradi.", "Если изменить одну гласную, меняется смысл слова.")],
          ],
        },
        { id: "unlilar-takror", lesson: 12, review: true, title: L("Takrorlash: unli tovushlar", "Повторение: гласные звуки") },
      ],
    },
    {
      id: "undoshlar",
      title: L("Undosh tovushlar", "Согласные звуки"),
      topics: [
        {
          id: "undosh-tovushlar",
          lesson: 13,
          title: L("Undoshlar", "Согласные"),
          questions: [
            [L("O‘zbek tilida nechta undosh tovush bor?", "Сколько согласных звуков в узбекском языке?"), L("24 ta", "24"), [L("23 ta", "23"), L("6 ta", "6"), L("30 ta", "30")], L("Qoida: o‘zbek tilida 24 ta undosh tovush bor.", "Правило: в узбекском языке 24 согласных звука.")],
            [L("24 ta undosh tovush nechta harf bilan ifodalanadi?", "Сколькими буквами обозначаются 24 согласных звука?"), L("23 ta", "23"), [L("24 ta", "24"), L("29 ta", "29"), L("6 ta", "6")], L("Undoshlar 23 ta harf bilan ifodalanadi.", "Согласные обозначаются 23 буквами.")],
            [L("Undosh tovushlar nimadan iborat?", "Из чего состоят согласные звуки?"), L("Ovoz va shovqindan", "Из голоса и шума"), [L("Faqat ovozdan", "Только из голоса"), L("Faqat kuydan", "Только из мелодии"), L("Raqamlardan", "Из цифр")], L("«Undosh tovushlar ovoz va shovqindan iborat.»", "«Согласные звуки состоят из голоса и шума».")],
            [L("«nok» so‘zida nechta unli va nechta undosh bor?", "Сколько гласных и согласных в слове «nok» (груша)?"), L("1 ta unli, 2 ta undosh", "1 гласная, 2 согласных"), [L("2 ta unli, 1 ta undosh", "2 гласных, 1 согласная"), L("3 ta unli", "3 гласных"), L("3 ta undosh", "3 согласных")], L("N-o-k: o — unli; n, k — undosh.", "N-o-k: o — гласная; n, k — согласные.")],
            [L("Qaysi harf undosh tovushni ifodalamaydi?", "Какая буква НЕ обозначает согласный звук?"), "i", ["r", "x", "k"], L("i — unli harf.", "i — гласная буква.")],
            [L("«chumoli» so‘zi nechta harfdan iborat?", "Сколько букв в слове «chumoli» (муравей)?"), L("6 ta", "6"), [L("5 ta", "5"), L("7 ta", "7"), L("4 ta", "4")], L("ch-u-m-o-l-i: ch harf birikmasi alifboda bitta harf hisoblanadi, jami 6 ta harf.", "ch-u-m-o-l-i: буквосочетание ch в алфавите считается одной буквой — всего 6 букв.")],
            [L("Topishmoq: «Qizil ko‘ylagi xol-xol, qo‘ng‘izlarning yulduzi.» Bu nima?", "Загадка: «Красное платье в крапинку — звезда среди жучков». Кто это?"), L("Xonqizi", "Божья коровка"), [L("Kapalak", "Бабочка"), L("Ari", "Пчела"), L("Chumoli", "Муравей")], L("Xonqizining qizil ustida qora xollari bor.", "У божьей коровки чёрные точки на красном.")],
          ],
        },
        {
          id: "x-h",
          lesson: 14,
          title: L("X va H", "X и H"),
          questions: [
            [L("Qaysi so‘z H harfi bilan yoziladi?", "Какое слово пишется с буквой H?"), "havo", ["xurmo", "daraxt", "xursand"], L("Havo, hid, hayot, mehmon — h bilan yoziladi.", "Havo, hid, hayot, mehmon пишутся с h.")],
            [L("Qaysi so‘z X harfi bilan yoziladi?", "Какое слово пишется с буквой X?"), "xursand", ["hayot", "mahalla", "mehmon"], L("Xurmo, xursand, daraxt — x bilan yoziladi.", "Xurmo, xursand, daraxt пишутся с x.")],
            [L("«Qaldirg‘och bilan Qarg‘a» masalidan qanday xulosa chiqadi?", "Какой вывод из басни «Ласточка и Ворона»?"), L("Uzoq umr ko‘rish go‘zallikdan afzal", "Долгая жизнь важнее красоты"), [L("Go‘zallik hammadan muhim", "Красота важнее всего"), L("Qish yomon fasl", "Зима — плохое время года"), L("Qushlar urishqoq", "Птицы драчливые")], L("«Qissadan hissa shuki, uzoq umr ko‘rish go‘zallikdan afzaldir.»", "«Мораль такова: долгая жизнь лучше красоты».")],
          ],
        },
        {
          id: "j",
          lesson: 15,
          title: L("J tovush va harfi", "Звук и буква J"),
          questions: [
            [L("J harfi nechta tovushni ifodalaydi?", "Сколько звуков обозначает буква J?"), L("2 ta", "2"), [L("1 ta", "1"), L("3 ta", "3"), L("4 ta", "4")], L("J ikki xil talaffuz qilinadi: jasur va jurnal.", "J произносится двумя способами: jasur и jurnal.")],
            [L("Bo‘yni eng uzun hayvon qaysi? (J harfi bilan)", "У какого животного самая длинная шея? (на букву J)"), L("Jirafa", "Жираф"), [L("Jo‘ja", "Цыплёнок"), L("Jayron", "Джейран"), L("Jo‘xori", "Джугара")], L("Jirafaning bo‘yni eng uzun.", "У жирафа самая длинная шея.")],
            [L("Tovuqning bolasi qanday ataladi?", "Как называют детёныша курицы?"), L("Jo‘ja", "Цыплёнок (jo‘ja)"), [L("Qo‘zi", "Ягнёнок"), L("Toychoq", "Жеребёнок"), L("Kuchukcha", "Щенок")], L("Tovuq bolasi — jo‘ja.", "Детёныш курицы — цыплёнок (jo‘ja).")],
          ],
        },
        {
          id: "q-g",
          lesson: 16,
          title: L("Q va G‘", "Q и G‘"),
          questions: [
            [L("Qaysi so‘z q harfi bilan boshlanadi?", "Какое слово начинается с буквы q?"), "qalam", ["kalit", "g‘oz", "gul"], L("Q-a-l-a-m: birinchi harf — q.", "Q-a-l-a-m (карандаш): первая буква — q.")],
            [L("Qaysi so‘z g‘ harfi bilan boshlanadi?", "Какое слово начинается с буквы g‘?"), "g‘oz", ["gul", "qor", "kitob"], L("G‘-o-z: birinchi harf — g‘.", "G‘-o-z (гусь): первая буква — g‘.")],
            [L("«qo‘l» va «ko‘l» so‘zlari qaysi harflari bilan farq qiladi?", "Какими буквами отличаются «qo‘l» (рука) и «ko‘l» (озеро)?"), L("q va k", "q и k"), [L("o‘ va o", "o‘ и o"), L("l va r", "l и r"), L("Farq qilmaydi", "Ничем")], L("Bitta undosh o‘zgarsa, so‘z ma’nosi o‘zgaradi.", "Если изменить один согласный, меняется смысл слова.")],
            [L("«tog‘» so‘zining oxirgi harfi qaysi?", "Какая последняя буква в слове «tog‘» (гора)?"), "g‘", ["g", "q", "k"], L("To-g‘: so‘z g‘ bilan tugaydi.", "To-g‘: слово оканчивается на g‘.")],
          ],
        },
        {
          id: "ng-sh-ch",
          lesson: 17,
          title: L("ng, sh, ch harf birikmasi", "Буквосочетания ng, sh, ch"),
          questions: [
            [L("ng harf birikmasi so‘zning qayerida kelmaydi?", "Где в слове НЕ бывает буквосочетания ng?"), L("So‘z boshida", "В начале слова"), [L("So‘z oxirida", "В конце слова"), L("So‘z o‘rtasida", "В середине слова"), L("Hamma joyda keladi", "Бывает везде")], L("Qoida: ng hech qachon so‘z boshida kelmaydi (tong, dengiz).", "Правило: ng никогда не стоит в начале слова (tong, dengiz).")],
            [L("c harfi qaysi harf bilan birga ch hosil qiladi?", "С какой буквой c образует ch?"), "h", ["s", "g", "n"], "c + h = ch."],
            [L("sh harf birikmasi qaysi harflardan hosil bo‘ladi?", "Из каких букв состоит sh?"), "s + h", ["c + h", "n + g", "s + g"], "s + h = sh."],
            [L("Qaysi so‘zda ng bitta tovushni bildiradi?", "В каком слове ng обозначает один звук?"), "singil", ["senga", "tomonga", "mangal"], L("si-ngil: ng bir bo‘g‘inda. Sen-ga — n va g alohida.", "si-ngil: ng в одном слоге. В sen-ga n и g — отдельно.")],
          ],
        },
        {
          id: "tutuq",
          lesson: 18,
          title: L("Tutuq belgisi", "Апостроф (тутук белгиси)"),
          questions: [
            [L("Tutuq belgisi unlidan keyin kelsa, unli qanday talaffuz qilinadi?", "Как произносится гласная, если после неё стоит апостроф?"), L("Cho‘ziqroq", "Протяжнее"), [L("Qisqaroq", "Короче"), L("Umuman aytilmaydi", "Совсем не произносится"), L("Baland ovozda", "Громче")], L("Masalan: ma’no, a’lo, she’r.", "Например: ma’no, a’lo, she’r.")],
            [L("Tutuq belgisi undoshdan keyin kelsa nima bo‘ladi?", "Что происходит, если апостроф стоит после согласной?"), L("Unli undoshdan ajratib aytiladi", "Гласная произносится отдельно от согласной"), [L("Undosh tushib qoladi", "Согласная выпадает"), L("So‘z cho‘ziladi", "Слово растягивается"), L("Hech narsa o‘zgarmaydi", "Ничего не меняется")], L("Masalan: san’at, qal’a, sur’at.", "Например: san’at, qal’a, sur’at.")],
            [L("Qaysi so‘z to‘g‘ri yozilgan?", "Какое слово написано правильно?"), "ma’no", ["mano", "ma’n’o", "manno"], L("«Ma’no» tutuq belgisi bilan yoziladi.", "«Ma’no» (смысл) пишется с апострофом.")],
            [L("«tatil» so‘zining to‘g‘ri yozilishi qaysi?", "Как правильно пишется «tatil» (каникулы)?"), "ta’til", ["tat’il", "t’atil", "tattil"], L("Tutuq belgisi a dan keyin qo‘yiladi: ta’til.", "Апостроф ставится после a: ta’til.")],
            [L("Maqolni to‘ldiring: «Tilga e’tibor — ... e’tibor.»", "Дополните пословицу: «Внимание к языку — внимание к …»."), L("elga", "народу (elga)"), [L("yerga", "земле"), L("uyga", "дому"), L("bolaga", "ребёнку")], L("«Tilga e’tibor — elga e’tibor.»", "«Внимание к языку — внимание к народу».")],
          ],
        },
        {
          id: "aytilish-yozilish",
          lesson: 19,
          title: L("Aytilishi va yozilishi farqlanuvchi undoshlar", "Согласные, которые пишутся не так, как слышатся"),
          questions: [
            [L("«maktap» deb eshitiladigan so‘z qanday yoziladi?", "Как пишется слово, которое слышится как «maktap»?"), "maktab", ["maktap", "maktob", "mahtab"], L("Tekshirish: maktab-i. So‘z oxiriga unli qo‘shib tekshiramiz.", "Проверка: maktab-i. Добавляем гласную в конец слова.")],
            [L("Qaysi so‘z to‘g‘ri yozilgan?", "Какое слово написано правильно?"), "kitob", ["kitop", "kitab", "kitopp"], L("Kitob-i — b eshitiladi, demak kitob.", "Kitob-i — слышится b, значит kitob.")],
            [L("Qaysi so‘z to‘g‘ri yozilgan?", "Какое слово написано правильно?"), "barg", ["bark", "barq", "barkh"], L("Barg-i — g eshitiladi.", "Barg-i — слышится g.")],
            [L("Qaysi so‘z to‘g‘ri yozilgan?", "Какое слово написано правильно?"), "tarvuz", ["tarvus", "tarbuz", "tarvos"], L("Tarvuz-i — z eshitiladi.", "Tarvuz-i — слышится z.")],
            [L("So‘z oxiridagi harfni qanday tekshiramiz?", "Как проверить последнюю букву слова?"), L("Oxiriga unli qo‘shib aytamiz", "Добавляем в конец гласную"), [L("Baland ovozda aytamiz", "Говорим громко"), L("Teskari o‘qiymiz", "Читаем наоборот"), L("Harflarni sanaymiz", "Считаем буквы")], L("Masalan: farzant? → farzandi → farzand.", "Например: farzant? → farzandi → farzand.")],
            [L("«javop» so‘zidagi xatoni to‘g‘rilang.", "Исправьте ошибку в слове «javop»."), "javob", ["javop", "jovob", "javab"], L("Javob-i — b.", "Javob-i — b.")],
          ],
        },
        { id: "undoshlar-takror", lesson: 20, review: true, title: L("Takrorlash: undosh tovushlar", "Повторение: согласные звуки") },
      ],
    },
    {
      id: "bogin",
      title: L("Bo‘g‘in", "Слог"),
      topics: [
        {
          id: "bogin-nima",
          lesson: 21,
          title: L("Bo‘g‘in nima?", "Что такое слог?"),
          questions: [
            [L("So‘zda nechta unli bo‘lsa, u nechta bo‘g‘inga ajraladi?", "Сколько слогов в слове, если в нём столько-то гласных?"), L("Shuncha bo‘g‘inga", "Столько же слогов"), [L("Bitta bo‘g‘inga", "Один слог"), L("Ikki baravar ko‘p", "Вдвое больше"), L("Undoshlar soniga", "По числу согласных")], L("Qoida: nechta unli bo‘lsa, shuncha bo‘g‘in.", "Правило: сколько гласных — столько слогов.")],
            [L("«maktab» so‘zi bo‘g‘inlarga qanday ajratiladi?", "Как разделить на слоги слово «maktab»?"), "mak-tab", ["ma-ktab", "makt-ab", "m-aktab"], L("Darslik namunasi: mak-tab.", "Пример из учебника: mak-tab.")],
            [L("«kitobimiz» so‘zida nechta bo‘g‘in bor?", "Сколько слогов в слове «kitobimiz»?"), L("4 ta", "4"), [L("3 ta", "3"), L("2 ta", "2"), L("5 ta", "5")], L("ki-to-bi-miz — 4 bo‘g‘in.", "ki-to-bi-miz — 4 слога.")],
            [L("Qaysi hayvonning nomi bitta bo‘g‘indan iborat?", "Название какого животного состоит из одного слога?"), L("fil", "fil (слон)"), [L("qurbaqa", "qurbaqa (лягушка)"), L("quyon", "quyon (заяц)"), L("tulki", "tulki (лиса)")], L("Fil — bir bo‘g‘in, qur-ba-qa — uch bo‘g‘in.", "Fil — один слог, qur-ba-qa — три слога.")],
          ],
        },
        {
          id: "bogin-ajratish",
          lesson: 22,
          title: L("Bo‘g‘inga ajratish", "Деление на слоги"),
          questions: [
            [L("Unli tovush bilan tugagan bo‘g‘in qanday ataladi?", "Как называется слог, оканчивающийся на гласную?"), L("Ochiq bo‘g‘in", "Открытый слог"), [L("Yopiq bo‘g‘in", "Закрытый слог"), L("Qisqa bo‘g‘in", "Короткий слог"), L("Uzun bo‘g‘in", "Длинный слог")], L("Masalan: ta-la-ba.", "Например: ta-la-ba.")],
            [L("Undosh tovush bilan tugagan bo‘g‘in qanday ataladi?", "Как называется слог, оканчивающийся на согласную?"), L("Yopiq bo‘g‘in", "Закрытый слог"), [L("Ochiq bo‘g‘in", "Открытый слог"), L("Bosh bo‘g‘in", "Начальный слог"), L("Oxirgi bo‘g‘in", "Последний слог")], L("Masalan: meh-nat-se-var.", "Например: meh-nat-se-var.")],
            [L("Qaysi so‘z uch bo‘g‘inli?", "Какое слово состоит из трёх слогов?"), "piyola", ["ovqat", "pichoq", "non"], L("pi-yo-la — 3 bo‘g‘in.", "pi-yo-la — 3 слога.")],
            [L("«farishta» so‘zi bo‘g‘inga to‘g‘ri ajratilgan javobni toping.", "Найдите правильное деление на слоги слова «farishta»."), "fa-rish-ta", ["fa-ri-shta", "far-ish-ta", "fa-ris-hta"], L("sh harf birikmasi ajratilmaydi.", "Буквосочетание sh не разделяется.")],
            [L("Qaysi so‘z to‘rt bo‘g‘inli?", "Какое слово состоит из четырёх слогов?"), "ko‘kalamzor", ["daftar", "ona", "kitob"], L("ko‘-ka-lam-zor — 4 bo‘g‘in.", "ko‘-ka-lam-zor — 4 слога.")],
          ],
        },
        {
          id: "bogin-kochirish",
          lesson: 23,
          title: L("Bo‘g‘in ko‘chirish", "Перенос слов по слогам"),
          questions: [
            [L("Bo‘g‘in ko‘chirilganda satr oxiriga nima qo‘yiladi?", "Что ставится в конце строки при переносе слога?"), L("Chiziqcha", "Дефис (чёрточка)"), [L("Nuqta", "Точка"), L("Vergul", "Запятая"), L("So‘roq belgisi", "Вопросительный знак")], L("Bo‘g‘in satr oxiriga chiziqcha qo‘yib ko‘chiriladi.", "При переносе в конце строки ставят чёрточку.")],
            [L("Bo‘g‘in ko‘chirishda nima satrda yolg‘iz qoldirilmaydi?", "Что нельзя оставлять одно на строке при переносе?"), L("Bitta unli harf", "Одну гласную букву"), [L("Ikki bo‘g‘in", "Два слога"), L("Undosh harf", "Согласную букву"), L("Butun so‘z", "Целое слово")], L("Masalan: «o-na» deb ko‘chirilmaydi.", "Например, нельзя переносить «o-na».")],
            [L("«dengiz» so‘zi qanday ko‘chiriladi?", "Как перенести слово «dengiz» (море)?"), "de-ngiz", ["den-giz", "deng-iz", "d-engiz"], L("ng harf birikmasi ajratilmaydi.", "Буквосочетание ng не разделяется.")],
          ],
        },
        {
          id: "bogin-kochirish-2",
          lesson: 24,
          title: L("Bo‘g‘in ko‘chirish II", "Перенос слов II"),
          questions: [
            [L("«katta» so‘zi qanday ko‘chiriladi?", "Как перенести слово «katta» (большой)?"), "kat-ta", ["katt-a", "ka-tta", "k-atta"], L("Bir xil undoshlar ajratib yoziladi.", "Двойные согласные разделяются при переносе.")],
            [L("«san’at» so‘zi qanday ko‘chiriladi?", "Как перенести слово «san’at» (искусство)?"), "san’-at", ["sa-n’at", "san-’at", "s-an’at"], L("Tutuq belgisi birinchi bo‘g‘inda qoladi.", "Апостроф остаётся в первом слоге.")],
            [L("«kitob» so‘zi qanday ko‘chiriladi?", "Как перенести слово «kitob» (книга)?"), "ki-tob", ["kit-ob", "k-itob", "kito-b"], L("Bo‘g‘inlar: ki-tob.", "Слоги: ki-tob.")],
            [L("«ona» so‘zini satrdan satrga ko‘chirish mumkinmi?", "Можно ли перенести слово «ona» с одной строки на другую?"), L("Yo‘q, ko‘chirilmaydi", "Нет, нельзя"), [L("Ha: o-na", "Да: o-na"), L("Ha: on-a", "Да: on-a"), L("Ha: ona-", "Да: ona-")], L("Bitta unli satrda yolg‘iz qolmaydi, shuning uchun «ona» ko‘chirilmaydi.", "Одна гласная не остаётся на строке, поэтому «ona» не переносят.")],
          ],
        },
        { id: "bogin-takror", lesson: 25, review: true, title: L("Takrorlash: bo‘g‘in", "Повторение: слог") },
      ],
    },
    {
      id: "soz-gap",
      title: L("So‘z va gap", "Слово и предложение"),
      topics: [
        {
          id: "soz-manosi",
          lesson: 26,
          title: L("So‘z ma’nosi", "Значение слова"),
          questions: [
            [L("So‘zlar nimalarni ifodalaydi?", "Что обозначают слова?"), L("Shaxs, narsa, harakat, belgi, miqdor", "Людей, предметы, действия, признаки, количество"), [L("Faqat ranglarni", "Только цвета"), L("Faqat tovushlarni", "Только звуки"), L("Faqat raqamlarni", "Только числа")], L("So‘zlar shaxs, narsa, harakat, belgi, sanoq va miqdorni ifodalaydi.", "Слова обозначают людей, предметы, действия, признаки, счёт и количество.")],
            [L("Qaysi so‘z harakatni bildiradi?", "Какое слово обозначает действие?"), L("yugurdi", "yugurdi (побежал)"), [L("olma", "olma (яблоко)"), L("qizil", "qizil (красный)"), L("besh", "besh (пять)")], L("Yugurdi — nima qildi? Harakat.", "Yugurdi — что сделал? Действие.")],
            [L("Qaysi so‘z belgini bildiradi?", "Какое слово обозначает признак?"), L("shirin", "shirin (сладкий)"), [L("bola", "bola (ребёнок)"), L("o‘qidi", "o‘qidi (прочитал)"), L("uch", "uch (три)")], L("Shirin — qanday? Belgi.", "Shirin — какой? Признак.")],
          ],
        },
        {
          id: "gap-nima",
          lesson: 27,
          title: L("Gap nima?", "Что такое предложение?"),
          questions: [
            [L("Gap nimani bildiradi?", "Что выражает предложение?"), L("Tugallangan fikrni", "Законченную мысль"), [L("Bitta tovushni", "Один звук"), L("Harflar ro‘yxatini", "Список букв"), L("Raqamni", "Число")], L("Qoida: gap tugallangan fikrni bildiradi.", "Правило: предложение выражает законченную мысль.")],
            [L("Qaysi biri gap?", "Что из этого — предложение?"), "Qushlar — bizning do‘stimiz.", ["Do‘stimiz, qushlar, bizning.", "Mening do‘stim.", "Bo‘ldi, paydo, osmonda."], L("Gap tugallangan fikrni bildiradi.", "Предложение выражает законченную мысль («Птицы — наши друзья»).")],
            [L("Gap nimalardan tuziladi?", "Из чего состоит предложение?"), L("So‘zlardan", "Из слов"), [L("Matnlardan", "Из текстов"), L("Raqamlardan", "Из цифр"), L("Rasmlardan", "Из картинок")], L("Gap so‘zlardan, matn esa gaplardan tuziladi.", "Предложение состоит из слов, а текст — из предложений.")],
          ],
        },
        {
          id: "gap-tuzilishi",
          lesson: 28,
          title: L("Gap qanday tuziladi?", "Как строится предложение?"),
          questions: [
            [L("Gapdagi birinchi so‘z qanday harf bilan yoziladi?", "С какой буквы пишется первое слово предложения?"), L("Bosh harf bilan", "С заглавной"), [L("Kichik harf bilan", "Со строчной"), L("Raqam bilan", "С цифры"), L("Tutuq belgisi bilan", "С апострофа")], L("Gapning birinchi so‘zi bosh harf bilan yoziladi.", "Первое слово предложения пишется с заглавной буквы.")],
            [L("So‘zlardan gap tuzing: «maktabga, bordi, Ali».", "Составьте предложение из слов: «maktabga, bordi, Ali»."), "Ali maktabga bordi.", ["Bordi maktabga Ali.", "Maktabga Ali bordi bordi.", "ali maktabga bordi"], L("Gap bosh harf bilan boshlanib, nuqta bilan tugaydi: «Ali maktabga bordi.»", "Предложение начинается с заглавной и заканчивается точкой: «Ali maktabga bordi.» (Али пошёл в школу.)")],
            [L("Gapdagi so‘zlar qanday yoziladi?", "Как пишутся слова в предложении?"), L("Alohida-alohida", "Раздельно"), [L("Qo‘shib", "Слитно"), L("Teskari", "Задом наперёд"), L("Faqat bosh harf bilan", "Только заглавными")], L("Gapdagi so‘zlar bir-biridan ajratib yoziladi.", "Слова в предложении пишутся раздельно.")],
          ],
        },
        {
          id: "tinish-belgilari",
          lesson: 29,
          title: L("Gap oxiriga qo‘yiladigan tinish belgilari", "Знаки препинания в конце предложения"),
          questions: [
            [L("Xabar mazmunidagi gap oxiriga qaysi belgi qo‘yiladi?", "Какой знак ставят в конце повествовательного предложения?"), L("Nuqta (.)", "Точку (.)"), [L("So‘roq belgisi (?)", "Вопросительный знак (?)"), L("Undov belgisi (!)", "Восклицательный знак (!)"), L("Vergul (,)", "Запятую (,)")], L("Darak gaplar oxiriga nuqta qo‘yiladi.", "В конце повествовательного предложения ставят точку.")],
            [L("«Tong otdimi» gapi oxiriga qaysi belgi qo‘yiladi?", "Какой знак нужен в конце «Tong otdimi» (Рассвело ли)?"), L("So‘roq belgisi (?)", "Вопросительный знак (?)"), [L("Nuqta (.)", "Точка (.)"), L("Undov belgisi (!)", "Восклицательный знак (!)"), L("Chiziqcha (-)", "Чёрточка (-)")], L("So‘roq gap oxiriga so‘roq belgisi qo‘yiladi.", "В конце вопросительного предложения ставят вопросительный знак.")],
            [L("His-hayajon bildirgan gap oxiriga qaysi belgi qo‘yiladi?", "Какой знак ставят в конце предложения, выражающего чувства?"), L("Undov belgisi (!)", "Восклицательный знак (!)"), [L("Nuqta (.)", "Точка (.)"), L("So‘roq belgisi (?)", "Вопросительный знак (?)"), L("Vergul (,)", "Запятая (,)")], L("Masalan: Tong otdi!", "Например: Tong otdi! (Рассвело!)")],
          ],
        },
        {
          id: "nuqta-soroq-undov",
          lesson: 30,
          title: L("Nuqta, so‘roq va undov belgilari", "Точка, вопросительный и восклицательный знаки"),
          questions: [
            [L("«Sen qachon kelding» gapi oxiriga qaysi belgi qo‘yiladi?", "Какой знак нужен в конце «Sen qachon kelding» (Когда ты пришёл)?"), "?", [".", "!", ","], L("Bu so‘roq gap.", "Это вопросительное предложение.")],
            [L("«Qanday go‘zal kun» gapi oxiriga qaysi belgi qo‘yiladi?", "Какой знак нужен в конце «Qanday go‘zal kun» (Какой прекрасный день)?"), "!", [".", "?", ","], L("Gap his-hayajonni bildiradi.", "Предложение выражает восхищение.")],
            [L("«Men maktabga boraman» gapi oxiriga qaysi belgi qo‘yiladi?", "Какой знак нужен в конце «Men maktabga boraman» (Я иду в школу)?"), ".", ["?", "!", ","], L("Bu xabar mazmunidagi gap.", "Это повествовательное предложение.")],
          ],
        },
        {
          id: "matn-tuzish",
          lesson: 31,
          title: L("Matn tuzish", "Составление текста"),
          questions: [
            [L("Matn tuzishda gaplar qanday bo‘lishi kerak?", "Какими должны быть предложения в тексте?"), L("Mazmunan bog‘langan", "Связанными по смыслу"), [L("Har xil mavzuda", "На разные темы"), L("Faqat bitta so‘zdan", "Из одного слова"), L("Teskari tartibda", "В обратном порядке")], L("Matndagi gaplar mazmunan bog‘langan bo‘ladi.", "Предложения в тексте связаны по смыслу.")],
            [L("Matnning nomi nima deyiladi?", "Как называется название текста?"), L("Sarlavha", "Заголовок"), [L("Xulosa", "Вывод"), L("Bo‘g‘in", "Слог"), L("Tinish belgisi", "Знак препинания")], L("Matnning nomi — sarlavha.", "Название текста — заголовок.")],
            [L("Matndagi gaplar qanday tartibda joylashadi?", "В каком порядке идут предложения в тексте?"), L("Voqea ketma-ketligida", "По порядку событий"), [L("Alifbo tartibida", "По алфавиту"), L("Qisqasidan uzuniga", "От короткого к длинному"), L("Tasodifiy", "Как попало")], L("Voqealar qanday bo‘lgan bo‘lsa, shunday tartibda yoziladi.", "События описываются в том порядке, в каком они происходили.")],
            [L("Maqolni to‘ldiring: «Kasbning ... yo‘q.»", "Дополните пословицу: «Нет … профессий»."), L("yomoni", "плохих"), [L("kattasi", "больших"), L("eskisi", "старых"), L("puli", "денежных")], L("«Kasbning yomoni yo‘q.»", "«Плохих профессий не бывает».")],
          ],
        },
      ],
    },
  ],
};
