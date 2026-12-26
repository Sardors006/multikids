// Ona tili, 4-sinf, II qism (D. D. Baynazarova, M. E. Toirova, «Novda Edutainment», 2023).
// «Ijodkorlik soati. Loyiha ishi» darslari — takrorlash sifatida (bo‘limdagi barcha savollardan).
import { L } from "./l.js";
import { ot as t, otReview as review } from "./ona-tili-4-bank.js";

export default {
  id: "ona-tili-4-2",
  title: L("Ona tili", "Родной язык"),
  part: L("2-qism", "Часть 2"),
  grade: 4,
  subject: "native-language",
  authors: "D. D. Baynazarova, M. E. Toirova",
  sections: [
    {
      id: "kelishiklar-1",
      title: L("Kelishiklar: bosh, qaratqich, tushum", "Падежи: основной, родительный, винительный"),
      topics: [
        t("takror-1", 1, "1-chorakda o‘tilganlarni takrorlash", "Повторение пройденного в 1 четверти", "takror1"),
        t("kelishik", 3, "Otlarning kelishik qo‘shimchalari bilan qo‘llanilishi", "Существительные с падежными аффиксами", "kelishik"),
        t("bosh-4", 4, "Bosh kelishik", "Основной падеж", "bosh"),
        t("bosh-5", 5, "Bosh kelishik (2)", "Основной падеж (2)", "bosh"),
        review("loyiha-6", "Ijodkorlik soati. Loyiha ishi", "Творческий час. Проект"),
        t("qaratqich-7", 7, "Qaratqich kelishigi", "Родительный падеж", "qaratqich"),
        t("qaratqich-8", 8, "Qaratqich kelishigi (2)", "Родительный падеж (2)", "qaratqich"),
        t("tushum-9", 9, "Tushum kelishigi", "Винительный падеж", "tushum"),
        t("tushum-10", 10, "Tushum kelishigi (2)", "Винительный падеж (2)", "tushum"),
        review("loyiha-11", "Ijodkorlik soati. Loyiha ishi (2)", "Творческий час. Проект (2)"),
      ],
    },
    {
      id: "kelishiklar-2",
      title: L("Kelishiklar: jo‘nalish, o‘rin-payt, chiqish", "Падежи: дательный, местный, исходный"),
      topics: [
        t("jonalish-14", 14, "Jo‘nalish kelishigi", "Дательный падеж", "jonalish"),
        t("jonalish-15", 15, "Jo‘nalish kelishigi (2)", "Дательный падеж (2)", "jonalish"),
        t("orin-payt-16", 16, "O‘rin-payt kelishigi", "Местный падеж", "orinPayt"),
        t("orin-payt-17", 17, "O‘rin-payt kelishigi (2)", "Местный падеж (2)", "orinPayt"),
        t("chiqish-18", 18, "Chiqish kelishigi", "Исходный падеж", "chiqish"),
        t("chiqish-19", 19, "Chiqish kelishigi (2)", "Исходный падеж (2)", "chiqish"),
        review("loyiha-20", "Ijodkorlik soati. Loyiha ishi (3)", "Творческий час. Проект (3)"),
        t("mustahkamlash-21", 21, "Kelishiklar (mustahkamlash)", "Падежи (закрепление)", "kelishikMust"),
        t("mustahkamlash-22", 22, "Kelishiklar (mustahkamlash 2)", "Падежи (закрепление 2)", "kelishikMust"),
      ],
    },
    {
      id: "ot-yasash",
      title: L("Ot yasovchi qo‘shimchalar", "Аффиксы, образующие существительные"),
      topics: [
        t("ot-yasovchi-23", 23, "Ot yasovchi qo‘shimchalar", "Аффиксы, образующие существительные", "otYasovchi"),
        t("ot-yasovchi-24", 24, "Ot yasovchi qo‘shimchalar (2)", "Аффиксы, образующие существительные (2)", "otYasovchi"),
        t("ot-yasovchi-25", 25, "Ot yasovchi qo‘shimchalar (mustahkamlash)", "Аффиксы, образующие существительные (закрепление)", "yasovchi"),
        review("loyiha-26", "Ijodkorlik soati. Loyiha ishi (4)", "Творческий час. Проект (4)"),
        review("bilimingiz", "Bilimingizni mustahkamlang", "Закрепите знания"),
      ],
    },
  ],
};
