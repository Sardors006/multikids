// Matematika, 3-sinf, II qism (I. V. Repyova, «Novda Edutainment», 2023), darslar 40–68.
import { L } from "./l.js";
import { mreview as review } from "./math4-gen.js";
import { mt3 as t } from "./math3-gen.js";

export default {
  id: "matematika-3-2",
  title: L("Matematika", "Математика"),
  part: L("2-qism", "Часть 2"),
  grade: 3,
  subject: "mathematics",
  authors: "I. V. Repyova",
  sections: [
    {
      id: "bir-xonaliga",
      title: L("Bir xonali songa bo‘lish", "Деление на однозначное число"),
      topics: [
        t("yigindini-bolish", 40, "Yig‘indini songa bo‘lish", "Деление суммы на число", "sumdiv"),
        t("ikki-bir", 41, "Ikki xonali sonni bir xonali songa bo‘lish", "Деление двузначного числа на однозначное", "div21"),
        t("qoldiq", 42, "Qoldiq", "Остаток", "rem"),
        t("qoldiqli", 43, "Qoldiqli bo‘lish", "Деление с остатком", "divrem"),
        t("burchakli-44", 44, "Burchakli bo‘lish", "Деление уголком", "longdiv"),
        t("burchakli-45", 45, "Burchakli bo‘lish (2)", "Деление уголком (2)", "longdiv"),
        t("burchakli-46", 46, "Burchakli bo‘lish (3)", "Деление уголком (3)", "longdiv"),
        t("masalalar-47", 47, "Masalalar yechish", "Решение задач", "worddiv"),
        t("kop-qoldiqli", 48, "Ko‘p xonali sonlarni qoldiqli bo‘lish", "Деление многозначных чисел с остатком", "divrem:1"),
        t("ortasida-nol", 49, "O‘rtasida 0 raqami bor sonlarni bo‘lish", "Деление чисел с нулём в середине", "divzero"),
        t("nol-bilan", 50, "0 bilan tugagan sonlarni bo‘lish", "Деление чисел, оканчивающихся нулём", "divtail"),
        t("yaxlit", 51, "Yaxlit sonlarni bo‘lish", "Деление круглых чисел", "rounddiv"),
        t("geometrik", 52, "Bo‘lishning geometrik ma’nosi", "Геометрический смысл деления", "geodiv"),
        t("masalalar-53", 53, "Masalalar yechish (2)", "Решение задач (2)", "worddiv"),
        review("yakuniy-1", "Yakuniy dars", "Итоговый урок"),
      ],
    },
    {
      id: "kop-xonaliga",
      title: L("Ikki va uch xonali songa bo‘lish", "Деление на двузначное и трёхзначное число"),
      topics: [
        t("ikki-ikki", 54, "Ikki xonali sonni ikki xonali songa burchakli bo‘lish", "Деление двузначного числа на двузначное", "div22"),
        t("ikki-xonaliga", 55, "Ikki xonali songa burchakli bo‘lish", "Деление уголком на двузначное число", "divN2"),
        t("uch-xonaliga-56", 56, "Uch xonali songa burchakli bo‘lish", "Деление уголком на трёхзначное число", "divN3"),
        t("uch-xonaliga-57", 57, "Uch xonali songa burchakli bo‘lish (2)", "Деление уголком на трёхзначное число (2)", "divN3"),
        t("uch-xonaliga-58", 58, "Uch xonali songa burchakli bo‘lish (3)", "Деление уголком на трёхзначное число (3)", "divN3"),
        t("boluvchi-karrali", 59, "Bo‘luvchilar va karralilar", "Делители и кратные", "divisors"),
        t("amaliy-60", 60, "Amaliy topshiriqlar", "Практические задания", "word"),
        t("amaliy-61", 61, "Amaliy topshiriqlar (2): taqvim", "Практические задания (2): календарь", "calendar"),
      ],
    },
    {
      id: "geometriya",
      title: L("Perimetr va yuz", "Периметр и площадь"),
      topics: [
        t("kesma", 62, "Kesmani teng bo‘laklarga bo‘lish", "Деление отрезка на равные части", "segment"),
        t("perimetr", 63, "To‘g‘ri to‘rtburchakning perimetri", "Периметр прямоугольника", "perim"),
        t("muntazam", 64, "Muntazam shakllarning perimetri", "Периметр правильных фигур", "regular"),
        t("nostandart-perimetr", 65, "Nostandart shakllarning perimetri", "Периметр нестандартных фигур", "oddperim"),
        t("yuz-xossalari", 66, "Yuzning xossalari", "Свойства площади", "areaprop"),
        t("yuz-usullari", 67, "Yuzni topishning nostandart usullari", "Нестандартные способы нахождения площади", "area"),
        t("nostandart-yuz", 68, "Nostandart shakllarning yuzi", "Площадь нестандартных фигур", "area"),
        review("yakuniy-2", "Yakuniy dars", "Итоговый урок"),
        t("mantiqiy", null, "Mantiqiy masalalar", "Логические задачи", "logic"),
      ],
    },
  ],
};
