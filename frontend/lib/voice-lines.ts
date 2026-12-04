// Qahramon iboralari. Audio fayllar ElevenLabs orqali bir marta yaratiladi: node scripts/make-voice.mjs
// Fayl yo‘li: /voice/<uz|ru>/<turi>-<tartib raqami>.mp3 (tartib — massivdagi o‘rni). Matnni o‘zgartirsangiz: node scripts/make-voice.mjs --force

export type VoiceKind = "correct" | "wrong" | "finishGood" | "finishTry";
export type VoiceLang = "uz" | "ru";

export const VOICE_LINES: Record<VoiceLang, Record<VoiceKind, string[]>> = {
  uz: {
    correct: ["Barakalla! To‘g‘ri topding!", "Zo‘r! Sen juda aqllisan!", "Ajoyib! Xuddi shunday davom et!", "Qoyil! To‘ppa-to‘g‘ri!", "Yashavor! Yana bitta ball!"],
    wrong: ["Afsus, bu xato. Keling, yana urinib ko‘ramiz!", "Hechqisi yo‘q, xatolardan o‘rganamiz!", "Biroz adashding. Keyingisini albatta topasan!", "Xafa bo‘lma, men senga ishonaman!"],
    finishGood: ["Hurra! Testni zo‘r tugatding! Men sen bilan faxrlanaman!", "Ajoyib natija! Sen haqiqiy qahramonsan!"],
    finishTry: ["Yaxshi harakat! Yana bir bor urinib ko‘ramizmi?", "Hechqisi yo‘q! Mashq qilsak, albatta zo‘r bo‘ladi!"],
  },
  ru: {
    correct: ["Молодец! Правильно!", "Супер! Ты очень умный!", "Отлично! Так держать!", "Здорово! Точно в цель!", "Ура! Ещё один балл!"],
    wrong: ["Ой, это ошибка. Давай попробуем ещё раз!", "Ничего страшного, учимся на ошибках!", "Чуть-чуть не угадал. В следующий раз получится!", "Не грусти, я в тебя верю!"],
    finishGood: ["Ура! Ты отлично прошёл тест! Я тобой горжусь!", "Прекрасный результат! Ты настоящий герой!"],
    finishTry: ["Хорошая попытка! Попробуем ещё раз?", "Ничего! Потренируемся, и всё получится!"],
  },
};
