// Ona tili, 2-sinf, II qism (S. D. Kuranov, «Novda Edutainment», 2023), 7–12-mavzular.
// Har bir katta mavzu ikkiga bo‘lingan: til qoidasi va shu mavzudagi matnlar.
import { L } from "./l.js";

const t = (id, lesson, uz, ru, questions) => ({ id, lesson, title: L(uz, ru), questions });
const review = (id, uz, ru) => ({ id, review: true, title: L(`Takrorlash: ${uz}`, `Повторение: ${ru}`) });

export default {
  id: "ona-tili-2-2",
  title: L("Ona tili", "Родной язык"),
  part: L("2-qism", "Часть 2"),
  grade: 2,
  subject: "native-language",
  authors: "S. D. Kuranov",
  sections: [
    {
      id: "oila-huquq",
      title: L("Tutuq belgisi va bo‘g‘in", "Знак тутук и слоги"),
      topics: [
        t("tutuq", 7, "Tutuq belgisi", "Знак тутук (апостроф)", [
          ["Tutuq belgisi unlidan keyin kelsa, nima bo‘ladi?", "Unli cho‘zib aytiladi", ["Unli tushib qoladi", "So‘z tugaydi"], "Masalan: ma’no, e’lon."],
          ["Tutuq belgisi undoshdan keyin kelsa, nima qilamiz?", "Biroz to‘xtab aytamiz", ["Tez aytamiz", "Aytmaymiz"], "Masalan: jur’at, sur’at."],
          ["Qaysi so‘z to‘g‘ri yozilgan?", "san’at", ["sanat", "sa’nat"]],
          ["Qaysi so‘z to‘g‘ri yozilgan?", "ma’no", ["mano", "man’o"]],
          ["Zafar ...ni yaxshi chizadi. Qaysi so‘z mos?", "surat", ["sur’at", "she’r"], "Surat — rasm, sur’at — tezlik."],
          ["Malika hayvonot bog‘ida ...ni ko‘rdi. Qaysi so‘z mos?", "sher", ["she’r", "sur’at"], "Sher — hayvon, she’r — qofiyali asar."],
        ]),
        t("oilam", 7, "Mening oilam", "Моя семья", [
          ["Uyga in qurgan qushga qanday munosabatda bo‘lamiz?", "Ozor bermaymiz", ["Haydaymiz", "Inini buzamiz"]],
          ["Qaldirg‘och nimaning ramzi?", "Baxtning", ["Qishning", "Kuchning"]],
          ["«Quyosh kirmagan uyga kasallik kiradi» degan alloma kim?", "Abu Ali ibn Sino", ["Amir Temur", "Abdulla Qodiriy"]],
          ["Amir Temur qanday insonlarni hurmat qilgan?", "Halol va mardlarni", ["Yolg‘onchilarni", "Dangasalarni"]],
          ["Abdulla Qodiriy kim bo‘lgan?", "Yozuvchi", ["Uchuvchi", "Oshpaz"]],
          ["«ma’rifat» so‘zi qanday bo‘g‘inlanadi?", "ma’-ri-fat", ["m-a’rifat", "ma’r-if-at"]],
        ]),
        t("bogin", 8, "Bo‘g‘in", "Слог", [
          ["So‘zda bo‘g‘inlar sonini nima belgilaydi?", "Unli tovushlar soni", ["Undosh tovushlar soni", "Harflar rangi"]],
          ["«qonun» so‘zida nechta bo‘g‘in bor?", "2", ["1", "3"], "qo-nun."],
          ["«o‘quvchi» so‘zida nechta bo‘g‘in bor?", "3", ["2", "4"], "o‘-quv-chi."],
          ["Qaysi so‘z bir bo‘g‘inli?", "sinf", ["maktab", "ona"]],
          ["«saodat» so‘zi qanday bo‘g‘inlanadi?", "sa-o-dat", ["sao-dat", "sa-od-at"]],
          ["Har bir bo‘g‘inda qaysi tovush bo‘lishi shart?", "Unli", ["Undosh", "Jarangsiz"]],
        ]),
        t("huquq", 8, "Bolalarning jajji huquqlari", "Маленькие права детей", [
          ["Qonun nima?", "Hamma amal qiladigan tartib-qoida", ["Qiziqarli ertak", "O‘yin turi"]],
          ["Davlatimizning asosiy qonuni qaysi?", "Konstitutsiya", ["Alifbo", "Kundalik"]],
          ["Birovni haqorat qilish mumkinmi?", "Yo‘q, bu qonunga zid", ["Ha, mumkin", "Faqat maktabda mumkin"]],
          ["Maktabdagi partani sindirish — bu ...", "qoidabuzarlik", ["yaxshi ish", "o‘yin"]],
          ["Qomus deganda nima tushuniladi?", "Konstitutsiya", ["Kundalik", "She’r"]],
          ["Yo‘lni qayerdan kesib o‘tamiz?", "Piyodalar yo‘lagidan", ["Istalgan joydan", "Mashinalar orasidan"]],
        ]),
        review("oila-huquq-takror", "tutuq belgisi va bo‘g‘in", "знак тутук и слоги"),
      ],
    },
    {
      id: "tabiat-burchak",
      title: L("Bo‘g‘in ko‘chirish va qo‘sh undoshlar", "Перенос слов и двойные согласные"),
      topics: [
        t("kochirish", 9, "Bo‘g‘in ko‘chirish", "Перенос слов", [
          ["So‘z keyingi qatorga qanday ko‘chiriladi?", "Bo‘g‘inlab", ["Harflab", "Istagancha"]],
          ["«onajon» so‘zi qanday to‘g‘ri ko‘chiriladi?", "ona-jon", ["o-najon", "onaj-on"], "Bir harfni qatorda yolg‘iz qoldirib bo‘lmaydi."],
          ["«o‘quvchi» so‘zi qanday to‘g‘ri ko‘chiriladi?", "o‘quv-chi", ["o‘-quvchi", "o‘quvc-hi"]],
          ["Qaysi so‘zni ko‘chirib bo‘lmaydi?", "sinf", ["maktab", "daftar"], "Bir bo‘g‘inli so‘z bo‘linmaydi."],
          ["«gulchi» so‘zi qanday to‘g‘ri ko‘chiriladi?", "gul-chi", ["gulc-hi", "gu-lchi"], "«ch» birga ko‘chiriladi."],
          ["«ona» so‘zini ko‘chirish mumkinmi?", "Yo‘q", ["Ha, o-na", "Ha, on-a"]],
        ]),
        t("noyob-tabiat", 9, "O‘zbekistonning noyob tabiati", "Редкая природа Узбекистана", [
          ["Yurtimizdan oqib o‘tadigan daryolar qaysi?", "Amudaryo va Sirdaryo", ["Nil va Volga", "Lena va Dunay"]],
          ["O‘zbekistondagi eng yirik cho‘l qaysi?", "Qizilqum", ["Sahroyi Kabir", "Gobi"]],
          ["Buxoro bug‘usining yana bir nomi nima?", "Xongul", ["Qulon", "Kenguru"]],
          ["Kenguru qayerda yashaydi?", "Avstraliyada", ["O‘zbekistonda", "Xitoyda"]],
          ["Yurtimizda ilgari yashagan eng yirik yirtqich qaysi?", "Turon yo‘lbarsi", ["Oq ayiq", "Tulki"]],
          ["Ayrim qushlar nega issiq o‘lkalarga uchib ketadi?", "Sovuqqa chiday olmaydi", ["Zerikib qoladi", "Uchishni o‘rganadi"]],
        ]),
        t("qosh-undosh", 10, "Yonma-yon kelgan bir xil undoshlar", "Двойные согласные", [
          ["Qaysi so‘z to‘g‘ri yozilgan?", "chaqqon", ["chaqon", "chaqqonn"]],
          ["Qaysi so‘zda bir xil undosh yonma-yon kelgan?", "tilla", ["bola", "daftar"]],
          ["«arra» so‘zi qanday ko‘chiriladi?", "ar-ra", ["a-rra", "arr-a"]],
          ["Qaysi so‘z to‘g‘ri yozilgan?", "albatta", ["albata", "allbata"]],
          ["qi...at — nuqtalar o‘rniga nima qo‘yiladi?", "mm", ["m", "tt"], "qimmat."],
          ["«sayyora» so‘zi qanday ko‘chiriladi?", "say-yora", ["sa-yyora", "sayy-ora"]],
        ]),
        t("jonli-burchak", 10, "Jonli burchak", "Живой уголок", [
          ["Odam birinchi bo‘lib qaysi hayvonni qo‘lga o‘rgatgan?", "Itni", ["Mushukni", "Otni"]],
          ["Tovuq tuxumlarni necha kun bosib yotadi?", "21 kun", ["3 kun", "100 kun"]],
          ["Bug‘ dvigatelini kim yaratgan?", "Jeyms Uatt", ["Anvar Obidjon", "Karl Bents"]],
          ["«Ot kuchi» nimani bildiradi?", "Dvigatel quvvatini", ["Otning yoshini", "Yo‘l uzunligini"]],
          ["Itning qaysi qobiliyati juda kuchli?", "Hid bilish", ["Uchish", "Gapirish"]],
          ["«Kim tuzatadi?» she’rining muallifi kim?", "Anvar Obidjon", ["Tilak Jo‘ra", "Erpo‘lat Baxt"]],
        ]),
        review("tabiat-burchak-takror", "ko‘chirish va qo‘sh undoshlar", "перенос и двойные согласные"),
      ],
    },
    {
      id: "asrash",
      title: L("So‘z va uning ma’nolari", "Слово и его значения"),
      topics: [
        t("soz", 11, "So‘z haqidagi bilimlar", "Что мы знаем о слове", [
          ["So‘zlar nimadan tuziladi?", "Tovush va bo‘g‘inlardan", ["Gaplardan", "Matnlardan"]],
          ["Qaysi so‘z shaxs nomini bildiradi?", "Ibrohim", ["ruchka", "sariq"]],
          ["Qaysi so‘z narsa nomini bildiradi?", "daftar", ["yugurdi", "beshta"]],
          ["Qaysi so‘z harakatni bildiradi?", "kuldi", ["qalam", "chiroyli"]],
          ["Qaysi so‘z belgini bildiradi?", "qattiq", ["yozdi", "Madina"]],
          ["Qaysi so‘z sanoqni bildiradi?", "beshta", ["sariq", "keldi"]],
        ]),
        t("qizil-kitob", 11, "Qizil kitob. Ona tabiatni asraylik", "Красная книга. Бережём природу", [
          ["Qizil kitobga nimalar kiritiladi?", "Yo‘qolib borayotgan hayvon va o‘simliklar", ["Eng katta shaharlar", "Mashhur ertaklar"]],
          ["Noyob Nurota lolasini terish mumkinmi?", "Yo‘q, u Qizil kitobga kiritilgan", ["Ha, sovg‘a uchun", "Ha, istagancha"]],
          ["Turon yo‘lbarsi hozir bormi?", "Yo‘q, qirilib ketgan", ["Ha, juda ko‘p", "Ha, har bir o‘rmonda bor"]],
          ["Qo‘ng‘ir ayiq qishni qanday o‘tkazadi?", "Uyasida uxlab", ["Issiq o‘lkaga uchib", "Daryoda suzib"]],
          ["Yurtimizda qo‘ng‘ir ayiqlar qayerda yashaydi?", "Tog‘larda", ["Cho‘lda", "Shaharda"]],
          ["Maqolni davom ettiring: «Aytilgan so‘z — ...»", "otilgan o‘q", ["yozilgan xat", "ochilgan gul"]],
        ]),
        t("mano", 12, "So‘zning ma’nolari", "Значения слова", [
          ["So‘zlarning ma’nosini qaysi kitobdan bilamiz?", "Izohli lug‘atdan", ["Ertakdan", "Kundalikdan"]],
          ["Bir nechta ma’nosi bor so‘zlar nima deyiladi?", "Ko‘p ma’noli so‘zlar", ["Juft so‘zlar", "Qo‘shma so‘zlar"]],
          ["«Temir odam» deganda qanday odam tushuniladi?", "Kuchli, chidamli", ["Temirdan yasalgan", "Juda og‘ir"]],
          ["«Uzukning ko‘zi» nima?", "Uzukdagi tosh", ["Odamning ko‘zi", "Oyna"]],
          ["Qaysi birikmada «quloq» boshqa ma’noda?", "qozonning qulog‘i", ["bolaning qulog‘i", "quyonning qulog‘i"]],
          ["«Jahongir — sher bola.» Bu yerda «sher» nimani bildiradi?", "Botir", ["Yirtqich hayvon", "Sariq"]],
        ]),
        t("boyliklar", 12, "Tabiiy boyliklarni tejaylik", "Бережём природные богатства", [
          ["Qaysi biri tabiiy boylik?", "Neft", ["Kompyuter", "Daftar"]],
          ["Neftni nima deb ataymiz?", "Qora oltin", ["Oq oltin", "Zangori olov"]],
          ["Tish yuvayotganda suvni nima qilamiz?", "Yopib qo‘yamiz", ["Ochiq qoldiramiz", "Isitamiz"]],
          ["Yer yuzining ko‘p qismini nima egallagan?", "Suv", ["Quruqlik", "O‘rmon"]],
          ["Avtomobil yonilg‘isi nimadan olinadi?", "Neftdan", ["Suvdan", "Yog‘ochdan"]],
          ["«Isrof qilish» nimani bildiradi?", "Keragidan ko‘p sarflash", ["Tejab ishlatish", "Sovg‘a qilish"]],
        ]),
        review("asrash-takror", "so‘z va ma’no", "слово и значение"),
      ],
    },
  ],
};
