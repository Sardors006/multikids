// Matematika, 3-sinf, I qism (I. V. Repyova, «Novda Edutainment», 2023), darslar 1–39.
import { L } from "./l.js";
import { mreview as review } from "./math4-gen.js";
import { mt3 as t } from "./math3-gen.js";

export default {
  id: "matematika-3-1",
  title: L("Matematika", "Математика"),
  part: L("1-qism", "Часть 1"),
  grade: 3,
  subject: "mathematics",
  authors: "I. V. Repyova",
  sections: [
    {
      id: "takrorlash",
      title: L("Takrorlash", "Повторение"),
      topics: [
        t("yuzgacha", 1, "1 dan 100 gacha sonlar", "Числа от 1 до 100", "to100"),
        t("uch-xonali", 2, "Uch xonali sonlar", "Трёхзначные числа", "three"),
        t("uzunlik", 3, "Uzunlik", "Длина", "length"),
        t("kopaytirish", 4, "Ko‘paytirish", "Умножение", "table"),
        t("nol-bir", 5, "0 va 1 sonlarining xossalari", "Свойства чисел 0 и 1", "zeroone"),
        t("nol-bilan", 6, "Nol bilan tugaydigan sonlar", "Числа, оканчивающиеся нулём", "roundmul"),
        t("taqsimot", 7, "Taqsimot xossasi", "Распределительное свойство", "distrib"),
        t("soat-minut", 8, "Soat va minutlar", "Часы и минуты", "clock"),
        t("tortburchak", 9, "To‘g‘ri to‘rtburchak", "Прямоугольник", "rect"),
      ],
    },
    {
      id: "kop-xonali",
      title: L("Ko‘p xonali sonlar", "Многозначные числа"),
      topics: [
        t("kop-xonali-10", 10, "Ko‘p xonali sonlar", "Многозначные числа", "classes"),
        t("pozitsion", 11, "Pozitsion sanoq sistemasi", "Позиционная система счисления", "place"),
        t("oqish-12", 12, "Ko‘p xonali sonlarning o‘qilishi va yozilishi", "Чтение и запись многозначных чисел", "words"),
        t("oqish-13", 13, "Ko‘p xonali sonlarning o‘qilishi va yozilishi (2)", "Чтение и запись многозначных чисел (2)", "words"),
        t("taqqoslash", 14, "Ko‘p xonali sonlarni taqqoslash", "Сравнение многозначных чисел", "compare"),
        t("xona-qoshiluvchi", 15, "Xona qo‘shiluvchilari yig‘indisi", "Сумма разрядных слагаемых", "expand"),
        t("qoshish-16", 16, "Ko‘p xonali sonlarni qo‘shish", "Сложение многозначных чисел", "add"),
        t("qoshish-17", 17, "Ko‘p xonali sonlarni qo‘shish (2)", "Сложение многозначных чисел (2)", "add"),
        t("ayirish-18", 18, "Ko‘p xonali sonlarni ayirish", "Вычитание многозначных чисел", "sub"),
        t("ayirish-19", 19, "Ko‘p xonali sonlarni ayirish (2)", "Вычитание многозначных чисел (2)", "sub"),
        t("qosh-ayir-20", 20, "Ko‘p xonali sonlarni qo‘shish va ayirish", "Сложение и вычитание многозначных чисел", "addsub"),
        t("qosh-ayir-21", 21, "Ko‘p xonali sonlarni qo‘shish va ayirish (2)", "Сложение и вычитание многозначных чисел (2)", "addsub"),
        t("qosh-ayir-22", 22, "Ko‘p xonali sonlarni qo‘shish va ayirish (3)", "Сложение и вычитание многозначных чисел (3)", "addsubx"),
        review("yakuniy-1", "Yakuniy dars", "Итоговый урок"),
      ],
    },
    {
      id: "kopaytirish",
      title: L("Ko‘paytirish va masalalar", "Умножение и задачи"),
      topics: [
        t("onga", 23, "Sonlarni 10, 100, 1 000 ga ko‘paytirish va bo‘lish", "Умножение и деление на 10, 100, 1 000", "tens"),
        t("yaxlit-24", 24, "Yaxlit sonlarni ko‘paytirish", "Умножение круглых чисел", "roundbig"),
        t("yaxlit-25", 25, "Yaxlit sonlarni bo‘lish", "Деление круглых чисел", "rounddiv"),
        t("ikki-bir", 26, "Ikki xonali sonni bir xonali songa ko‘paytirish", "Умножение двузначного числа на однозначное", "mul21"),
        t("uch-bir", 27, "Uch xonali sonni bir xonali songa ko‘paytirish", "Умножение трёхзначного числа на однозначное", "mul31"),
        t("kop-bir-28", 28, "Ko‘p xonali sonni bir xonali songa ko‘paytirish", "Умножение многозначного числа на однозначное", "mulN1"),
        t("kop-bir-29", 29, "Ko‘p xonali sonni bir xonali songa ko‘paytirish (2)", "Умножение многозначного числа на однозначное (2)", "mulN1"),
        t("ikki-ikki", 30, "Ikki xonali sonni ikki xonali songa ko‘paytirish", "Умножение двузначных чисел", "mul22"),
        t("kop-ikki", 31, "Ko‘p xonali sonni ikki xonali songa ko‘paytirish", "Умножение многозначного числа на двузначное", "mulN2"),
        t("kop-uch", 32, "Ko‘p xonali sonni uch xonali songa ko‘paytirish", "Умножение многозначного числа на трёхзначное", "mulN3"),
        t("yaxlit-33", 33, "Yaxlit sonlarni ko‘paytirish (2)", "Умножение круглых чисел (2)", "roundbig"),
        t("ortasida-nol", 34, "O‘rtasida nol bo‘lgan sonlarni ko‘paytirish", "Умножение чисел с нулём в середине", "mulzero"),
        t("masalalar-35", 35, "Masalalar yechish", "Решение задач", "word"),
        t("masalalar-36", 36, "Masalalar yechish (2)", "Решение задач (2)", "word"),
        t("narx", 37, "Narx, miqdor va qiymat", "Цена, количество и стоимость", "price"),
        t("masalalar-38", 38, "Masalalar yechish (3)", "Решение задач (3)", "word"),
        t("sekund", 39, "Soatlar, minutlar, sekundlar", "Часы, минуты, секунды", "hms"),
        review("yakuniy-2", "Yakuniy dars", "Итоговый урок"),
      ],
    },
  ],
};
