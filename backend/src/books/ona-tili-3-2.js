// Ona tili, 3-sinf, II qism (D. J. Baynazarova, «Novda Edutainment», 2023), mavzular 1–26.
// «Ijodkorlik soati. Loyiha ishi» va yakuniy test mavzulari — bo‘lim savollaridan takrorlash.
import { L } from "./l.js";

const t = (id, lesson, uz, ru, questions) => ({ id, lesson, title: L(uz, ru), questions });
const review = (id, uz, ru) => ({ id, review: true, title: L(uz, ru) });

export default {
  id: "ona-tili-3-2",
  title: L("Ona tili", "Родной язык"),
  part: L("2-qism", "Часть 2"),
  grade: 3,
  subject: "native-language",
  authors: "D. J. Baynazarova",
  sections: [
    {
      id: "bosh-bolaklar",
      title: L("Gapning bosh bo‘laklari", "Главные члены предложения"),
      topics: [
        t("bosh-1", 1, "Gapning bosh bo‘laklari", "Главные члены предложения", [
          ["«Qor yog‘di.» Bu gapda nechta bosh bo‘lak bor?", "2", ["1", "3"], "Qor — ega, yog‘di — kesim."],
          ["«Bobom daraxt ekdi.» Kesimni toping.", "ekdi", ["Bobom", "daraxt"]],
          ["«Asalarilar gulga qo‘ndi.» Egani toping.", "Asalarilar", ["gulga", "qo‘ndi"]],
          ["Gapning asosiy mazmunini nima bildiradi?", "Bosh bo‘laklar", ["Tinish belgilari", "Qo‘shimchalar"]],
          ["Qaysi gap faqat bosh bo‘laklardan iborat?", "Bahor keldi.", ["Iliq bahor keldi.", "Bahor yurtimizga keldi."]],
        ]),
        t("bosh-2", 2, "Gapning bosh bo‘laklari (2)", "Главные члены предложения (2)", [
          ["«Jo‘ja qo‘rqib ketdi.» Egani toping.", "Jo‘ja", ["qo‘rqib", "ketdi"]],
          ["Mos egani qo‘ying: «... sayradi.»", "Bulbul", ["Daftar", "Yashil"]],
          ["Mos kesimni qo‘ying: «O‘quvchi kitob ...»", "o‘qidi", ["qizil", "maktab"]],
          ["Kesim qaysi so‘roqqa javob bo‘ladi?", "Nima qildi?", ["Qayerda?", "Kimning?"]],
          ["«Mashina to‘xtadi.» «Mashina» qaysi bo‘lak?", "Ega", ["Kesim", "Ikkinchi darajali bo‘lak"]],
        ]),
        t("bosh-3", 3, "Gapning bosh bo‘laklari (3)", "Главные члены предложения (3)", [
          ["Qaysi qatorda ega va kesim to‘g‘ri juftlangan?", "Baliq suzdi", ["Baliq uchdi", "Tosh sayradi"]],
          ["«Shamol esdi.» «esdi» qaysi bo‘lak?", "Kesim", ["Ega", "Bo‘lak emas"]],
          ["«Kecha akam Samarqanddan keldi.» Bosh bo‘laklarni toping.", "akam, keldi", ["Kecha, keldi", "akam, Samarqanddan"]],
          ["«Onam mazali osh pishirdi.» Egani toping.", "Onam", ["mazali", "osh"]],
          ["Qaysi so‘z «Nima?» so‘rog‘iga javob beradi?", "quyosh", ["o‘qituvchi", "buvim"]],
        ]),
        t("ega", 4, "Gapda eganing qo‘llanilishi", "Употребление подлежащего", [
          ["Gapda ish-harakat kim yoki nima tomonidan bajarilishini bildiradigan bosh bo‘lak qaysi?", "Ega", ["Kesim", "Undosh"]],
          ["«Toshkent yil sayin go‘zallashmoqda.» Egani toping.", "Toshkent", ["yil sayin", "go‘zallashmoqda"]],
          ["Ega qaysi so‘roqqa javob bo‘lmaydi?", "Nima qildi?", ["Kim?", "Nima?"]],
          ["«Hovlida bolalar o‘ynashyapti.» Egani toping.", "bolalar", ["Hovlida", "o‘ynashyapti"]],
          ["Mos egani tanlang: «... bemorni ko‘rdi.»", "Shifokor", ["Kasalxona", "Oppoq"]],
        ]),
        t("kesim", 5, "Gapda kesimning qo‘llanilishi", "Употребление сказуемого", [
          ["Kesim gapda ko‘pincha qayerda keladi?", "Gap oxirida", ["Gap boshida", "Sarlavhada"]],
          ["«Singlim qo‘shiq kuyladi.» Kesimni toping.", "kuyladi", ["Singlim", "qo‘shiq"]],
          ["Mos kesimni qo‘ying: «Dehqon paxta ...»", "terdi", ["uchdi", "sayradi"]],
          ["«Turnalar janubga uchib ketdi.» Kesimni toping.", "uchib ketdi", ["Turnalar", "janubga"]],
          ["Kesim bo‘lmasa, gapda nima yetishmaydi?", "Fikr tugallanmaydi", ["Bosh harf yo‘qoladi", "Hech narsa"]],
        ]),
        review("loyiha-6", "Ijodkorlik soati. Loyiha ishi", "Творческий час. Проект"),
      ],
    },
    {
      id: "ikkinchi-darajali",
      title: L("Gapning ikkinchi darajali bo‘laklari", "Второстепенные члены предложения"),
      topics: [
        t("ikkinchi-7", 7, "Gapning ikkinchi darajali bo‘laklari", "Второстепенные члены предложения", [
          ["Ikkinchi darajali bo‘laklar nima qiladi?", "Bosh bo‘laklarning ma’nosini to‘ldiradi", ["Gapni tugatadi", "Egani almashtiradi"]],
          ["Ikkinchi darajali bo‘lak tagiga qanday chiziq chiziladi?", "To‘lqinli chiziq", ["Bitta to‘g‘ri chiziq", "Ikkita to‘g‘ri chiziq"]],
          ["«Oq kaptar uchdi.» Ikkinchi darajali bo‘lakni toping.", "Oq", ["kaptar", "uchdi"]],
          ["«Lola kutubxonaga bordi.» Ikkinchi darajali bo‘lakni toping.", "kutubxonaga", ["Lola", "bordi"]],
          ["Qaysi gapda ikkinchi darajali bo‘lak yo‘q?", "Yomg‘ir yog‘di.", ["Kuchli yomg‘ir yog‘di.", "Yomg‘ir kechqurun yog‘di."]],
        ]),
        t("ikkinchi-8", 8, "Gapning ikkinchi darajali bo‘laklari (2)", "Второстепенные члены предложения (2)", [
          ["«Sportchilar musobaqada g‘olib bo‘lishdi.» «musobaqada» qaysi bo‘lak?", "Ikkinchi darajali bo‘lak", ["Ega", "Kesim"]],
          ["Gapni kengaytiring: «Bola ... kitob o‘qidi.»", "qiziqarli", ["yugurdi", "bola"]],
          ["Qaysi gap ikkinchi darajali bo‘laklar bilan kengaytirilgan?", "Shirin olma bog‘da pishdi.", ["Olma pishdi.", "Olma tushdi."]],
          ["«Buvim menga ertak aytib berdi.» Ikkinchi darajali bo‘laklar qaysilar?", "menga, ertak", ["Buvim, aytib berdi", "Buvim, ertak"]],
          ["Ikkinchi darajali bo‘laklar nimaga bog‘lanadi?", "Bosh bo‘laklarga", ["Tinish belgisiga", "Sarlavhaga"]],
        ]),
        t("soroqlar-9", 9, "Ikkinchi darajali bo‘laklarni so‘roqlar yordamida aniqlash", "Определение второстепенных членов с помощью вопросов", [
          ["«Hosil kuzda yig‘ildi.» «kuzda» qaysi so‘roqqa javob beradi?", "Qachon?", ["Kim?", "Qanday?"]],
          ["«Yangi maktab qurildi.» «Yangi» qaysi so‘roqqa javob beradi?", "Qanday?", ["Nima qildi?", "Qayerga?"]],
          ["«Anvar daryoga bordi.» «daryoga» qaysi so‘roqqa javob beradi?", "Qayerga?", ["Kimdan?", "Qancha?"]],
          ["«Ukam sutni ichdi.» «sutni» qaysi so‘roqqa javob beradi?", "Nimani?", ["Qachon?", "Qayerda?"]],
          ["«Beshta» so‘zi qaysi so‘roqqa javob beradi?", "Nechta?", ["Qayerda?", "Kimga?"]],
        ]),
        review("loyiha-10", "Ijodkorlik soati. Loyiha ishi (2)", "Творческий час. Проект (2)"),
        t("boglanish-11", 11, "Gapda so‘zlarning bog‘lanishi", "Связь слов в предложении", [
          ["Gapda so‘zlar o‘zaro qanday bog‘lanadi?", "Ma’no va so‘roqlar orqali", ["Faqat harf soni bilan", "Bog‘lanmaydi"]],
          ["«Sovuq shamol esdi.» «Sovuq» so‘zi qaysi so‘zga bog‘langan?", "shamol", ["esdi", "hech qaysi"]],
          ["«Bolalar bog‘da o‘ynashdi.» «bog‘da» so‘zi qaysi so‘zga bog‘langan?", "o‘ynashdi", ["Bolalar", "hech qaysi"]],
          ["Qaysi juftlik ma’no jihatdan to‘g‘ri bog‘langan?", "shirin tarvuz", ["shirin deraza", "dumaloq hid"]],
          ["Aralash so‘zlardan gap tuzing: o‘qidi, kitob, Malika", "Malika kitob o‘qidi.", ["O‘qidi kitob Malika.", "Kitob Malika o‘qidi."]],
        ]),
        t("boglanish-12", 12, "Gapda so‘zlarning bog‘lanishi (2)", "Связь слов в предложении (2)", [
          ["Aralash so‘zlardan gap tuzing: uchdi, osmonga, varrak", "Varrak osmonga uchdi.", ["Osmonga uchdi varrak.", "Uchdi varrak osmonga."]],
          ["«Dono xalq maqol yaratdi.» «Dono» so‘zi qaysi so‘zga bog‘langan?", "xalq", ["maqol", "yaratdi"]],
          ["Kesimga bog‘langan so‘zni toping: «Do‘stim shahardan keldi.»", "shahardan", ["Do‘stim shahar", "keldi"]],
          ["Mos so‘zni qo‘ying: «Quyosh yerni ...»", "isitdi", ["isitildi", "isitamiz"]],
          ["Xursandlik yoki ajablanish bilan aytilgan gap qanday gap?", "His-hayajon gap", ["Darak gap", "So‘roq gap"]],
        ]),
      ],
    },
    {
      id: "soz-tarkibi",
      title: L("So‘z tarkibi", "Состав слова"),
      topics: [
        t("asos-13", 13, "So‘z tarkibi. Asos va asosdosh so‘zlar", "Состав слова. Основа и однокоренные слова", [
          ["Asosdosh so‘zlar qanday so‘zlar?", "Asosi bir xil, ma’nosi yaqin so‘zlar", ["Ma’nosi qarama-qarshi so‘zlar", "Bir xil harfdan boshlangan so‘zlar"]],
          ["«gulzor» so‘zining asosini toping.", "gul", ["zor", "gulz"]],
          ["Asosdosh so‘zlar qatorini toping.", "bog‘, bog‘bon, bog‘cha", ["bog‘, tog‘, sog‘", "gul, daraxt, barg"]],
          ["«paxtakor» so‘zining asosini toping.", "paxta", ["kor", "pax"]],
          ["So‘z asosiga qo‘shiladigan qism nima deyiladi?", "Qo‘shimcha", ["Bo‘g‘in", "Tovush"]],
        ]),
        t("asos-14", 14, "So‘z tarkibi. Asos va asosdosh so‘zlar (2)", "Состав слова. Основа и однокоренные слова (2)", [
          ["«ish» so‘ziga asosdosh so‘zni toping.", "ishchi", ["qish", "tish"]],
          ["Qaysi so‘z ortiqcha: suv, suvchi, suvsiz, sut?", "sut", ["suvchi", "suvsiz"]],
          ["«bilimdon» so‘zining asosini toping.", "bilim", ["don", "limdon"]],
          ["«tuz» so‘ziga asosdosh so‘zni toping.", "tuzdon", ["tuya", "tuzoq"]],
          ["Asosdosh so‘zlar qatorini toping.", "til, tilshunos, tilsiz", ["til, dil, gil", "til, tish, lab"]],
        ]),
        t("asos-15", 15, "So‘z tarkibi. Asos va asosdosh so‘zlar (3)", "Состав слова. Основа и однокоренные слова (3)", [
          ["Faqat asosdosh so‘zlar berilgan qatorni toping.", "bilimli, bilimdon, bilimsiz", ["kuchsiz, kuchli, kuchuk", "moy, moyli, mol"]],
          ["«kitobxon» so‘zining asosini toping.", "kitob", ["xon", "obxon"]],
          ["«osh» so‘ziga asosdosh so‘zni toping.", "oshpaz", ["oshiq", "bosh"]],
          ["«do‘stlik» so‘zining asosi va qo‘shimchasi qaysi?", "do‘st + lik", ["do‘ + stlik", "do‘stl + ik"]],
          ["«rang» so‘ziga asosdosh so‘zni toping.", "rangli", ["tarang", "ranjidi"]],
        ]),
        t("yasovchi-16", 16, "So‘z yasovchi qo‘shimchalar", "Словообразующие аффиксы", [
          ["So‘z yasovchi qo‘shimcha nima qiladi?", "Yangi so‘z yasaydi", ["Gapni tugatadi", "Harfni almashtiradi"]],
          ["«temirchi» so‘zidagi so‘z yasovchi qo‘shimchani toping.", "-chi", ["temir", "-ir"]],
          ["«mevali» so‘zidagi so‘z yasovchi qo‘shimchani toping.", "-li", ["-ali", "meva"]],
          ["«-siz» qo‘shimchasi qaysi ma’noni beradi?", "Yo‘qlikni", ["Kasbni", "Ko‘plikni"], "nursiz — nuri yo‘q."],
          ["«ishla» so‘zi qanday yasalgan?", "ish + la", ["i + shla", "ishl + a"]],
        ]),
        t("yasovchi-17", 17, "So‘z yasovchi qo‘shimchalar (2)", "Словообразующие аффиксы (2)", [
          ["Kasb bildiradigan so‘zni toping.", "g‘allakor", ["g‘allali", "g‘allasiz"]],
          ["«suv» so‘zidan kasb nomini yasang.", "suvchi", ["suvli", "suvsiz"]],
          ["«aql» so‘ziga qaysi qo‘shimchani qo‘shsak, belgi bildiradi?", "-li", ["-ni", "-dan"], "aqlli"],
          ["«Bir sinfda o‘qiydigan» ma’nosi qaysi so‘zda bor?", "sinfdosh", ["ishdosh", "sinfli"]],
          ["Qaysi so‘z «-la» qo‘shimchasi bilan harakat bildiradi?", "tozala", ["tola", "bola"]],
        ]),
        t("yasovchi-18", 18, "So‘z yasovchi qo‘shimchalar (3)", "Словообразующие аффиксы (3)", [
          ["Yangi so‘z yasaydigan qo‘shimchalar qatorini toping.", "-chi, -li, -la, -kor, -siz", ["-ning, -ni, -da, -ga", "-lar, -dan, -da"]],
          ["«-chi» qo‘shimchali so‘zlar qaysi so‘roqqa javob beradi?", "Kim?", ["Qanday?", "Nima qildi?"]],
          ["«-li» qo‘shimchali so‘zlar qaysi so‘roqqa javob beradi?", "Qanday?", ["Kim?", "Qayerga?"]],
          ["«tuz» so‘zidan «tuzi yo‘q» ma’nosidagi so‘z yasang.", "tuzsiz", ["tuzli", "tuzla"]],
          ["Qaysi so‘zda so‘z yasovchi qo‘shimcha yo‘q?", "daftar", ["bog‘bon", "kuchli"]],
        ]),
        review("loyiha-19", "Ijodkorlik soati. Loyiha ishi (3)", "Творческий час. Проект (3)"),
      ],
    },
    {
      id: "boglovchi-qoshimchalar",
      title: L("So‘zlarni o‘zaro bog‘lovchi qo‘shimchalar", "Аффиксы, связывающие слова"),
      topics: [
        t("boglovchi-20", 20, "So‘zlarni o‘zaro bog‘lovchi qo‘shimchalar", "Аффиксы, связывающие слова", [
          ["So‘zlarni o‘zaro bog‘laydigan qo‘shimchalar qaysi?", "-ning, -ni, -ga, -da, -dan", ["-chi, -li, -siz", "-la, -kor, -dosh"]],
          ["Mos qo‘shimchani qo‘ying: «Men kitob... o‘qidim.»", "-ni", ["-dan", "-ning"]],
          ["Mos qo‘shimchani qo‘ying: «Bolalar maktab... ketishdi.»", "-ga", ["-ni", "-ning"]],
          ["Mos qo‘shimchani qo‘ying: «Baliq suv... yashaydi.»", "-da", ["-ni", "-ning"]],
          ["Mos qo‘shimchani qo‘ying: «Gul... hidi yoqimli.»", "-ning", ["-ni", "-da"]],
          ["Mos qo‘shimchani qo‘ying: «Chumolilar bug‘doy... inlariga olib ketishdi.»", "-ni", ["-dan", "-ning"]],
        ]),
        t("boglovchi-21", 21, "Bog‘lovchi qo‘shimchalarni mustahkamlash", "Закрепление: связывающие аффиксы", [
          ["Mos qo‘shimchani qo‘ying: «Biz Buxoro... qaytdik.»", "-dan", ["-ni", "-ning"]],
          ["«osmonda» so‘zidagi bog‘lovchi qo‘shimchani toping.", "-da", ["-on", "osmon"]],
          ["Qaysi so‘z birikmasi to‘g‘ri tuzilgan?", "ukamning koptogi", ["ukamni koptogi", "ukamda koptogi"]],
          ["Qaysi gap to‘g‘ri yozilgan?", "Men onamga yordam berdim.", ["Men onamni yordam berdim.", "Men onamdan yordam berdim."]],
          ["Qaysi gap to‘g‘ri yozilgan?", "Bobomning bog‘i katta.", ["Bobomni bog‘i katta.", "Bobomga bog‘i katta."], "Kimning? — -ning qo‘shimchasi yoziladi."],
        ]),
        t("boglovchi-22", 22, "Bog‘lovchi qo‘shimchalarni mustahkamlash (2)", "Закрепление: связывающие аффиксы (2)", [
          ["«Kimni?» so‘rog‘iga javob bo‘ladigan so‘zni toping.", "ukamni", ["ukamga", "ukamdan"]],
          ["«Qayerdan?» so‘rog‘iga javob bo‘ladigan so‘zni toping.", "bozordan", ["bozorda", "bozorni"]],
          ["«Kimga?» so‘rog‘iga javob bo‘ladigan so‘zni toping.", "ustozga", ["ustozning", "ustozni"]],
          ["«daraxt» so‘ziga «-ga» qo‘shimchasini qo‘shing.", "daraxtga", ["daraxga", "daraxtka"]],
          ["«muzqaymoq» so‘ziga «-ni» qo‘shimchasini qo‘shing.", "muzqaymoqni", ["muzqaymoni", "muzqaymoqi"]],
        ]),
        t("boglovchi-23", 23, "Bog‘lovchi qo‘shimchalarni mustahkamlash (3)", "Закрепление: связывающие аффиксы (3)", [
          ["«-li» qanday qo‘shimcha?", "So‘z yasovchi", ["So‘zlarni bog‘lovchi", "Qo‘shimcha emas"]],
          ["«-dan» qanday qo‘shimcha?", "So‘zlarni bog‘lovchi", ["So‘z yasovchi", "Qo‘shimcha emas"]],
          ["«bog‘bonga» so‘zi qanday tuzilgan?", "bog‘ + bon + ga", ["bog‘b + onga", "bo + g‘bonga"]],
          ["«gulchining» so‘zidagi so‘z yasovchi qo‘shimchani toping.", "-chi", ["-ning", "gul"]],
          ["Qaysi so‘zda faqat bog‘lovchi qo‘shimcha bor?", "uyda", ["uysiz", "ishchi"]],
        ]),
        review("loyiha-24", "Ijodkorlik. Loyiha ishi (4)", "Творческий час. Проект (4)"),
        review("test-25", "O‘tilgan mavzular bo‘yicha test va topshiriqlar", "Тест и задания по пройденным темам"),
        review("test-26", "O‘tilgan mavzular bo‘yicha test va topshiriqlar (2)", "Тест и задания по пройденным темам (2)"),
      ],
    },
  ],
};
