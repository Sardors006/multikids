// 2-sinf matematika (I. V. Repyova, Y. V. Zemlina, «Novda Edutainment») uchun savol generatori.
// I qism — 100 ichida, II qism — 1 000 ichida. Umumiy yordamchilar — math4-gen.js.
import { L } from "./l.js";
import { num, Q, pick, int, NAMES, buildQuestions } from "./math4-gen.js";
import { wordsUz, wordsRu } from "./math3-gen.js";

const unit = (r, right, near, uz, ru) => {
  const [a, w] = num(r, right, near);
  return [L(`${a} ${uz}`, `${a} ${ru}`), w.map((x) => L(`${x} ${uz}`, `${x} ${ru}`))];
};
const ex = (text, ans, explain) => Q(`${text} = ?`, `${text} = ?`, ans, explain?.uz ?? explain, explain?.ru);
const add = (r, a, b) => ex(`${a} + ${b}`, num(r, a + b, [a + b + 10, a + b - 1, a + b + 1]));
/** Kamayuvchi = c + b, javob c. */
const sub = (r, c, b) => ex(`${c + b} − ${b}`, num(r, c, [c + 10, c + 1, c - 1]), `Tekshirish / Проверка: ${c} + ${b} = ${c + b}`);
/** Raqamlari har xil va noldan farqli uch xonali son. */
const three = (r) => {
  const d = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return Number([0, 0, 0].map(() => d.splice(int(r, 0, d.length - 1), 1)[0]).join(""));
};
/** Yig‘indisi 1 000 dan oshmaydigan ikki uch xonali son. */
const pair3 = (r) => {
  const a = int(r, 110, 640);
  return [a, int(r, 110, Math.min(350, 990 - a))];
};
const time = (h, m) => `${h}:${String(m).padStart(2, "0")}`;

