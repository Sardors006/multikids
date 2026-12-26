// Ona tili, 4-sinf, I qism (M. E. Toirova, «Novda Edutainment», 2023), 1–21-darslar.
import { L } from "./l.js";
import { ot as t } from "./ona-tili-4-bank.js";

export default {
  id: "ona-tili-4-1",
  title: L("Ona tili", "Родной язык"),
  part: L("1-qism", "Часть 1"),
  grade: 4,
  subject: "native-language",
  authors: "M. E. Toirova",
  sections: [
    {
      id: "tovush-harf",
      title: L("Tovushlar va harflar", "Звуки и буквы"),
      topics: [
        t("takrorlash", 1, "3-sinfda o‘tilganlarni takrorlash", "Повторение пройденного в 3 классе", "takror3"),
        t("tovush-harf", 2, "Tovushlar va harflar", "Звуки и буквы", "tovush"),
        t("unli", 3, "Unli tovush va harflar", "Гласные звуки и буквы", "unli"),
        t("undosh", 4, "Undosh tovush va harflar", "Согласные звуки и буквы", "undosh"),
        t("yonma-yon", 5, "Yonma-yon kelgan unli va undosh harflar", "Стоящие рядом гласные и согласные", "yonma"),
        t("talaffuz", 6, "Talaffuzi va yozilishi farq qiladigan undoshlar", "Согласные, которые пишутся и произносятся по-разному", "talaffuz"),
        t("tutuq", 7, "Tutuq belgili so‘zlar talaffuzi va imlosi", "Слова с апострофом", "tutuq"),
        t("qosh-undosh", 8, "Undoshlar yonma-yon kelgan so‘zlar imlosi", "Правописание слов со стечением согласных", "qoshundosh"),
        { id: "takror-tovush", review: true, title: L("Takrorlash: tovushlar va harflar", "Повторение: звуки и буквы") },
      ],
    },
    {
      id: "soz-manosi",
      title: L("So‘z ma’nosi va tarkibi", "Значение и состав слова"),
      topics: [
        t("manodosh-zid-shakldosh", 9, "Ma’nodosh, shakldosh va zid ma’noli so‘zlar", "Синонимы, омонимы и антонимы", "manodosh3"),
        t("manodosh", 10, "Ma’nodosh so‘zlar", "Синонимы", "manodosh"),
        t("zid", 11, "Zid ma’noli so‘zlar", "Антонимы", "zid"),
        t("shakldosh", 12, "Shakldosh so‘zlar", "Омонимы", "shakldosh"),
        t("soz-tarkibi", 13, "So‘z va so‘z tarkibi", "Слово и его состав", "sozTarkibi"),
        t("yasovchi", 14, "So‘z yasovchi qo‘shimchalar", "Словообразующие аффиксы", "yasovchi"),
        t("boglovchi", 15, "So‘zlarni o‘zaro bog‘lovchi qo‘shimchalar", "Связующие аффиксы", "boglovchi"),
        t("asos-qoshimcha", 16, "Asos va qo‘shimchalarni aniqlash", "Определение основы и аффиксов", "asos"),
        { id: "takror-soz", review: true, title: L("Takrorlash: so‘z ma’nosi va tarkibi", "Повторение: значение и состав слова") },
      ],
    },
    {
      id: "ot",
      title: L("So‘z turkumlari. Ot", "Части речи. Существительное"),
      topics: [
        t("turkumlar", 17, "So‘z turkumlari", "Части речи", "turkum"),
        t("ot", 18, "Ot so‘z turkumi", "Имя существительное", "ot"),
        t("egalik", 19, "Otlarning egalik qo‘shimchalari bilan qo‘llanilishi", "Существительные с аффиксами принадлежности", "egalik"),
        t("egalik-son", 20, "Egalik qo‘shimchalarining birlik va ko‘plik ma’nosi", "Аффиксы принадлежности в ед. и мн. числе", "egalikSon"),
        t("egalik-unli", 21, "Egalik qo‘shimchalarining unli va undoshdan keyingi shakllari", "Формы аффиксов принадлежности после гласных и согласных", "egalikUnli"),
        { id: "takror-ot", review: true, title: L("Takrorlash: ot", "Повторение: существительное") },
      ],
    },
  ],
};
