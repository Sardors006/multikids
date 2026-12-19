// Tabiiy fanlar, 1-sinf, I qism (Y. V. Malikova, «Novda Edutainment», 2024).
// Har bir dars — alohida mavzu. Savollar (mini-o‘yinlar) scripts/book-games/science.js da, `npm run games` games.json ga yozadi.
import { L } from "./l.js";

const t = (id, lesson, uz, ru) => ({ id, lesson, title: L(uz, ru), questions: [] });

export default {
  id: "tabiiy-fanlar-1-1",
  title: L("Tabiiy fanlar", "Естественные науки"),
  part: L("1-qism", "Часть 1"),
  grade: 1,
  subject: "natural-science",
  authors: "Y. V. Malikova",
  sections: [
    {
      id: "atrofimdagi-olam",
      title: L("Men va atrofimdagi olam", "Я и мир вокруг меня"),
      topics: [
        t("ozim-haqimda", 1, "O‘zim haqimda nimalarni bilaman?", "Что я знаю о себе?"),
        t("maktabga-yol", 2, "Maktabga yo‘l", "Дорога в школу"),
        t("sinfda", 3, "Sinfda nimalar bor?", "Что есть в классе?"),
        t("osimliklar", 4, "O‘simliklar olami", "Мир растений"),
        t("hayvonlar", 5, "Hayvonot olami", "Мир животных"),
        t("ormon-otloq", 6, "O‘rmon va o‘tloq", "Лес и луг"),
        t("hayvonot-bogi", 7, "Hayvonot bog‘i nima?", "Что такое зоопарк?"),
        t("kuz", 8, "Kuzda nimalar sodir bo‘ladi?", "Что происходит осенью?"),
        { id: "tekshirib-1", review: true, title: L("O‘zingizni tekshirib ko‘ring: atrofimdagi olam", "Проверь себя: мир вокруг меня") },
      ],
    },
    {
      id: "vaqt-tabiat",
      title: L("Vaqt va tabiat hodisalari", "Время и явления природы"),
      topics: [
        t("vaqt-hafta", 9, "Vaqt. Hafta", "Время. Неделя"),
        t("fasllar", 10, "Yil fasllari", "Времена года"),
        t("qishga-tayyorlanish", 11, "Tabiat qishga qanday tayyorlanadi?", "Как природа готовится к зиме?"),
        t("qish-hodisalari", 12, "Qish hodisalari", "Зимние явления"),
        t("suv-holatlari", 13, "Suvning holatlari", "Состояния воды"),
        t("tabiat-hodisalari", 14, "Tabiat hodisalari", "Явления природы"),
        { id: "tekshirib-2", review: true, title: L("O‘zingizni tekshirib ko‘ring: vaqt va tabiat", "Проверь себя: время и природа") },
      ],
    },
  ],
};
