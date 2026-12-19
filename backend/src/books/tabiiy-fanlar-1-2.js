// Tabiiy fanlar, 1-sinf, II qism (Y. V. Malikova, «Novda Edutainment», 2023).
// Har bir dars — alohida mavzu. Savollar (mini-o‘yinlar) scripts/book-games/science.js da, `npm run games` games.json ga yozadi.
import { L } from "./l.js";

const t = (id, lesson, uz, ru) => ({ id, lesson, title: L(uz, ru), questions: [] });

export default {
  id: "tabiiy-fanlar-1-2",
  title: L("Tabiiy fanlar", "Естественные науки"),
  part: L("2-qism", "Часть 2"),
  grade: 1,
  subject: "natural-science",
  authors: "Y. V. Malikova",
  sections: [
    {
      id: "atrofimizdagi-narsalar",
      title: L("Atrofimizdagi narsalar", "Вещи вокруг нас"),
      topics: [
        t("qogoz", 15, "Qog‘oz qanday tayyorlanadi?", "Как делают бумагу?"),
        t("idishlar", 16, "Qanday idishlar bo‘ladi?", "Какая бывает посуда?"),
        t("non", 17, "Non dasturxonimizga qanday qilib keladi?", "Как хлеб попадает к нам на стол?"),
        t("uyda", 18, "Uyda nimalar bor?", "Что есть в доме?"),
        t("transport", 19, "Qanday transport turlari bor?", "Какой бывает транспорт?"),
        { id: "takror-narsalar", review: true, title: L("Takrorlash: atrofimizdagi narsalar", "Повторение: вещи вокруг нас") },
      ],
    },
    {
      id: "xavfsizlik",
      title: L("Xavfsizlik", "Безопасность"),
      topics: [
        t("xavfsiz-uy", 20, "Mening xavfsiz uyim", "Мой безопасный дом"),
        t("kocha", 21, "Ko‘chada xavfsizlik", "Безопасность на улице"),
        t("transportda", 22, "Transportda xavfsizlik", "Безопасность в транспорте"),
        t("telefon", 23, "Telefon qanday ishlaydi?", "Как работает телефон?"),
        { id: "takror-xavfsizlik", review: true, title: L("Takrorlash: xavfsizlik", "Повторение: безопасность") },
      ],
    },
    {
      id: "soglom-hayot",
      title: L("Sog‘lom bo‘laylik", "Будем здоровы"),
      topics: [
        t("gigiyena", 24, "Gigiyena nima?", "Что такое гигиена?"),
        t("taomlar", 25, "Qaysi taomlar foydali?", "Какая еда полезна?"),
        t("uyqu", 26, "Uyqu nima uchun kerak?", "Зачем нужен сон?"),
        t("sport", 27, "Insonga sport nima uchun kerak?", "Зачем человеку спорт?"),
        t("soglik", 28, "Sog‘liqni saqlash", "Как беречь здоровье"),
        { id: "takror-soglik", review: true, title: L("Takrorlash: sog‘lom bo‘laylik", "Повторение: будем здоровы") },
      ],
    },
  ],
};
