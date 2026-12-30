// 3-sinf matematika (I. V. Repyova, «Novda Edutainment», 2023) uchun savol generatori.
// Har bir dars turi (kind) uchun deterministik tasodifiy sonlar bilan 6 ta savol tuziladi (umumiy yordamchilar — math4-gen.js).
import { L } from "./l.js";
import { f, num, Q, pick, int, NAMES, buildQuestions } from "./math4-gen.js";

/** Birligi ikki tilda har xil bo‘lgan sonli javob: 5 so‘m / 5 сум. */
const unit = (r, right, near, uz, ru) => {
  const [a, w] = num(r, right, near);
  return [L(`${a} ${uz}`, `${a} ${ru}`), w.map((x) => L(`${x} ${uz}`, `${x} ${ru}`))];
};
/** Misol: ikki tilda bir xil yoziladi. */
const ex = (text, ans, explain) => Q(`${text} = ?`, `${text} = ?`, ans, explain);

const add = (r, lo, hi) => {
  const a = int(r, lo, hi), b = int(r, lo, hi);
  return ex(`${f(a)} + ${f(b)}`, num(r, a + b, [a + b + 10, a + b - 100, a + b + 1000]));
};
const sub = (r, lo, hi) => {
  const c = int(r, lo, hi), b = int(r, lo, hi);
  return ex(`${f(b + c)} − ${f(b)}`, num(r, c, [c + 10, c + 100, c - 10]), `Tekshirish / Проверка: ${f(c)} + ${f(b)} = ${f(b + c)}`);
};
const mul = (r, a, b) => ex(`${f(a)} × ${f(b)}`, num(r, a * b, [a * b + b, a * (b + 1), a * b - 10]), `Tekshirish / Проверка: ${f(a * b)} : ${f(b)} = ${f(a)}`);
const div = (r, q, b) => ex(`${f(q * b)} : ${f(b)}`, num(r, q, [q + 1, q + 10, q - 1]), `Tekshirish / Проверка: ${f(q)} × ${f(b)} = ${f(q * b)}`);

