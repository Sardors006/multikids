// Matematika, 1-sinf (I va II qism) — har bir dars uchun mini-o‘yinlar.
// Sonli o‘yinlar dars turiga qarab hosil qilinadi (har safar bir xil chiqishi uchun tasodif «urug‘i» — dars raqami).
// Turlari: count (rasmdagi narsalarni sanash), number (son: keyingi/oldingi/kichik/katta), add / sub (misol),
// compare (>, <, =), missing (yashirin son), shape (shakllar), yesno, choice.
const L = (uz, ru) => ({ uz, ru });
const N = (n) => L(String(n), String(n));
const YES = { uz: "Ha", ru: "Да", emoji: "👍" };
const NO = { uz: "Yo‘q", ru: "Нет", emoji: "👎" };

/** Sanash uchun narsalar: emoji, birlik (uz), ruscha «сколько …?» shakli, ko‘plik (uz / ru). */
const OBJ = [
  ["🍎", "olma", "яблок", "Olmalar", "Яблоки"],
  ["🍐", "nok", "груш", "Noklar", "Груши"],
  ["⭐", "yulduz", "звёзд", "Yulduzlar", "Звёзды"],
  ["🐟", "baliq", "рыб", "Baliqlar", "Рыбы"],
  ["🎈", "shar", "шариков", "Sharlar", "Шарики"],
  ["🌸", "gul", "цветов", "Gullar", "Цветы"],
  ["🐥", "jo‘ja", "цыплят", "Jo‘jalar", "Цыплята"],
  ["🚗", "mashina", "машин", "Mashinalar", "Машины"],
  ["🍒", "olcha", "вишен", "Olchalar", "Вишни"],
  ["🦋", "kapalak", "бабочек", "Kapalaklar", "Бабочки"],
  ["⚽", "to‘p", "мячей", "To‘plar", "Мячи"],
  ["🐱", "mushuk", "кошек", "Mushuklar", "Кошки"],
  ["🍋", "limon", "лимонов", "Limonlar", "Лимоны"],
].map(([emoji, uz, ruGen, uzPl, ruPl]) => ({ emoji, uz, ruGen, uzPl, ruPl }));

/** Tasodifiy sonlar generatori (mulberry32): bir xil urug‘ — bir xil natija. */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));

/** To‘g‘ri javob va unga yaqin ikki noto‘g‘ri son (lo..hi oralig‘ida, takrorsiz). */
function near(r, ans, lo, hi) {
  const out = [ans];
  for (let i = 0; out.length < 3 && i < 60; i++) {
    const d = int(r, 1, 3) * (r() < 0.5 ? -1 : 1);
    const v = ans + d;
    if (v >= lo && v <= hi && !out.includes(v)) out.push(v);
  }
  for (let v = lo; out.length < 3 && v <= hi; v++) if (!out.includes(v)) out.push(v);
  return out.map(N);
}

// Ruscha son bilan kelishuv: 1 десяток, 2 десятка, 5 десятков.
const ruPlural = (n, one, few, many) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};
/** «5 яблок» kabi (ko‘plik qaratqich) shakli to‘g‘ri bo‘ladigan sonlar. */
const ruMany = (n) => ruPlural(n, "1", "2", "5") === "5";