const K = {
  // ---------- I qism: 100 ichida ----------
  to20(r) {
    const a = int(r, 3, 10), b = int(r, 2, 9);
    return r() < 0.5 ? add(r, a, b) : sub(r, a, b);
  },
  to100(r) {
    const t = int(r, 2, 9), u = int(r, 1, 9), n = t * 10 + u;
    return pick(r, [
      () => Q(`${t} ta o‘nlik va ${u} ta birlikdan iborat son qaysi?`, `Какое число состоит из ${t} десятков и ${u} единиц?`, num(r, n, [t === u ? n + 1 : u * 10 + t, t + u])),
      () => Q(`${n} dan keyin qaysi son keladi?`, `Какое число идёт после ${n}?`, num(r, n + 1, [n - 1, n + 10])),
      () => Q(`${n} dan oldin qaysi son keladi?`, `Какое число стоит перед ${n}?`, num(r, n - 1, [n + 1, n + 10])),
      () => Q(`${n} va ${n + 3} orasiga qaysi belgi qo‘yiladi?`, `Какой знак поставить между ${n} и ${n + 3}?`, ["<", [">", "="]], `${n} < ${n + 3}`),
    ])();
  },
  expr(r) {
    const a = int(r, 11, 60), b = int(r, 2, 9);
    return pick(r, [
      () => Q(`a = ${a} bo‘lsa, a + ${b} nechaga teng?`, `Чему равно a + ${b}, если a = ${a}?`, num(r, a + b, [a + b + 1, a - b]), `${a} + ${b} = ${a + b}`),
      () => Q(`b = ${a} bo‘lsa, b − ${b} nechaga teng?`, `Чему равно b − ${b}, если b = ${a}?`, num(r, a - b, [a + b, a - b + 1]), `${a} − ${b} = ${a - b}`),
      () => Q("Qaysi biri harfiy ifoda?", "Какое выражение буквенное?", [`a + ${b}`, [`${a} + ${b}`, `${a} − ${b}`]]),
    ])();
  },
  eq(r) {
    const x = int(r, 3, 40), a = int(r, 2, 20);
    return pick(r, [
      () => Q(`x + ${a} = ${x + a}. x nechaga teng?`, `x + ${a} = ${x + a}. Чему равен x?`, num(r, x, [x + a + a, x + 1]), `x = ${x + a} − ${a} = ${x}`),
      () => Q(`x − ${a} = ${x}. x nechaga teng?`, `x − ${a} = ${x}. Чему равен x?`, num(r, x + a, [x + a + 1, Math.abs(x - a) || x + 10]), `x = ${x} + ${a} = ${x + a}`),
      () => Q(`${x + a} − x = ${a}. x nechaga teng?`, `${x + a} − x = ${a}. Чему равен x?`, num(r, x, [x + 2 * a, x + 1]), `x = ${x + a} − ${a} = ${x}`),
    ])();
  },
  inverse(r) {
    const a = int(r, 6, 40), b = int(r, 3, 20), n = pick(r, NAMES);
    return pick(r, [
      () => Q(`${n}da ${a} ta yong‘oq bor edi. Unga yana ${b} ta berishdi. Jami nechta bo‘ldi?`, `Было орехов: ${a}. Дали ещё ${b}. Сколько стало?`, num(r, a + b, [a + b + 1, a + b - 2]), `${a} + ${b} = ${a + b}`),
      () => Q(`${n}da ${a + b} ta yong‘oq bor edi. U ${b} tasini ukasiga berdi. Nechta qoldi?`, `Было орехов: ${a + b}. Отдали ${b}. Сколько осталось?`, num(r, a, [a + 1, a + b]), `${a + b} − ${b} = ${a}`),
      () => Q(`${a} + ${b} = ${a + b} ga teskari misol qaysi?`, `Какой пример обратный к ${a} + ${b} = ${a + b}?`, [`${a + b} − ${b} = ${a}`, [`${b} + ${a} = ${a + b}`, `${a + b} + ${b} = ${a + 2 * b}`]]),
    ])();
  },
  easy(r) {
    const t = int(r, 2, 8) * 10, u = int(r, 1, 5), b = int(r, 1, 4);
    return pick(r, [
      () => add(r, t + u, b),
      () => sub(r, t + u, b),
      () => { const x = int(r, 1, 9 - t / 10) * 10; return add(r, t + u, x); },
      () => sub(r, t + u, int(r, 1, 9 - t / 10) * 10),
    ])();
  },
  /** 31 + 9 */
  roundup(r) {
    const u = int(r, 1, 9), t = int(r, 1, 8) * 10;
    return ex(`${t + u} + ${10 - u}`, num(r, t + 10, [t, t + 20]), `${u} + ${10 - u} = 10; ${t} + 10 = ${t + 10}`);
  },
  /** 40 − 2 */
  tensub(r) {
    const t = int(r, 2, 9) * 10, b = int(r, 1, 9);
    return ex(`${t} − ${b}`, num(r, t - b, [t - b + 10, t - b - 1]), `${t} = ${t - 10} + 10; 10 − ${b} = ${10 - b}`);
  },
  /** 12 + 28 */
  roundsum(r) {
    const u = int(r, 1, 9), a = int(r, 1, 4) * 10 + u, b = int(r, 1, 4) * 10 + 10 - u;
    return ex(`${a} + ${b}`, num(r, a + b, [a + b - 10, a + b + 10]), `${u} + ${10 - u} = 10`);
  },
  /** 50 − 32 */
  tensub2(r) {
    const t = int(r, 4, 9), b = int(r, 1, t - 2) * 10 + int(r, 1, 9), c = t * 10 - b;
    return ex(`${t * 10} − ${b}`, num(r, c, [c + 10, c + 1]), `Tekshirish / Проверка: ${c} + ${b} = ${t * 10}`);
  },
  /** 25 + 6 */
  carry1(r) {
    const u = int(r, 3, 9), t = int(r, 1, 8) * 10, b = int(r, 11 - u, 9);
    return ex(`${t + u} + ${b}`, num(r, t + u + b, [t + u + b - 10, t + u + b + 1]), `${u} + ${b} = ${u + b}; ${t} + ${u + b} = ${t + u + b}`);
  },
  /** 33 − 7 */
  borrow1(r) {
    const u = int(r, 1, 8), n = int(r, 2, 9) * 10 + u, b = int(r, u + 1, 9);
    return ex(`${n} − ${b}`, num(r, n - b, [n - b + 10, n - b + 1]), `Tekshirish / Проверка: ${n - b} + ${b} = ${n}`);
  },
  /** Ustun: o‘nlikdan o‘tmasdan */
  col0(r) {
    const a = int(r, 1, 4) * 10 + int(r, 1, 4), b = int(r, 1, 4) * 10 + int(r, 1, 5);
    return r() < 0.5 ? add(r, a, b) : sub(r, a, b);
  },
  coladd(r) {
    const u = int(r, 3, 9), a = int(r, 1, 4) * 10 + u, b = int(r, 1, 4) * 10 + int(r, 11 - u, 9);
    return ex(`${a} + ${b}`, num(r, a + b, [a + b - 10, a + b + 1]), L("O‘nlikdan o‘tdik: 1 o‘nlikni qo‘shishni unutmaymiz.", "Перешли через десяток: не забываем прибавить 1 десяток."));
  },
  colsub(r) {
    const u = int(r, 1, 8), t = int(r, 4, 9), n = t * 10 + u, b = int(r, 1, t - 2) * 10 + int(r, u + 1, 9);
    return ex(`${n} − ${b}`, num(r, n - b, [n - b + 10, n - b + 1]), `Tekshirish / Проверка: ${n - b} + ${b} = ${n}`);
  },
  props(r) {
    const a = int(r, 1, 4) * 10 + int(r, 1, 9), u = int(r, 1, 9), c = int(r, 11, 30);
    return pick(r, [
      () => Q(`Qaysi ifoda ${a} + ${c} ga teng?`, `Какое выражение равно ${a} + ${c}?`, [`${c} + ${a}`, [`${a} − ${c}`, `${c} + ${a + 1}`]], "Qo‘shiluvchilar o‘rni almashsa, yig‘indi o‘zgarmaydi.", "От перестановки слагаемых сумма не меняется."),
      () => ex(`${10 + u} + ${a} + ${10 - u}`, num(r, 20 + a, [10 + a, 21 + a]), `(${10 + u} + ${10 - u}) + ${a} = 20 + ${a}`),
    ])();
  },
  summinus(r) {
    const b = int(r, 4, 9), a = int(r, 2, 8) * 10, c = int(r, 1, b - 1);
    return ex(`(${a} + ${b}) − ${c}`, num(r, a + b - c, [a + b + c, a + b - c + 10]), `${a} + (${b} − ${c}) = ${a} + ${b - c}`);
  },
  minussum(r) {
    const u = int(r, 2, 8), n = int(r, 3, 9) * 10 + u, c = int(r, 1, 9);
    return ex(`${n} − (${u} + ${c})`, num(r, n - u - c, [n - u + c, n - u - c + 1]), `${n} − ${u} = ${n - u}; ${n - u} − ${c} = ${n - u - c}`);
  },
  // ---------- II qism: 1 000 ichida ----------
  hundreds(r) {
    const a = int(r, 1, 5) * 100, b = int(r, 1, 4) * 100;
    return pick(r, [
      () => ex(`${a} + ${b}`, num(r, a + b, [a + b + 100, (a + b) / 10])),
      () => ex(`${a + b} − ${b}`, num(r, a, [a + 100, a / 10])),
      () => Q(`${a / 100} ta yuzlik qaysi son?`, `Какое число — это ${a / 100} сотни (сотен)?`, num(r, a, [a / 10, a + 10])),
      () => Q("1 ta yuzlikda nechta o‘nlik bor?", "Сколько десятков в одной сотне?", num(r, 10, [1, 100])),
    ])();
  },
  words3(r) {
    const n = three(r), rev = Number([...String(n)].reverse().join("")), swap = Math.floor(n / 100) * 100 + (n % 10) * 10 + (Math.floor(n / 10) % 10);
    if (r() < 0.5) return Q(`«${wordsUz(n)}» qanday yoziladi?`, `Как записать «${wordsRu(n)}»?`, [String(n), [String(rev), String(swap)]]);
    return Q(`${n} soni qanday o‘qiladi?`, `Как читается число ${n}?`, [L(wordsUz(n), wordsRu(n)), [rev, swap].map((x) => L(wordsUz(x), wordsRu(x)))]);
  },
  place3(r) {
    const n = three(r), [a, b, c] = String(n);
    return pick(r, [
      () => Q(`${n} sonida nechta yuzlik bor?`, `Сколько сотен в числе ${n}?`, [a, [b, c]]),
      () => Q(`${n} sonida o‘nlar xonasida qaysi raqam turibdi?`, `Какая цифра стоит в разряде десятков числа ${n}?`, [b, [a, c]]),
      () => Q(`${n} sonida birlar xonasida qaysi raqam turibdi?`, `Какая цифра стоит в разряде единиц числа ${n}?`, [c, [a, b]]),
      () => Q(`${a} yuzlik, ${b} o‘nlik, ${c} birlik — qaysi son?`, `Сотен: ${a}, десятков: ${b}, единиц: ${c}. Какое это число?`, [String(n), [c + b + a, a + c + b]]),
    ])();
  },
  expand3(r) {
    const n = three(r), [a, b, c] = [...String(n)].map(Number), s = `${a * 100} + ${b * 10} + ${c}`;
    return pick(r, [
      () => ex(s, num(r, n, [a * 100 + c * 10 + b, n + 100])),
      () => ex(`${a * 100} + ${c}`, num(r, a * 100 + c, [a * 100 + c * 10, a * 10 + c])),
      () => Q(`${n} soni xona qo‘shiluvchilari yig‘indisi ko‘rinishida qanday yoziladi?`, `Как записать ${n} в виде суммы разрядных слагаемых?`, [s, [`${a} + ${b} + ${c}`, `${a * 100} + ${b} + ${c}`]]),
    ])();
  },
  compare3(r) {
    const n = three(r), big = Math.min(n + int(r, 1, 9) * 10, 999);
    return pick(r, [
      () => Q(`${n} va ${big} orasiga qaysi belgi qo‘yiladi?`, `Какой знак поставить между ${n} и ${big}?`, ["<", [">", "="]], `${n} < ${big}`),
      () => Q(`${big} va ${n} orasiga qaysi belgi qo‘yiladi?`, `Какой знак поставить между ${big} и ${n}?`, [">", ["<", "="]], `${big} > ${n}`),
      () => Q("Qaysi son eng katta?", "Какое число самое большое?", [String(n), [String(n - 1), String(n - 10)]]),
      () => Q("Qaysi son eng kichik?", "Какое число самое маленькое?", [String(n), [String(n + 1), String(n + 10)]]),
    ])();
  },
  add3(r) {
    const [a, b] = pair3(r);
    return ex(`${a} + ${b}`, num(r, a + b, [a + b + 10, a + b - 100]));
  },
  sub3(r) {
    const [c, b] = pair3(r);
    return ex(`${c + b} − ${b}`, num(r, c, [c + 10, c + 100]), `Tekshirish / Проверка: ${c} + ${b} = ${c + b}`);
  },
  addsub3: (r) => (r() < 0.5 ? K.add3(r) : K.sub3(r)),
  many(r) {
    const a = int(r, 110, 390), b = int(r, 110, 290), c = int(r, 12, 190);
    return ex(`${a} + ${b} + ${c}`, num(r, a + b + c, [a + b + c + 10, a + b + c - 10]), `${a} + ${b} = ${a + b}; ${a + b} + ${c} = ${a + b + c}`);
  },
  word3(r) {
    const [a, b] = pair3(r);
    return pick(r, [
      () => Q(`Do‘konda ${a} kg olma va ${b} kg nok bor. Jami necha kilogramm meva bor?`, `В магазине ${a} кг яблок и ${b} кг груш. Сколько всего килограммов фруктов?`, unit(r, a + b, [a + b + 10, a + b - 100], "kg", "кг"), `${a} + ${b} = ${a + b}`),
      () => Q(`Do‘konda ${a + b} ta daftar bor edi. ${b} tasi sotildi. Nechta qoldi?`, `В магазине было тетрадей: ${a + b}. Продали ${b}. Сколько осталось?`, num(r, a, [a + 10, a + 100]), `${a + b} − ${b} = ${a}`),
      () => Q(`Birinchi kuni ${a} ta, ikkinchi kuni undan ${b} ta ko‘p non yopildi. Ikkinchi kuni nechta non yopilgan?`, `В первый день испекли лепёшек: ${a}, во второй — на ${b} больше. Сколько испекли во второй день?`, num(r, a + b, [a + b - 10, a + b + 100]), `${a} + ${b} = ${a + b}`),
      () => Q(`Kitobda ${a + b} bet bor. ${b} beti o‘qildi. Yana necha bet qoldi?`, `В книге страниц: ${a + b}. Прочитали ${b}. Сколько осталось прочитать?`, num(r, a, [a + 1, a + 100]), `${a + b} − ${b} = ${a}`),
    ])();
  },
  metre(r) {
    const n = int(r, 2, 9), m = int(r, 1, 9);
    return pick(r, [
      () => Q(`${n} m necha santimetr?`, `Сколько сантиметров в ${n} м?`, unit(r, n * 100, [n * 10, n + 100], "sm", "см"), "1 m = 100 sm", "1 м = 100 см"),
      () => Q(`${n} dm necha santimetr?`, `Сколько сантиметров в ${n} дм?`, unit(r, n * 10, [n * 100, n + 10], "sm", "см"), "1 dm = 10 sm", "1 дм = 10 см"),
      () => Q(`${n} m necha detsimetr?`, `Сколько дециметров в ${n} м?`, unit(r, n * 10, [n * 100, n + 10], "dm", "дм"), "1 m = 10 dm", "1 м = 10 дм"),
      () => Q(`${n} dm ${m} sm necha santimetr?`, `Сколько сантиметров в ${n} дм ${m} см?`, unit(r, n * 10 + m, [n + m, n * 100 + m], "sm", "см"), `${n * 10} + ${m} = ${n * 10 + m}`),
      () => Q("Qaysi biri eng uzun?", "Что длиннее всего?", [L(`${n} m`, `${n} м`), [L(`${n} dm`, `${n} дм`), L(`${n} sm`, `${n} см`)]]),
      () => Q(`${n} m ${m} sm necha santimetr?`, `Сколько сантиметров в ${n} м ${m} см?`, unit(r, n * 100 + m, [n * 10 + m, n + m], "sm", "см"), `${n * 100} + ${m} = ${n * 100 + m}`),
    ])();
  },
  mm(r) {
    const n = int(r, 2, 9), m = int(r, 1, 9);
    return pick(r, [
      () => Q(`${n} sm necha millimetr?`, `Сколько миллиметров в ${n} см?`, unit(r, n * 10, [n * 100, n + 10], "mm", "мм"), "1 sm = 10 mm", "1 см = 10 мм"),
      () => Q(`${n} sm ${m} mm necha millimetr?`, `Сколько миллиметров в ${n} см ${m} мм?`, unit(r, n * 10 + m, [n + m, n * 100 + m], "mm", "мм"), `${n * 10} + ${m} = ${n * 10 + m}`),
      () => Q(`${n * 10} mm necha santimetr?`, `Сколько сантиметров в ${n * 10} мм?`, unit(r, n, [n * 100, n + 10], "sm", "см"), "10 mm = 1 sm", "10 мм = 1 см"),
      () => Q("Qaysi biri eng qisqa?", "Что короче всего?", [L(`${n} mm`, `${n} мм`), [L(`${n} sm`, `${n} см`), L(`${n} dm`, `${n} дм`)]]),
    ])();
  },
  perim(r) {
    const a = int(r, 2, 9), b = int(r, 2, 9), c = Math.max(a, b);
    return pick(r, [
      () => Q(`Siniq chiziq bo‘g‘inlari ${a} sm, ${b} sm va ${c} sm. Uning uzunligi qancha?`, `Звенья ломаной: ${a} см, ${b} см и ${c} см. Какова её длина?`, unit(r, a + b + c, [a + b, a + b + c + 1], "sm", "см"), `${a} + ${b} + ${c} = ${a + b + c}`),
      () => Q(`Uchburchak tomonlari ${a} sm, ${b} sm va ${c} sm. Perimetri qancha?`, `Стороны треугольника: ${a} см, ${b} см и ${c} см. Каков его периметр?`, unit(r, a + b + c, [a + c, a + b + c + 2], "sm", "см"), `${a} + ${b} + ${c} = ${a + b + c}`),
      () => Q(`Kvadratning tomoni ${a} sm. Perimetri qancha?`, `Сторона квадрата ${a} см. Каков его периметр?`, unit(r, 4 * a, [2 * a, 3 * a], "sm", "см"), `${a} + ${a} + ${a} + ${a} = ${4 * a}`),
      () => [L("Ko‘pburchak barcha tomonlari uzunliklarining yig‘indisi nima deyiladi?", "Как называется сумма длин всех сторон многоугольника?"), L("Perimetr", "Периметр"), [L("Yuz", "Площадь"), L("Burchak", "Угол")]],
    ])();
  },
  ops(r) {
    const n = int(r, 110, 700), d = pick(r, [20, 80, 100, 150]);
    return pick(r, [
      () => Q(`${n} ni ${d} ta orttirsak, qaysi son chiqadi?`, `Какое число получится, если ${n} увеличить на ${d}?`, num(r, n + d, [n - d, n + d + 10]), `${n} + ${d} = ${n + d}`),
      () => Q(`${n + d} ni ${d} ta kamaytirsak, qaysi son chiqadi?`, `Какое число получится, если ${n + d} уменьшить на ${d}?`, num(r, n, [n + 2 * d, n + 10]), `${n + d} − ${d} = ${n}`),
      () => Q(`${n} + ${d} = ${n + d}. Unda ${n + d} − ${d} nechaga teng?`, `${n} + ${d} = ${n + d}. Чему тогда равно ${n + d} − ${d}?`, num(r, n, [d, n + d]), "Ayirish — qo‘shishga teskari amal.", "Вычитание — действие, обратное сложению."),
    ])();
  },
  eq3(r) {
    const [x, a] = pair3(r);
    return pick(r, [
      () => Q(`x + ${a} = ${x + a}. x nechaga teng?`, `x + ${a} = ${x + a}. Чему равен x?`, num(r, x, [x + 2 * a, x + 10]), `x = ${x + a} − ${a} = ${x}`),
      () => Q(`x − ${a} = ${x}. x nechaga teng?`, `x − ${a} = ${x}. Чему равен x?`, num(r, x + a, [x + a + 10, x + a - 100]), `x = ${x} + ${a} = ${x + a}`),
      () => Q(`${x + a} − x = ${a}. x nechaga teng?`, `${x + a} − x = ${a}. Чему равен x?`, num(r, x, [x + 2 * a, x + 10]), `x = ${x + a} − ${a} = ${x}`),
    ])();
  },
  undo(r) {
    const n = int(r, 110, 800), a = int(r, 11, 99);
    return pick(r, [
      () => ex(`${n} + ${a} − ${a}`, num(r, n, [n + a, n + 2 * a]), L("Bir xil sonni qo‘shib, keyin ayirsak, son o‘zgarmaydi.", "Прибавили и вычли одно и то же число — ничего не изменилось.")),
      () => ex(`${n} − ${a} + ${a}`, num(r, n, [n - a, n + a]), L("Bir xil sonni ayirib, keyin qo‘shsak, son o‘zgarmaydi.", "Вычли и прибавили одно и то же число — ничего не изменилось.")),
      () => Q(`«${a} ni qo‘shish» amaliga teskari amal qaysi?`, `Какое действие обратно действию «прибавить ${a}»?`, [L(`${a} ni ayirish`, `Вычесть ${a}`), [L(`${a} ni yana qo‘shish`, `Прибавить ещё ${a}`), L(`${a + 1} ni ayirish`, `Вычесть ${a + 1}`)]]),
    ])();
  },
  clock2(r) {
    const h = int(r, 1, 11), m = int(r, 1, 11) * 5;
    return pick(r, [
      () => Q("1 soatda necha minut bor?", "Сколько минут в одном часе?", num(r, 60, [100, 30])),
      () => Q("Yarim soat necha minut?", "Сколько минут в получасе?", num(r, 30, [50, 15])),
      () => Q(`Kichik mil ${h} da, katta mil 12 da. Soat necha bo‘ldi?`, `Маленькая стрелка на ${h}, большая — на 12. Который час?`, [time(h, 0), [time(12, h * 5), time(h + 1, 0)]]),
      () => Q(`1 soat ${m} minut necha minut?`, `Сколько минут в 1 ч ${m} мин?`, unit(r, 60 + m, [100 + m, 60 - m || 65], "minut", "мин"), `60 + ${m} = ${60 + m}`),
      () => Q("Katta mil bir aylanib chiqsa, qancha vaqt o‘tadi?", "Сколько времени проходит за полный оборот большой стрелки?", [L("1 soat", "1 час"), [L("1 minut", "1 минута"), L("1 kun", "1 день")]]),
      () => Q("1 sutkada necha soat bor?", "Сколько часов в сутках?", num(r, 24, [12, 60])),
    ])();
  },
  timex(r) {
    const h = int(r, 7, 11), d = int(r, 2, 8) * 5, m = int(r, 1, 3) * 5, h1 = int(r, 1, 5), h2 = int(r, 1, 5);
    return pick(r, [
      () => Q(`Dars soat ${time(h, 0)} da boshlanib, ${d} minut davom etdi. Qachon tugadi?`, `Урок начался в ${time(h, 0)} и длился ${d} мин. Когда он закончился?`, [time(h, d), [time(h + 1, d), time(h, d + 5)]]),
      () => Q(`Hozir soat ${time(h, m)}. ${d} minutdan keyin soat necha bo‘ladi?`, `Сейчас ${time(h, m)}. Который час будет через ${d} мин?`, [time(h, m + d), [time(h + 1, m), time(h, m + d + 3)]]),
      () => Q(`${h1} soat 20 minut + ${h2} soat 10 minut = ?`, `${h1} ч 20 мин + ${h2} ч 10 мин = ?`, [L(`${h1 + h2} soat 30 minut`, `${h1 + h2} ч 30 мин`), [L(`${h1 + h2} soat 10 minut`, `${h1 + h2} ч 10 мин`), L(`${h1 + h2 + 1} soat 30 minut`, `${h1 + h2 + 1} ч 30 мин`)]]),
      () => Q(`Avtobus soat ${time(h, 0)} da yo‘lga chiqib, ${time(h + 2, 0)} da yetib keldi. U necha soat yurdi?`, `Автобус выехал в ${time(h, 0)} и приехал в ${time(h + 2, 0)}. Сколько часов он ехал?`, num(r, 2, [1, 3])),
    ])();
  },
  logic(r) {
    const s = int(r, 2, 30), d = int(r, 2, 6);
    return pick(r, [
      () => Q(`Qatorni davom ettiring: ${s}, ${s + d}, ${s + 2 * d}, ...`, `Продолжите ряд: ${s}, ${s + d}, ${s + 2 * d}, ...`, num(r, s + 3 * d, [s + 3 * d + 1, s + 4 * d]), `Har safar ${d} qo‘shiladi.`, `Каждый раз прибавляем ${d}.`),
      () => Q(`Arqonni ${d + 1} bo‘lakka bo‘lish uchun necha marta qirqish kerak?`, `Сколько разрезов нужно, чтобы разделить верёвку на части (${d + 1})?`, num(r, d, [d + 1, d + 2])),
      () => Q(`Hovlida ${d} ta tovuq bor. Ularning oyoqlari jami nechta?`, `Во дворе кур: ${d}. Сколько у них всего ног?`, num(r, 2 * d, [d, 4 * d]), "Har bir tovuqda 2 ta oyoq bor.", "У каждой курицы 2 ноги."),
      () => { const n = pick(r, NAMES), k = int(r, 2, 8); return Q(`${n} ukasidan ${d} yosh katta. Ukasi ${k} yoshda. ${n} necha yoshda?`, `Брату (в годах) ${k}, а старший больше на ${d}. Сколько лет старшему?`, num(r, k + d, [k + d + 1, d]), `${k} + ${d} = ${k + d}`); },
    ])();
  },
};

/** Ixcham yozuv: t(id, darsRaqami, "o‘zbekcha", "русский", tur) */
export const mt2 = (id, lesson, uz, ru, kind) => ({ id, lesson, title: L(uz, ru), questions: buildQuestions(K, "m2", id, kind) });
