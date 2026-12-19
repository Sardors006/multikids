// Matematika, 1-sinf, II qism (darslar 42–74).
// Har bir dars — alohida mavzu. O‘yinlar scripts/book-games/math.js da hosil qilinadi (`npm run games` → games.json).
import { L } from "./l.js";

const t = (id, lesson, uz, ru) => ({ id, lesson, title: L(uz, ru), questions: [] });
const review = (id, uz, ru) => ({ id, review: true, title: L(`Takrorlash: ${uz}`, `Повторение: ${ru}`) });

export default {
  id: "matematika-1-2",
  title: L("Matematika", "Математика"),
  part: L("2-qism", "Часть 2"),
  grade: 1,
  subject: "mathematics",
  authors: "I. V. Repyova, Y. V. Zemlina",
  sections: [
    {
      id: "sonlar-11-20",
      title: L("11 dan 20 gacha bo‘lgan sonlar", "Числа от 11 до 20"),
      topics: [
        t("sonlar-11-20", 42, "11 dan 20 gacha bo‘lgan sonlar", "Числа от 11 до 20"),
        t("onlik", 43, "11 dan 20 gacha bo‘lgan sonlarning o‘nlikda yozilishi", "Запись чисел от 11 до 20 десятками"),
        t("son-11-12", 44, "11 va 12 sonlari", "Числа 11 и 12"),
        t("son-13-14", 45, "13 va 14 sonlari", "Числа 13 и 14"),
        t("son-15-16", 46, "15 va 16 sonlari", "Числа 15 и 16"),
        t("son-17-18", 47, "17 va 18 sonlari", "Числа 17 и 18"),
        t("son-19-20", 48, "19 va 20 sonlari", "Числа 19 и 20"),
        t("taqqoslash", 49, "Sonlarni taqqoslash", "Сравнение чисел"),
        review("takror-11-20", "11 dan 20 gacha sonlar", "числа от 11 до 20"),
      ],
    },
    {
      id: "onlikdan-otish",
      title: L("Qavslar va o‘nlikdan o‘tish", "Скобки и переход через десяток"),
      topics: [
        t("qavslar", 50, "Qavslar", "Скобки"),
        t("qavslar-2", 51, "Qavslar (davomi)", "Скобки (продолжение)"),
        t("onlikdan-qoshish-1", 52, "Bir xonali sonlarni o‘nlikdan o‘tib qo‘shish", "Сложение однозначных чисел с переходом через десяток"),
        t("onlikdan-qoshish-2", 53, "Bir xonali sonlarni o‘nlikdan o‘tib qo‘shish (2)", "Сложение с переходом через десяток (2)"),
        t("onlikdan-qoshish-3", 54, "Bir xonali sonlarni o‘nlikdan o‘tib qo‘shish (3)", "Сложение с переходом через десяток (3)"),
        t("ayirish", 55, "Sonlarni ayirish", "Вычитание чисел"),
        t("bolaklab-ayirish", 56, "Sonlarni bo‘laklab ayirish", "Вычитание по частям"),
        t("onlikdan-ayirish", 57, "O‘nlikdan ayirish usuli", "Вычитание с переходом через десяток"),
        t("yaxlit-sonlar", 58, "Yaxlit sonlar", "Круглые числа"),
        review("takror-onlik", "qavslar va o‘nlikdan o‘tish", "скобки и переход через десяток"),
      ],
    },
    {
      id: "sonlar-100",
      title: L("100 gacha bo‘lgan sonlar", "Числа до 100"),
      topics: [
        t("sonlar-21-100", 59, "21 dan 100 gacha bo‘lgan sonlar", "Числа от 21 до 100"),
        t("oqilishi-1", 60, "21 dan 100 gacha sonlarning o‘qilishi va yozilishi", "Чтение и запись чисел от 21 до 100"),
        t("oqilishi-2", 61, "21 dan 100 gacha sonlarning o‘qilishi va yozilishi (2)", "Чтение и запись чисел от 21 до 100 (2)"),
        t("ikki-xonali-taqqoslash", 62, "Ikki xonali sonlarni taqqoslash", "Сравнение двузначных чисел"),
        review("takror-100", "100 gacha sonlar", "числа до 100"),
      ],
    },
    {
      id: "ikki-xonali-amallar",
      title: L("Ikki xonali sonlar bilan amallar", "Действия с двузначными числами"),
      topics: [
        t("ikki-xonali-qoshish-1", 63, "Ikki xonali sonlarni qo‘shish", "Сложение двузначных чисел"),
        t("ikki-xonali-qoshish-2", 64, "Ikki xonali sonlarni qo‘shish (2)", "Сложение двузначных чисел (2)"),
        t("ikki-xonali-qoshish-3", 65, "Ikki xonali sonlarni qo‘shish (3)", "Сложение двузначных чисел (3)"),
        t("ikki-xonali-ayirish-1", 66, "Ikki xonali sonlarni ayirish", "Вычитание двузначных чисел"),
        t("ikki-xonali-ayirish-2", 67, "Ikki xonali sonlarni ayirish (2)", "Вычитание двузначных чисел (2)"),
        t("ikki-xonali-ayirish-3", 68, "Ikki xonali sonlarni ayirish (3)", "Вычитание двузначных чисел (3)"),
        t("boglanish", 69, "Qo‘shish bilan ayirish orasidagi bog‘lanish", "Связь сложения и вычитания"),
        t("kop-komponentli", 70, "Ko‘p komponentli qo‘shish", "Сложение нескольких чисел"),
        t("guruhlash", 71, "Qo‘shishning guruhlash xossasi", "Сочетательное свойство сложения"),
        t("tarkibli-ifodalar", 72, "Tarkibli ifodalar", "Составные выражения"),
        t("qavsli-ifodalar", 73, "Qavsli tarkibli ifodalar", "Составные выражения со скобками"),
        t("masalalar", 74, "Misol va masalalar yechish", "Решение примеров и задач"),
        review("takror-amallar", "ikki xonali sonlar", "двузначные числа"),
      ],
    },
  ],
};
