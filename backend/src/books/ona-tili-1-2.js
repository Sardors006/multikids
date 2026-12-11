// Ona tili, 1-sinf, II qism (D. Sh. Yuldasheva, «Novda Edutainment», 2023).
// Har bir dars — alohida mavzu. Savol yozuvi: [savol, to‘g‘ri javob, [noto‘g‘ri javoblar], izoh];
// matn L("o‘zbekcha", "по-русски") yoki ikkala tilda bir xil bo‘lsa oddiy satr.
// So‘roqlar (Kim? Nima? ...) o‘zbek tili grammatikasi bo‘lgani uchun ruschada ham o‘zbekcha qoldirilgan.
import { L } from "./l.js";

export default {
  id: "ona-tili-1-2",
  title: L("Ona tili", "Родной язык"),
  part: L("2-qism", "Часть 2"),
  grade: 1,
  subject: "native-language",
  authors: "D. Sh. Yuldasheva",
  sections: [
    {
      id: "kim-nima",
      title: L("Shaxs va narsa nomini bildiradigan so‘zlar", "Слова, обозначающие людей и предметы"),
      topics: [
        {
          id: "shaxs-narsa",
          lesson: 1,
          title: L("Shaxs va narsa nomini bildiradigan so‘zlar", "Слова — названия людей и предметов"),
          questions: [
            [L("Shaxs nomini bildirgan so‘zlar qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечают слова — названия людей?"), "Kim?", ["Nima?", "Qanday?", "Nechta?"], L("Qoida: shaxs nomi — Kim? so‘rog‘iga javob bo‘ladi.", "Правило: названия людей отвечают на вопрос Kim? (Кто?).")],
            [L("Narsa nomini bildirgan so‘zlar qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечают слова — названия предметов?"), "Nima?", ["Kim?", "Nima qildi?", "Nechanchi?"], L("Qoida: narsa nomi — Nima? so‘rog‘iga javob bo‘ladi.", "Правило: названия предметов отвечают на вопрос Nima? (Что?).")],
            [L("Qaysi so‘z ortiqcha: «o‘qituvchi, daftar, musiqachi, haydovchi»?", "Какое слово лишнее: «o‘qituvchi, daftar, musiqachi, haydovchi»?"), L("daftar", "daftar (тетрадь)"), [L("o‘qituvchi", "o‘qituvchi (учитель)"), L("musiqachi", "musiqachi (музыкант)"), L("haydovchi", "haydovchi (водитель)")], L("Daftar — narsa, qolganlari — shaxslar (kasblar).", "Тетрадь — предмет, остальные — люди (профессии).")],
            [L("Qaysi so‘z ortiqcha: «mushuk, it, tarvuz, toychoq»?", "Какое слово лишнее: «mushuk, it, tarvuz, toychoq»?"), L("tarvuz", "tarvuz (арбуз)"), [L("mushuk", "mushuk (кошка)"), L("it", "it (собака)"), L("toychoq", "toychoq (жеребёнок)")], L("Tarvuz — poliz ekini, qolganlari — hayvonlar.", "Арбуз — бахчевая культура, остальные — животные.")],
          ],
        },
        {
          id: "narsa-nima",
          lesson: 2,
          title: L("Narsa. Nima? Nimalar?", "Предмет. Nima? Nimalar?"),
          questions: [
            [L("«daftar» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «daftar» (тетрадь)?"), "Nima?", ["Kim?", "Kimlar?", "Nima qiladi?"], L("Daftar — narsa.", "Тетрадь — предмет.")],
            [L("«mushuk» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «mushuk» (кошка)?"), "Nima?", ["Kim?", "Kimlar?", "Qanday?"], L("Darslikda hayvon nomlari Nima? so‘rog‘iga javob bo‘ladi.", "В узбекском языке названия животных отвечают на вопрос Nima?")],
            [L("-lar qo‘shimchasi qanday ma’noni bildiradi?", "Что обозначает окончание -lar?"), L("Ko‘plik", "Множественное число"), [L("Birlik", "Единственное число"), L("Belgi", "Признак"), L("Harakat", "Действие")], L("Masalan: qalam — qalamlar.", "Например: qalam — qalamlar.")],
            [L("«bino» so‘ziga -lar qo‘shsak qanday bo‘ladi?", "Что получится, если к слову «bino» добавить -lar?"), "binolar", ["binoar", "binolarr", "binlar"], "bino + lar = binolar."],
            [L("«daraxtlar» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «daraxtlar» (деревья)?"), "Nimalar?", ["Kimlar?", "Kim?", "Nima qildi?"], L("Bir nechta narsa — Nimalar?", "Несколько предметов — Nimalar?")],
          ],
        },
        {
          id: "shaxs-kim",
          lesson: 3,
          title: L("Shaxs. Kim? Kimlar?", "Человек. Kim? Kimlar?"),
          questions: [
            [L("«o‘qituvchi» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «o‘qituvchi» (учитель)?"), "Kim?", ["Nima?", "Qanday?", "Qancha?"], L("O‘qituvchi — shaxs.", "Учитель — человек.")],
            [L("Bittadan ortiq shaxs nomini bildirgan so‘zlar qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечают слова, называющие нескольких людей?"), "Kimlar?", ["Kim?", "Nimalar?", "Nechta?"], L("Masalan: o‘quvchilar — Kimlar?", "Например: o‘quvchilar (ученики) — Kimlar?")],
            [L("«bolalar» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «bolalar» (дети)?"), "Kimlar?", ["Nimalar?", "Kim?", "Nima?"], L("Bolalar — bir nechta shaxs.", "Bolalar — несколько людей.")],
          ],
        },
        {
          id: "kim-nima-aniqlash",
          lesson: 4,
          title: L("Shaxs va narsa nomini bildiradigan so‘zlarni aniqlash", "Определяем названия людей и предметов"),
          questions: [
            [L("«shifokor» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «shifokor» (врач)?"), "Kim?", ["Nima?", "Nimalar?", "Qanday?"], L("Shifokor — shaxs.", "Врач — человек.")],
            [L("«kapalak» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «kapalak» (бабочка)?"), "Nima?", ["Kim?", "Kimlar?", "Nima qildi?"], L("Kapalak — jonivor, Nima? so‘rog‘iga javob bo‘ladi.", "Бабочка отвечает на вопрос Nima?")],
            [L("Maqolni to‘ldiring: «Sog‘ tanda — sog‘lom ...»", "Дополните пословицу: «В здоровом теле — здоровый …»."), L("aql", "дух (ум)"), [L("qo‘l", "рука"), L("tish", "зуб"), L("yurak", "сердце")], L("«Sog‘ tanda — sog‘lom aql.»", "«В здоровом теле — здоровый дух».")],
          ],
        },
        {
          id: "kim-kimlar-nima-nimalar",
          lesson: 5,
          title: L("Kim? Kimlar? Nima? Nimalar?", "Kim? Kimlar? Nima? Nimalar?"),
          questions: [
            [L("«do‘stlar» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «do‘stlar» (друзья)?"), "Kimlar?", ["Nimalar?", "Kim?", "Nima?"], L("Do‘stlar — bir nechta shaxs.", "Друзья — несколько людей.")],
            [L("«qalamlar» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «qalamlar» (карандаши)?"), "Nimalar?", ["Kimlar?", "Nima?", "Kim?"], L("Qalamlar — bir nechta narsa.", "Карандаши — несколько предметов.")],
            [L("«kitoblar» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «kitoblar» (книги)?"), "Nimalar?", ["Kimlar?", "Kim?", "Qanday?"], L("Kitoblar — bir nechta narsa.", "Книги — несколько предметов.")],
            [L("«opa» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «opa» (старшая сестра)?"), "Kim?", ["Nima?", "Kimlar?", "Nimalar?"], L("Opa — bitta shaxs.", "Сестра — один человек.")],
          ],
        },
        { id: "kim-nima-takror", lesson: 6, review: true, title: L("Takrorlash: shaxs va narsa nomlari", "Повторение: названия людей и предметов") },
      ],
    },
    {
      id: "bosh-harf",
      title: L("Bosh harf", "Заглавная буква"),
      topics: [
        {
          id: "ism-familiya",
          lesson: 7,
          title: L("Bosh harf: ism va familiya", "Заглавная буква: имя и фамилия"),
          questions: [
            [L("Kishilarning ism va familiyalari qanday harf bilan yoziladi?", "С какой буквы пишутся имена и фамилии людей?"), L("Bosh harf bilan", "С заглавной"), [L("Kichik harf bilan", "Со строчной"), L("Raqam bilan", "С цифры"), L("Tutuq belgisi bilan", "С апострофа")], L("Qoida: ism va familiyalar har doim bosh harf bilan yoziladi.", "Правило: имена и фамилии всегда пишутся с заглавной буквы.")],
            [L("Qiz bolalar familiyasi qanday qo‘shimcha bilan tugaydi?", "Какое окончание у фамилий девочек?"), "-ova, -yeva", ["-ov, -yev", "-lar", "-chi"], L("Masalan: Qodirova, Aliyeva.", "Например: Qodirova, Aliyeva.")],
            [L("O‘g‘il bolalar familiyasi qanday qo‘shimcha bilan tugaydi?", "Какое окончание у фамилий мальчиков?"), "-ov, -yev", ["-ova, -yeva", "-cha", "-ta"], L("Masalan: Qodirov, Aliyev.", "Например: Qodirov, Aliyev.")],
            [L("Qaysi familiya qiz bolaga tegishli?", "Какая фамилия принадлежит девочке?"), "Aliyeva", ["Aliyev", "Qodirov", "Karimov"], L("-yeva qo‘shimchasi qiz bolalar familiyasida bo‘ladi.", "Окончание -yeva бывает у фамилий девочек.")],
          ],
        },
        {
          id: "ismlar",
          lesson: 8,
          title: L("Ismni bildiradigan so‘zlar", "Слова, обозначающие имена"),
          questions: [
            [L("Qaysi ism to‘g‘ri yozilgan?", "Какое имя написано правильно?"), "Nodira", ["nodira", "nODIRA", "nodirA"], L("Ism bosh harf bilan yoziladi.", "Имя пишется с заглавной буквы.")],
            [L("Qaysi gapda ism to‘g‘ri yozilgan?", "В каком предложении имя написано правильно?"), "Mening ukam Sardor.", ["Mening ukam sardor.", "mening ukam sardor.", "Mening ukam SarDor."], L("Ism gapning o‘rtasida ham bosh harf bilan yoziladi.", "Имя и в середине предложения пишется с заглавной.")],
            [L("Qaysi so‘z kishi ismi?", "Какое слово — имя человека?"), "Malika", ["maktab", "mushuk", "olma"], L("Malika — ism, shuning uchun bosh harf bilan yoziladi.", "Malika — имя, поэтому пишется с заглавной.")],
          ],
        },
        {
          id: "joy-nomlari-yozilishi",
          lesson: 9,
          title: L("Joy nomlari yozilishi", "Написание географических названий"),
          questions: [
            [L("Shahar, daryo, tog‘ nomlari qanday yoziladi?", "Как пишутся названия городов, рек и гор?"), L("Bosh harf bilan", "С заглавной буквы"), [L("Kichik harf bilan", "Со строчной"), L("Faqat gap boshida bosh harf bilan", "С заглавной только в начале предложения"), L("Qo‘shtirnoqsiz kichik harf bilan", "Строчными без кавычек")], L("Joy nomlari gapning qayerida bo‘lsa ham bosh harf bilan yoziladi.", "Географические названия всегда пишутся с заглавной буквы.")],
            [L("Qaysi so‘z to‘g‘ri yozilgan?", "Какое слово написано правильно?"), "Toshkent", ["toshkent", "TOSHkent", "toshKent"], L("Shahar nomi bosh harf bilan yoziladi.", "Название города пишется с заглавной.")],
            [L("Olmazor nima?", "Что такое Олмазор?"), L("Toshkent shahridagi tuman nomi", "Район Ташкента"), [L("Meva nomi", "Название фрукта"), L("Daryo nomi", "Название реки"), L("Tog‘ nomi", "Название горы")], L("Darslikda: Olmazor — Toshkent shahridagi tuman.", "В учебнике: Олмазор — район в Ташкенте.")],
          ],
        },
        {
          id: "joy-nomlari",
          lesson: 10,
          title: L("Joy nomlarini bildiradigan so‘zlar", "Слова — названия мест"),
          questions: [
            [L("O‘zbekiston nechta davlat bilan chegaradosh?", "Со сколькими государствами граничит Узбекистан?"), L("Beshta", "С пятью"), [L("Uchta", "С тремя"), L("Ikkita", "С двумя"), L("O‘nta", "С десятью")], L("Qozog‘iston, Qirg‘iziston, Tojikiston, Turkmaniston, Afg‘oniston.", "Казахстан, Кыргызстан, Таджикистан, Туркменистан, Афганистан.")],
            [L("Qaysi davlat O‘zbekiston bilan chegaradosh?", "Какая страна граничит с Узбекистаном?"), L("Qozog‘iston", "Казахстан"), [L("Yaponiya", "Япония"), L("Misr", "Египет"), L("Braziliya", "Бразилия")], L("Qo‘shnilar: Qozog‘iston, Qirg‘iziston, Tojikiston, Turkmaniston, Afg‘oniston.", "Соседи: Казахстан, Кыргызстан, Таджикистан, Туркменистан, Афганистан.")],
            [L("Okean nima?", "Что такое океан?"), L("Qit’alarni ajratib turuvchi ulkan suvli qism", "Огромное водное пространство между материками"), [L("Kichik ko‘l", "Маленькое озеро"), L("Baland tog‘", "Высокая гора"), L("Katta shahar", "Большой город")], L("Okean — Yer yuzasining ulkan suvli qismi.", "Океан — огромная водная часть поверхности Земли.")],
          ],
        },
        {
          id: "laqablar",
          lesson: 11,
          title: L("Hayvonlarga atab qo‘yilgan nomlar", "Клички животных"),
          questions: [
            [L("Laqab nima?", "Что такое кличка (laqab)?"), L("Jonivorlarga beriladigan nom", "Имя, которое дают животным"), [L("Shaharning nomi", "Название города"), L("Familiya", "Фамилия"), L("Kasb nomi", "Название профессии")], L("Laqab — jonivorlarga atab qo‘yilgan nom.", "Кличка — имя, данное животному.")],
            [L("Qaysi gapda laqab to‘g‘ri yozilgan?", "В каком предложении кличка написана правильно?"), "Mushugimning ismi Malla.", ["Mushugimning ismi malla.", "mushugimning ismi Malla.", "Mushugimning ismi MALLA."], L("Hayvon nomi (mushuk) kichik, laqabi (Malla) bosh harf bilan yoziladi.", "Слово «кошка» пишется со строчной, а кличка Malla — с заглавной.")],
            [L("Qaysi so‘z laqab?", "Какое слово — кличка?"), "Olapar", ["it", "mushuk", "sigir"], L("Olapar — itning laqabi, bosh harf bilan yoziladi.", "Olapar — кличка собаки, пишется с заглавной.")],
          ],
        },
        { id: "bosh-harf-takror", lesson: 12, review: true, title: L("Takrorlash: bosh harf", "Повторение: заглавная буква") },
      ],
    },
    {
      id: "harakat-belgi",
      title: L("Harakat va belgi bildiruvchi so‘zlar", "Слова, обозначающие действия и признаки"),
      topics: [
        {
          id: "harakat",
          lesson: 13,
          title: L("Harakatni bildirgan so‘zlar", "Слова, обозначающие действие"),
          questions: [
            [L("Harakatni bildirgan so‘zlar qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечают слова, обозначающие действие?"), "Nima qildi?", ["Kim?", "Qanday?", "Nechta?"], L("Harakat: Nima qildi? Nima qiladi? Nima qilyapti?", "Действие: Nima qildi? Nima qiladi? Nima qilyapti?")],
            [L("«yugurdi» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «yugurdi» (побежал)?"), "Nima qildi?", ["Nima?", "Qanday?", "Kim?"], L("Yugurdi — harakat.", "Yugurdi — действие.")],
            [L("Qaysi so‘z harakatni bildiradi?", "Какое слово обозначает действие?"), L("o‘ynadi", "o‘ynadi (играл)"), [L("bola", "bola (ребёнок)"), L("katta", "katta (большой)"), L("to‘p", "to‘p (мяч)")], L("O‘ynadi — Nima qildi?", "O‘ynadi — Nima qildi?")],
          ],
        },
        {
          id: "harakat-aniqlash",
          lesson: 14,
          title: L("Harakatni bildirgan so‘zlarni aniqlash", "Находим слова-действия"),
          questions: [
            [L("«Qushlar sayradi» gapida harakatni bildirgan so‘z qaysi?", "Какое слово обозначает действие в предложении «Qushlar sayradi» (Птицы пели)?"), "sayradi", ["qushlar", "ikkalasi", "hech biri"], L("Sayradi — Nima qildi?", "Sayradi — Nima qildi?")],
            [L("«yozdi» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «yozdi» (написал)?"), "Nima qildi?", ["Nima?", "Kim?", "Qanday?"], L("Yozdi — o‘tgan harakat.", "Yozdi — прошедшее действие.")],
            [L("«Ona non yopdi» gapida harakatni bildirgan so‘z qaysi?", "Какое слово обозначает действие в предложении «Ona non yopdi» (Мама испекла хлеб)?"), "yopdi", ["ona", "non", "hech biri"], L("Yopdi — Nima qildi?", "Yopdi — Nima qildi?")],
          ],
        },
        {
          id: "nima-qildi",
          lesson: 15,
          title: L("Nima qildi? Nima qiladi? Nima qilyapti?", "Nima qildi? Nima qiladi? Nima qilyapti?"),
          questions: [
            [L("«o‘qiyapti» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «o‘qiyapti» (читает сейчас)?"), "Nima qilyapti?", ["Nima qildi?", "Kim?", "Qanaqa?"], L("Hozir bo‘layotgan harakat — Nima qilyapti?", "Действие, которое происходит сейчас, — Nima qilyapti?")],
            [L("«kuylayapti» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «kuylayapti» (поёт сейчас)?"), "Nima qilyapti?", ["Nima qildi?", "Nima qiladi?", "Kim?"], L("-yapti — hozir bo‘layotgan harakat.", "-yapti — действие, происходящее сейчас.")],
            [L("«boradi» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает слово «boradi» (пойдёт)?"), "Nima qiladi?", ["Nima qildi?", "Nima qilyapti?", "Qanday?"], L("Boradi — Nima qiladi?", "Boradi — Nima qiladi?")],
          ],
        },
        {
          id: "belgi",
          lesson: 16,
          title: L("Belgini bildirgan so‘zlar", "Слова, обозначающие признак"),
          questions: [
            [L("Belgini bildirgan so‘zlar qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечают слова, обозначающие признак?"), "Qanday?", ["Kim?", "Nima qildi?", "Nechanchi?"], L("Belgi: Qanday? Qanaqa?", "Признак: Qanday? Qanaqa?")],
            [L("«shirin gilos» birikmasida belgini bildirgan so‘z qaysi?", "Какое слово обозначает признак в «shirin gilos» (сладкая черешня)?"), "shirin", ["gilos", L("ikkalasi", "оба"), L("hech biri", "ни одно")], L("Shirin — Qanday? so‘rog‘iga javob.", "Shirin отвечает на вопрос Qanday?")],
            [L("Qaysi so‘z belgini bildiradi?", "Какое слово обозначает признак?"), L("baland", "baland (высокий)"), [L("bino", "bino (здание)"), L("qurdi", "qurdi (построил)"), L("o‘quvchi", "o‘quvchi (ученик)")], L("Baland — Qanday? so‘rog‘iga javob bo‘ladi.", "Baland отвечает на вопрос Qanday?")],
            [L("«xushbo‘y gul» birikmasida belgi qaysi so‘z?", "Какое слово — признак в «xushbo‘y gul» (душистый цветок)?"), "xushbo‘y", ["gul", L("ikkalasi", "оба"), L("hech biri", "ни одно")], L("Xushbo‘y — Qanday? so‘rog‘iga javob.", "Xushbo‘y отвечает на вопрос Qanday?")],
          ],
        },
        {
          id: "qanday-qanaqa",
          lesson: 17,
          title: L("Qanday? Qanaqa?", "Qanday? Qanaqa?"),
          questions: [
            [L("«shirin» so‘zining qarama-qarshisi qaysi?", "Какой антоним у слова «shirin» (сладкий)?"), L("achchiq", "achchiq (горький)"), [L("mazali", "mazali (вкусный)"), L("totli", "totli (вкусный)"), L("qand", "qand (сахар)")], L("Darslikda: shirin — achchiq.", "В учебнике: shirin — achchiq.")],
            [L("«uzun» so‘zining qarama-qarshisi qaysi?", "Какой антоним у слова «uzun» (длинный)?"), L("qisqa", "qisqa (короткий)"), [L("baland", "baland (высокий)"), L("katta", "katta (большой)"), L("keng", "keng (широкий)")], "uzun — qisqa."],
            [L("«oq» so‘zining qarama-qarshisi qaysi?", "Какой антоним у слова «oq» (белый)?"), L("qora", "qora (чёрный)"), [L("sariq", "sariq (жёлтый)"), L("yashil", "yashil (зелёный)"), L("ko‘k", "ko‘k (синий)")], "oq — qora."],
            [L("«kun» so‘zining qarama-qarshisi qaysi?", "Какой антоним у слова «kun» (день)?"), L("tun", "tun (ночь)"), [L("oy", "oy (месяц)"), L("yil", "yil (год)"), L("tong", "tong (утро)")], "kun — tun."],
          ],
        },
        {
          id: "rang-tam-hajm",
          lesson: 18,
          title: L("Rang, ta’m, hajm va xususiyatni bildirgan so‘zlar", "Слова, обозначающие цвет, вкус, размер и свойства"),
          questions: [
            [L("Belgi bildirgan so‘zlar nimalarni ifodalaydi?", "Что выражают слова-признаки?"), L("Rang, ta’m, hajm, xususiyat", "Цвет, вкус, размер, свойство"), [L("Faqat sonni", "Только число"), L("Faqat harakatni", "Только действие"), L("Faqat ismni", "Только имя")], L("Belgi: rang-tus, ta’m-maza, hajm va xil-xususiyat.", "Признак: цвет, вкус, размер и свойство.")],
            [L("Qaysi so‘z rangni bildiradi?", "Какое слово обозначает цвет?"), L("yashil", "yashil (зелёный)"), [L("katta", "katta (большой)"), L("shirin", "shirin (сладкий)"), L("yumshoq", "yumshoq (мягкий)")], L("Yashil — rang.", "Yashil — цвет.")],
            [L("Topishmoq: «To‘ni silliq, tuki yo‘q, ichi qizil, ko‘ki yo‘q.» Bu nima?", "Загадка: «Шкурка гладкая, без ворса, внутри красный». Что это?"), L("Tarvuz", "Арбуз"), [L("Olma", "Яблоко"), L("Anor", "Гранат"), L("Pomidor", "Помидор")], L("Tarvuzning po‘sti silliq, ichi qizil.", "У арбуза гладкая корка и красная мякоть.")],
          ],
        },
        { id: "harakat-belgi-takror", lesson: 19, review: true, title: L("Takrorlash: harakat va belgi", "Повторение: действия и признаки") },
      ],
    },
    {
      id: "sanoq",
      title: L("Sanoq, miqdor va tartib", "Счёт, количество и порядок"),
      topics: [
        {
          id: "sanoq-sozlar",
          lesson: 20,
          title: L("Sanoq, miqdor va tartibni bildirgan so‘zlar", "Слова, обозначающие счёт, количество и порядок"),
          questions: [
            [L("Sanoqni bildirgan so‘zlar qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечают слова, обозначающие счёт?"), "Necha?", ["Kim?", "Qanday?", "Nima qildi?"], L("Masalan: besh (Necha?) baho.", "Например: besh (Necha?) baho.")],
            [L("Hafta necha kundan iborat?", "Сколько дней в неделе?"), L("Yetti", "Семь"), [L("Besh", "Пять"), L("O‘n", "Десять"), L("Uch", "Три")], L("Darslikda: yetti hafta kuni.", "В учебнике: семь дней недели.")],
            [L("Topishmoq: «Besh og‘ayni yosh edi, ichida bir bosh edi.» Bu nima?", "Загадка: «Было пять братьев, один из них главный». Что это?"), L("Qo‘l barmoqlari", "Пальцы руки"), [L("Oila", "Семья"), L("Yulduzlar", "Звёзды"), L("Gullar", "Цветы")], L("Besh barmoq — besh og‘ayni.", "Пять пальцев — пять братьев.")],
          ],
        },
        {
          id: "miqdor",
          lesson: 21,
          title: L("Miqdor", "Количество"),
          questions: [
            [L("Miqdorni bildirgan so‘zlar qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечают слова, обозначающие количество?"), "Nechta?", ["Kim?", "Qanaqa?", "Nima?"], L("Masalan: sakkizta (Nechta?) kitob.", "Например: sakkizta (Nechta?) kitob.")],
            [L("Miqdor bildirish uchun sanoq so‘zga qaysi qo‘shimcha qo‘shiladi?", "Какой суффикс добавляют к числу, чтобы обозначить количество?"), "-ta", ["-lar", "-chi", "-inchi"], L("to‘rt — to‘rtta, o‘n — o‘nta.", "to‘rt — to‘rtta, o‘n — o‘nta.")],
            [L("«to‘rt» so‘ziga -ta qo‘shsak qanday bo‘ladi?", "Что получится, если к «to‘rt» добавить -ta?"), "to‘rtta", ["to‘rtinchi", "to‘rtlar", "to‘rtchi"], "to‘rt + ta = to‘rtta."],
            [L("Shaxslarni sanaganda -ta o‘rniga qaysi so‘z ishlatiladi?", "Какое слово используют вместо -ta, когда считают людей?"), "nafar", ["dona", "bosh", "juft"], L("Masalan: besh nafar bola, o‘ttiz nafar o‘quvchi.", "Например: besh nafar bola, o‘ttiz nafar o‘quvchi.")],
            [L("Qaysi birikma to‘g‘ri?", "Какое сочетание правильное?"), "besh nafar bola", ["beshta bola", "besh dona bola", "besh bosh bola"], L("Shaxsga nisbatan -ta emas, nafar ishlatiladi.", "Для людей используется nafar, а не -ta.")],
            [L("«Menda uchta olma bor» gapidagi «uchta» so‘zi qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечает «uchta» в предложении «Menda uchta olma bor»?"), "Nechta?", ["Nechanchi?", "Kim?", "Qanday?"], L("Uchta — miqdor.", "Uchta — количество.")],
          ],
        },
        {
          id: "tartib",
          lesson: 22,
          title: L("Tartib", "Порядок"),
          questions: [
            [L("Tartibni bildirgan so‘zlar qaysi so‘roqqa javob bo‘ladi?", "На какой вопрос отвечают слова, обозначающие порядок?"), "Nechanchi?", ["Nechta?", "Necha?", "Qanday?"], L("Masalan: uchinchi (Nechanchi?) sinf.", "Например: uchinchi (Nechanchi?) sinf.")],
            [L("Tartib bildiruvchi so‘zlar qanday qo‘shimcha bilan yasaladi?", "С помощью какого суффикса образуются порядковые слова?"), "-inchi, -nchi", ["-ta", "-lar", "-dosh"], L("Masalan: beshinchi, uchinchi.", "Например: beshinchi, uchinchi.")],
            [L("«uch» so‘zidan tartib bildiruvchi so‘z yasang.", "Образуйте порядковое слово от «uch» (три)."), "uchinchi", ["uchta", "uchlar", "uchchi"], "uch + inchi = uchinchi."],
            [L("«Men oilada uchinchi farzandman» gapida tartibni bildiruvchi so‘z qaysi?", "Какое слово обозначает порядок в «Men oilada uchinchi farzandman»?"), "uchinchi", ["men", "oilada", "farzandman"], L("Uchinchi — Nechanchi? so‘rog‘iga javob.", "Uchinchi отвечает на вопрос Nechanchi?")],
          ],
        },
        { id: "sanoq-takror", lesson: 23, review: true, title: L("Takrorlash: sanoq, miqdor va tartib", "Повторение: счёт, количество и порядок") },
      ],
    },
  ],
};
