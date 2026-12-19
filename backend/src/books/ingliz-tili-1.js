// Ingliz tili, 1-sinf: «Kids' English 1» (M. Irisqulov, S. Xan, L. Kamalova va boshq., «O‘zbekiston», 2017).
// 14 bo‘lim, har birida 3 ta dars va «Let's play!» takrorlash darsi. Mini-o‘yinlar scripts/book-games/english.js da.
import { L } from "./l.js";
import { ENGLISH_UNITS } from "../../scripts/book-games/english.js";

export default {
  id: "ingliz-tili-1",
  title: L("Kids' English", "Kids' English"),
  part: L("1-sinf", "1 класс"),
  grade: 1,
  subject: "english",
  authors: "M. Irisqulov, S. Xan, L. Kamalova va boshq.",
  sections: ENGLISH_UNITS.map(([en, uz, ru, lessons], u) => ({
    id: `unit-${u + 1}`,
    title: L(`${en} — ${uz}`, `${en} — ${ru}`),
    topics: [
      ...lessons.map(([id, title], i) => ({ id, lesson: u * 4 + i + 1, title: L(title, title), questions: [] })),
      { id: `lets-play-${u + 1}`, review: true, title: L(`Takrorlash: ${uz.toLowerCase()}`, `Повторение: ${ru.toLowerCase()}`) },
    ],
  })),
};
