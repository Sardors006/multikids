// 4-sinf matematika (I. V. Repyova, «Novda Edutainment», 2023) uchun savol generatori.
// Har bir dars turi (kind) uchun deterministik tasodifiy sonlar bilan 6 ta savol tuziladi.
// Savol: [prompt, to‘g‘ri javob, [2 ta noto‘g‘ri], izoh] — index.js shu ixcham shaklni o‘qiydi.
import { L } from "./l.js";

/** Urug‘li tasodifiy sonlar (har safar bir xil savollar chiqishi uchun). */
function rng(seed) {
  let h = 2166136261;
  for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 12345 → "12 345" */
const f = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/** Javob va ikki chalg‘ituvchi (takrorlanmas, musbat). */
function opts(r, right, near) {
  const cands = near.filter((x) => x !== right && x > 0 && Number.isFinite(x));
  const out = [];
  for (const c of cands) if (!out.includes(c)) out.push(c);
  let k = 1;
  while (out.length < 2) {
    const c = right + k * (r() < 0.5 ? -1 : 1) * Math.max(1, Math.round(Math.abs(right) * 0.1));
    if (c !== right && c > 0 && !out.includes(c)) out.push(c);
    k++;
  }
  return out.slice(0, 2);
}
const num = (r, right, near, unit = "") => [f(right) + unit, opts(r, right, near).map((x) => f(x) + unit)];
const Q = (uz, ru, [right, wrong], exUz, exRu) => [L(uz, ru), right, wrong, exUz ? L(exUz, exRu ?? exUz) : undefined];
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));

const NAMES = ["Aziz", "Malika", "Sardor", "Nilufar", "Bobur", "Zarina", "Jasur", "Madina"];

