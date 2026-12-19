// Matematika, 1-sinf, I qism (darslar 1–41).
// Har bir dars — alohida mavzu. O‘yinlar scripts/book-games/math.js da hosil qilinadi (`npm run games` → games.json).
import { L } from "./l.js";

const t = (id, lesson, uz, ru) => ({ id, lesson, title: L(uz, ru), questions: [] });
const review = (id, uz, ru) => ({ id, review: true, title: L(`Takrorlash: ${uz}`, `Повторение: ${ru}`) });

export default {
  id: "matematika-1-1",
  title: L("Matematika", "Математика"),
  part: L("1-qism", "Часть 1"),
  grade: 1,
  subject: "mathematics",
  authors: "I. V. Repyova, Y. V. Zemlina",
  sections: [
    {
      id: "narsalar",
      title: L("Narsalar va shakllar", "Предметы и фигуры"),
      topics: [
        t("xossalar", 1, "Narsalarning xossalari", "Свойства предметов"),
        t("oxshashlik", 2, "O‘xshashlik va farq", "Сходство и различие"),
        t("joylashish", 3, "Narsalarning joylashishi", "Расположение предметов"),
        t("sanoq", 4, "Narsalar sanog‘i", "Счёт предметов"),
        t("shakllar", 5, "Yassi va hajmli shakllar", "Плоские и объёмные фигуры"),
        t("ketma-ketlik", 6, "Vaqt bo‘yicha ketma-ketlik", "Последовательность во времени"),
        t("guruh", 7, "Narsalar guruhi", "Группа предметов"),
        t("guruh-taqqoslash", 8, "Guruhlarni taqqoslash", "Сравнение групп"),
        review("takror-narsalar", "narsalar va shakllar", "предметы и фигуры"),
      ],
    },
    {
      id: "sonlar-amallar",
      title: L("Sonlar, qo‘shish va ayirish", "Числа, сложение и вычитание"),
      topics: [
        t("sonlar-1-10", 9, "1 dan 10 gacha bo‘lgan sonlar", "Числа от 1 до 10"),
        t("sanoq-2", 10, "Narsalar sanog‘i", "Счёт предметов"),
        t("qoshish", 11, "Qo‘shish", "Сложение"),
        t("ayirish", 12, "Ayirish", "Вычитание"),
        t("taqqoslash", 13, "Sonlarni taqqoslash", "Сравнение чисел"),
        review("takror-amallar", "qo‘shish va ayirish", "сложение и вычитание"),
      ],
    },
    {
      id: "sonlar-1-5",
      title: L("1 dan 5 gacha bo‘lgan sonlar", "Числа от 1 до 5"),
      topics: [
        t("son-1", 14, "1 soni va raqami", "Число и цифра 1"),
        t("son-2", 15, "2 soni va raqami", "Число и цифра 2"),
        t("son-3", 16, "3 soni va raqami", "Число и цифра 3"),
        t("son-4", 17, "4 soni va raqami", "Число и цифра 4"),
        t("son-5", 18, "5 soni va raqami", "Число и цифра 5"),
        t("sonlar-1-5", 19, "1 dan 5 gacha bo‘lgan sonlar", "Числа от 1 до 5"),
        t("amallar-1-5", 20, "1 dan 5 gacha bo‘lgan sonlar bilan amallar", "Действия с числами от 1 до 5"),
        review("takror-1-5", "1 dan 5 gacha sonlar", "числа от 1 до 5"),
      ],
    },
    {
      id: "sonlar-6-10",
      title: L("6 dan 10 gacha bo‘lgan sonlar va 0", "Числа от 6 до 10 и 0"),
      topics: [
        t("son-6", 21, "6 soni va raqami", "Число и цифра 6"),
        t("son-7", 22, "7 soni va raqami", "Число и цифра 7"),
        t("son-8", 23, "8 soni va raqami", "Число и цифра 8"),
        t("son-9", 24, "9 soni va raqami", "Число и цифра 9"),
        t("son-0", 25, "0 soni va raqami", "Число и цифра 0"),
        t("son-10", 26, "10 soni", "Число 10"),
        t("taqqoslash-1-10", 27, "1 dan 10 gacha bo‘lgan sonlar. Sonlarni taqqoslash", "Числа от 1 до 10. Сравнение чисел"),
        t("natural-sonlar", 28, "Natural sonlar", "Натуральные числа"),
        t("juft-toq", 29, "Juft va toq sonlar", "Чётные и нечётные числа"),
        review("takror-6-10", "6 dan 10 gacha sonlar", "числа от 6 до 10"),
      ],
    },
    {
      id: "chiziqlar",
      title: L("Nuqta va chiziqlar", "Точка и линии"),
      topics: [
        t("nuqta-chiziq", 30, "Nuqta. To‘g‘ri va egri chiziq", "Точка. Прямая и кривая линии"),
        t("kesma", 31, "To‘g‘ri chiziq kesmasi. Siniq chiziq", "Отрезок. Ломаная линия"),
        review("takror-chiziqlar", "nuqta va chiziqlar", "точка и линии"),
      ],
    },
    {
      id: "qoshish-ayirish",
      title: L("Qo‘shish va ayirish xossalari", "Свойства сложения и вычитания"),
      topics: [
        t("qoshish-hadlari", 32, "Qo‘shish hadlari", "Компоненты сложения"),
        t("ayirish-hadlari", 33, "Ayirish hadlari", "Компоненты вычитания"),
        t("nomalum-qoshiluvchi", 34, "Noma’lum qo‘shiluvchini topish", "Нахождение неизвестного слагаемого"),
        t("nomalum-kamayuvchi", 35, "Noma’lum kamayuvchini topish", "Нахождение неизвестного уменьшаемого"),
        t("nomalum-ayriluvchi", 36, "Noma’lum ayriluvchini topish", "Нахождение неизвестного вычитаемого"),
        t("boglanish", 37, "Qo‘shish va ayirish orasidagi o‘zaro bog‘liqlik", "Связь сложения и вычитания"),
        t("orin-almashtirish", 38, "Qo‘shishning o‘rin almashtirish xossasi", "Переместительное свойство сложения"),
        t("qoshish-jadvali", 39, "Qo‘shish jadvali", "Таблица сложения"),
        t("taqqoslash-xossasi", 40, "Taqqoslash xossasi", "Свойство сравнения"),
        t("ifodalar", 41, "Ifodalar", "Выражения"),
        review("takror-xossalar", "qo‘shish va ayirish xossalari", "свойства сложения и вычитания"),
      ],
    },
  ],
};
