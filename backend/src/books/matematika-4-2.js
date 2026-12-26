// Matematika, 4-sinf, II qism (I. V. Repyova, «Novda Edutainment», 2023), darslar 40–69.
import { L } from "./l.js";
import { mt as t, mreview as review } from "./math4-gen.js";

export default {
  id: "matematika-4-2",
  title: L("Matematika", "Математика"),
  part: L("2-qism", "Часть 2"),
  grade: 4,
  subject: "mathematics",
  authors: "I. V. Repyova",
  sections: [
    {
      id: "harakat",
      title: L("Sonli nur va harakat", "Числовой луч и движение"),
      topics: [
        t("amaliy-40", 40, "Amaliy topshiriqlar", "Практические задания", "word"),
        t("sonli-nur", 41, "Sonli nur va shkala", "Числовой луч и шкала", "scale"),
        t("nol-masofa", 42, "Nuqtadan 0 gacha bo‘lgan masofa", "Расстояние от точки до 0", "distzero"),
        t("nuqtalar-masofa", 43, "Nurning nuqtalari orasidagi masofa", "Расстояние между точками луча", "coordray"),
        t("nuqta-harakati", 44, "Nuqtaning koordinata nuri bo‘ylab harakati", "Движение точки по координатному лучу", "pointmove"),
        t("masalalar-45", 45, "Masalalar yechish", "Решение задач", "pointmove"),
        t("yol-vaqt-tezlik", 46, "Yo‘l, vaqt, tezlik", "Путь, время, скорость", "motion"),
        t("birgalikdagi", 47, "Nuqtalarning birgalikdagi harakati", "Совместное движение точек", "together"),
        t("qarama-qarshi-48", 48, "Qarama-qarshi harakat", "Движение навстречу", "opposite"),
        t("qarama-qarshi-49", 49, "Qarama-qarshi harakat (2)", "Движение навстречу (2)", "opposite"),
        t("qarama-qarshi-50", 50, "Qarama-qarshi harakat (3)", "Движение навстречу (3)", "together"),
        t("qarama-qarshi-51", 51, "Qarama-qarshi harakat (4)", "Движение навстречу (4)", "opposite"),
        t("quvlama-52", 52, "Quvlama harakat", "Движение вдогонку", "chase"),
        t("quvlama-53", 53, "Quvlama harakat (2)", "Движение вдогонку (2)", "chase"),
        t("kechikishli-54", 54, "Kechikishli harakat", "Движение с опозданием", "delay"),
        t("kechikishli-55", 55, "Kechikishli harakat (2)", "Движение с опозданием (2)", "motion"),
        review("yakuniy-3", "Yakuniy dars: harakat", "Итоговый урок: движение"),
      ],
    },
    {
      id: "yaxlitlash",
      title: L("Taqribiy qiymatlar va yaxlitlash", "Приближённые значения и округление"),
      topics: [
        t("aniq-taqribiy", 56, "Aniq va taqribiy qiymatlar", "Точные и приближённые значения", "approx"),
        t("olchash-xatoligi", 57, "O‘lchash xatoligi", "Погрешность измерения", "errmeas"),
        t("taqribiy-tenglik", 58, "Taqribiy tenglik", "Приближённое равенство", "approx"),
        t("onliklar", 59, "O‘nliklargacha aniqlikda yaxlitlash", "Округление до десятков", "round10"),
        t("yuzliklar", 60, "Yuzliklargacha aniqlikda yaxlitlash", "Округление до сотен", "round100"),
        t("berilgan-aniqlik", 61, "Berilgan aniqlikda yaxlitlash", "Округление с заданной точностью", "roundany"),
        t("ortigi-kami-62", 62, "Ortig‘i va kami bilan yaxlitlash", "Округление с избытком и недостатком", "roundupdown"),
        t("ortigi-kami-63", 63, "Ortig‘i va kami bilan yaxlitlash (2)", "Округление с избытком и недостатком (2)", "roundupdown"),
        t("chamalash-64", 64, "Qiymatlarni chamalash", "Оценка значений", "estimate"),
        t("chamalash-65", 65, "Qiymatlarni chamalash (2)", "Оценка значений (2)", "estimate"),
        t("qulay-usullar", 66, "Hisoblashning qulay usullari", "Удобные способы вычислений", "smart"),
        t("yuza-67", 67, "Yuzni hisoblash usuli", "Способ вычисления площади", "area"),
        t("yuza-68", 68, "Yuzni hisoblash usuli (2)", "Способ вычисления площади (2)", "area"),
        t("masalalar-69", 69, "Masalalar yechish", "Решение задач", "word"),
        review("yakuniy-4", "Takrorlash: yaxlitlash va yuza", "Повторение: округление и площадь"),
      ],
    },
  ],
};