// ---------- Dars turlari ----------
const K = {
  place(r) {
    const n = int(r, 10000, 999999);
    const s = String(n);
    const ranks = [
      ["birlar", "единиц"], ["o‘nlar", "десятков"], ["yuzlar", "сотен"], ["minglar", "тысяч"], ["o‘n minglar", "десятков тысяч"], ["yuz minglar", "сотен тысяч"],
    ];
    const i = int(r, 0, s.length - 1);
    const d = Number(s[s.length - 1 - i]);
    return Q(`${f(n)} sonida ${ranks[i][0]} xonasida qaysi raqam turibdi?`, `Какая цифра стоит в разряде ${ranks[i][1]} в числе ${f(n)}?`, num(r, d === 0 ? 0 : d, [Number(s[s.length - 1 - ((i + 1) % s.length)]), Number(s[s.length - 1 - ((i + 2) % s.length)]), (d + 1) % 10, (d + 3) % 10]),
      `${f(n)} da ${ranks[i][0]} xonasida ${d} turibdi.`, `В числе ${f(n)} в разряде ${ranks[i][1]} стоит ${d}.`);
  },
  addsub(r) {
    const a = int(r, 1000, 90000), b = int(r, 100, 9000);
    if (r() < 0.5) return Q(`${f(a)} + ${f(b)} = ?`, `${f(a)} + ${f(b)} = ?`, num(r, a + b, [a + b + 10, a + b - 100, a + b + 1000]));
    return Q(`${f(a)} − ${f(b)} = ?`, `${f(a)} − ${f(b)} = ?`, num(r, a - b, [a - b + 10, a - b - 100, a - b + 1000]));
  },
  muldiv(r) {
    const a = int(r, 12, 999), b = int(r, 2, 9);
    if (r() < 0.5) return Q(`${f(a)} × ${b} = ?`, `${f(a)} × ${b} = ?`, num(r, a * b, [a * b + b, a * b - 10, a * (b + 1)]));
    return Q(`${f(a * b)} : ${b} = ?`, `${f(a * b)} : ${b} = ?`, num(r, a, [a + 1, a - 10, a + 10]));
  },
  terms(r) {
    const items = [
      ["Qo‘shishda natija nima deb ataladi?", "Как называется результат сложения?", "Yig‘indi", "Сумма", ["Ayirma", "Разность"], ["Ko‘paytma", "Произведение"]],
      ["Ayirishda natija nima deb ataladi?", "Как называется результат вычитания?", "Ayirma", "Разность", ["Yig‘indi", "Сумма"], ["Bo‘linma", "Частное"]],
      ["Ko‘paytirishda natija nima deb ataladi?", "Как называется результат умножения?", "Ko‘paytma", "Произведение", ["Bo‘linma", "Частное"], ["Yig‘indi", "Сумма"]],
      ["Bo‘lishda natija nima deb ataladi?", "Как называется результат деления?", "Bo‘linma", "Частное", ["Ko‘paytma", "Произведение"], ["Ayirma", "Разность"]],
      ["Noma’lum qo‘shiluvchini qanday topamiz?", "Как найти неизвестное слагаемое?", "Yig‘indidan ma’lum qo‘shiluvchini ayiramiz", "Из суммы вычесть известное слагаемое", ["Yig‘indiga qo‘shiluvchini qo‘shamiz", "К сумме прибавить слагаемое"], ["Yig‘indini qo‘shiluvchiga bo‘lamiz", "Сумму разделить на слагаемое"]],
      ["Noma’lum ko‘paytuvchini qanday topamiz?", "Как найти неизвестный множитель?", "Ko‘paytmani ma’lum ko‘paytuvchiga bo‘lamiz", "Произведение разделить на известный множитель", ["Ko‘paytmadan ko‘paytuvchini ayiramiz", "Из произведения вычесть множитель"], ["Ko‘paytmani ko‘paytuvchiga ko‘paytiramiz", "Произведение умножить на множитель"]],
      ["Noma’lum kamayuvchini qanday topamiz?", "Как найти неизвестное уменьшаемое?", "Ayirmaga ayriluvchini qo‘shamiz", "К разности прибавить вычитаемое", ["Ayirmadan ayriluvchini ayiramiz", "Из разности вычесть вычитаемое"], ["Ayirmani ayriluvchiga bo‘lamiz", "Разность разделить на вычитаемое"]],
    ];
    const [qu, qr, au, ar, w1, w2] = pick(r, items);
    return [L(qu, qr), L(au, ar), [L(...w1), L(...w2)]];
  },
  motion(r) {
    const who = pick(r, [["Velosipedchi", "Велосипедист", 10, 20], ["Avtobus", "Автобус", 40, 70], ["Poyezd", "Поезд", 60, 120], ["Piyoda", "Пешеход", 3, 6]]);
    const v = int(r, who[2], who[3]), t = int(r, 2, 9), s = v * t;
    const k = int(r, 0, 2);
    if (k === 0) return Q(`${who[0]} soatiga ${v} km tezlik bilan ${t} soat yurdi. U qancha yo‘l bosdi?`, `${who[1]} ехал ${t} ч со скоростью ${v} км/ч. Какой путь он прошёл?`, num(r, s, [s + v, s - v, v + t], " km"), `s = v × t = ${v} × ${t} = ${s} km`, `s = v × t = ${v} × ${t} = ${s} км`);
    if (k === 1) return Q(`${who[0]} ${t} soatda ${s} km yurdi. Uning tezligi qancha?`, `${who[1]} за ${t} ч прошёл ${s} км. Какова его скорость?`, num(r, v, [v + t, v * 2, s - t], " km/soat"), `v = s : t = ${s} : ${t} = ${v} km/soat`, `v = s : t = ${s} : ${t} = ${v} км/ч`);
    return Q(`${who[0]} soatiga ${v} km tezlik bilan ${s} km yo‘l bosdi. U necha soat yurdi?`, `${who[1]} со скоростью ${v} км/ч прошёл ${s} км. Сколько часов он был в пути?`, num(r, t, [t + 1, t + 2, t - 1], " soat"), `t = s : v = ${s} : ${v} = ${t} soat`, `t = s : v = ${s} : ${v} = ${t} ч`);
  },
  formula(r) {
    const a = int(r, 3, 25), b = int(r, 2, 15);
    const k = int(r, 0, 2);
    if (k === 0) return Q(`To‘g‘ri to‘rtburchakning bo‘yi ${a} sm, eni ${b} sm. Perimetri qancha?`, `Длина прямоугольника ${a} см, ширина ${b} см. Чему равен периметр?`, num(r, 2 * (a + b), [a * b, a + b, 2 * a + b], " sm"), `P = 2 × (a + b) = ${2 * (a + b)} sm`, `P = 2 × (a + b) = ${2 * (a + b)} см`);
    if (k === 1) return Q(`To‘g‘ri to‘rtburchakning bo‘yi ${a} sm, eni ${b} sm. Yuzi qancha?`, `Длина прямоугольника ${a} см, ширина ${b} см. Чему равна площадь?`, num(r, a * b, [2 * (a + b), a + b, a * b + a], " sm²"), `S = a × b = ${a} × ${b} = ${a * b} sm²`, `S = a × b = ${a} × ${b} = ${a * b} см²`);
    return Q(`Kvadratning tomoni ${a} sm. Perimetri qancha?`, `Сторона квадрата ${a} см. Чему равен периметр?`, num(r, 4 * a, [a * a, 2 * a, 3 * a], " sm"), `P = 4 × a = ${4 * a} sm`, `P = 4 × a = ${4 * a} см`);
  },
  work(r) {
    const w = int(r, 5, 60), t = int(r, 2, 9), A = w * t;
    const n = pick(r, NAMES);
    const k = int(r, 0, 2);
    if (k === 0) return Q(`${n} soatiga ${w} ta detal yasaydi. ${t} soatda nechta detal yasaydi?`, `${n} делает ${w} деталей в час. Сколько деталей сделает за ${t} ч?`, num(r, A, [A + w, A - w, w + t]), `A = w × t = ${A}`, `A = w × t = ${A}`);
    if (k === 1) return Q(`${n} ${t} soatda ${A} ta detal yasadi. Ish unumdorligi qancha (soatiga)?`, `${n} за ${t} ч сделал ${A} деталей. Какова производительность (в час)?`, num(r, w, [w + 2, w * 2, A - t]), `w = A : t = ${w}`, `w = A : t = ${w}`);
    return Q(`${n} soatiga ${w} ta detal yasaydi. ${A} ta detalni necha soatda yasaydi?`, `${n} делает ${w} деталей в час. За сколько часов сделает ${A} деталей?`, num(r, t, [t + 1, t + 3, t - 1], " soat"), `t = A : w = ${t}`, `t = A : w = ${t} ч`);
  },
  equation(r) {
    const x = int(r, 10, 500), a = int(r, 10, 400), m = int(r, 2, 9);
    const k = int(r, 0, 3);
    if (k === 0) return Q(`x + ${a} = ${x + a}. x nechaga teng?`, `x + ${a} = ${x + a}. Чему равен x?`, num(r, x, [x + a, x + 10, x - 10]));
    if (k === 1) return Q(`x − ${a} = ${x}. x nechaga teng?`, `x − ${a} = ${x}. Чему равен x?`, num(r, x + a, [x, x - a > 0 ? x - a : x + 1, x + a + 10]));
    if (k === 2) return Q(`x × ${m} = ${x * m}. x nechaga teng?`, `x × ${m} = ${x * m}. Чему равен x?`, num(r, x, [x * m - x, x + m, x - m]));
    const y = int(r, 10, 99);
    return Q(`Qaysi son x < ${y} tengsizlikning yechimi bo‘ladi?`, `Какое число является решением неравенства x < ${y}?`, num(r, y - int(r, 1, 9), [y, y + int(r, 1, 9)]));
  },
  coordray(r) {
    const step = pick(r, [1, 2, 5, 10]), k = int(r, 2, 9);
    const a = int(r, 1, 40), b = a + int(r, 3, 30);
    if (r() < 0.5) return Q(`Koordinata nurida bir bo‘lak ${step} birlikka teng. ${k}-bo‘linmadagi nuqtaning koordinatasi qancha?`, `На координатном луче одно деление равно ${step}. Какая координата у точки на ${k}-м делении?`, num(r, step * k, [k, step * k + step, step + k]));
    return Q(`A(${a}) va B(${b}) nuqtalar orasidagi masofa necha birlik?`, `Каково расстояние между точками A(${a}) и B(${b})?`, num(r, b - a, [a + b, b - a + 1, b]), `${b} − ${a} = ${b - a}`);
  },
  coordangle(r) {
    const x = int(r, 1, 9), y = int(r, 1, 9);
    if (r() < 0.5) return Q(`A(${x}; ${y}) nuqtaning birinchi koordinatasi (x) nechaga teng?`, `Чему равна первая координата (x) точки A(${x}; ${y})?`, num(r, x, [y, x + y, x + 1]));
    return Q(`A(${x}; ${y}) nuqtadan 2 birlik o‘ngga siljisak, qaysi nuqta hosil bo‘ladi?`, `Если сдвинуть точку A(${x}; ${y}) на 2 единицы вправо, какая точка получится?`, [`(${x + 2}; ${y})`, [`(${x}; ${y + 2})`, `(${x + 2}; ${y + 2})`]]);
  },
  time(r) {
    const k = int(r, 0, 3);
    const h = int(r, 2, 9), m = int(r, 2, 9);
    if (k === 0) return Q(`${h} soat necha minut bo‘ladi?`, `Сколько минут в ${h} ч?`, num(r, h * 60, [h * 100, h * 60 + 60, h * 30], " min"));
    if (k === 1) return Q(`${m} minut necha sekund bo‘ladi?`, `Сколько секунд в ${m} мин?`, num(r, m * 60, [m * 100, m * 60 - 60, m * 10], " s"));
    if (k === 2) return Q(`${h} sutka necha soat bo‘ladi?`, `Сколько часов в ${h} сутках?`, num(r, h * 24, [h * 12, h * 24 + 24, h * 60], " soat"));
    const s = int(r, 7, 11), d = int(r, 2, 5);
    return Q(`Dars soat ${s}:00 da boshlanib, ${d} soat davom etdi. Qachon tugadi?`, `Занятие началось в ${s}:00 и длилось ${d} ч. Когда оно закончилось?`, [`${s + d}:00`, [`${s + d + 1}:00`, `${s + d - 1}:00`]]);
  },
  divisors(r) {
    const n = pick(r, [12, 18, 20, 24, 30, 36, 40, 45, 48]);
    const ds = [...Array(n).keys()].map((i) => i + 1).filter((d) => n % d === 0 && d > 1 && d < n);
    const d = pick(r, ds);
    const nd = [...Array(12).keys()].map((i) => i + 2).filter((x) => n % x !== 0);
    if (r() < 0.5) {
      const i = int(r, 0, nd.length - 2);
      return Q(`Qaysi son ${n} ning bo‘luvchisi?`, `Какое число является делителем ${n}?`, [String(d), [String(nd[i]), String(nd[i + 1])]]);
    }
    const m = int(r, 3, 9);
    return Q(`Qaysi son ${m} ga karrali?`, `Какое число кратно ${m}?`, [String(m * int(r, 3, 12)), [String(m * 4 + 1), String(m * 6 - 1)]]);
  },
  divby(r, d) {
    const yes = d * int(r, 12, 999);
    const no1 = yes + int(r, 1, d - 1), no2 = yes + d + (d > 2 ? int(r, 1, d - 1) : 1);
    const rules = {
      10: ["Oxirgi raqami 0 bo‘lgan sonlar 10 ga bo‘linadi.", "На 10 делятся числа, оканчивающиеся на 0."],
      5: ["Oxirgi raqami 0 yoki 5 bo‘lgan sonlar 5 ga bo‘linadi.", "На 5 делятся числа, оканчивающиеся на 0 или 5."],
      2: ["Juft raqam bilan tugagan sonlar 2 ga bo‘linadi.", "На 2 делятся числа, оканчивающиеся чётной цифрой."],
      3: ["Raqamlari yig‘indisi 3 ga bo‘linsa, son 3 ga bo‘linadi.", "Число делится на 3, если сумма его цифр делится на 3."],
      9: ["Raqamlari yig‘indisi 9 ga bo‘linsa, son 9 ga bo‘linadi.", "Число делится на 9, если сумма его цифр делится на 9."],
      4: ["Oxirgi ikki raqamidan tuzilgan son 4 ga bo‘linsa, son 4 ga bo‘linadi.", "Число делится на 4, если число из двух последних цифр делится на 4."],
    }[d];
    return Q(`Qaysi son ${d} ga qoldiqsiz bo‘linadi?`, `Какое число делится на ${d} без остатка?`, [f(yes), [f(no1), f(no2)]], rules[0], rules[1]);
  },
  sets(r) {
    const items = [
      [["Qaysi biri «mevalar» to‘plamiga kiradi?", "Что входит во множество «фрукты»?"], ["olma", "яблоко"], [["sabzi", "морковь"], ["piyoz", "лук"]]],
      [["Qaysi son «juft sonlar» to‘plamiga kiradi?", "Какое число входит во множество «чётные числа»?"], ["14", "14"], [["15", "15"], ["21", "21"]]],
      [["Qaysi son «toq sonlar» to‘plamiga kiradi?", "Какое число входит во множество «нечётные числа»?"], ["27", "27"], [["30", "30"], ["48", "48"]]],
      [["{2, 4, 6} va {4, 6, 8} to‘plamlarning umumiy elementlari qaysi?", "Какие общие элементы у множеств {2, 4, 6} и {4, 6, 8}?"], ["4 va 6", "4 и 6"], [["2 va 8", "2 и 8"], ["6 va 8", "6 и 8"]]],
      [["{1, 3, 5, 7} to‘plamida nechta element bor?", "Сколько элементов во множестве {1, 3, 5, 7}?"], ["4", "4"], [["7", "7"], ["3", "3"]]],
    ];
    const [[qu, qr], a, w] = pick(r, items);
    return [L(qu, qr), L(...a), w.map((x) => L(...x))];
  },
  data(r) {
    const vals = [int(r, 2, 15), int(r, 2, 15), int(r, 2, 15), int(r, 2, 15)];
    const names = [["Dushanba", "Понедельник"], ["Seshanba", "Вторник"], ["Chorshanba", "Среда"], ["Payshanba", "Четверг"]];
    const tbl = names.map((d, i) => `${d[0]}: ${vals[i]}`).join(", ");
    const tblR = names.map((d, i) => `${d[1]}: ${vals[i]}`).join(", ");
    const k = int(r, 0, 1);
    if (k === 0) {
      const mx = vals.indexOf(Math.max(...vals));
      const others = names.filter((_, i) => i !== mx);
      return [L(`Jadval: o‘qilgan kitoblar — ${tbl}. Qaysi kuni eng ko‘p kitob o‘qilgan?`, `Таблица: прочитано книг — ${tblR}. В какой день прочитали больше всего?`), L(...names[mx]), others.slice(0, 2).map((x) => L(...x))];
    }
    const s = vals.reduce((a, b) => a + b, 0);
    return Q(`Jadval: o‘qilgan kitoblar — ${tbl}. Jami nechta kitob o‘qilgan?`, `Таблица: прочитано книг — ${tblR}. Сколько всего книг прочитано?`, num(r, s, [s + 2, s - 3, Math.max(...vals)]));
  },
  mean(r) {
    const n = int(r, 3, 4);
    const m = int(r, 5, 30);
    const vals = Array.from({ length: n }, () => m + int(r, -4, 4));
    vals[n - 1] = m * n - vals.slice(0, -1).reduce((x, y) => x + y, 0);
    if (vals[n - 1] <= 0) vals.fill(m);
    const sum = vals.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    return Q(`${vals.join(", ")} sonlarining o‘rta arifmetigini toping.`, `Найдите среднее арифметическое чисел ${vals.join(", ")}.`, num(r, mean, [mean + 1, mean - 2, sum]), `(${vals.join(" + ")}) : ${n} = ${mean}`);
  },
  freq(r) {
    const word = pick(r, ["olma", "kitob", "maktab", "baliq", "qalam"]);
    const seq = Array.from({ length: 10 }, () => pick(r, ["A", "B", "C"]));
    const letter = pick(r, ["A", "B", "C"]);
    const c = seq.filter((x) => x === letter).length;
    if (r() < 0.5) return Q(`Qatorda «${letter}» harfi necha marta uchraydi: ${seq.join(" ")}?`, `Сколько раз встречается «${letter}»: ${seq.join(" ")}?`, num(r, c || 1, [c + 1, c + 2, 10 - c]).map((x, i) => (i === 0 && c === 0 ? "0" : x)));
    const ch = word[0];
    const cnt = [...word].filter((x) => x === ch).length;
    return Q(`«${word}» so‘zida «${ch}» harfi necha marta uchraydi?`, `Сколько раз буква «${ch}» встречается в слове «${word}»?`, num(r, cnt, [cnt + 1, cnt + 2, word.length]));
  },
  lines(r) {
    return pick(r, [
      [L("Kesishmaydigan va doim bir xil masofada turadigan to‘g‘ri chiziqlar qanday ataladi?", "Как называются прямые, которые не пересекаются и находятся на одинаковом расстоянии?"), L("Parallel", "Параллельные"), [L("Perpendikular", "Перпендикулярные"), L("Kesishuvchi", "Пересекающиеся")]],
      [L("To‘g‘ri burchak ostida kesishgan to‘g‘ri chiziqlar qanday ataladi?", "Как называются прямые, пересекающиеся под прямым углом?"), L("Perpendikular", "Перпендикулярные"), [L("Parallel", "Параллельные"), L("Egri", "Кривые")]],
      [L("To‘g‘ri burchak necha gradus?", "Сколько градусов в прямом угле?"), "90°", ["180°", "45°"]],
      [L("Kvadratning qo‘shni tomonlari qanday joylashgan?", "Как расположены соседние стороны квадрата?"), L("Perpendikular", "Перпендикулярно"), [L("Parallel", "Параллельно"), L("Kesishmaydi", "Не пересекаются")]],
      [L("Temir yo‘l relslari qanday to‘g‘ri chiziqlarga misol?", "Примером каких прямых являются рельсы?"), L("Parallel", "Параллельных"), [L("Perpendikular", "Перпендикулярных"), L("Kesishuvchi", "Пересекающихся")]],
    ]);
  },
  chart(r) {
    const a = int(r, 10, 60), b = int(r, 10, 60), c = int(r, 10, 60);
    const k = int(r, 0, 1);
    if (k === 0) return Q(`Diagrammada: 4«A» sinf — ${a} ta, 4«B» — ${b} ta, 4«C» — ${c} ta daraxt ekdi. Jami nechta daraxt ekilgan?`, `На диаграмме: 4«А» — ${a}, 4«Б» — ${b}, 4«В» — ${c} деревьев. Сколько всего посажено?`, num(r, a + b + c, [a + b, a + b + c + 10, b + c]));
    return Q(`Diagrammada: 4«A» — ${a} ta, 4«B» — ${b} ta daraxt. Ular orasidagi farq qancha?`, `На диаграмме: 4«А» — ${a}, 4«Б» — ${b} деревьев. Какова разница?`, num(r, Math.abs(a - b) || 1, [a + b, Math.abs(a - b) + 5, Math.abs(a - b) + 10]).map((x, i) => (i === 0 && a === b ? "0" : x)));
  },
  graph(r) {
    const t0 = int(r, 10, 20), d = int(r, 2, 6);
    return Q(`Grafikda: soat 8 da harorat ${t0}°, har soatda ${d}° oshgan. Soat 11 da harorat qancha bo‘ladi?`, `На графике: в 8 ч температура ${t0}°, каждый час растёт на ${d}°. Какая будет в 11 ч?`, num(r, t0 + 3 * d, [t0 + d, t0 + 2 * d, t0 + 4 * d], "°"));
  },
  venn(r) {
    const a = int(r, 8, 20), b = int(r, 8, 20), both = int(r, 2, 7);
    const k = int(r, 0, 1);
    if (k === 0) return Q(`Sinfda ${a} o‘quvchi futbolni, ${b} o‘quvchi shaxmatni yoqtiradi. ${both} nafari ikkalasini ham. Faqat futbolni yoqtiradiganlar nechta?`, `${a} учеников любят футбол, ${b} — шахматы, ${both} — и то и другое. Сколько любят только футбол?`, num(r, a - both, [a, a + both, b - both]));
    return Q(`${a} o‘quvchi futbolni, ${b} o‘quvchi shaxmatni yoqtiradi, ${both} nafari ikkalasini ham. Jami nechta o‘quvchi?`, `${a} любят футбол, ${b} — шахматы, ${both} — оба. Сколько всего учеников?`, num(r, a + b - both, [a + b, a + b + both, a + b - 2 * both]), `${a} + ${b} − ${both} = ${a + b - both}`);
  },
  word(r) {
    const n = pick(r, NAMES);
    const k = int(r, 0, 3);
    if (k === 0) {
      const p = int(r, 1200, 9000), c = int(r, 2, 6);
      return Q(`Bitta daftar ${f(p)} so‘m. ${n} ${c} ta daftar oldi. Qancha to‘ladi?`, `Тетрадь стоит ${f(p)} сум. ${n} купил(а) ${c} тетради. Сколько заплатил(а)?`, num(r, p * c, [p * c + p, p + c, p * (c - 1)], " so‘m"));
    }
    if (k === 1) {
      const a = int(r, 120, 900), b = int(r, 20, 110);
      return Q(`Kutubxonada ${a} ta kitob bor edi. ${b} tasi berildi. Nechta qoldi?`, `В библиотеке было ${a} книг. ${b} выдали. Сколько осталось?`, num(r, a - b, [a + b, a - b + 10, a - b - 10]));
    }
    if (k === 2) {
      const per = int(r, 4, 12), box = int(r, 3, 9);
      return Q(`Har qutida ${per} ta olma bor. ${box} qutida nechta olma?`, `В каждой коробке ${per} яблок. Сколько яблок в ${box} коробках?`, num(r, per * box, [per + box, per * box + per, per * (box + 1)]));
    }
    const all = int(r, 3, 9) * 6;
    return Q(`${all} ta konfetni 6 bolaga teng bo‘lishdi. Har biriga nechtadan tegdi?`, `${all} конфет разделили поровну на 6 детей. Сколько досталось каждому?`, num(r, all / 6, [all / 6 + 1, all / 3, all - 6]));
  },
  eco(r) {
    const l = int(r, 3, 12), d = pick(r, [7, 30]);
    if (r() < 0.5) return Q(`Ochiq qolgan jo‘mrakdan kuniga ${l} litr suv oqib ketadi. ${d} kunda qancha suv isrof bo‘ladi?`, `Из незакрытого крана за день утекает ${l} л воды. Сколько воды потеряется за ${d} дней?`, num(r, l * d, [l + d, l * d + l, l * (d - 1)], " l"));
    const kg = int(r, 2, 9), cls = int(r, 3, 8);
    return Q(`Har bir sinf ${kg} kg makulatura topshirdi. ${cls} ta sinf jami qancha topshirdi?`, `Каждый класс сдал ${kg} кг макулатуры. Сколько сдали ${cls} классов?`, num(r, kg * cls, [kg + cls, kg * cls + kg, kg * (cls + 1)], " kg"));
  },
  scale(r) {
    const step = pick(r, [2, 5, 10, 20, 50]), k = int(r, 2, 8);
    return Q(`Shkalada qo‘shni chiziqlar orasi ${step} birlik. 0 dan ${k}-chiziqgacha qiymat qancha?`, `На шкале между соседними штрихами ${step} ед. Какое значение у ${k}-го штриха от 0?`, num(r, step * k, [step + k, step * (k + 1), k]));
  },
  distzero(r) {
    const a = int(r, 3, 99);
    return Q(`Koordinata nurida A(${a}) nuqtadan 0 gacha bo‘lgan masofa necha birlik?`, `Каково расстояние от точки A(${a}) до 0 на координатном луче?`, num(r, a, [a + 1, a * 2, a - 1]));
  },
  pointmove(r) {
    const a = int(r, 5, 50), d = int(r, 2, 15);
    if (r() < 0.5) return Q(`A(${a}) nuqta nur bo‘ylab ${d} birlik o‘ngga siljidi. Yangi koordinata qancha?`, `Точка A(${a}) сдвинулась вправо на ${d}. Какая новая координата?`, num(r, a + d, [a - d, a + d + 1, d]));
    return Q(`A(${a + d}) nuqta ${d} birlik chapga siljidi. Yangi koordinata qancha?`, `Точка A(${a + d}) сдвинулась влево на ${d}. Какая новая координата?`, num(r, a, [a + 2 * d, a + 1, d]));
  },
  together(r) {
    const v1 = int(r, 3, 15), v2 = int(r, 3, 15), t = int(r, 2, 6);
    return Q(`Ikki nuqta bir yo‘nalishda emas, bir-biriga qarab ${v1} va ${v2} birlik/s tezlikda harakatlanmoqda. Ular har sekundda qancha yaqinlashadi?`, `Две точки движутся навстречу со скоростями ${v1} и ${v2} ед/с. На сколько они сближаются за секунду?`, num(r, v1 + v2, [Math.abs(v1 - v2) || 1, v1 * v2, v1 + v2 + t]), `${v1} + ${v2} = ${v1 + v2}`);
  },
  opposite(r) {
    const v1 = int(r, 40, 90), v2 = int(r, 40, 90), t = int(r, 2, 5);
    const k = int(r, 0, 1);
    if (k === 0) return Q(`Ikki shahardan bir-biriga qarab ${v1} km/soat va ${v2} km/soat tezlikda ikki avtomobil chiqdi. ${t} soatda uchrashdi. Shaharlar orasidagi masofa qancha?`, `Из двух городов навстречу выехали машины со скоростями ${v1} и ${v2} км/ч и встретились через ${t} ч. Каково расстояние?`, num(r, (v1 + v2) * t, [(v1 + v2) * t + v1, v1 * t, Math.abs(v1 - v2) * t || v1], " km"), `(${v1} + ${v2}) × ${t} = ${(v1 + v2) * t} km`, `(${v1} + ${v2}) × ${t} = ${(v1 + v2) * t} км`);
    const s = (v1 + v2) * t;
    return Q(`Orasidagi masofa ${s} km bo‘lgan ikki shahardan ${v1} va ${v2} km/soat tezlikda bir-biriga qarab chiqishdi. Necha soatda uchrashishadi?`, `Расстояние между городами ${s} км. Машины выехали навстречу со скоростями ${v1} и ${v2} км/ч. Через сколько часов встретятся?`, num(r, t, [t + 1, t + 2, t - 1], " soat"), `${s} : (${v1} + ${v2}) = ${t}`);
  },
  chase(r) {
    const v2 = int(r, 3, 8), v1 = v2 + int(r, 2, 6), d = (v1 - v2) * int(r, 2, 6);
    return Q(`Velosipedchi ${v1} km/soat, piyoda ${v2} km/soat tezlikda bir yo‘nalishda harakatlanmoqda. Ular orasidagi masofa ${d} km. Velosipedchi piyodani necha soatda quvib yetadi?`, `Велосипедист едет ${v1} км/ч, пешеход идёт ${v2} км/ч в ту же сторону. Между ними ${d} км. Через сколько часов велосипедист догонит пешехода?`, num(r, d / (v1 - v2), [d / (v1 - v2) + 1, d / v1 > 0 ? Math.round(d / v1) + 2 : 3, d], " soat"), `${d} : (${v1} − ${v2}) = ${d / (v1 - v2)}`);
  },
  delay(r) {
    const v = int(r, 40, 80), late = int(r, 1, 2), t = int(r, 2, 4);
    return Q(`Avtobus soatiga ${v} km tezlikda yo‘lga chiqdi. ${late} soatdan keyin yana ${t} soat yurdi. Jami qancha yo‘l bosdi?`, `Автобус едет со скоростью ${v} км/ч. Он проехал ${late} ч, затем ещё ${t} ч. Какой путь он прошёл всего?`, num(r, v * (late + t), [v * t, v * late, v * (late + t) + v], " km"));
  },
  approx(r) {
    return pick(r, [
      [L("Qaysi qiymat taqribiy (chamalab aytilgan)?", "Какое значение приближённое?"), L("Shaharda 50 000 ga yaqin aholi bor", "В городе около 50 000 жителей"), [L("Sinfda 28 o‘quvchi bor", "В классе 28 учеников"), L("Haftada 7 kun bor", "В неделе 7 дней")]],
      [L("Qaysi qiymat aniq?", "Какое значение точное?"), L("Uchburchakning 3 ta burchagi bor", "У треугольника 3 угла"), [L("Daraxtda 1000 ga yaqin barg bor", "На дереве около 1000 листьев"), L("Bolaning bo‘yi taxminan 140 sm", "Рост ребёнка примерно 140 см")]],
      [L("«≈» belgisi nimani bildiradi?", "Что означает знак «≈»?"), L("Taqriban teng", "Приближённо равно"), [L("Teng emas", "Не равно"), L("Katta", "Больше")]],
      [L("O‘lchash xatoligi nima?", "Что такое погрешность измерения?"), L("Aniq va o‘lchangan qiymat orasidagi farq", "Разница между точным и измеренным значением"), [L("O‘lchov asbobining nomi", "Название прибора"), L("Ikki sonning yig‘indisi", "Сумма двух чисел")]],
    ]);
  },
  errmeas(r) {
    const real = int(r, 120, 180), meas = real + pick(r, [-2, -1, 1, 2, 3]);
    return Q(`Stolning haqiqiy uzunligi ${real} sm, o‘lchanganda ${meas} sm chiqdi. O‘lchash xatoligi necha sm?`, `Реальная длина стола ${real} см, измерили ${meas} см. Какова погрешность?`, num(r, Math.abs(real - meas), [Math.abs(real - meas) + 1, Math.abs(real - meas) + 2, 10], " sm"));
  },
  round10(r) {
    const n = int(r, 101, 9999);
    if (n % 10 === 5) return K.round10(r);
    const ans = Math.round(n / 10) * 10;
    return Q(`${f(n)} ni o‘nliklargacha yaxlitlang.`, `Округлите ${f(n)} до десятков.`, num(r, ans, [ans + 10, ans - 10, Math.round(n / 100) * 100]), `${f(n)} ≈ ${f(ans)}`);
  },
  round100(r) {
    const n = int(r, 1001, 99999);
    if (n % 100 === 50) return K.round100(r);
    const ans = Math.round(n / 100) * 100;
    return Q(`${f(n)} ni yuzliklargacha yaxlitlang.`, `Округлите ${f(n)} до сотен.`, num(r, ans, [ans + 100, ans - 100, Math.round(n / 10) * 10 === ans ? ans + 10 : Math.round(n / 10) * 10]), `${f(n)} ≈ ${f(ans)}`);
  },
  roundany(r) {
    return r() < 0.5 ? (r() < 0.5 ? K.round10(r) : K.round100(r)) : (() => {
      const n = int(r, 10001, 999999);
      if (n % 1000 === 500) return K.round10(r);
      const ans = Math.round(n / 1000) * 1000;
      return Q(`${f(n)} ni minglargacha yaxlitlang.`, `Округлите ${f(n)} до тысяч.`, num(r, ans, [ans + 1000, ans - 1000, Math.round(n / 100) * 100]), `${f(n)} ≈ ${f(ans)}`);
    })();
  },
  roundupdown(r) {
    const n = int(r, 101, 999);
    const up = Math.ceil(n / 10) * 10 === n ? n + 10 : Math.ceil(n / 10) * 10;
    const down = Math.floor(n / 10) * 10;
    if (r() < 0.5) return Q(`${n} ni o‘nliklargacha ortig‘i bilan yaxlitlang.`, `Округлите ${n} до десятков с избытком.`, num(r, up, [down, up + 10, n]));
    return Q(`${n} ni o‘nliklargacha kami bilan yaxlitlang.`, `Округлите ${n} до десятков с недостатком.`, num(r, down, [up, down - 10, n]));
  },
  estimate(r) {
    const a = int(r, 21, 89) * 10 + int(r, 1, 9), b = int(r, 21, 89) * 10 + int(r, 1, 9);
    const ans = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
    return Q(`${a} + ${b} yig‘indisini yuzliklargacha chamalang.`, `Оцените сумму ${a} + ${b}, округлив до сотен.`, num(r, ans, [ans + 100, ans - 100, a + b]), `${Math.round(a / 100) * 100} + ${Math.round(b / 100) * 100} = ${ans}`);
  },
  smart(r) {
    const k = int(r, 0, 2);
    if (k === 0) { const a = int(r, 11, 99); return Q(`Qulay usulda hisoblang: 25 × ${a} × 4`, `Вычислите удобным способом: 25 × ${a} × 4`, num(r, 100 * a, [25 * a, 100 * a + 100, a + 29]), `25 × 4 = 100; 100 × ${a} = ${100 * a}`); }
    if (k === 1) { const a = int(r, 101, 899); return Q(`Qulay usulda hisoblang: ${a} + 199`, `Вычислите удобным способом: ${a} + 199`, num(r, a + 199, [a + 200, a + 198, a + 99]), `${a} + 200 − 1 = ${a + 199}`); }
    const a = int(r, 12, 49); return Q(`Qulay usulda hisoblang: ${a} × 99`, `Вычислите удобным способом: ${a} × 99`, num(r, a * 99, [a * 100, a * 99 + a, a * 90]), `${a} × 100 − ${a} = ${a * 99}`);
  },
  area(r) {
    const a = int(r, 4, 12), b = int(r, 3, 9), c = int(r, 2, a - 1), d = int(r, 1, b - 1);
    if (r() < 0.5) return Q(`Xonaning bo‘yi ${a} m, eni ${b} m. Poli necha m²?`, `Длина комнаты ${a} м, ширина ${b} м. Какова площадь пола?`, num(r, a * b, [2 * (a + b), a * b + a, a + b], " m²"));
    return Q(`${a}×${b} m to‘g‘ri to‘rtburchakdan ${c}×${d} m bo‘lak kesib olindi. Qolgan yuza qancha?`, `Из прямоугольника ${a}×${b} м вырезали кусок ${c}×${d} м. Какая площадь осталась?`, num(r, a * b - c * d, [a * b, c * d, a * b - c * d + c], " m²"), `${a * b} − ${c * d} = ${a * b - c * d} m²`);
  },
  longdiv(r) {
    const b = int(r, 2, 9), q = int(r, 105, 2999);
    const rem = r() < 0.4 ? int(r, 1, b - 1) : 0;
    const a = b * q + rem;
    if (rem) return Q(`${f(a)} : ${b} = ? (qoldiqli)`, `${f(a)} : ${b} = ? (с остатком)`, [`${f(q)} (qoldiq ${rem})`, [`${f(q + 1)} (qoldiq ${rem})`, `${f(q)} (qoldiq ${rem === b - 1 ? 1 : rem + 1})`]]);
    return Q(`${f(a)} : ${b} = ?`, `${f(a)} : ${b} = ?`, num(r, q, [q + 10, q - 1, q * 10 > 99999 ? q + 100 : q * 10]));
  },
  share(r) {
    const d = pick(r, [2, 3, 4, 5, 6, 8, 10]);
    const n = d * int(r, 3, 15);
    return Q(`${n} ning 1/${d} qismi nechaga teng?`, `Чему равна 1/${d} часть от ${n}?`, num(r, n / d, [n / d + 1, n - d, n / d * 2]), `${n} : ${d} = ${n / d}`);
  },
  partof(r) {
    const d = pick(r, [3, 4, 5, 6, 8]), c = int(r, 2, d - 1);
    const n = d * int(r, 2, 12);
    return Q(`${n} ning ${c}/${d} qismini toping.`, `Найдите ${c}/${d} от ${n}.`, num(r, (n / d) * c, [n / d, (n / d) * (c + 1), n - c]), `${n} : ${d} × ${c} = ${(n / d) * c}`);
  },
  quantity(r) {
    const k = int(r, 0, 2);
    if (k === 0) { const d = pick(r, [2, 4, 5, 10]); return Q(`1 metrning 1/${d} qismi necha santimetr?`, `Сколько сантиметров в 1/${d} метра?`, num(r, 100 / d, [100 / d + 5, 100 * d > 1000 ? 50 : 100 / d * 2, d * 10], " sm")); }
    if (k === 1) { const d = pick(r, [2, 4, 5, 10]); return Q(`1 kg ning 1/${d} qismi necha gramm?`, `Сколько граммов в 1/${d} кг?`, num(r, 1000 / d, [1000 / d + 50, 100 / d, 1000 / d * 2], " g")); }
    const d = pick(r, [2, 3, 4, 6]); return Q(`1 soatning 1/${d} qismi necha minut?`, `Сколько минут в 1/${d} часа?`, num(r, 60 / d, [60 / d + 5, 100 / d > 0 ? Math.round(100 / d) : 30, 60 / d * 2], " min"));
  },
  properfrac(r) {
    const d = int(r, 3, 12), a = int(r, 1, d - 1), b = d + int(r, 1, 9), c = d;
    if (r() < 0.5) return [L("Qaysi kasr to‘g‘ri kasr?", "Какая дробь правильная?"), `${a}/${d}`, [`${b}/${d}`, `${c}/${d}`]];
    return [L("Qaysi kasr noto‘g‘ri kasr?", "Какая дробь неправильная?"), `${b}/${d}`, [`${a}/${d}`, `${Math.max(1, a - 1)}/${d + 1}`]];
  },
  mixed(r) {
    const w = int(r, 1, 5), d = int(r, 3, 9), n = int(r, 1, d - 1);
    return [L(`${w} butun ${n}/${d} aralash kasrning butun qismi nechaga teng?`, `Чему равна целая часть смешанного числа ${w} целых ${n}/${d}?`), String(w), [String(n), String(d)].filter((x) => x !== String(w)).concat([String(w + 1)]).slice(0, 2)];
  },
  fracray(r) {
    const d = int(r, 3, 8), n = int(r, 1, d - 1);
    return [L(`Birlik kesma ${d} ta teng bo‘lakka bo‘lingan. 0 dan ${n}-bo‘linmagacha qaysi kasr?`, `Единичный отрезок разделён на ${d} равных частей. Какая дробь у ${n}-го деления?`), `${n}/${d}`, [`${d}/${n}`, `${n}/${d + 1}`]];
  },
  wholepart(r) {
    const d = int(r, 2, 9), w = int(r, 1, 6), n = int(r, 1, d - 1), top = w * d + n;
    return [L(`${top}/${d} noto‘g‘ri kasrdan butun qismni ajrating.`, `Выделите целую часть из ${top}/${d}.`), `${w} ${n}/${d}`, [`${w + 1} ${n}/${d}`, `${w} ${Math.min(d - 1, n + 1) === n ? Math.max(1, n - 1) : Math.min(d - 1, n + 1)}/${d}`], L(`${top} : ${d} = ${w} (qoldiq ${n})`, `${top} : ${d} = ${w} (остаток ${n})`)];
  },
  toimproper(r) {
    const d = int(r, 2, 9), w = int(r, 1, 6), n = int(r, 1, d - 1), top = w * d + n;
    return [L(`${w} ${n}/${d} ni noto‘g‘ri kasrga aylantiring.`, `Обратите ${w} ${n}/${d} в неправильную дробь.`), `${top}/${d}`, [`${w + n}/${d}`, `${top + 1}/${d}`], L(`${w} × ${d} + ${n} = ${top}`, `${w} × ${d} + ${n} = ${top}`)];
  },
  fraccmp(r) {
    const d = int(r, 4, 12), a = int(r, 1, d - 2), b = int(r, a + 1, d - 1);
    if (r() < 0.5) return [L(`Qaysi kasr katta: ${a}/${d} yoki ${b}/${d}?`, `Какая дробь больше: ${a}/${d} или ${b}/${d}?`), `${b}/${d}`, [`${a}/${d}`, L("Ular teng", "Они равны")], L("Maxrajlari teng bo‘lsa, surati katta kasr katta.", "При равных знаменателях больше та дробь, у которой больше числитель.")];
    const n = int(r, 1, 3), d1 = int(r, n + 1, 6), d2 = d1 + int(r, 1, 5);
    return [L(`Qaysi kasr katta: ${n}/${d1} yoki ${n}/${d2}?`, `Какая дробь больше: ${n}/${d1} или ${n}/${d2}?`), `${n}/${d1}`, [`${n}/${d2}`, L("Ular teng", "Они равны")], L("Suratlari teng bo‘lsa, maxraji kichik kasr katta.", "При равных числителях больше дробь с меньшим знаменателем.")];
  },
  fracword(r) {
    const d = pick(r, [3, 4, 5, 6]), n = d * int(r, 3, 10), c = int(r, 1, d - 1);
    return Q(`Sinfda ${n} o‘quvchi bor. Ularning ${c}/${d} qismi qizlar. Sinfda nechta qiz bor?`, `В классе ${n} учеников. ${c}/${d} из них — девочки. Сколько девочек?`, num(r, (n / d) * c, [n / d, n - (n / d) * c === (n / d) * c ? n / d + 1 : n - (n / d) * c, (n / d) * c + 1]));
  },
  fracadd(r) {
    const d = int(r, 5, 15), a = int(r, 1, d - 3), b = int(r, 1, d - a - 1);
    if (r() < 0.5) return [L(`${a}/${d} + ${b}/${d} = ?`, `${a}/${d} + ${b}/${d} = ?`), `${a + b}/${d}`, [`${a + b}/${2 * d}`, `${a + b + 1}/${d}`], L("Maxraj o‘zgarmaydi, suratlar qo‘shiladi.", "Знаменатель не меняется, числители складываются.")];
    return [L(`${a + b}/${d} − ${b}/${d} = ?`, `${a + b}/${d} − ${b}/${d} = ?`), `${a}/${d}`, [`${a}/0`.replace("/0", `/${d - 1}`), `${a + 1}/${d}`], L("Maxraj o‘zgarmaydi, suratlar ayriladi.", "Знаменатель не меняется, числители вычитаются.")];
  },
  mixedadd(r) {
    const d = int(r, 3, 9), w1 = int(r, 1, 5), w2 = int(r, 1, 5), a = int(r, 1, d - 1);
    const b = int(r, 1, d - 1);
    const sum = a + b;
    const right = sum >= d ? (sum === d ? `${w1 + w2 + 1}` : `${w1 + w2 + 1} ${sum - d}/${d}`) : `${w1 + w2} ${sum}/${d}`;
    const wrong1 = `${w1 + w2} ${sum}/${d}`, wrong2 = `${w1 + w2} ${sum}/${2 * d}`;
    return [L(`${w1} ${a}/${d} + ${w2} ${b}/${d} = ?`, `${w1} ${a}/${d} + ${w2} ${b}/${d} = ?`), right, [wrong1 === right ? `${w1 + w2 + 1} ${sum}/${d}` : wrong1, wrong2]];
  },
  fromone(r) {
    const d = int(r, 3, 12), a = int(r, 1, d - 1);
    return [L(`1 − ${a}/${d} = ?`, `1 − ${a}/${d} = ?`), `${d - a}/${d}`, [`${a}/${d}`, `${d - a + 1}/${d}`], L(`1 = ${d}/${d}; ${d}/${d} − ${a}/${d} = ${d - a}/${d}`, `1 = ${d}/${d}; ${d}/${d} − ${a}/${d} = ${d - a}/${d}`)];
  },
  wholeminusmixed(r) {
    const W = int(r, 3, 9), d = int(r, 3, 9), w = int(r, 1, W - 1), a = int(r, 1, d - 1);
    return [L(`${W} − ${w} ${a}/${d} = ?`, `${W} − ${w} ${a}/${d} = ?`), `${W - w - 1} ${d - a}/${d}`, [`${W - w} ${a}/${d}`, `${W - w} ${d - a}/${d}`]];
  },
  borrow(r) {
    const d = int(r, 4, 9), w1 = int(r, 3, 8), w2 = int(r, 1, w1 - 1), a = int(r, 1, d - 2), b = int(r, a + 1, d - 1);
    const rightTop = a + d - b;
    return [L(`${w1} ${a}/${d} − ${w2} ${b}/${d} = ?`, `${w1} ${a}/${d} − ${w2} ${b}/${d} = ?`), `${w1 - w2 - 1} ${rightTop}/${d}`, [`${w1 - w2} ${b - a}/${d}`, `${w1 - w2 - 1} ${b - a}/${d}`]];
  },
  fracmul(r) {
    const d = int(r, 3, 9), a = int(r, 1, d - 1), n = int(r, 2, 5);
    const top = a * n;
    const right = top % d === 0 ? String(top / d) : top > d ? `${Math.floor(top / d)} ${top % d}/${d}` : `${top}/${d}`;
    return [L(`${a}/${d} × ${n} = ?`, `${a}/${d} × ${n} = ?`), right, [`${top}/${d * n}`, `${a + n}/${d}`], L(`Suratni ${n} ga ko‘paytiramiz: ${top}/${d}`, `Умножаем числитель на ${n}: ${top}/${d}`)];
  },
  decimal(r) {
    const k = int(r, 0, 2);
    const n = int(r, 1, 9);
    if (k === 0) return [L(`${n}/10 o‘nli kasr ko‘rinishida qanday yoziladi?`, `Как записать ${n}/10 десятичной дробью?`), `0,${n}`, [`0,0${n}`, `${n},0`]];
    const m = int(r, 11, 99);
    if (k === 1) return [L(`${m}/100 o‘nli kasr ko‘rinishida qanday yoziladi?`, `Как записать ${m}/100 десятичной дробью?`), `0,${m}`, [`${m / 10}`.replace(".", ","), `0,0${m}`]];
    const p = int(r, 101, 999);
    return [L(`${p}/1000 o‘nli kasr ko‘rinishida qanday yoziladi?`, `Как записать ${p}/1000 десятичной дробью?`), `0,${p}`, [`0,0${p}`, `${String(p).slice(0, 1)},${String(p).slice(1)}`]];
  },
  decplace(r, which) {
    const s = `${int(r, 1, 9)},${int(r, 1, 9)}${int(r, 1, 9)}${int(r, 1, 9)}`;
    const digits = s.split(",")[1];
    const idx = { tenths: 0, hundredths: 1, thousandths: 2 }[which];
    const names = { tenths: ["o‘ndan birlar", "десятых"], hundredths: ["yuzdan birlar", "сотых"], thousandths: ["mingdan birlar", "тысячных"] }[which];
    const right = digits[idx];
    const wrong = [...new Set([digits[(idx + 1) % 3], digits[(idx + 2) % 3], s[0], String((Number(right) + 1) % 10)])].filter((x) => x !== right);
    return [L(`${s} sonida ${names[0]} xonasida qaysi raqam turibdi?`, `Какая цифра стоит в разряде ${names[1]} в числе ${s}?`), right, wrong.slice(0, 2)];
  },
  declength(r) {
    const m = int(r, 1, 9), cm = int(r, 1, 99);
    const right = `${m},${String(cm).padStart(2, "0")} m`;
    return [L(`${m} m ${cm} sm ni metrlarda o‘nli kasr bilan yozing.`, `Запишите ${m} м ${cm} см в метрах десятичной дробью.`), right, [`${m},${cm} m`.replace(`${m},${String(cm).padStart(2, "0")}`, `${m}${cm}`) === right ? `${m},${cm}0 m` : `${m}${String(cm).padStart(2, "0")} m`, `${m},${String(cm).padStart(3, "0")} m`].filter((x) => x !== right).slice(0, 2)];
  },
  decmass(r) {
    const kg = int(r, 1, 9), g = int(r, 1, 999);
    const right = `${kg},${String(g).padStart(3, "0")} kg`;
    return [L(`${kg} kg ${g} g ni kilogrammlarda o‘nli kasr bilan yozing.`, `Запишите ${kg} кг ${g} г в килограммах десятичной дробью.`), right, [`${kg},${String(g).padStart(2, "0")} kg` === right ? `${kg},${g}0 kg` : `${kg},${String(g).padStart(2, "0")} kg`, `${kg}${String(g).padStart(3, "0")} kg`].filter((x) => x !== right).slice(0, 2)];
  },
  percent(r) {
    const p = pick(r, [10, 20, 25, 50]), n = pick(r, [40, 60, 80, 100, 120, 200, 400]);
    if (r() < 0.4) return [L(`1% bu sonning qaysi qismi?`, `Какая часть числа — это 1%?`), "1/100", ["1/10", "1/1000"]];
    return Q(`${n} ning ${p}% i nechaga teng?`, `Чему равны ${p}% от ${n}?`, num(r, (n * p) / 100, [p, (n * p) / 10 > 1000 ? n / 2 + 1 : (n * p) / 10, n - p]), `${n} : 100 × ${p} = ${(n * p) / 100}`);
  },
};

