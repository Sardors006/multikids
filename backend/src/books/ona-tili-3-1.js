// Ona tili, 3-sinf, I qism (M. E. Toirova, «Novda Edutainment», 2023), darslar 1–16.
// Savol: [savol, to‘g‘ri javob, [2 ta noto‘g‘ri], izoh?].
import { L } from "./l.js";

const t = (id, lesson, uz, ru, questions) => ({ id, lesson, title: L(uz, ru), questions });

export default {
  id: "ona-tili-3-1",
  title: L("Ona tili", "Родной язык"),
  part: L("1-qism", "Часть 1"),
  grade: 3,
  subject: "native-language",
  authors: "M. E. Toirova",
  sections: [
    {
      id: "nutq-matn",
      title: L("Nutq va matn", "Речь и текст"),
      topics: [
        t("nutq", 1, "Nutq", "Речь", [
          ["Nutq nima?", "So‘zlar orqali ifodalangan fikr", ["Faqat qo‘l harakati", "Kitobning nomi"]],
          ["Nutq nimalardan tuziladi?", "Gaplardan", ["Rasmlardan", "Raqamlardan"], "Nutq gaplardan, gap esa so‘zlardan tuziladi."],
          ["Gap nimalardan tuziladi?", "So‘zlardan", ["Matnlardan", "Boblardan"]],
          ["Aytib, gapirib bildirilgan nutq qanday nutq?", "Og‘zaki nutq", ["Yozma nutq", "Ichki nutq"]],
          ["Xat yozish qaysi nutqqa misol?", "Yozma nutq", ["Og‘zaki nutq", "Ichki nutq"]],
          ["Qaysi so‘z xushmuomala nutqqa mos?", "Marhamat", ["Qoch", "Jim bo‘l"]],
        ]),
        t("matn", 2, "Matn", "Текст", [
          ["Matn nima?", "Mazmunan bog‘langan gaplar", ["Bitta so‘z", "Alifbodagi harflar"]],
          ["Matnning nomi nima deyiladi?", "Sarlavha", ["Bo‘g‘in", "Kesim"]],
          ["Sarlavha nimaga mos bo‘lishi kerak?", "Matn mazmuniga", ["Sahifa raqamiga", "Harflar soniga"]],
          ["Matnning qismlari qaysi tartibda keladi?", "Boshlanish, asosiy qism, xulosa", ["Xulosa, asosiy qism, boshlanish", "Asosiy qism, xulosa, boshlanish"]],
          ["Matn va gapning farqi nimada?", "Matn bir necha bog‘langan gapdan iborat", ["Matn bitta gapdan qisqa", "Farqi yo‘q"]],
          ["Matnning yangi qismi qayerdan yoziladi?", "Xat boshidan", ["Satr oxiridan", "Oldingi gap ustidan"]],
        ]),
      ],
    },
    {
      id: "tovush-harf",
      title: L("Tovushlar va harflar", "Звуки и буквы"),
      topics: [
        t("tovush-harf", 3, "Tovushlar va harflar", "Звуки и буквы", [
          ["Tovushni nima qilamiz?", "Aytamiz va eshitamiz", ["Yozamiz va ko‘ramiz", "Faqat o‘qiymiz"]],
          ["Harfni nima qilamiz?", "Yozamiz va ko‘ramiz", ["Faqat eshitamiz", "Hidlaymiz"]],
          ["«gilam» so‘zida nechta tovush bor?", "5", ["4", "6"], "g-i-l-a-m — 5 ta tovush, 5 ta harf."],
          ["«choy» so‘zida nechta tovush bor?", "3", ["4", "2"], "ch-o-y — 3 ta tovush. «ch» — bitta tovush."],
          ["Tartib bilan joylashgan harflar nima deb ataladi?", "Alifbo", ["Lug‘at", "Matn"]],
          ["Alifbo tartibida qaysi so‘z birinchi keladi?", "anor", ["bola", "daftar"]],
        ]),
        t("unli", 4, "Unli tovushlar va harflar", "Гласные звуки и буквы", [
          ["Unli tovushlar qatorini toping.", "a, i, o‘", ["b, d, g", "a, m, n"]],
          ["Unli tovush aytilganda havo og‘izdan qanday o‘tadi?", "To‘siqsiz, erkin", ["To‘siqqa uchrab", "Umuman o‘tmaydi"]],
          ["O‘zbek tilida nechta unli tovush bor?", "6", ["5", "10"], "a, o, i, e, u, o‘."],
          ["So‘zda bo‘g‘in hosil qiladigan tovush qaysi?", "Unli tovush", ["Undosh tovush", "Jarangsiz tovush"]],
          ["«bahor» so‘zida nechta unli bor?", "2", ["3", "1"]],
          ["«gul» so‘zidagi unlini «o‘» ga almashtirsak, qaysi so‘z chiqadi?", "go‘l", ["gil", "gal"]],
        ]),
        t("undosh", 5, "Undosh tovushlar va harflar", "Согласные звуки и буквы", [
          ["Undosh tovushlar qatorini toping.", "m, t, sh", ["a, o, u", "i, e, b"]],
          ["Undosh tovush aytilganda havo oqimi nima bo‘ladi?", "Og‘izda to‘siqqa uchraydi", ["Erkin o‘tadi", "Burilib ketadi"]],
          ["Qaysi harflar birikmasi bitta tovushni bildiradi?", "sh", ["st", "rd"], "sh, ch, ng — bitta tovushni bildiradi."],
          ["«bodring» so‘zi oxirida qaysi undosh tovush bor?", "ng", ["n", "k"]],
          ["Qaysi so‘zda «ch» tovushi bor?", "chumoli", ["shamol", "sumka"]],
          ["Nutqimizda qaysi tovushlar ko‘proq uchraydi?", "Undosh tovushlar", ["Unli tovushlar", "Faqat jarangsizlar"]],
        ]),
        t("jarangli", 6, "Jarangli va jarangsiz undoshlar", "Звонкие и глухие согласные", [
          ["Jarangli undosh nimadan hosil bo‘ladi?", "Ovoz va shovqindan", ["Faqat shovqindan", "Faqat unlidan"]],
          ["Jarangsiz undosh nimadan hosil bo‘ladi?", "Shovqindan", ["Ovozdan", "Unlilardan"]],
          ["«b» undoshining jarangsiz jufti qaysi?", "p", ["t", "m"]],
          ["«z» undoshining jarangsiz jufti qaysi?", "s", ["sh", "r"]],
          ["Qaysi so‘z jarangli undosh bilan boshlanadi?", "daraxt", ["kitob", "tosh"]],
          ["Qaysi so‘z jarangsiz undosh bilan boshlanadi?", "panjara", ["bahor", "zina"]],
        ]),
        t("tushib-qolish", 7, "Talaffuzda tushib qoladigan va yonma-yon kelgan undoshlar", "Непроизносимые и рядом стоящие согласные", [
          ["Qaysi so‘z to‘g‘ri yozilgan?", "do‘st", ["do‘s", "dust"], "Aytilganda «t» tushib qolishi mumkin, lekin yoziladi."],
          ["Qaysi so‘z to‘g‘ri yozilgan?", "baland", ["balan", "balant"]],
          ["Qaysi so‘z to‘g‘ri yozilgan?", "go‘sht", ["go‘sh", "gusht"]],
          ["«daraxt» so‘zi oxirida nechta undosh yonma-yon kelgan?", "2", ["1", "3"], "x va t undoshlari."],
          ["Qaysi so‘zda bir xil undosh yonma-yon kelgan?", "katta", ["kitob", "maktab"]],
          ["So‘z oxirida tushib qoladigan undoshni qanday tekshiramiz?", "Unli bilan boshlanadigan qo‘shimcha qo‘shib", ["So‘zni tez aytib", "Harflarni sanab"], "do‘st — do‘stim: «t» aniq eshitiladi."],
        ]),
      ],
    },
    {
      id: "gap-turlari",
      title: L("Gap va uning turlari", "Предложение и его виды"),
      topics: [
        t("gap", 8, "Gap va uning turlari", "Предложение и его виды", [
          ["Gap nimani bildiradi?", "Tugallangan fikrni", ["Bitta tovushni", "Faqat narsa nomini"]],
          ["Gapning birinchi so‘zi qanday yoziladi?", "Bosh harf bilan", ["Kichik harf bilan", "Qizil rangda"]],
          ["Nuqta, so‘roq va undov belgilari nima deyiladi?", "Tinish belgilari", ["Harflar", "Bo‘g‘inlar"]],
          ["Qaysi biri gap?", "Bolalar bog‘da o‘ynashdi.", ["katta bog‘", "bolalar va gul"]],
          ["Gap oxiriga qaysi belgi qo‘yilmaydi?", ",", [".", "?"]],
          ["Qaysi gap to‘g‘ri yozilgan?", "Anvar maktabga bordi.", ["anvar maktabga bordi.", "Anvar Maktabga bordi"]],
        ]),
        t("darak", 9, "Darak gap", "Повествовательное предложение", [
          ["Darak gap nimani bildiradi?", "Xabarni", ["So‘roqni", "Buyruqni"]],
          ["Darak gap oxiriga qaysi belgi qo‘yiladi?", ".", ["?", "!"]],
          ["Darak gapni toping.", "Bugun havo iliq.", ["Bugun havo iliqmi?", "Deraza oldiga bor!"]],
          ["Darak gap oxirida ovoz qanday bo‘ladi?", "Pasayadi", ["Keskin ko‘tariladi", "O‘zgarmay cho‘ziladi"]],
          ["Qaysi gap darak gap emas?", "Kitobni och!", ["Qor yog‘di.", "Bahor keldi."]],
        ]),
        t("buyruq", 10, "Buyruq gap", "Побудительное предложение", [
          ["Buyruq gap nimani bildiradi?", "Buyruq, iltimos yoki maslahatni", ["Faqat xabarni", "So‘roqni"]],
          ["Buyruq gapni toping.", "Qo‘lingni yuv.", ["Qo‘lingni yuvdingmi?", "Sardor qo‘lini yuvdi."]],
          ["Qaysi gap iltimosni bildiradi?", "Iltimos, menga kitobni bering.", ["Men kitob o‘qidim.", "Kitob qayerda?"]],
          ["Ota-onaga qaysi gap bilan murojaat qilamiz?", "Iltimos, yordam bering.", ["Yordam ber, tez!", "Yordam berasan!"]],
          ["Qaysi gap maslahatni bildiradi?", "Ertalab badantarbiya qil.", ["U badantarbiya qildi.", "Kim badantarbiya qildi?"]],
        ]),
        t("soroq", 11, "So‘roq gap", "Вопросительное предложение", [
          ["So‘roq gap oxiriga qaysi belgi qo‘yiladi?", "?", [".", "!"]],
          ["So‘roq gapni toping.", "Sen qayerga bording?", ["Men bog‘ga bordim.", "Bog‘ga bor!"]],
          ["So‘roq bildiradigan qo‘shimchani toping.", "-mi", ["-lar", "-ni"]],
          ["Qaysi so‘z so‘roq bildiradi?", "qachon", ["bugun", "maktab"]],
          ["«Kitob o‘qi_mi?» So‘zni to‘ldiring.", "di", ["lar", "da"], "Kitob o‘qidimi?"],
        ]),
        t("soroq-must", 12, "So‘roq gaplarni mustahkamlash", "Закрепление: вопросительные предложения", [
          ["Shaxs haqida qaysi so‘roq beriladi?", "Kim?", ["Nima?", "Qachon?"]],
          ["Vaqtni bilish uchun qaysi so‘roqdan foydalanamiz?", "Qachon?", ["Qayerda?", "Kim?"]],
          ["«Javlon kecha keldi.» Bu gapga mos so‘roq qaysi?", "Javlon qachon keldi?", ["Javlon qayerda?", "Javlon kimni ko‘rdi?"]],
          ["«Qushlar daraxtda sayradi.» «Qayerda?» so‘rog‘iga javobni toping.", "daraxtda", ["qushlar", "sayradi"]],
          ["Darak gapni so‘roq gapga aylantiring: «Nilufar rasm chizdi.»", "Nilufar rasm chizdimi?", ["Nilufar, rasm chiz!", "Nilufar rasm chizdi!"]],
        ]),
        t("his-hayajon", 13, "His-hayajon gaplar", "Восклицательные предложения", [
          ["His-hayajon gap nimani bildiradi?", "Kuchli his-tuyg‘uni", ["Oddiy xabarni", "Faqat vaqtni"]],
          ["His-hayajon gapni toping.", "Qanday go‘zal gul!", ["Bu gul qizil.", "Bu qanday gul?"]],
          ["His-hayajon gap oxiriga qaysi belgi qo‘yiladi?", "!", [".", ","]],
          ["Qaysi so‘z quvonchni bildiradi?", "Ura", ["Attang", "Voy, afsus"]],
          ["«Attang» so‘zi qaysi hisni bildiradi?", "Afsusni", ["Quvonchni", "Faxrni"]],
        ]),
        t("his-belgi", 14, "His-hayajon gaplarda tinish belgilarining qo‘llanishi", "Знаки препинания в восклицательных предложениях", [
          ["Gap oxirida so‘roq va undov belgilari birga kelsa, u nimani bildiradi?", "Kuchli his bilan berilgan so‘roqni", ["Oddiy xabarni", "Sanoqni"]],
          ["Gapga mos belgini toping: «Yashasin Vatanimiz_»", "!", ["?", ","]],
          ["Qaysi gapda belgi to‘g‘ri qo‘yilgan?", "Voy, qor yog‘ibdi!", ["Voy, qor yog‘ibdi?", "Voy, qor yog‘ibdi,"]],
          ["So‘roq va undov birga kelganda qanday yoziladi?", "?!", [".!", ",?"]],
          ["Qaysi gap his-hayajon bilan so‘roqni birga bildiradi?", "Nahotki bahor kelgan bo‘lsa?!", ["Bahor keldi.", "Bahorda gul ekamiz."]],
        ]),
      ],
    },
    {
      id: "gap-bolaklari",
      title: L("Gap bo‘laklari", "Члены предложения"),
      topics: [
        t("bolaklar", 15, "Gap bo‘laklari", "Члены предложения", [
          ["Gap bo‘lagi nima?", "Biror so‘roqqa javob bo‘ladigan so‘z", ["Har bir harf", "Tinish belgisi"]],
          ["Gap bo‘laklari necha xil bo‘ladi?", "2 xil", ["4 xil", "5 xil"], "Bosh bo‘laklar va ikkinchi darajali bo‘laklar."],
          ["«Bola yugurdi.» «Kim?» so‘rog‘iga javobni toping.", "Bola", ["yugurdi", "ikkalasi ham"]],
          ["«Bola yugurdi.» «Nima qildi?» so‘rog‘iga javobni toping.", "yugurdi", ["Bola", "javob yo‘q"]],
          ["«Qizil olma pishdi.» «Qanday?» so‘rog‘iga javobni toping.", "Qizil", ["olma", "pishdi"]],
        ]),
        t("bosh-bolaklar", 16, "Gapning bosh bo‘laklari", "Главные члены предложения", [
          ["Gapning bosh bo‘laklari qaysilar?", "Ega va kesim", ["Ot va sifat", "Unli va undosh"]],
          ["Ega qaysi so‘roqlarga javob bo‘ladi?", "Kim? Nima?", ["Nima qildi?", "Qanday?"]],
          ["Kesim nimani bildiradi?", "Ega nima qilganini", ["Ega rangini", "Joy nomini"]],
          ["Eganing tagiga nechta to‘g‘ri chiziq chiziladi?", "Bitta", ["Ikkita", "Uchta"]],
          ["Kesimning tagiga nechta to‘g‘ri chiziq chiziladi?", "Ikkita", ["Bitta", "Uchta"]],
          ["«Shifokor kasallarni davolaydi.» Egani toping.", "Shifokor", ["kasallarni", "davolaydi"]],
        ]),
      ],
    },
  ],
};