const UZ_T = ["", "o‘n", "yigirma", "o‘ttiz", "qirq", "ellik", "oltmish", "yetmish", "sakson", "to‘qson"];
const UZ_U = ["", "bir", "ikki", "uch", "to‘rt", "besh", "olti", "yetti", "sakkiz", "to‘qqiz"];
const RU_T = ["", "десять", "двадцать", "тридцать", "сорок", "пятьдесят", "шестьдесят", "семьдесят", "восемьдесят", "девяносто"];
const RU_U = ["", "один", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять"];
const words = (n) => {
  const t = Math.floor(n / 10);
  const u = n % 10;
  return L([UZ_T[t], UZ_U[u]].filter(Boolean).join(" "), [RU_T[t], RU_U[u]].filter(Boolean).join(" "));
};

// ---- O‘yin quruvchilar ----
const PROMPT = {
  solve: L("Misolni yeching: javob nechaga teng?", "Реши пример: сколько получится?"),
  sign: L("Qaysi belgi kerak: katta, kichik yoki teng?", "Какой знак нужен: больше, меньше или равно?"),
  hidden: L("Qaysi son yashirinib qoldi? Topib bering!", "Какое число спряталось? Найди его!"),
  brackets: L("Avval qavs ichini hisoblang. Javob qancha?", "Сначала посчитай в скобках. Какой ответ?"),
  value: L("Ifodaning qiymatini toping. Javob qancha?", "Найди значение выражения. Какой ответ?"),
  group: L("Qulay qilib guruhlab qo‘shing. Javob qancha?", "Сложи удобным способом. Сколько получится?"),
};
const sign = (a, b) => (a > b ? ">" : a < b ? "<" : "=");

function count(r, n, obj = OBJ[int(r, 0, OBJ.length - 1)]) {
  return {
    kind: "count",
    prompt: L(`Rasmda nechta ${obj.uz} bor? Sanab ko‘ring!`, `Сколько здесь ${obj.ruGen}? Посчитай!`),
    counts: [{ emoji: obj.emoji, n }],
    options: near(r, n, 1, Math.max(10, n + 3)),
    explanation: L(`Rasmda ${n} ta ${obj.uz} bor.`, `Ответ: ${n}.`),
  };
}
const next = (r, n, hi = 100) => ({
  kind: "number",
  prompt: L(`${n} dan keyin qaysi son keladi?`, `Какое число идёт после ${n}?`),
  options: near(r, n + 1, 0, hi),
  explanation: L(`${n} dan keyin ${n + 1} keladi.`, `После ${n} идёт ${n + 1}.`),
});
const prev = (r, n, hi = 100) => ({
  kind: "number",
  prompt: L(`${n} dan oldin qaysi son turadi?`, `Какое число стоит перед ${n}?`),
  options: near(r, n - 1, 0, hi),
  explanation: L(`${n} dan oldin ${n - 1} turadi.`, `Перед ${n} стоит ${n - 1}.`),
});
function smaller(r, n) {
  const ans = int(r, Math.max(0, n - 3), n - 1);
  return {
    kind: "number",
    prompt: L(`Qaysi son ${n} dan kichik?`, `Какое число меньше, чем ${n}?`),
    options: [ans, n + int(r, 1, 2), n].map(N),
    explanation: L(`${ans} < ${n}`, `${ans} < ${n}`),
  };
}
function bigger(r, n) {
  const ans = n + int(r, 1, 3);
  return {
    kind: "number",
    prompt: L(`Qaysi son ${n} dan katta?`, `Какое число больше, чем ${n}?`),
    options: [ans, Math.max(0, n - int(r, 1, 2)), n].map(N),
    explanation: L(`${ans} > ${n}`, `${ans} > ${n}`),
  };
}
const add = (r, a, b, hi = 100) => ({
  kind: "add",
  prompt: PROMPT.solve,
  display: `${a} + ${b} = ?`,
  options: near(r, a + b, 0, hi),
  explanation: L(`${a} + ${b} = ${a + b}`, `${a} + ${b} = ${a + b}`),
});
const sub = (r, a, b, hi = 100) => ({
  kind: "sub",
  prompt: PROMPT.solve,
  display: `${a} − ${b} = ?`,
  options: near(r, a - b, 0, hi),
  explanation: L(`${a} − ${b} = ${a - b}`, `${a} − ${b} = ${a - b}`),
});
function picAdd(r, a, b) {
  const obj = OBJ[int(r, 0, OBJ.length - 1)];
  return {
    kind: "add",
    prompt: L(`${a} ta ${obj.uz}ga yana ${b} ta qo‘shildi. Hammasi nechta?`, `Было ${a}, добавили ещё ${b}. Сколько всего?`),
    counts: [{ emoji: obj.emoji, n: a }, { emoji: obj.emoji, n: b }],
    op: "+",
    display: `${a} + ${b} = ?`,
    options: near(r, a + b, 0, 10),
    explanation: L(`${a} + ${b} = ${a + b}`, `${a} + ${b} = ${a + b}`),
  };
}
function picSub(r, a, b) {
  const obj = OBJ[int(r, 0, OBJ.length - 1)];
  return {
    kind: "sub",
    prompt: L(`${a} ta ${obj.uz}dan ${b} tasi olindi. Nechta qoldi?`, `Было ${a}, ${b} убрали. Сколько осталось?`),
    counts: [{ emoji: obj.emoji, n: a }],
    display: `${a} − ${b} = ?`,
    options: near(r, a - b, 0, 10),
    explanation: L(`${a} − ${b} = ${a - b}`, `${a} − ${b} = ${a - b}`),
  };
}
function compare(r, a, b) {
  const s = sign(a, b);
  return {
    kind: "compare",
    prompt: PROMPT.sign,
    display: `${a}  ?  ${b}`,
    options: [s, ...[">", "<", "="].filter((x) => x !== s)].map(N),
    explanation: L(`${a} ${s} ${b}`, `${a} ${s} ${b}`),
  };
}
function compareExpr(r, a, b, c) {
  const s = sign(a + b, c);
  return {
    kind: "compare",
    prompt: PROMPT.sign,
    display: `${a} + ${b}  ?  ${c}`,
    options: [s, ...[">", "<", "="].filter((x) => x !== s)].map(N),
    explanation: L(`${a} + ${b} = ${a + b}, demak ${a + b} ${s} ${c}`, `${a} + ${b} = ${a + b}, значит ${a + b} ${s} ${c}`),
  };
}
/** Yashirin son: «□ + b = c», «a + □ = c», «□ − b = c», «a − □ = c». */
function missing(r, form, a, b, hi = 100) {
  const [display, ans] = {
    "?+": [`□ + ${b} = ${a + b}`, a],
    "+?": [`${a} + □ = ${a + b}`, b],
    "?-": [`□ − ${b} = ${a - b}`, a],
    "-?": [`${a} − □ = ${a - b}`, b],
  }[form];
  return { kind: "missing", prompt: PROMPT.hidden, display, options: near(r, ans, 0, hi), explanation: L(`Yashirin son — ${ans}.`, `Спряталось число ${ans}.`) };
}
function tens(r, n) {
  const t = Math.floor(n / 10);
  const u = n % 10;
  const swapped = u * 10 + t;
  const opts = [n, swapped !== n && swapped >= 10 ? swapped : n + 10, n === t + u ? n + 1 : t + u].filter((v, i, a) => a.indexOf(v) === i);
  while (opts.length < 3) opts.push(n + opts.length * 2);
  return {
    kind: "number",
    prompt: L(`${t} o‘nlik va ${u} birlik — qaysi son?`, `${t} ${ruPlural(t, "десяток", "десятка", "десятков")} и ${u} ${ruPlural(u, "единица", "единицы", "единиц")} — какое это число?`),
    options: opts.map(N),
    explanation: L(`${t} o‘nlik va ${u} birlik — ${n}.`, `${t} дес. и ${u} ед. — это ${n}.`),
  };
}
function digits(r, n, part) {
  const t = Math.floor(n / 10);
  const u = n % 10;
  const ans = part === "t" ? t : u;
  return {
    kind: "number",
    prompt: part === "t" ? L(`${n} sonida nechta o‘nlik bor?`, `Сколько десятков в числе ${n}?`) : L(`${n} sonida nechta birlik bor?`, `Сколько единиц в числе ${n}?`),
    options: near(r, ans, 0, 9),
    explanation: L(`${n} = ${t} o‘nlik va ${u} birlik.`, `${n} = ${t} дес. и ${u} ед.`),
  };
}
function read(r, n) {
  const w = words(n);
  const t = Math.floor(n / 10);
  const u = n % 10;
  const opts = [n];
  for (const v of [u * 10 + t, n + 10, n - 10, n + 1]) if (v >= 11 && v <= 99 && !opts.includes(v) && opts.length < 3) opts.push(v);
  return {
    kind: "number",
    prompt: L(`Qaysi son «${w.uz}» deb o‘qiladi?`, `Какое число читается как «${w.ru}»?`),
    options: opts.map(N),
    explanation: L(`«${w.uz}» — ${n}.`, `«${w.ru}» — ${n}.`),
  };
}
function round(r) {
  const ans = int(r, 2, 9) * 10;
  return {
    kind: "number",
    prompt: L("Bu sonlardan qaysi biri yaxlit son?", "Какое из этих чисел круглое?"),
    options: [ans, ans + int(r, 1, 9), ans - int(r, 1, 9)].map(N),
    explanation: L(`${ans} — yaxlit son: birliklari yo‘q.`, `${ans} — круглое число: единиц нет.`),
  };
}
const brackets = (r, a, b, c, op = "−") => {
  const v = op === "−" ? a + b - c : a + b + c;
  return { kind: "add", prompt: PROMPT.brackets, display: `(${a} + ${b}) ${op} ${c} = ?`, options: near(r, v, 0, 100), explanation: L(`${a} + ${b} = ${a + b}, keyin ${op} ${c} = ${v}`, `${a} + ${b} = ${a + b}, потом ${op} ${c} = ${v}`) };
};
const add3 = (r, a, b, c, prompt = PROMPT.solve, display = `${a} + ${b} + ${c} = ?`) => ({
  kind: "add",
  prompt,
  display,
  options: near(r, a + b + c, 0, 100),
  explanation: L(`${a} + ${b} + ${c} = ${a + b + c}`, `${a} + ${b} + ${c} = ${a + b + c}`),
});
const mixed = (r, a, b, c) => ({ kind: "add", prompt: PROMPT.value, display: `${a} + ${b} − ${c} = ?`, options: near(r, a + b - c, 0, 100), explanation: L(`${a} + ${b} = ${a + b}, ${a + b} − ${c} = ${a + b - c}`, `${a} + ${b} = ${a + b}, ${a + b} − ${c} = ${a + b - c}`) });
function exprValue(r, v, hi = 10) {
  const a = int(r, 1, v - 1);
  const w1 = int(r, 1, hi - 1);
  let w2 = int(r, 1, Math.max(1, hi - w1));
  if (w1 + w2 === v) w2 += 1;
  const b2 = int(r, 1, Math.min(9, v + 3));
  const minus = `${v + b2 + 1} − ${b2}`;
  return {
    kind: "choice",
    prompt: L(`Qaysi ifodaning qiymati ${v} ga teng?`, `Значение какого выражения равно ${v}?`),
    options: [`${a} + ${v - a}`, `${w1} + ${w2}`, minus].map(N),
    explanation: L(`${a} + ${v - a} = ${v}`, `${a} + ${v - a} = ${v}`),
  };
}
function terms(r, op, which) {
  const a = op === "+" ? int(r, 2, 4) : int(r, 7, 10);
  let b = op === "+" ? int(r, a + 1, 10 - a) : int(r, 2, a - 3);
  if (op !== "+" && b === a - b) b -= 1; // uchta son har xil bo‘lsin
  const c = op === "+" ? a + b : a - b;
  const NAMES = op === "+" ? [L("Qo‘shiluvchi", "Слагаемое"), L("Yig‘indi", "Сумма"), L("Ayirma", "Разность")] : [L("Kamayuvchi", "Уменьшаемое"), L("Ayriluvchi", "Вычитаемое"), L("Ayirma", "Разность")];
  const value = op === "+" ? [a, c][which === "sum" ? 1 : 0] : { min: a, sub: b, diff: c }[which];
  const right = op === "+" ? (which === "sum" ? NAMES[1] : NAMES[0]) : { min: NAMES[0], sub: NAMES[1], diff: NAMES[2] }[which];
  return {
    kind: "choice",
    prompt: L(`Bu misolda ${value} soni nima deyiladi?`, `Как называется число ${value} в этом примере?`),
    display: `${a} ${op === "+" ? "+" : "−"} ${b} = ${c}`,
    options: [right, ...NAMES.filter((x) => x !== right)],
    explanation: L(`${value} — ${right.uz.toLowerCase()}.`, `${value} — ${right.ru.toLowerCase()}.`),
  };
}
const relation = (r, a, b) => ({
  kind: "sub",
  prompt: L(`${a} + ${b} = ${a + b}. Endi ayirishni yeching!`, `${a} + ${b} = ${a + b}. Теперь реши вычитание!`),
  display: `${a + b} − ${b} = ?`,
  options: near(r, a, 0, 100),
  explanation: L(`Yig‘indidan qo‘shiluvchini ayirsak, ikkinchi qo‘shiluvchi qoladi: ${a}.`, `Если из суммы вычесть слагаемое, получится другое слагаемое: ${a}.`),
});
const commutative = (r, a, b) => ({
  kind: "missing",
  prompt: L("O‘rin almashtirganda yig‘indi o‘zgarmaydi. Qaysi son?", "От перестановки сумма не меняется. Какое число?"),
  display: `${a} + ${b} = ${b} + □`,
  options: near(r, a, 0, 100),
  explanation: L(`${a} + ${b} = ${b} + ${a}`, `${a} + ${b} = ${b} + ${a}`),
});
function problemAdd(r, a, b) {
  if (!ruMany(a)) a += 1;
  return {
    kind: "add",
    prompt: L(`Savatda ${a} olma bor. Yana ${b} qo‘shildi. Nechta bo‘ldi?`, `В корзине ${a} яблок. Добавили ещё ${b}. Сколько стало?`),
    counts: a + b <= 10 ? [{ emoji: "🍎", n: a }, { emoji: "🍎", n: b }] : undefined,
    op: a + b <= 10 ? "+" : undefined,
    options: near(r, a + b, 0, 100),
    explanation: L(`${a} + ${b} = ${a + b}`, `${a} + ${b} = ${a + b}`),
  };
}
function problemSub(r, a, b) {
  if (!ruMany(a)) a += 1;
  return {
    kind: "sub",
    prompt: L(`Daraxtda ${a} qush bor edi. ${b} tasi uchib ketdi. Nechta qoldi?`, `На дереве сидело ${a} птиц. ${b} улетели. Сколько осталось?`),
    options: near(r, a - b, 0, 100),
    explanation: L(`${a} − ${b} = ${a - b}`, `${a} − ${b} = ${a - b}`),
  };
}
const yesno = (uz, ru, truth, eUz, eRu) => ({ kind: "yesno", prompt: L(uz, ru), options: [YES, NO], answer: truth ? 0 : 1, fixed: true, explanation: eUz ? L(eUz, eRu) : L("Ha, to‘g‘ri!", "Да, верно!") });
const choice = (kind, uz, ru, right, wrong, eUz, eRu) => ({
  kind,
  prompt: L(uz, ru),
  options: [right, ...wrong].map(([u, r2, emoji]) => ({ uz: u, ru: r2, ...(emoji ? { emoji } : {}) })),
  explanation: L(eUz, eRu),
});

/** Bir xonali ikki son: yig‘indisi `max` dan oshmaydi. */
function pairSum(r, min, max) {
  const s = int(r, Math.max(min, 2), max);
  const a = int(r, 1, s - 1);
  return [a, s - a];
}

// ---- Darslar ----
/** Shakllar va boshqa so‘zli darslar — qo‘lda yozilgan o‘yinlar. */
const SHAPES = {
  tri: ["Uchburchak", "Треугольник", "🔺"],
  sq: ["Kvadrat", "Квадрат", "🟦"],
  circle: ["Doira", "Круг", "🔵"],
  cube: ["Kub", "Куб", "🎲"],
};

export function mathGames(lesson) {
  const r = rng(lesson * 7919 + 17);
  const R = (k) => rng(lesson * 7919 + 17 + k * 104729);
  // 1–5 va 6–9 sonlari darslari
  const numberLesson = (n) => {
    const [a, b] = n >= 2 ? [int(r, 1, n - 1), 0] : [0, 0];
    return [count(R(1), n), next(R(2), n, 10), n >= 2 ? add(R(3), a, n - a, 10) : compare(R(3), n, int(r, 2, 5)), compare(R(4), n, n === b ? n + 1 : int(r, 0, 10))];
  };
  const pairLesson = (x, y) => [next(R(1), x, 20), tens(R(2), y), digits(R(3), x, "u"), compare(R(4), x, y)];

  switch (lesson) {
    // ===== I qism =====
    case 1:
      return [
        choice("choice", "Qaysi narsa qizil rangda?", "Какой предмет красного цвета?", ["Olma", "Яблоко", "🍎"], [["Banan", "Банан", "🍌"], ["Bodring", "Огурец", "🥒"]], "Olma qizil rangda.", "Яблоко красное."),
        choice("choice", "Qaysi narsa dumaloq shaklda?", "Какой предмет круглой формы?", ["To‘p", "Мяч", "⚽"], [["Kitob", "Книга", "📕"], ["Eshik", "Дверь", "🚪"]], "To‘p dumaloq.", "Мяч круглый."),
        choice("choice", "Qaysi hayvon eng katta?", "Какое животное самое большое?", ["Fil", "Слон", "🐘"], [["Sichqon", "Мышь", "🐭"], ["Mushuk", "Кошка", "🐱"]], "Fil — eng katta.", "Слон — самый большой."),
        choice("choice", "Qaysi narsa sariq rangda?", "Какой предмет жёлтого цвета?", ["Limon", "Лимон", "🍋"], [["Uzum", "Виноград", "🍇"], ["Bodring", "Огурец", "🥒"]], "Limon sariq rangda.", "Лимон жёлтый."),
      ];
    case 2:
      return [
        choice("choice", "Qaysi biri ortiqcha? Diqqat bilan qarang!", "Что здесь лишнее? Посмотри внимательно!", ["Mashina", "Машина", "🚗"], [["Olma", "Яблоко", "🍎"], ["Nok", "Груша", "🍐"]], "Olma va nok — mevalar, mashina — yo‘q.", "Яблоко и груша — фрукты, а машина — нет."),
        choice("choice", "Qaysi biri ortiqcha? Diqqat bilan qarang!", "Что здесь лишнее? Посмотри внимательно!", ["Banan", "Банан", "🍌"], [["Mushuk", "Кошка", "🐱"], ["It", "Собака", "🐕"]], "Mushuk va it — hayvonlar.", "Кошка и собака — животные."),
        yesno("Olma va nok — ikkalasi ham meva.", "Яблоко и груша — это фрукты.", true),
        yesno("Baliq va avtobus — ikkalasi ham transport.", "Рыба и автобус — это транспорт.", false, "Baliq — hayvon, avtobus — transport.", "Рыба — животное, автобус — транспорт."),
      ];
    case 3:
      return [
        choice("choice", "Kitob stol ustida turibdi. Kitob qayerda?", "Книга лежит на столе. Где книга?", ["Stol ustida", "На столе"], [["Stol ostida", "Под столом"], ["Stol yonida", "Рядом со столом"]], "Kitob stol ustida.", "Книга на столе."),
        choice("choice", "Mushuk stul ostida yotibdi. Mushuk qayerda?", "Кошка лежит под стулом. Где кошка?", ["Stul ostida", "Под стулом"], [["Stul ustida", "На стуле"], ["Stul orqasida", "За стулом"]], "Mushuk stul ostida.", "Кошка под стулом."),
        choice("choice", "Qush daraxt tepasida o‘tiribdi. Qush qayerda?", "Птица сидит на верхушке дерева. Где птица?", ["Tepada", "Вверху"], [["Pastda", "Внизу"], ["Uyda", "В доме"]], "Qush tepada.", "Птица вверху."),
        yesno("Chap tomon o‘ng tomonning teskarisi.", "Лево — это противоположность права.", true),
      ];
    case 4:
      return [count(R(1), int(r, 2, 4)), count(R(2), int(r, 3, 5)), count(R(3), int(r, 1, 5)), next(R(4), int(r, 1, 4), 10)];
    case 5:
      return [
        choice("shape", "Qaysi shaklning uchta burchagi bor?", "У какой фигуры три угла?", SHAPES.tri, [SHAPES.sq, SHAPES.circle], "Uchburchakning uchta burchagi bor.", "У треугольника три угла."),
        choice("shape", "Qaysi shaklning burchagi yo‘q?", "У какой фигуры нет углов?", SHAPES.circle, [SHAPES.sq, SHAPES.tri], "Doiraning burchagi yo‘q.", "У круга нет углов."),
        choice("shape", "Bu shakllardan qaysi biri hajmli?", "Какая из этих фигур объёмная?", SHAPES.cube, [SHAPES.sq, SHAPES.tri], "Kub — hajmli shakl.", "Куб — объёмная фигура."),
        { kind: "shape", prompt: L("Kvadratning nechta burchagi bor?", "Сколько углов у квадрата?"), options: [4, 3, 5].map(N), explanation: L("Kvadratning 4 ta burchagi bor.", "У квадрата 4 угла.") },
      ];
    case 6:
      return [
        choice("choice", "Ertalabdan keyin kunning qaysi qismi keladi?", "Какая часть дня наступает после утра?", ["Kunduz", "День"], [["Tun", "Ночь"], ["Kechqurun", "Вечер"]], "Ertalab, keyin kunduz.", "Сначала утро, потом день."),
        choice("choice", "Kechqurundan keyin kunning qaysi qismi keladi?", "Какая часть дня наступает после вечера?", ["Tun", "Ночь"], [["Ertalab", "Утро"], ["Kunduz", "День"]], "Kechqurundan keyin tun keladi.", "После вечера наступает ночь."),
        choice("choice", "Qaysi fasl qishdan keyin keladi?", "Какое время года идёт после зимы?", ["Bahor", "Весна", "🌸"], [["Kuz", "Осень", "🍂"], ["Yoz", "Лето", "☀️"]], "Qishdan keyin bahor keladi.", "После зимы наступает весна."),
        yesno("Avval urug‘ ekiladi, keyin gul o‘sadi.", "Сначала сажают семя, потом растёт цветок.", true),
      ];
    case 7:
      return [
        count(R(1), int(r, 3, 6)),
        choice("choice", "Qaysi biri ortiqcha? Diqqat bilan qarang!", "Что здесь лишнее? Посмотри внимательно!", ["Pechenye", "Печенье", "🍪"], [["Ko‘ylak", "Рубашка", "👕"], ["Paypoq", "Носки", "🧦"]], "Ko‘ylak va paypoq — kiyimlar.", "Рубашка и носки — одежда."),
        yesno("Olma, nok va olcha — bitta guruh: mevalar.", "Яблоко, груша и вишня — одна группа: фрукты.", true),
        count(R(2), int(r, 4, 7)),
      ];
    case 8: {
      const groupCmp = (k, more) => {
        const g = R(k);
        const i = int(g, 0, OBJ.length - 1);
        const A = OBJ[i];
        const B = OBJ[(i + 1 + int(g, 0, OBJ.length - 2)) % OBJ.length];
        const a = int(g, 2, 6);
        const b = a + int(g, 1, 3);
        // ko‘proq so‘ralsa — B, kamroq so‘ralsa — A
        const right = more ? B : A;
        const wrong = more ? A : B;
        return {
          kind: "count",
          prompt: more ? L("Qaysi narsalar ko‘proq? Sanab, solishtiring!", "Каких предметов больше? Посчитай и сравни!") : L("Qaysi narsalar kamroq? Sanab, solishtiring!", "Каких предметов меньше? Посчитай и сравни!"),
          counts: g() < 0.5 ? [{ emoji: A.emoji, n: a }, { emoji: B.emoji, n: b }] : [{ emoji: B.emoji, n: b }, { emoji: A.emoji, n: a }],
          options: [right, wrong].map((o) => ({ uz: o.uzPl, ru: o.ruPl, emoji: o.emoji })),
          explanation: L(`${A.uzPl}: ${a}, ${B.uzPl.toLowerCase()}: ${b}.`, `${A.ruPl}: ${a}, ${B.ruPl.toLowerCase()}: ${b}.`),
        };
      };
      return [groupCmp(1, true), groupCmp(2, false), yesno("3 ta olma va 3 ta nok — teng.", "3 яблока и 3 груши — поровну.", true), groupCmp(3, true)];
    }
    case 9:
      return [next(R(1), int(r, 2, 8), 10), prev(R(2), int(r, 3, 10), 10), count(R(3), int(r, 6, 9)), smaller(R(4), int(r, 4, 9))];
    case 10:
      return [count(R(1), int(r, 5, 8)), count(R(2), int(r, 6, 10)), count(R(3), int(r, 3, 7)), bigger(R(4), int(r, 3, 7))];
    case 11:
      return [picAdd(R(1), int(r, 1, 3), int(r, 1, 2)), picAdd(R(2), int(r, 2, 4), int(r, 1, 3)), add(R(3), ...pairSum(R(5), 3, 7), 10), add(R(4), ...pairSum(R(6), 5, 10), 10)];
    case 12: {
      const a1 = int(r, 4, 6);
      const a2 = int(r, 6, 9);
      return [picSub(R(1), a1, int(r, 1, a1 - 1)), picSub(R(2), a2, int(r, 2, a2 - 2)), sub(R(3), 7, int(r, 1, 6), 10), sub(R(4), 9, int(r, 2, 8), 10)];
    }
    case 13:
      return [compare(R(1), int(r, 1, 5), int(r, 6, 10)), compare(R(2), int(r, 6, 10), int(r, 0, 5)), compare(R(3), 7, 7), smaller(R(4), int(r, 5, 10))];
    case 14:
    case 15:
    case 16:
    case 17:
    case 18:
      return numberLesson(lesson - 13);
    case 19:
      return [next(R(1), int(r, 1, 4), 10), prev(R(2), int(r, 2, 5), 10), smaller(R(3), int(r, 3, 5)), compare(R(4), int(r, 1, 5), int(r, 1, 5))];
    case 20: {
      const [a, b] = pairSum(R(5), 3, 5);
      return [add(R(1), a, b, 10), sub(R(2), 5, int(r, 1, 4), 10), missing(R(3), "?+", int(r, 1, 3), 2, 10), picAdd(R(4), 2, int(r, 1, 3))];
    }
    case 21:
    case 22:
    case 23:
    case 24:
      return numberLesson(lesson - 15);
    case 25: {
      const a = int(r, 5, 9);
      return [
        { kind: "sub", prompt: L(`Savatda ${a} olma bor edi. Hammasi yeyildi. Nechta qoldi?`, `В корзине было ${a} яблок. Все съели. Сколько осталось?`), options: near(R(1), 0, 0, 10), explanation: L(`${a} − ${a} = 0`, `${a} − ${a} = 0`) },
        add(R(2), int(r, 2, 9), 0, 10),
        sub(R(3), int(r, 2, 9), 0, 10),
        { kind: "number", prompt: L("Bu sonlardan qaysi biri eng kichik?", "Какое из этих чисел самое маленькое?"), options: [0, int(r, 1, 3), int(r, 4, 9)].map(N), explanation: L("Eng kichik son — 0.", "Самое маленькое число — 0.") },
      ];
    }
    case 26:
      return [
        count(R(1), 10),
        next(R(2), 9, 12),
        add(R(3), ...(() => { const a = int(r, 1, 9); return [a, 10 - a]; })(), 12),
        { kind: "number", prompt: L("1 o‘nlik — bu nechta birlik?", "Сколько единиц в одном десятке?"), options: [10, 1, 100].map(N), explanation: L("1 o‘nlik = 10 birlik.", "1 десяток = 10 единиц.") },
      ];
    case 27:
      return [compare(R(1), int(r, 0, 4), int(r, 5, 10)), compare(R(2), int(r, 6, 10), int(r, 1, 5)), bigger(R(3), int(r, 2, 7)), smaller(R(4), int(r, 3, 10))];
    case 28:
      return [
        { kind: "number", prompt: L("Qaysi son natural son emas?", "Какое число не является натуральным?"), options: [0, int(r, 1, 4), int(r, 5, 9)].map(N), explanation: L("Natural sonlar 1 dan boshlanadi, 0 — natural son emas.", "Натуральные числа начинаются с 1, 0 — не натуральное."), },
        { kind: "number", prompt: L("Eng kichik natural son qaysi?", "Какое самое маленькое натуральное число?"), options: [1, 0, 10].map(N), explanation: L("Eng kichik natural son — 1.", "Самое маленькое натуральное число — 1.") },
        next(R(3), int(r, 3, 9), 12),
        prev(R(4), int(r, 3, 10), 10),
      ];
    case 29: {
      const even = int(r, 1, 4) * 2;
      const odd = int(r, 0, 4) * 2 + 1;
      return [
        { kind: "number", prompt: L("Bu sonlardan qaysi biri juft son?", "Какое из этих чисел чётное?"), options: [even, odd, odd + 2 > 9 ? odd - 2 : odd + 2].map(N), explanation: L(`${even} — juft son.`, `${even} — чётное число.`) },
        { kind: "number", prompt: L("Bu sonlardan qaysi biri toq son?", "Какое из этих чисел нечётное?"), options: [odd, even, even + 2 > 10 ? even - 2 : even + 2].map(N), explanation: L(`${odd} — toq son.`, `${odd} — нечётное число.`) },
        yesno("2, 4, 6 — juft sonlar.", "2, 4, 6 — чётные числа.", true),
        yesno("3, 5, 8 — hammasi toq sonlar.", "3, 5, 8 — все нечётные числа.", false, "8 — juft son.", "8 — чётное число."),
      ];
    }
    case 30:
      return [
        choice("choice", "Chizg‘ich bilan qanday chiziq chiziladi?", "Какую линию чертят по линейке?", ["To‘g‘ri chiziq", "Прямую"], [["Egri chiziq", "Кривую"], ["Doira", "Круг"]], "Chizg‘ich bilan to‘g‘ri chiziq chizamiz.", "По линейке чертят прямую линию."),
        yesno("To‘g‘ri chiziqning oxiri yo‘q, u cheksiz.", "У прямой линии нет конца, она бесконечна.", true),
        choice("choice", "Bitta nuqta orqali nechta to‘g‘ri chiziq o‘tadi?", "Сколько прямых можно провести через одну точку?", ["Juda ko‘p", "Очень много"], [["Faqat bitta", "Только одну"], ["Ikkita", "Две"]], "Bitta nuqtadan juda ko‘p chiziq o‘tkazish mumkin.", "Через одну точку можно провести очень много прямых."),
        yesno("Doira chizig‘i — egri chiziq.", "Окружность — это кривая линия.", true),
      ];
    case 31:
      return [
        yesno("Kesmaning ikkita uchi bor.", "У отрезка есть два конца.", true),
        yesno("Siniq chiziq kesmalardan tuziladi.", "Ломаная линия состоит из отрезков.", true),
        { kind: "shape", prompt: L("Uchburchak nechta kesmadan iborat?", "Из скольких отрезков состоит треугольник?"), options: [3, 4, 2].map(N), explanation: L("Uchburchakning 3 ta tomoni — 3 ta kesma.", "У треугольника 3 стороны — 3 отрезка.") },
        yesno("Egri chiziqni chizg‘ich bilan chizamiz.", "Кривую линию чертят по линейке.", false, "Chizg‘ich bilan to‘g‘ri chiziq chiziladi.", "По линейке чертят прямую линию."),
      ];
    case 32:
      return [terms(R(1), "+", "sum"), terms(R(2), "+", "add"), add(R(3), ...pairSum(R(5), 5, 10), 10), missing(R(4), "+?", int(r, 2, 5), int(r, 1, 4), 10)];
    case 33:
      return [terms(R(1), "−", "min"), terms(R(2), "−", "sub"), terms(R(3), "−", "diff"), sub(R(4), int(r, 6, 10), int(r, 1, 5), 10)];
    case 34:
      return [missing(R(1), "?+", int(r, 2, 6), int(r, 1, 3), 10), missing(R(2), "+?", int(r, 1, 4), int(r, 2, 5), 10), missing(R(3), "?+", int(r, 3, 5), int(r, 2, 4), 10), add(R(4), ...pairSum(R(5), 6, 10), 10)];
    case 35:
      return [missing(R(1), "?-", int(r, 5, 9), int(r, 1, 4), 10), missing(R(2), "?-", int(r, 6, 10), int(r, 2, 5), 10), missing(R(3), "?-", int(r, 4, 8), int(r, 1, 3), 10), sub(R(4), int(r, 7, 10), int(r, 2, 6), 10)];
    case 36:
      return [missing(R(1), "-?", int(r, 6, 10), int(r, 1, 4), 10), missing(R(2), "-?", int(r, 7, 10), int(r, 2, 5), 10), missing(R(3), "-?", int(r, 5, 9), int(r, 1, 3), 10), sub(R(4), int(r, 6, 10), int(r, 1, 5), 10)];
    case 37:
      return [relation(R(1), int(r, 2, 5), int(r, 1, 4)), relation(R(2), int(r, 3, 6), int(r, 2, 4)), sub(R(3), int(r, 7, 10), int(r, 2, 6), 10), add(R(4), ...pairSum(R(5), 5, 10), 10)];
    case 38:
      return [commutative(R(1), int(r, 1, 4), int(r, 5, 6)), commutative(R(2), int(r, 2, 3), int(r, 6, 7)), commutative(R(3), int(r, 1, 2), int(r, 7, 8)), add(R(4), int(r, 1, 3), int(r, 5, 7), 10)];
    case 39:
      return [add(R(1), ...pairSum(R(5), 4, 10), 10), add(R(2), ...pairSum(R(6), 6, 10), 10), add(R(3), ...pairSum(R(7), 7, 10), 10), add(R(4), ...pairSum(R(8), 3, 9), 10)];
    case 40:
      return [compareExpr(R(1), int(r, 1, 4), int(r, 1, 4), int(r, 3, 9)), compareExpr(R(2), 3, 4, 7), compareExpr(R(3), int(r, 4, 6), int(r, 2, 4), int(r, 2, 5)), compare(R(4), int(r, 1, 10), int(r, 1, 10))];
    case 41:
      return [exprValue(R(1), int(r, 5, 9)), exprValue(R(2), int(r, 4, 8)), add(R(3), ...pairSum(R(5), 5, 10), 10), sub(R(4), int(r, 7, 10), int(r, 2, 6), 10)];

    // ===== II qism =====
    case 42:
      return [next(R(1), int(r, 11, 18), 20), prev(R(2), int(r, 12, 20), 20), tens(R(3), int(r, 11, 19)), compare(R(4), int(r, 11, 15), int(r, 16, 20))];
    case 43:
      return [tens(R(1), int(r, 11, 14)), tens(R(2), int(r, 15, 19)), digits(R(3), int(r, 11, 19), "u"), digits(R(4), int(r, 11, 19), "t")];
    case 44:
      return pairLesson(11, 12);
    case 45:
      return pairLesson(13, 14);
    case 46:
      return pairLesson(15, 16);
    case 47:
      return pairLesson(17, 18);
    case 48:
      return pairLesson(19, 19 - 1).map((g, i) => (i === 3 ? compare(R(4), 20, int(r, 11, 19)) : g));
    case 49:
      return [compare(R(1), int(r, 11, 15), int(r, 16, 20)), compare(R(2), int(r, 16, 20), int(r, 11, 15)), compare(R(3), 14, 14), bigger(R(4), int(r, 11, 17))];
    case 50:
    case 51:
      return [brackets(R(1), int(r, 2, 6), int(r, 1, 3), int(r, 1, 3)), brackets(R(2), int(r, 3, 6), int(r, 2, 4), int(r, 1, 4), "+"), brackets(R(3), int(r, 5, 8), int(r, 2, 5), int(r, 2, 6)), add(R(4), int(r, 10, 15), int(r, 1, 4), 20)];
    case 52:
    case 53:
    case 54: {
      const carry = (g) => {
        const a = int(g, 5, 9);
        const b = int(g, 11 - a, 9);
        return [a, b];
      };
      return [add(R(1), ...carry(R(5)), 20), add(R(2), ...carry(R(6)), 20), add(R(3), ...carry(R(7)), 20), problemAdd(R(4), int(r, 6, 9), int(r, 3, 6))];
    }
    case 55:
      return [sub(R(1), int(r, 12, 18), int(r, 1, 2), 20), sub(R(2), int(r, 15, 19), int(r, 3, 5), 20), sub(R(3), 20, int(r, 2, 9), 20), problemSub(R(4), int(r, 11, 18), int(r, 2, 6))];
    case 56: {
      const a = int(r, 11, 14);
      const b = int(r, a - 9, 9);
      const u = a - 10;
      return [
        { kind: "missing", prompt: L("Sonni bo‘laklab ayiring. Qaysi son kerak?", "Вычитай по частям. Какое число нужно?"), display: `${a} − ${b} = ${a} − ${u} − □`, options: near(R(1), b - u, 0, 9), explanation: L(`${b} = ${u} + ${b - u}`, `${b} = ${u} + ${b - u}`) },
        sub(R(2), int(r, 11, 13), int(r, 4, 6), 20),
        sub(R(3), int(r, 12, 15), int(r, 6, 8), 20),
        problemSub(R(4), int(r, 11, 15), int(r, 6, 9)),
      ];
    }
    case 57:
      return [sub(R(1), int(r, 11, 13), int(r, 4, 7), 20), sub(R(2), int(r, 14, 17), int(r, 8, 9), 20), missing(R(3), "-?", int(r, 12, 16), int(r, 5, 8), 20), sub(R(4), int(r, 11, 18), int(r, 9, 9), 20)];
    case 58:
      return [round(R(1)), round(R(2)), add(R(3), int(r, 1, 5) * 10, int(r, 1, 4) * 10, 100), sub(R(4), int(r, 6, 9) * 10, int(r, 1, 5) * 10, 100)];
    case 59:
      return [next(R(1), int(r, 21, 98), 100), prev(R(2), int(r, 22, 99), 100), tens(R(3), int(r, 21, 99) | 1), digits(R(4), int(r, 21, 99), "t")];
    case 60:
    case 61:
      return [read(R(1), int(r, 21, 99) | 1), read(R(2), int(r, 31, 89) | 1), tens(R(3), int(r, 31, 98) | 1), digits(R(4), int(r, 21, 99) | 1, "u")];
    case 62:
      return [compare(R(1), int(r, 21, 49), int(r, 50, 99)), compare(R(2), int(r, 60, 99), int(r, 21, 59)), compare(R(3), 45, 54), bigger(R(4), int(r, 21, 90))];
    case 63:
    case 64:
    case 65: {
      const a = int(r, 2, 8) * 10 + int(r, 1, 5);
      return [add(R(1), a, int(r, 1, 9 - (a % 10)), 100), add(R(2), int(r, 1, 5) * 10, int(r, 1, 4) * 10, 100), add(R(3), int(r, 2, 6) * 10 + int(r, 1, 4), int(r, 1, 3) * 10 + int(r, 1, 5), 100), problemAdd(R(4), int(r, 1, 2) * 10, int(r, 2, 9))];
    }
    case 66:
    case 67:
    case 68: {
      const a = int(r, 3, 9) * 10 + int(r, 5, 9);
      return [sub(R(1), a, int(r, 1, a % 10), 100), sub(R(2), int(r, 5, 9) * 10, int(r, 1, 4) * 10, 100), sub(R(3), int(r, 5, 9) * 10 + int(r, 5, 9), int(r, 1, 4) * 10 + int(r, 1, 4), 100), problemSub(R(4), int(r, 15, 20), int(r, 3, 9))];
    }
    case 69:
      return [relation(R(1), int(r, 20, 40), int(r, 10, 30)), relation(R(2), int(r, 30, 50), int(r, 5, 9)), missing(R(3), "?+", int(r, 20, 50), int(r, 10, 30), 100), missing(R(4), "-?", int(r, 50, 90), int(r, 10, 30), 100)];
    case 70:
      return [add3(R(1), int(r, 2, 5), int(r, 1, 4), int(r, 1, 5)), add3(R(2), int(r, 10, 20), int(r, 5, 10), int(r, 2, 9)), add3(R(3), int(r, 10, 30), int(r, 10, 20), int(r, 10, 30)), problemAdd(R(4), int(r, 5, 9), int(r, 5, 9))];
    case 71: {
      const g = (k) => {
        const x = R(k);
        const a = int(x, 2, 8);
        return [a, 10 - a, int(x, 2, 9)];
      };
      const [a1, b1, c1] = g(5);
      const [a2, b2, c2] = g(6);
      const [a3, b3, c3] = g(7);
      return [add3(R(1), a1, b1, c1, PROMPT.group, `(${a1} + ${b1}) + ${c1} = ?`), add3(R(2), c2, a2, b2, PROMPT.group, `${c2} + (${a2} + ${b2}) = ?`), add3(R(3), a3, b3, c3, PROMPT.group, `${a3} + ${c3} + ${b3} = ?`), add3(R(4), int(r, 10, 20), int(r, 10, 20), int(r, 1, 9))];
    }
    case 72:
      return [mixed(R(1), int(r, 5, 9), int(r, 3, 6), int(r, 2, 5)), mixed(R(2), int(r, 10, 20), int(r, 5, 10), int(r, 3, 9)), mixed(R(3), int(r, 20, 40), int(r, 10, 20), int(r, 5, 15)), exprValue(R(4), int(r, 6, 9))];
    case 73:
      return [brackets(R(1), int(r, 10, 20), int(r, 5, 10), int(r, 3, 9)), brackets(R(2), int(r, 20, 40), int(r, 10, 20), int(r, 10, 20)), brackets(R(3), int(r, 30, 50), int(r, 10, 20), int(r, 5, 9), "+"), exprValue(R(4), int(r, 7, 9))];
    case 74:
      return [problemAdd(R(1), int(r, 10, 20), int(r, 5, 9)), problemSub(R(2), int(r, 15, 20), int(r, 4, 9)), problemAdd(R(3), int(r, 5, 9), int(r, 6, 9)), missing(R(4), "?+", int(r, 10, 30), int(r, 10, 20), 100)];
    default:
      throw new Error(`Matematika: ${lesson}-dars uchun o‘yin yo‘q`);
  }
}
