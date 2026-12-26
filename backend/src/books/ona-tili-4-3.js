// Ona tili, 4-sinf, III qism (D. D. Baynazarova, «Novda Edutainment», 2023): sifat va son.
import { L } from "./l.js";
import { ot as t, otReview as review } from "./ona-tili-4-bank.js";

export default {
  id: "ona-tili-4-3",
  title: L("Ona tili", "Родной язык"),
  part: L("3-qism", "Часть 3"),
  grade: 4,
  subject: "native-language",
  authors: "D. D. Baynazarova",
  sections: [
    {
      id: "sifat-1",
      title: L("Sifat so‘z turkumi", "Имя прилагательное"),
      topics: [
        t("takror-2", 1, "2-chorakda o‘tilganlarni takrorlash", "Повторение пройденного во 2 четверти", "takror2"),
        t("sifat", 2, "Sifat so‘z turkumi", "Имя прилагательное", "sifat"),
        t("sifat-ot-3", 3, "Sifatlarning otga bog‘lanishi", "Связь прилагательного с существительным", "sifatOt"),
        t("sifat-ot-4", 4, "Sifatlarning otga bog‘lanishi (2)", "Связь прилагательного с существительным (2)", "sifatOt"),
        review("loyiha-5", "Ijodkorlik soati. Loyiha ishi", "Творческий час. Проект"),
        t("sifat-mano", 6, "Sifatlarning ma’no munosabati", "Смысловые отношения прилагательных", "sifatMano"),
        t("kochma-7", 7, "O‘z va ko‘chma ma’nodagi sifatlar", "Прилагательные в прямом и переносном значении", "kochma"),
        t("kochma-8", 8, "O‘z va ko‘chma ma’nodagi sifatlar (2)", "Прилагательные в прямом и переносном значении (2)", "kochma"),
        t("sifat-turlari", 9, "Sifatlarning ma’no turlari", "Разряды прилагательных по значению", "sifatTur"),
        t("rang-tam", 10, "Rang-tus, maza-ta’m bildiruvchi sifatlar", "Прилагательные цвета и вкуса", "rangTam"),
        review("loyiha-11", "Ijodkorlik soati. Loyiha ishi (2)", "Творческий час. Проект (2)"),
      ],
    },
    {
      id: "sifat-2",
      title: L("Sifatlarning turlari va imlosi", "Виды и правописание прилагательных"),
      topics: [
        t("shakl", 12, "Shakl bildiruvchi sifatlar", "Прилагательные формы", "shakl"),
        t("xususiyat", 13, "Xil-xususiyatni bildiruvchi sifatlar", "Прилагательные качества и характера", "xususiyat"),
        t("yozilish-14", 14, "Sifatlarning o‘zi bog‘langan so‘zlar bilan birga yozilishi", "Слитное написание прилагательных", "sifatYozilish"),
        t("yozilish-15", 15, "Sifatlarning o‘zi bog‘langan so‘zlar bilan yozilishi (2)", "Слитное написание прилагательных (2)", "sifatYozilish"),
        t("sifat-yasovchi-16", 16, "Sifat yasovchi qo‘shimchalar", "Аффиксы, образующие прилагательные", "sifatYasovchi"),
        t("sifat-yasovchi-17", 17, "Sifat yasovchi qo‘shimchalar (2)", "Аффиксы, образующие прилагательные (2)", "sifatYasovchi"),
        t("sifat-imlo-18", 18, "Sifatlarning imlosi", "Правописание прилагательных", "sifatImlo"),
        t("sifat-imlo-19", 19, "Sifatlarning imlosi (2)", "Правописание прилагательных (2)", "sifatImlo"),
        t("sifat-tahlil", 20, "Matndan sifatlarni topish va tahlil qilish", "Поиск и разбор прилагательных в тексте", "sifatTahlil"),
        review("loyiha-21", "Ijodkorlik soati. Loyiha ishi (3)", "Творческий час. Проект (3)"),
      ],
    },
    {
      id: "son",
      title: L("Son so‘z turkumi", "Имя числительное"),
      topics: [
        t("son", 22, "Son so‘z turkumi", "Имя числительное", "son"),
        t("son-soroq-23", 23, "So‘roqlar yordamida sonlarni topish", "Поиск числительных по вопросам", "sonSoroq"),
        t("son-soroq-24", 24, "So‘roqlar yordamida sonlarni topish (2)", "Поиск числительных по вопросам (2)", "sonSoroq"),
        t("son-turlari", 25, "Sonlarning turlari", "Разряды числительных", "sonTur"),
        t("tartib-26", 26, "Tartib sonlar", "Порядковые числительные", "tartib"),
        t("tartib-27", 27, "Tartib sonlarni mustahkamlash", "Закрепление порядковых числительных", "tartib"),
        review("loyiha-28", "Ijodkorlik soati. Loyiha ishi (4)", "Творческий час. Проект (4)"),
        t("birikma-29", 29, "Sanoq va tartib sonlar yordamida birikmalar hosil qilish", "Словосочетания с количественными и порядковыми числительными", "birikma"),
        t("birikma-30", 30, "Sanoq va tartib sonlar bilan birikmalar (2)", "Словосочетания с числительными (2)", "birikma"),
        t("birikma-31", 31, "Sanoq va tartib sonlar bilan birikmalar (3)", "Словосочетания с числительными (3)", "birikma"),
        t("harfiy", 32, "Harfiy ifodalar", "Буквенная запись чисел", "harfiy"),
        review("loyiha-33", "Ijodkorlik soati. Loyiha ishi (5)", "Творческий час. Проект (5)"),
      ],
    },
  ],
};