export { f, num, Q, pick, int, NAMES };

/** Mavzu uchun 6 ta savol (urug‘ — sinf va mavzu ID si, takrorlanuvchilar chiqarib tashlanadi). */
export function buildQuestions(kinds, seed, id, kind, count = 6) {
  const r = rng(`${seed}:${id}`);
  const [name, arg] = kind.split(":");
  const gen = kinds[name];
  if (!gen) throw new Error(`${seed}: noma’lum tur ${kind}`);
  const out = [];
  const seen = new Set();
  for (let i = 0; out.length < count && i < count * 8; i++) {
    const q = gen(r, arg && !Number.isNaN(Number(arg)) ? Number(arg) : arg);
    const key = JSON.stringify([q[0], q[1]]);
    if (seen.has(key)) continue;
    const opts2 = [q[1], ...q[2]].map((x) => JSON.stringify(x));
    if (new Set(opts2).size !== opts2.length || q[2].length < 2) continue; // javoblar takrorlanmasin
    seen.add(key);
    out.push(q.filter((x) => x !== undefined));
  }
  return out;
}

/** Ixcham yozuv: t(id, darsRaqami, "o‘zbekcha", "русский", tur) */
export const mt = (id, lesson, uz, ru, kind) => ({ id, lesson, title: L(uz, ru), questions: buildQuestions(K, "m4", id, kind) });
export const mreview = (id, uz, ru) => ({ id, review: true, title: L(uz, ru) });
