// O‘quv dasturi: 1–4-sinflar va fanlar. Yagona manba — frontend buni /api/curriculum orqali oladi.

export const GRADES = [1, 2, 3, 4];

export const SUBJECTS = ["mathematics", "native-language", "reading", "natural-science", "english", "russian"];

/** Fan bu sinfda mavjudmi (savollari yetarli bo‘lmasa "tez orada" ko‘rsatiladi). */
/** Sinfda o‘qitilmaydigan fanlar (1-sinfda rus tili yo‘q). */
const NOT_TAUGHT = { 1: ["russian"] };
export const subjectsForGrade = (grade) => (GRADES.includes(grade) ? SUBJECTS.filter((s) => !NOT_TAUGHT[grade]?.includes(s)) : []);
export const isOffered = (grade, subject) => subjectsForGrade(grade).includes(subject);

/** Fan "tayyor" deb hisoblanishi uchun kamida shuncha savol kerak (aks holda "tez orada"). */
export const READY_MIN_QUESTIONS = 15;
