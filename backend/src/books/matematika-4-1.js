// Matematika, 4-sinf, I qism (I. V. Repyova, «Novda Edutainment», 2023), darslar 1–39.
// Savollar math4-gen.js da dars turiga qarab hosil qilinadi.
import { L } from "./l.js";
import { mt as t, mreview as review } from "./math4-gen.js";

export default {
  id: "matematika-4-1",
  title: L("Matematika", "Математика"),
  part: L("1-qism", "Часть 1"),
  grade: 4,
  subject: "mathematics",
  authors: "I. V. Repyova",
  sections: [
    {
      id: "takrorlash",
      title: L("Takrorlash", "Повторение"),
      topics: [
        t("kop-xonali", 1, "Ko‘p xonali sonlar", "Многозначные числа", "place"),
        t("amallar-1", 2, "Ko‘p xonali sonlar bilan amallar", "Действия с многозначными числами", "addsub"),
        t("amallar-2", 3, "Ko‘p xonali sonlar bilan amallar (2)", "Действия с многозначными числами (2)", "muldiv"),
        t("amal-hadlari", 4, "Amal hadlari", "Компоненты действий", "terms"),
        t("harakat", 5, "Harakatga doir masalalar", "Задачи на движение", "motion"),
        t("formulalar", 6, "Formulalar", "Формулы", "formula"),
        t("ish-unumdorligi", 7, "Ish unumdorligiga doir masalalar", "Задачи на производительность", "work"),
        t("tenglamalar", 8, "Tenglamalar va tengsizliklar", "Уравнения и неравенства", "equation"),
        t("koordinata-takror", 9, "Koordinata nuri va burchagi", "Координатный луч и угол", "coordray"),
        t("vaqt", 10, "Vaqt", "Время", "time"),
        t("yuza-perimetr", 11, "Yuza va perimetr", "Площадь и периметр", "formula"),
      ],
    },
    {
      id: "bolinish",
      title: L("Bo‘linish alomatlari", "Признаки делимости"),
      topics: [
        t("boluvchilar", 12, "Bo‘luvchilar va karralilar", "Делители и кратные", "divisors"),
        t("bolinish-10", 13, "10 ga bo‘linish alomati", "Признак делимости на 10", "divby:10"),
        t("bolinish-5", 14, "5 ga bo‘linish alomati", "Признак делимости на 5", "divby:5"),
        t("bolinish-2", 15, "2 ga bo‘linish alomati", "Признак делимости на 2", "divby:2"),
        t("bolinish-3", 16, "3 ga bo‘linish alomati", "Признак делимости на 3", "divby:3"),
        t("bolinish-9", 17, "9 ga bo‘linish alomati", "Признак делимости на 9", "divby:9"),
        t("bolinish-4", 18, "4 ga bo‘linish alomati", "Признак делимости на 4", "divby:4"),
        t("masalalar-19", 19, "Masalalar yechish", "Решение задач", "word"),
        t("masalalar-20", 20, "Masalalar yechish (2)", "Решение задач (2)", "divisors"),
        review("yakuniy-1", "Yakuniy dars: bo‘linish alomatlari", "Итоговый урок: признаки делимости"),
      ],
    },
    {
      id: "malumotlar",
      title: L("Ma’lumotlar va diagrammalar", "Данные и диаграммы"),
      topics: [
        t("toplamlar", 21, "To‘plamlar va ma’lumotlar", "Множества и данные", "sets"),
        t("taqdim-etish", 22, "Ma’lumotlarni taqdim etish usullari", "Способы представления данных", "data"),
        t("orta-arifmetik", 23, "O‘rta arifmetik", "Среднее арифметическое", "mean"),
        t("chastota", 24, "Chastota", "Частота", "freq"),
        t("amaliy-25", 25, "Amaliy masalalar", "Практические задачи", "word"),
        t("amaliy-26", 26, "Amaliy topshiriqlar", "Практические задания", "data"),
        t("parallel", 27, "Parallel va perpendikular to‘g‘ri chiziqlar", "Параллельные и перпендикулярные прямые", "lines"),
        t("koordinata-nuri", 28, "Koordinata nuri", "Координатный луч", "coordray"),
        t("koordinata-burchagi", 29, "Koordinata burchagi", "Координатный угол", "coordangle"),
        t("ustunli", 30, "Ustunli diagramma", "Столбчатая диаграмма", "chart"),
        t("chiziqli", 31, "Chiziqli diagramma", "Линейная диаграмма", "graph"),
        t("amaliy-32", 32, "Amaliy masalalar (2)", "Практические задачи (2)", "chart"),
        t("grafik", 33, "Grafik", "График", "graph"),
        t("masalalar-34", 34, "Masalalar yechish", "Решение задач", "mean"),
        t("masalalar-35", 35, "Masalalar yechish (2)", "Решение задач (2)", "word"),
        t("venn", 36, "Venn diagrammasi", "Диаграмма Венна", "venn"),
        t("masalalar-37", 37, "Masalalar yechish (3)", "Решение задач (3)", "venn"),
        t("masalalar-38", 38, "Masalalar yechish (4)", "Решение задач (4)", "data"),
        t("ekologik", 39, "Ekologik masalalar", "Экологические задачи", "eco"),
        review("yakuniy-2", "Yakuniy dars: ma’lumotlar va diagrammalar", "Итоговый урок: данные и диаграммы"),
      ],
    },
  ],
};
