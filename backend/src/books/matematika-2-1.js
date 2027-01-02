// Matematika, 2-sinf, I qism (I. V. Repyova, Y. V. Zemlina, «Novda Edutainment», 2026), darslar 1–45.
// «O‘rganilganlarni takrorlash» darslari har bo‘lim oxiridagi umumiy takrorlashga jamlangan.
import { L } from "./l.js";
import { mreview as review } from "./math4-gen.js";
import { mt2 as t } from "./math2-gen.js";

const w = (id, lesson, uz, ru, questions) => ({ id, lesson, title: L(uz, ru), questions });

export default {
  id: "matematika-2-1",
  title: L("Matematika", "Математика"),
  part: L("1-qism", "Часть 1"),
  grade: 2,
  subject: "mathematics",
  authors: "I. V. Repyova, Y. V. Zemlina",
  sections: [
    {
      id: "takrorlash",
      title: L("1-sinfda o‘tilganlar", "Повторяем 1 класс"),
      topics: [
        t("onlik", 1, "1 dan 10 gacha sonlar", "Числа от 1 до 10", "to20"),
        t("yuzgacha", 2, "1 dan 100 gacha sonlar", "Числа от 1 до 100", "to100"),
        w("chiziqlar", 3, "To‘g‘ri va egri chiziqlar", "Прямые и кривые линии", [
          [L("Chizg‘ich bilan qanday chiziq chizamiz?", "Какую линию чертят по линейке?"), L("To‘g‘ri", "Прямую"), [L("Egri", "Кривую"), L("To‘lqinli", "Волнистую")]],
          [L("Arqon yerda buralib yotibdi. U qaysi chiziqqa o‘xshaydi?", "Верёвка лежит извилисто. На какую линию она похожа?"), L("Egri chiziqqa", "На кривую"), [L("To‘g‘ri chiziqqa", "На прямую"), L("Kesmaga", "На отрезок")]],
          [L("Kesmaning nechta uchi bor?", "Сколько концов у отрезка?"), "2", ["1", "0"]],
          [L("To‘g‘ri chiziqning uchi bormi?", "Есть ли концы у прямой линии?"), L("Yo‘q, u cheksiz davom etadi", "Нет, она бесконечна"), [L("Ha, bitta", "Да, один"), L("Ha, ikkita", "Да, два")]],
          [L("Ikki nuqta orqali nechta to‘g‘ri chiziq o‘tkazish mumkin?", "Сколько прямых можно провести через две точки?"), "1", ["2", "10"]],
          [L("Kesma uzunligini nima bilan o‘lchaymiz?", "Чем измеряют длину отрезка?"), L("Chizg‘ich bilan", "Линейкой"), [L("Tarozi bilan", "Весами"), L("Soat bilan", "Часами")]],
        ]),
        w("tortburchak", 4, "To‘g‘ri to‘rtburchak va kvadrat", "Прямоугольник и квадрат", [
          [L("To‘g‘ri to‘rtburchakning nechta burchagi bor?", "Сколько углов у прямоугольника?"), "4", ["3", "5"]],
          [L("Kvadratning tomonlari qanday?", "Какие стороны у квадрата?"), L("Hammasi teng", "Все равны"), [L("Hammasi har xil", "Все разные"), L("Faqat ikkitasi teng", "Равны только две")]],
          [L("Hamma tomonlari teng to‘g‘ri to‘rtburchak nima deyiladi?", "Как называется прямоугольник, у которого все стороны равны?"), L("Kvadrat", "Квадрат"), [L("Uchburchak", "Треугольник"), L("Doira", "Круг")]],
          [L("To‘g‘ri to‘rtburchakning burchaklari qanday?", "Какие углы у прямоугольника?"), L("To‘g‘ri", "Прямые"), [L("O‘tkir", "Острые"), L("O‘tmas", "Тупые")]],
          [L("To‘g‘ri to‘rtburchakning qarama-qarshi tomonlari qanday?", "Какие противоположные стороны у прямоугольника?"), L("Teng", "Равные"), [L("Har xil", "Разные"), L("Egri", "Кривые")]],
          [L("Kvadratning bir tomoni 5 sm. Qolgan tomonlari necha santimetrdan?", "Одна сторона квадрата 5 см. Чему равна каждая из остальных?"), L("5 sm", "5 см"), [L("10 sm", "10 см"), L("4 sm", "4 см")]],
        ]),
        t("ifodalar", 5, "Sonli va harfiy ifodalar", "Числовые и буквенные выражения", "expr"),
        t("tenglamalar", 6, "Tenglamalar", "Уравнения", "eq"),
        t("teskari", 7, "O‘zaro teskari masalalar", "Взаимно обратные задачи", "inverse"),
        review("takror-1", "Takrorlash: 1-sinfda o‘tilganlar", "Повторение: 1 класс"),
      ],
    },
    {
      id: "onlik-1",
      title: L("O‘nlikkacha to‘ldirib hisoblash", "Дополняем до десятка"),
      topics: [
        t("qoshish-ayirish", 8, "Sonlarni qo‘shish va ayirish", "Сложение и вычитание чисел", "easy"),
        t("q31-9", 9, "31 + 9 ko‘rinishida qo‘shish", "Сложение вида 31 + 9", "roundup"),
        t("a40-2", 11, "40 − 2 ko‘rinishida ayirish", "Вычитание вида 40 − 2", "tensub"),
        t("q12-28", 13, "12 + 28 ko‘rinishida qo‘shish", "Сложение вида 12 + 28", "roundsum"),
        t("a50-32", 15, "50 − 32 ko‘rinishida ayirish", "Вычитание вида 50 − 32", "tensub2"),
        t("a50-32-2", 17, "50 − 32 ko‘rinishida ayirish (2)", "Вычитание вида 50 − 32 (2)", "tensub2"),
        review("takror-2", "Takrorlash: o‘nlikkacha to‘ldirish", "Повторение: дополняем до десятка"),
      ],
    },
    {
      id: "onlik-2",
      title: L("O‘nlikdan o‘tib hisoblash", "Переход через десяток"),
      topics: [
        t("q25-6", 21, "25 + 6 ko‘rinishida qo‘shish", "Сложение вида 25 + 6", "carry1"),
        t("q25-6-2", 22, "25 + 6 ko‘rinishida qo‘shish (2)", "Сложение вида 25 + 6 (2)", "carry1"),
        t("a33-7", 24, "33 − 7 ko‘rinishida ayirish", "Вычитание вида 33 − 7", "borrow1"),
        t("a33-7-2", 26, "33 − 7 ko‘rinishida ayirish (2)", "Вычитание вида 33 − 7 (2)", "borrow1"),
        t("ustun", 28, "Ustun ko‘rinishida qo‘shish va ayirish", "Сложение и вычитание столбиком", "col0"),
        t("ustun-qoshish", 29, "O‘nlikdan o‘tib, ustun ko‘rinishida qo‘shish", "Сложение столбиком с переходом через десяток", "coladd"),
        t("ustun-qoshish-2", 30, "Ustun ko‘rinishida qo‘shish", "Сложение столбиком", "coladd"),
        t("ustun-ayirish", 31, "Ustun ko‘rinishida ayirish", "Вычитание столбиком", "colsub"),
        t("ustun-ayirish-2", 32, "Ustun ko‘rinishida ayirish (2)", "Вычитание столбиком (2)", "colsub"),
        review("takror-3", "Takrorlash: o‘nlikdan o‘tish", "Повторение: переход через десяток"),
      ],
    },
    {
      id: "xossalar",
      title: L("Qo‘shish va ayirish xossalari", "Свойства сложения и вычитания"),
      topics: [
        t("xossa", 34, "Qo‘shish xossalari", "Свойства сложения", "props"),
        t("yigindidan", 35, "Yig‘indidan sonni ayirish", "Вычитание числа из суммы", "summinus"),
        t("yigindidan-2", 36, "Yig‘indidan sonni ayirish (2)", "Вычитание числа из суммы (2)", "summinus"),
        t("sondan", 37, "Sondan yig‘indini ayirish", "Вычитание суммы из числа", "minussum"),
        t("sondan-2", 38, "Sondan yig‘indini ayirish (2)", "Вычитание суммы из числа (2)", "minussum"),
        review("yakuniy", "Yakuniy dars", "Итоговый урок"),
      ],
    },
  ],
};