// ---------- Sonlarni so‘z bilan yozish ----------
const UZ1 = ["", "bir", "ikki", "uch", "to‘rt", "besh", "olti", "yetti", "sakkiz", "to‘qqiz"];
const UZ10 = ["", "o‘n", "yigirma", "o‘ttiz", "qirq", "ellik", "oltmish", "yetmish", "sakson", "to‘qson"];
const uz3 = (n) => [n >= 100 ? `${UZ1[Math.floor(n / 100)]} yuz` : "", UZ10[Math.floor((n % 100) / 10)], UZ1[n % 10]].filter(Boolean).join(" ");
const RU1 = ["", "один", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять", "десять", "одиннадцать", "двенадцать", "тринадцать", "четырнадцать", "пятнадцать", "шестнадцать", "семнадцать", "восемнадцать", "девятнадцать"];
const RU10 = ["", "", "двадцать", "тридцать", "сорок", "пятьдесят", "шестьдесят", "семьдесят", "восемьдесят", "девяносто"];
const RU100 = ["", "сто", "двести", "триста", "четыреста", "пятьсот", "шестьсот", "семьсот", "восемьсот", "девятьсот"];
const ru3 = (n, fem) => {
  const t = n % 100;
  const small = t < 20 ? [RU1[t]] : [RU10[Math.floor(t / 10)], RU1[t % 10]];
  const words = [RU100[Math.floor(n / 100)], ...small].filter(Boolean);
  if (fem) return words.map((w, i) => (i === words.length - 1 ? ({ один: "одна", два: "две" })[w] ?? w : w)).join(" ");
  return words.join(" ");
};
const thousandRu = (k) => (k % 100 >= 11 && k % 100 <= 14 ? "тысяч" : k % 10 === 1 ? "тысяча" : k % 10 >= 2 && k % 10 <= 4 ? "тысячи" : "тысяч");
export const wordsUz = (n) => [n >= 1000 ? `${uz3(Math.floor(n / 1000))} ming` : "", uz3(n % 1000)].filter(Boolean).join(" ");
export const wordsRu = (n) => {
  const k = Math.floor(n / 1000);
  return [k ? `${ru3(k, true)} ${thousandRu(k)}` : "", ru3(n % 1000, false)].filter(Boolean).join(" ");
};

const RANKS = [["birlar", "единиц"], ["o‘nlar", "десятков"], ["yuzlar", "сотен"], ["minglar", "тысяч"], ["o‘n minglar", "десятков тысяч"], ["yuz minglar", "сотен тысяч"]];
/** Hamma raqami har xil va noldan farqli son (xona haqidagi savolda javob bir ma’noli bo‘lsin). */
function distinct(r, len) {
  const d = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  let s = "";
  for (let i = 0; i < len; i++) s += d.splice(int(r, 0, d.length - 1), 1)[0];
  return Number(s);
}
const place = (r, len) => {
  const n = distinct(r, len), s = String(n), i = int(r, 0, len - 1);
  const at = (k) => s[len - 1 - (((k % len) + len) % len)];
  return Q(`${f(n)} sonida ${RANKS[i][0]} xonasida qaysi raqam turibdi?`, `Какая цифра стоит в разряде ${RANKS[i][1]} в числе ${f(n)}?`, [at(i), [at(i + 1), at(i - 1)]]);
};
const sumOf = (n) => String(n).split("").map((d, i, a) => Number(d) * 10 ** (a.length - 1 - i)).filter(Boolean).map(f).join(" + ");
const poly = [["uchburchak", "треугольника", 3], ["to‘rtburchak (kvadrat)", "четырёхугольника (квадрата)", 4], ["beshburchak", "пятиугольника", 5], ["oltiburchak", "шестиугольника", 6]];

// ---------- Dars turlari ----------
const K = {
  to100(r) {
    const a = int(r, 12, 79), b = int(r, 11, 99 - a > 11 ? 99 - a : 11);
    return r() < 0.5 ? ex(`${a} + ${b}`, num(r, a + b, [a + b + 10, a + b - 1, a + b - 10])) : ex(`${a + b} − ${b}`, num(r, a, [a + 10, a - 1, a + 1]));
  },
  three(r) {
    const k = int(r, 0, 2);
    if (k === 0) return place(r, 3);
    if (k === 1) { const n = distinct(r, 3); return Q(`${n} dan keyingi son qaysi?`, `Какое число следует за ${n}?`, num(r, n + 1, [n - 1, n + 10])); }
    return r() < 0.5 ? add(r, 110, 480) : sub(r, 110, 480);
  },
  length(r) {
    const n = int(r, 2, 9), m = int(r, 1, 9);
    return pick(r, [
      () => Q(`${n} m necha santimetr?`, `Сколько сантиметров в ${n} м?`, unit(r, n * 100, [n * 10, n * 1000], "sm", "см"), "1 m = 100 sm", "1 м = 100 см"),
      () => Q(`${n} dm necha santimetr?`, `Сколько сантиметров в ${n} дм?`, unit(r, n * 10, [n * 100, n + 10], "sm", "см"), "1 dm = 10 sm", "1 дм = 10 см"),
      () => Q(`${n} km necha metr?`, `Сколько метров в ${n} км?`, unit(r, n * 1000, [n * 100, n * 10], "m", "м"), "1 km = 1 000 m", "1 км = 1 000 м"),
      () => Q(`${n} sm necha millimetr?`, `Сколько миллиметров в ${n} см?`, unit(r, n * 10, [n * 100, n * 1000], "mm", "мм"), "1 sm = 10 mm", "1 см = 10 мм"),
      () => Q(`${n} m ${m} dm necha detsimetr?`, `Сколько дециметров в ${n} м ${m} дм?`, unit(r, n * 10 + m, [n * 100 + m, n + m], "dm", "дм"), "1 m = 10 dm", "1 м = 10 дм"),
    ])();
  },
  table(r) {
    const a = int(r, 3, 9), b = int(r, 3, 9);
    return r() < 0.5 ? mul(r, a, b) : div(r, a, b);
  },
  zeroone(r) {
    const a = int(r, 12, 980);
    return pick(r, [
      () => ex(`${a} × 0`, ["0", [String(a), "1"]], "Har qanday sonni 0 ga ko‘paytirsak, 0 chiqadi."),
      () => ex(`${a} × 1`, [String(a), ["1", String(a + 1)]], "Sonni 1 ga ko‘paytirsak, son o‘zgarmaydi."),
      () => ex(`${a} : ${a}`, ["1", ["0", String(a)]], "Son o‘ziga bo‘linsa, 1 chiqadi."),
      () => ex(`0 : ${a}`, ["0", [String(a), "1"]], "0 ni noldan farqli songa bo‘lsak, 0 chiqadi."),
      () => ex(`${a} + 0`, [String(a), ["0", String(a * 10)]]),
      () => [L("Qaysi songa bo‘lish mumkin emas?", "На какое число делить нельзя?"), "0", ["1", "10"]],
    ])();
  },
  roundmul(r) {
    const a = int(r, 2, 9), b = int(r, 2, 9);
    return pick(r, [
      () => ex(`${a}0 × ${b}`, num(r, a * b * 10, [a * b, a * b * 100]), `${a} × ${b} = ${a * b}, oxiriga 0 yozamiz.`),
      () => ex(`${a}00 × ${b}`, num(r, a * b * 100, [a * b * 10, a * b * 1000])),
      () => ex(`${a}0 × ${b}0`, num(r, a * b * 100, [a * b * 10, a * b * 1000])),
      () => ex(`${f(a * b * 10)} : ${b}`, num(r, a * 10, [a, a * 100])),
    ])();
  },
  distrib(r) {
    const a = int(r, 2, 9), b = int(r, 2, 9), c = int(r, 2, 9);
    if (r() < 0.5) return ex(`${a} × (10 + ${b})`, num(r, a * (10 + b), [a * 10 + b, 10 + a * b, a * (10 + b) + a]), `${a} × 10 + ${a} × ${b} = ${a * 10} + ${a * b} = ${a * (10 + b)}`);
    const right = `${a} × ${b} + ${a} × ${c}`;
    return Q(`Qaysi ifoda ${a} × (${b} + ${c}) ga teng?`, `Какое выражение равно ${a} × (${b} + ${c})?`, [right, [`${a} × ${b} + ${c}`, `${a} + ${b} × ${c}`]], "Taqsimot xossasi: har bir qo‘shiluvchini songa ko‘paytiramiz.", "Распределительное свойство: умножаем каждое слагаемое.");
  },
  clock(r) {
    const h = int(r, 2, 5), m = int(r, 1, 5) * 10;
    return pick(r, [
      () => Q(`${h} soat necha minut?`, `Сколько минут в ${h} ч?`, unit(r, h * 60, [h * 100, h * 60 + 10], "minut", "мин"), "1 soat = 60 minut", "1 ч = 60 мин"),
      () => Q(`${h} soat ${m} minut necha minut?`, `Сколько минут в ${h} ч ${m} мин?`, unit(r, h * 60 + m, [h * 100 + m, h * 60 - m], "minut", "мин"), `${h} × 60 + ${m} = ${h * 60 + m}`),
      () => { const s = int(r, 8, 15); return Q(`Dars soat ${s}:00 da boshlanib, ${m} minut davom etdi. Qachon tugadi?`, `Урок начался в ${s}:00 и длился ${m} мин. Когда он закончился?`, [`${s}:${m}`, [`${s + 1}:${m}`, `${s}:${m === 50 ? 40 : m + 10}`]]); },
      () => { const s = int(r, 8, 10), d = int(r, 3, 8); return Q(`Muzey soat ${s}:00 da ochilib, ${s + d}:00 da yopiladi. U necha soat ishlaydi?`, `Музей открывается в ${s}:00 и закрывается в ${s + d}:00. Сколько часов он работает?`, unit(r, d, [d + 1, d - 1], "soat", "ч")); },
    ])();
  },
  rect(r) {
    const b = int(r, 2, 9), a = b + int(r, 1, 6);
    return pick(r, [
      () => Q(`To‘g‘ri to‘rtburchakning bo‘yi ${a} sm, eni ${b} sm. Perimetri qancha?`, `Длина прямоугольника ${a} см, ширина ${b} см. Чему равен периметр?`, unit(r, 2 * (a + b), [a + b, 2 * a + b], "sm", "см"), `P = 2 × (${a} + ${b}) = ${2 * (a + b)}`),
      () => Q(`To‘g‘ri to‘rtburchakning bo‘yi ${a} sm, eni ${b} sm. Yuzi qancha?`, `Длина прямоугольника ${a} см, ширина ${b} см. Чему равна площадь?`, unit(r, a * b, [a * b + a, a * b + b, a + b], "sm²", "см²"), `S = ${a} × ${b} = ${a * b}`),
      () => [L("To‘g‘ri to‘rtburchakning nechta to‘g‘ri burchagi bor?", "Сколько прямых углов у прямоугольника?"), "4", ["2", "3"]],
      () => [L("To‘g‘ri to‘rtburchakning qarama-qarshi tomonlari qanday?", "Какие противоположные стороны у прямоугольника?"), L("Teng", "Равные"), [L("Har xil", "Разные"), L("Kesishadi", "Пересекаются")]],
    ])();
  },
  classes(r) {
    const k = int(r, 11, 480), u = int(r, 101, 989);
    if (r() < 0.6) return Q(`${k} ta minglik va ${u} ta birlikdan iborat son qaysi?`, `Какое число состоит из ${k} тысяч и ${u} единиц?`, [f(k * 1000 + u), [f(u * 1000 + k), f(k * 10000 + u)]]);
    return Q(`${f(k * 1000 + u)} sonining minglar sinfida nechta minglik bor?`, `Сколько тысяч в классе тысяч числа ${f(k * 1000 + u)}?`, [String(k), [String(u), String(k * 10)]]);
  },
  place(r) {
    return place(r, int(r, 4, 6));
  },
  words(r) {
    const n = int(r, 0, 1) ? distinct(r, int(r, 4, 6)) : distinct(r, int(r, 2, 3)) * 1000 + distinct(r, 2);
    const k = Math.floor(n / 1000), u = n % 1000;
    const w1 = k * 1000 + (u < 100 ? u * 10 : Number([...String(u)].reverse().join("")));
    const w2 = (k + 1) * 1000 + u;
    if (r() < 0.5) return Q(`«${wordsUz(n)}» raqamlar bilan qanday yoziladi?`, `Как записать цифрами «${wordsRu(n)}»?`, [f(n), [f(w1), f(w2)]]);
    return Q(`${f(n)} soni qanday o‘qiladi?`, `Как читается число ${f(n)}?`, [L(wordsUz(n), wordsRu(n)), [w1, w2].map((x) => L(wordsUz(x), wordsRu(x)))]);
  },
  compare(r) {
    const n = distinct(r, int(r, 4, 6)), a = n - 90, b = n - 9;
    const big = r() < 0.5;
    if (big) return Q("Qaysi son eng katta?", "Какое число самое большое?", [f(n), [f(a), f(b)]]);
    const m = n + int(r, 1, 9) * 10;
    return Q(`${f(n)} va ${f(m)} orasiga qaysi belgi qo‘yiladi?`, `Какой знак поставить между ${f(n)} и ${f(m)}?`, ["<", [">", "="]], `${f(n)} < ${f(m)}`);
  },
  expand(r) {
    const n = distinct(r, int(r, 4, 5)) - 0, s = String(n);
    if (r() < 0.5) return Q(`${f(n)} soni xona qo‘shiluvchilari yig‘indisi ko‘rinishida qanday yoziladi?`, `Как записать ${f(n)} в виде суммы разрядных слагаемых?`, [sumOf(n), [s.split("").join(" + "), sumOf(Number(s.slice(0, -2) + s.at(-1) + s.at(-2)))]]);
    return ex(sumOf(n), [f(n), [f(Number(s.slice(0, -2) + s.at(-1) + s.at(-2))), f(n + 1000)]]);
  },
  add: (r) => add(r, 1200, 48000),
  sub: (r) => sub(r, 1200, 48000),
  addsub: (r) => (r() < 0.5 ? add(r, 1200, 48000) : sub(r, 1200, 48000)),
  addsubx(r) {
    const a = int(r, 1100, 9000), b = int(r, 1100, 9000), k = int(r, 0, 2);
    if (k === 0) return Q(`x + ${f(a)} = ${f(a + b)}. x nechaga teng?`, `x + ${f(a)} = ${f(a + b)}. Чему равен x?`, num(r, b, [2 * a + b, b + 100]), `x = ${f(a + b)} − ${f(a)} = ${f(b)}`);
    if (k === 1) return Q(`x − ${f(a)} = ${f(b)}. x nechaga teng?`, `x − ${f(a)} = ${f(b)}. Чему равен x?`, num(r, a + b, [a + b + 100, a + b - 1000]), `x = ${f(b)} + ${f(a)} = ${f(a + b)}`);
    return add(r, 12000, 380000);
  },
  tens(r) {
    const z = pick(r, [10, 100, 1000]), a = int(r, 12, 480);
    if (r() < 0.5) return ex(`${a} × ${f(z)}`, num(r, a * z, [a * z * 10, z > 10 ? (a * z) / 10 : a * z + z]), `Oxiriga ${String(z).length - 1} ta nol yozamiz.`);
    return ex(`${f(a * z)} : ${f(z)}`, num(r, a, [a * 10, a + 10]), `Oxiridan ${String(z).length - 1} ta nolni olib tashlaymiz.`);
  },
  roundbig(r) {
    const a = int(r, 2, 30), b = int(r, 2, 9), z = pick(r, [10, 100]), y = pick(r, [10, 100]);
    return ex(`${f(a * z)} × ${b * y}`, num(r, a * b * z * y, [a * b * z * y * 10, (a * b * z * y) / 10]), `${a} × ${b} = ${a * b}, keyin nollarni yozamiz.`);
  },
  rounddiv(r) {
    const q = int(r, 2, 30), b = int(r, 2, 9), z = pick(r, [10, 100]), extra = pick(r, [1, 10]);
    return ex(`${f(q * b * z * extra)} : ${f(b * z)}`, num(r, q * extra, [q * extra * 10, q * extra + 1, q * extra + 10]), `${f(q * extra)} × ${f(b * z)} = ${f(q * b * z * extra)}`);
  },
  mul21: (r) => mul(r, int(r, 12, 98), int(r, 3, 9)),
  mul31: (r) => mul(r, int(r, 112, 968), int(r, 3, 9)),
  mulN1: (r) => mul(r, int(r, 1120, 9800), int(r, 3, 9)),
  mul22: (r) => mul(r, int(r, 12, 78), int(r, 12, 49)),
  mulN2: (r) => mul(r, int(r, 112, 890), int(r, 12, 49)),
  mulN3: (r) => mul(r, int(r, 112, 480), int(r, 112, 390)),
  mulzero: (r) => mul(r, r() < 0.5 ? int(r, 2, 9) * 100 + int(r, 2, 9) : int(r, 2, 9) * 1000 + int(r, 11, 89), int(r, 3, 9)),
  price(r) {
    const p = int(r, 12, 90) * 100, n = int(r, 3, 9);
    return pick(r, [
      () => Q(`Bitta daftar ${f(p)} so‘m. ${n} ta daftar qancha turadi?`, `Одна тетрадь стоит ${f(p)} сум. Сколько стоят такие тетради, если их ${n}?`, unit(r, p * n, [p * n + p, p + n * 100], "so‘m", "сум"), "Qiymat = narx × miqdor", "Стоимость = цена × количество"),
      () => Q(`${n} ta qalam uchun ${f(p * n)} so‘m to‘landi. Bitta qalamning narxi qancha?`, `За карандаши (${n} шт.) заплатили ${f(p * n)} сум. Какова цена одного?`, unit(r, p, [p + 100, p * 2], "so‘m", "сум"), "Narx = qiymat : miqdor", "Цена = стоимость : количество"),
      () => Q(`Bitta ruchka ${f(p)} so‘m. ${f(p * n)} so‘mga nechta ruchka olish mumkin?`, `Одна ручка стоит ${f(p)} сум. Сколько ручек можно купить на ${f(p * n)} сум?`, num(r, n, [n + 1, n - 1]), "Miqdor = qiymat : narx", "Количество = стоимость : цена"),
      () => [L("Qiymatni topish uchun nima qilamiz?", "Как найти стоимость?"), L("Narxni miqdorga ko‘paytiramiz", "Цену умножить на количество"), [L("Narxga miqdorni qo‘shamiz", "К цене прибавить количество"), L("Narxni miqdorga bo‘lamiz", "Цену разделить на количество")]],
    ])();
  },
  word(r) {
    const n = pick(r, NAMES), a = int(r, 120, 890), b = int(r, 20, 110), k = int(r, 2, 6);
    return pick(r, [
      () => Q(`Muzeyda ${a} ta rasm bor edi. Yana ${b} ta rasm keltirildi. Jami nechta bo‘ldi?`, `В музее было картин: ${a}. Привезли ещё ${b}. Сколько стало всего?`, num(r, a + b, [a - b, a + b + 10])),
      () => Q(`Birinchi kuni ${b} ta, ikkinchi kuni undan ${k} marta ko‘p ko‘chat ekildi. Ikkinchi kuni nechta ekilgan?`, `В первый день посадили саженцев: ${b}, во второй — в ${k} ${k < 5 ? "раза" : "раз"} больше. Сколько посадили во второй день?`, num(r, b * k, [b + k, b * k + b]), `${b} × ${k} = ${b * k}`),
      () => Q(`Birinchi kuni ${b} ta, ikkinchi kuni undan ${k} taga kam asteroid topildi. Ikki kunda jami nechta?`, `В первый день открыли астероидов: ${b}, во второй — на ${k} меньше. Сколько всего за два дня?`, num(r, 2 * b - k, [b - k, 2 * b + k]), `${b} − ${k} = ${b - k}; ${b} + ${b - k} = ${2 * b - k}`),
      () => { const each = int(r, 4, 15), m = int(r, 4, 9); return Q(`${k} ta bir xil qutida ${k * each} ta olma bor. ${m} ta shunday qutida nechta olma bo‘ladi?`, `В одинаковых коробках (${k} шт.) ${k * each} яблок. Сколько яблок в таких коробках, если их ${m}?`, num(r, each * m, [k * each + m, each * m + each]), `${k * each} : ${k} = ${each}; ${each} × ${m} = ${each * m}`); },
      () => { const box = int(r, 4, 9), q = int(r, 12, 40); return Q(`${n} ${box * q} ta kitobni ${box} ta javonga teng joylashtirdi. Har bir javonda nechta kitob bor?`, `${box * q} книг расставили поровну на полки (${box} шт.). Сколько книг на каждой полке?`, num(r, q, [q + box, q + 1])); },
    ])();
  },
  hms(r) {
    const n = int(r, 2, 9), m = int(r, 1, 5) * 10 + 5;
    return pick(r, [
      () => Q(`${n} minut necha sekund?`, `Сколько секунд в ${n} мин?`, unit(r, n * 60, [n * 100, n * 60 + 60], "sekund", "с"), "1 minut = 60 sekund", "1 мин = 60 с"),
      () => Q(`${n} kun necha soat?`, `Сколько часов в ${n} сутках?`, unit(r, n * 24, [n * 12, n * 60], "soat", "ч"), "1 sutka = 24 soat", "1 сутки = 24 ч"),
      () => Q("1 soat necha sekund?", "Сколько секунд в 1 часе?", unit(r, 3600, [360, 600], "sekund", "с"), "60 × 60 = 3 600"),
      () => { const a = int(r, 3, 9), b = int(r, 2, 9); return Q(`${a} soat 40 minut + ${b} soat 30 minut = ?`, `${a} ч 40 мин + ${b} ч 30 мин = ?`, [L(`${a + b + 1} soat 10 minut`, `${a + b + 1} ч 10 мин`), [L(`${a + b} soat 10 minut`, `${a + b} ч 10 мин`), L(`${a + b + 1} soat 70 minut`, `${a + b + 1} ч 70 мин`)]], "40 + 30 = 70 minut = 1 soat 10 minut", "40 + 30 = 70 мин = 1 ч 10 мин"); },
      () => Q(`${n} minut ${m} sekund necha sekund?`, `Сколько секунд в ${n} мин ${m} с?`, unit(r, n * 60 + m, [n * 100 + m, n * 60 - m], "sekund", "с"), `${n} × 60 + ${m} = ${n * 60 + m}`),
    ])();
  },
  // ---------- II qism ----------
  sumdiv(r) {
    const b = int(r, 3, 9), x = int(r, 2, 9) * 10, y = int(r, 2, 9);
    return ex(`(${x * b} + ${y * b}) : ${b}`, num(r, x + y, [x + y * b, x + y + 1, x + y + 10]), `${x * b} : ${b} + ${y * b} : ${b} = ${x} + ${y} = ${x + y}`);
  },
  div21(r) {
    const b = int(r, 2, 7), q = int(r, 11, Math.floor(98 / b));
    return div(r, q, b);
  },
  rem(r) {
    const b = int(r, 3, 9), q = int(r, 2, 9), m = int(r, 1, b - 1), a = b * q + m;
    return pick(r, [
      () => Q(`${a} ni ${b} ga bo‘lganda qoldiq nechaga teng?`, `Чему равен остаток от деления ${a} на ${b}?`, num(r, m, [m + 1, q === m ? m + 2 : q]), `${b} × ${q} = ${b * q}; ${a} − ${b * q} = ${m}`),
      () => Q(`${b} ga bo‘lganda eng katta qoldiq necha bo‘lishi mumkin?`, `Какой самый большой остаток может быть при делении на ${b}?`, num(r, b - 1, [b, b + 1]), "Qoldiq bo‘luvchidan kichik bo‘ladi.", "Остаток меньше делителя."),
    ])();
  },
  divrem(r, big) {
    const b = int(r, 3, 9), q = big ? int(r, 112, 1900) : int(r, 5, 24), m = int(r, 1, b - 1);
    const t = (x, y) => L(`${f(x)} (qoldiq ${y})`, `${f(x)} (ост. ${y})`);
    return Q(`${f(b * q + m)} : ${b} = ? (qoldiqli)`, `${f(b * q + m)} : ${b} = ? (с остатком)`, [t(q, m), [t(q + 1, m), t(q, m === 1 ? 2 : m - 1)]], `${f(q)} × ${b} + ${m} = ${f(b * q + m)}`);
  },
  longdiv: (r) => div(r, int(r, 34, 1480), int(r, 3, 9)),
  divzero: (r) => div(r, r() < 0.5 ? int(r, 1, 9) * 100 + int(r, 1, 9) : int(r, 1, 9) * 1000 + int(r, 11, 98), int(r, 3, 9)),
  divtail: (r) => div(r, int(r, 12, 190) * 10, int(r, 3, 9)),
  geodiv(r) {
    const b = int(r, 3, 9), q = int(r, 4, 12), m = int(r, 1, b - 1);
    if (r() < 0.5) return Q(`${b * q + m} ta guldan ${b} tadan guldasta yasaldi. Nechta gul ortib qoldi?`, `Цветов было ${b * q + m}. Из них сделали букеты по ${b}. Сколько цветов осталось?`, num(r, m, [m + 1, q === m ? m + 2 : q]), `${b} × ${q} = ${b * q}; ${b * q + m} − ${b * q} = ${m}`);
    return Q(`Uzunligi ${b * q + m} sm tasmadan ${b} sm li nechta bo‘lak kesish mumkin?`, `Сколько кусков по ${b} см можно отрезать от ленты длиной ${b * q + m} см?`, num(r, q, [q + 1, q - 1]), `${b} × ${q} = ${b * q}, qoldiq ${m} sm`, `${b} × ${q} = ${b * q}, остаток ${m} см`);
  },
  worddiv(r) {
    const k = int(r, 3, 8), q = int(r, 12, 60), n = pick(r, NAMES);
    return pick(r, [
      () => Q(`Oila ${k} oyda ${k * q} m³ gaz sarfladi. Bir oyda qancha sarflagan (har oy teng)?`, `Семья за ${k} мес. израсходовала ${k * q} м³ газа поровну. Сколько за месяц?`, unit(r, q, [q + k, q + 1], "m³", "м³"), `${k * q} : ${k} = ${q}`),
      () => Q(`${n} ${k * q} betlik kitobni ${k} kunda teng bo‘lib o‘qidi. Kuniga necha bet o‘qigan?`, `В книге страниц: ${k * q}. Её прочитали за ${k} дн., каждый день поровну. Сколько страниц читали в день?`, unit(r, q, [q + 2, q + 10], "bet", "стр."), `${k * q} : ${k} = ${q}`),
      () => Q(`Bitta karvonda ${k * q} kg yuk bor. Yuk ${k} ta tuyaga teng ortildi. Har biriga necha kilogramm?`, `${k * q} кг груза разделили поровну на верблюдов (${k}). Сколько кг на каждого?`, unit(r, q, [q + k, q + 10], "kg", "кг"), `${k * q} : ${k} = ${q}`),
      () => { const m = int(r, 2, 6); return Q(`${k} ta to‘pga ${f(k * q * 1000)} so‘m to‘landi. ${m} ta shunday to‘p qancha turadi?`, `За мячи (${k} шт.) заплатили ${f(k * q * 1000)} сум. Сколько стоят такие мячи, если их ${m}?`, unit(r, q * m * 1000, [q * (m + 1) * 1000, (q + m) * 1000], "so‘m", "сум"), `${f(k * q * 1000)} : ${k} = ${f(q * 1000)}; ${f(q * 1000)} × ${m} = ${f(q * m * 1000)}`); },
    ])();
  },
  div22: (r) => { const b = int(r, 11, 32), q = int(r, 2, Math.floor(98 / b)); return div(r, q, b); },
  divN2: (r) => div(r, int(r, 12, 98), int(r, 12, 48)),
  divN3: (r) => div(r, int(r, 4, 48), int(r, 112, 390)),
  divisors(r) {
    const n = pick(r, [12, 18, 20, 24, 30, 36, 42]);
    const ds = [2, 3, 4, 5, 6, 7, 8, 9, 10], yes = ds.filter((d) => n % d === 0), no = ds.filter((d) => n % d);
    const m = int(r, 3, 9);
    return pick(r, [
      () => { const i = int(r, 0, no.length - 2); return Q(`Qaysi son ${n} ning bo‘luvchisi?`, `Какое число является делителем ${n}?`, [String(pick(r, yes)), [String(no[i]), String(no[i + 1])]]); },
      () => { const c = m * int(r, 4, 12); return Q(`Qaysi son ${m} ga karrali?`, `Какое число кратно ${m}?`, [String(c), [String(c + 1), String(c - 1)]], `${c} : ${m} = ${c / m}`); },
      () => { const i = int(r, 0, yes.length - 2); return Q(`Qaysi son ${n} ning bo‘luvchisi emas?`, `Какое число не является делителем ${n}?`, [String(pick(r, no)), [String(yes[i]), String(yes[i + 1])]]); },
    ])();
  },
  calendar(r) {
    const n = int(r, 2, 9);
    return pick(r, [
      () => Q(`${n} hafta necha kun?`, `Сколько дней в ${n} неделях?`, unit(r, n * 7, [n * 10, n * 7 + 7], "kun", "дн."), "1 hafta = 7 kun", "1 неделя = 7 дней"),
      () => Q(`${n} yil necha oy?`, `Сколько месяцев в ${n} годах?`, unit(r, n * 12, [n * 10, n * 12 + 12], "oy", "мес."), "1 yil = 12 oy", "1 год = 12 месяцев"),
      () => Q("Bir haftada necha soat bor?", "Сколько часов в одной неделе?", unit(r, 168, [70, 148], "soat", "ч"), "24 × 7 = 168"),
      () => [L("Qaysi oyda 28 yoki 29 kun bor?", "В каком месяце 28 или 29 дней?"), L("Fevral", "Февраль"), [L("Yanvar", "Январь"), L("Aprel", "Апрель")]],
      () => [L("Kabisa yilida necha kun bor?", "Сколько дней в високосном году?"), "366", ["365", "360"]],
      () => [L("Qaysi oyda 31 kun bor?", "В каком месяце 31 день?"), L("May", "Май"), [L("Iyun", "Июнь"), L("Sentabr", "Сентябрь")]],
    ])();
  },
  segment(r) {
    const k = int(r, 2, 6), p = int(r, 2, 15);
    if (r() < 0.6) return Q(`Uzunligi ${k * p} sm kesma ${k} ta teng bo‘lakka bo‘lindi. Bir bo‘lak necha santimetr?`, `Отрезок длиной ${k * p} см разделили на равные части (${k}). Какова длина одной части?`, unit(r, p, [p + 1, p + k], "sm", "см"), `${k * p} : ${k} = ${p}`);
    return Q(`Uzunligi ${2 * p} sm kesmaning o‘rtasi uchidan necha santimetr uzoqlikda?`, `На каком расстоянии от конца находится середина отрезка длиной ${2 * p} см?`, unit(r, p, [2 * p, p + 2], "sm", "см"), `${2 * p} : 2 = ${p}`);
  },
  perim(r) {
    const b = int(r, 3, 14), a = b + int(r, 1, 12), P = 2 * (a + b);
    if (r() < 0.5) return Q(`Bo‘yi ${a} sm, eni ${b} sm bo‘lgan to‘g‘ri to‘rtburchakning perimetri qancha?`, `Чему равен периметр прямоугольника со сторонами ${a} см и ${b} см?`, unit(r, P, [a + b, P + 2], "sm", "см"), `2 × (${a} + ${b}) = ${P}`);
    return Q(`To‘g‘ri to‘rtburchakning perimetri ${P} sm, bo‘yi ${a} sm. Eni qancha?`, `Периметр прямоугольника ${P} см, длина ${a} см. Чему равна ширина?`, unit(r, b, [P - a, b + 2], "sm", "см"), `${P} : 2 − ${a} = ${b}`);
  },
  regular(r) {
    const [uz, ru, n] = pick(r, poly), a = int(r, 2, 15);
    if (r() < 0.6) return Q(`Tomoni ${a} sm bo‘lgan muntazam ${uz} perimetri qancha?`, `Чему равен периметр правильного ${ru} со стороной ${a} см?`, unit(r, a * n, [a * (n + 1), a * (n - 1)], "sm", "см"), `${a} × ${n} = ${a * n}`);
    return Q(`Muntazam ${uz} perimetri ${a * n} sm. Uning tomoni necha santimetr?`, `Периметр правильного ${ru} равен ${a * n} см. Чему равна сторона?`, unit(r, a, [a + 1, a + n], "sm", "см"), `${a * n} : ${n} = ${a}`);
  },
  oddperim(r) {
    const s = [int(r, 3, 12), int(r, 3, 12), int(r, 3, 12), int(r, 3, 12), int(r, 3, 12)].slice(0, int(r, 4, 5)), P = s.reduce((x, y) => x + y, 0);
    if (r() < 0.6) return Q(`Ko‘pburchakning tomonlari ${s.join(", ")} sm. Perimetri qancha?`, `Стороны многоугольника: ${s.join(", ")} см. Чему равен периметр?`, unit(r, P, [P - s[0], P + 2], "sm", "см"), `${s.join(" + ")} = ${P}`);
    const last = s.at(-1);
    return Q(`Ko‘pburchakning perimetri ${P} sm, tomonlari ${s.slice(0, -1).join(", ")} sm va yana bitta. U tomon necha santimetr?`, `Периметр многоугольника ${P} см, стороны ${s.slice(0, -1).join(", ")} см и ещё одна. Чему она равна?`, unit(r, last, [last + 2, P - s[0]], "sm", "см"));
  },
  areaprop(r) {
    const a = int(r, 3, 12), b = int(r, 2, 9);
    return pick(r, [
      () => Q(`Bo‘yi ${a} dm, eni ${b} dm. To‘g‘ri to‘rtburchakning yuzi qancha?`, `Длина ${a} дм, ширина ${b} дм. Какова площадь прямоугольника?`, unit(r, a * b, [a * b + a, 2 * (a + b) === a * b ? a * b + b : 2 * (a + b)], "dm²", "дм²"), `${a} × ${b} = ${a * b}`),
      () => Q(`Kvadratning tomoni ${b} sm. Yuzi qancha?`, `Сторона квадрата ${b} см. Чему равна площадь?`, unit(r, b * b, [b === 4 ? 20 : 4 * b, b * b + b], "sm²", "см²"), `${b} × ${b} = ${b * b}`),
      () => Q(`Shakl yuzi ${a} sm² va ${b} sm² bo‘lgan ikki bo‘lakdan iborat. Shaklning yuzi qancha?`, `Фигура состоит из двух частей площадью ${a} см² и ${b} см². Какова площадь фигуры?`, unit(r, a + b, [a + b + 2, a * b === a + b ? a * b + 1 : a * b], "sm²", "см²"), "Shaklning yuzi bo‘laklari yuzlarining yig‘indisiga teng.", "Площадь фигуры равна сумме площадей её частей."),
      () => [L("Yuz qaysi birlikda o‘lchanadi?", "В каких единицах измеряют площадь?"), L("Kvadrat santimetr", "Квадратный сантиметр"), [L("Santimetr", "Сантиметр"), L("Kilogramm", "Килограмм")]],
      () => [L("Ikki shakl ustma-ust qo‘yilganda bir-biriga to‘liq mos keldi. Ularning yuzi qanday?", "Две фигуры при наложении полностью совпали. Какие у них площади?"), L("Teng", "Равные"), [L("Birinchisiniki katta", "У первой больше"), L("Ikkinchisiniki katta", "У второй больше")]],
    ])();
  },
  area(r) {
    const b = int(r, 3, 9), a = b + int(r, 2, 6), c = int(r, 1, b - 1), d = int(r, 1, b - 1);
    return pick(r, [
      () => Q(`${a}×${b} sm to‘g‘ri to‘rtburchakdan ${c}×${d} sm bo‘lak qirqib olindi. Qolgan yuz qancha?`, `Из прямоугольника ${a}×${b} см вырезали кусок ${c}×${d} см. Какая площадь осталась?`, unit(r, a * b - c * d, [a * b, a * b + c * d], "sm²", "см²"), `${a * b} − ${c * d} = ${a * b - c * d}`),
      () => Q(`Shakl ${a}×${b} sm va ${c}×${d} sm to‘g‘ri to‘rtburchaklardan tuzilgan. Yuzi qancha?`, `Фигура составлена из прямоугольников ${a}×${b} см и ${c}×${d} см. Какова площадь?`, unit(r, a * b + c * d, [a * b, a * b + c * d + a], "sm²", "см²"), `${a * b} + ${c * d} = ${a * b + c * d}`),
      () => Q(`${2 * a}×${b} sm to‘g‘ri to‘rtburchak diagonali bo‘yicha ikkita teng uchburchakka qirqildi. Bitta uchburchakning yuzi qancha?`, `Прямоугольник ${2 * a}×${b} см разрезали по диагонали на два равных треугольника. Какова площадь одного?`, unit(r, a * b, [2 * a * b, a * b + b], "sm²", "см²"), `${2 * a} × ${b} : 2 = ${a * b}`),
    ])();
  },
  logic(r) {
    const s = int(r, 2, 9), d = int(r, 2, 6);
    return pick(r, [
      () => Q(`Qatorni davom ettiring: ${s}, ${s + d}, ${s + 2 * d}, ${s + 3 * d}, ...`, `Продолжите ряд: ${s}, ${s + d}, ${s + 2 * d}, ${s + 3 * d}, ...`, num(r, s + 4 * d, [s + 4 * d + 1, s + 5 * d]), `Har safar ${d} qo‘shiladi.`, `Каждый раз прибавляется ${d}.`),
      () => Q(`Qatorni davom ettiring: ${s}, ${s * 2}, ${s * 4}, ${s * 8}, ...`, `Продолжите ряд: ${s}, ${s * 2}, ${s * 4}, ${s * 8}, ...`, num(r, s * 16, [s * 10, s * 12]), "Har bir son avvalgisidan 2 marta katta.", "Каждое число в 2 раза больше предыдущего."),
      () => Q(`Xodani ${d + 1} bo‘lakka bo‘lish uchun necha marta arralash kerak?`, `Сколько распилов нужно, чтобы разделить бревно на части (${d + 1})?`, num(r, d, [d + 1, d + 2]), "Arralashlar soni bo‘laklar sonidan 1 ta kam.", "Распилов на 1 меньше, чем частей."),
      () => Q(`Hovlida ${d} ta tovuq va ${s} ta qo‘y bor. Ularning oyoqlari jami nechta?`, `Во дворе кур: ${d}, овец: ${s}. Сколько у них всего ног?`, num(r, 2 * d + 4 * s, [4 * (d + s), 2 * (d + s)]), `${d} × 2 + ${s} × 4 = ${2 * d + 4 * s}`),
    ])();
  },
};

/** Ixcham yozuv: t(id, darsRaqami, "o‘zbekcha", "русский", tur) */
export const mt3 = (id, lesson, uz, ru, kind) => ({ id, lesson, title: L(uz, ru), questions: buildQuestions(K, "m3", id, kind) });
