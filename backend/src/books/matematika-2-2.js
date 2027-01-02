// Matematika, 2-sinf, II qism (I. V. Repyova, «Novda Edutainment», 2023), darslar 42–73.
import { L } from "./l.js";
import { mreview as review } from "./math4-gen.js";
import { mt2 as t } from "./math2-gen.js";

export default {
  id: "matematika-2-2",
  title: L("Matematika", "Математика"),
  part: L("2-qism", "Часть 2"),
  grade: 2,
  subject: "mathematics",
  authors: "I. V. Repyova",
  sections: [
    {
      id: "uch-xonali",
      title: L("Uch xonali sonlar", "Трёхзначные числа"),
      topics: [
        t("yuzlik", 42, "Yuzlik. Yuzliklar bilan hisoblash", "Сотня. Считаем сотнями", "hundreds"),
        t("nomlash-43", 43, "Uch xonali sonlarning nomlanishi va yozilishi", "Чтение и запись трёхзначных чисел", "words3"),
        t("nomlash-44", 44, "Uch xonali sonlarning nomlanishi va yozilishi (2)", "Чтение и запись трёхзначных чисел (2)", "expand3"),
        t("nomlash-45", 45, "Uch xonali sonlarning nomlanishi va yozilishi (3)", "Чтение и запись трёхзначных чисел (3)", "place3"),
        t("nomlash-46", 46, "Uch xonali sonlarning nomlanishi va yozilishi (4)", "Чтение и запись трёхзначных чисел (4)", "words3"),
        t("taqqoslash-47", 47, "Uch xonali sonlarni taqqoslash", "Сравнение трёхзначных чисел", "compare3"),
        t("taqqoslash-48", 48, "Uch xonali sonlarni taqqoslash (2)", "Сравнение трёхзначных чисел (2)", "compare3"),
        t("taqqoslash-49", 49, "Uch xonali sonlarni taqqoslash (3)", "Сравнение трёхзначных чисел (3)", "compare3"),
        t("qoshish-50", 50, "Uch xonali sonlarni qo‘shish", "Сложение трёхзначных чисел", "add3"),
        t("qoshish-51", 51, "Uch xonali sonlarni qo‘shish (2)", "Сложение трёхзначных чисел (2)", "add3"),
        t("ayirish-52", 52, "Uch xonali sonlarni ayirish", "Вычитание трёхзначных чисел", "sub3"),
        t("ayirish-53", 53, "Uch xonali sonlarni ayirish (2)", "Вычитание трёхзначных чисел (2)", "sub3"),
        t("ayirish-54", 54, "Uch xonali sonlarni ayirish (3)", "Вычитание трёхзначных чисел (3)", "sub3"),
        t("qoshish-ayirish", 55, "Uch xonali sonlarni qo‘shish va ayirish", "Сложение и вычитание трёхзначных чисел", "addsub3"),
        t("bir-nechta", 56, "Bir nechta sonni ustun ko‘rinishida qo‘shish", "Сложение нескольких чисел столбиком", "many"),
        t("masala-57", 57, "Masalalar yechish", "Решение задач", "word3"),
        review("yakuniy-1", "Mavzu bo‘yicha yakuniy dars", "Итоговый урок по теме"),
      ],
    },
    {
      id: "kattaliklar",
      title: L("Uzunlik, tenglama va vaqt", "Длина, уравнения и время"),
      topics: [
        t("metr-58", 58, "Metr, detsimetr, santimetr", "Метр, дециметр, сантиметр", "metre"),
        t("metr-59", 59, "Metr, detsimetr, santimetr (2)", "Метр, дециметр, сантиметр (2)", "metre"),
        t("metr-60", 60, "Metr, detsimetr, santimetr (3)", "Метр, дециметр, сантиметр (3)", "metre"),
        t("metr-61", 61, "Metr, detsimetr, santimetr (4)", "Метр, дециметр, сантиметр (4)", "metre"),
        t("millimetr", 62, "Detsimetr, santimetr, millimetr", "Дециметр, сантиметр, миллиметр", "mm"),
        t("perimetr", 63, "Siniq chiziq uzunligi, ko‘pburchak perimetri", "Длина ломаной, периметр многоугольника", "perim"),
        t("amallar-64", 64, "Qo‘shish va ayirish amallari, ularning bog‘liqligi", "Сложение и вычитание, их связь", "ops"),
        t("amallar-65", 65, "Qo‘shish va ayirish amallari, ularning bog‘liqligi (2)", "Сложение и вычитание, их связь (2)", "ops"),
        t("amallar-66", 66, "Qo‘shish va ayirish amallari, ularning bog‘liqligi (3)", "Сложение и вычитание, их связь (3)", "ops"),
        t("tenglama", 67, "Tenglamalar", "Уравнения", "eq3"),
        t("teskari", 68, "Teskari amallar", "Обратные действия", "undo"),
        t("soat", 69, "Soat va minut", "Час и минута", "clock2"),
        t("vaqt-70", 70, "Soat va minutli ifodalarni hisoblash", "Вычисления с часами и минутами", "timex"),
        t("vaqt-71", 71, "Soat va minutli ifodalarni hisoblash (2)", "Вычисления с часами и минутами (2)", "timex"),
        t("masala-72", 72, "Masalalar yechish (2)", "Решение задач (2)", "word3"),
        t("vaqt-73", 73, "Soat va minutli ifodalarni hisoblash (3)", "Вычисления с часами и минутами (3)", "timex"),
        t("mantiqiy", null, "Mantiqiy masalalar", "Логические задачи", "logic"),
        review("yakuniy-2", "Yakuniy takrorlash", "Итоговое повторение"),
      ],
    },
  ],
};
