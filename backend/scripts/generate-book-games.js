// 1-sinf (6–7 yosh) uchun darslik mini-o‘yinlari generatori.
// Mavzu turiga qarab o‘yin tuzadi va natijani JSON ga yozadi: src/books/games.json
//   • Harf darslari (Alifbe): tovushni topish, katta-kichik harfni tanish, tushib qolgan harf, bo‘g‘in yig‘ish.
//   • O‘qish darslari: «Ha / Yo‘q», rasmli topishmoq, darsdagi so‘z ma’nosi.
// Savollar qisqa (4–11 so‘z), har birida 2–3 ta katta javob. Ishga tushirish: npm run games
import { writeFileSync } from "node:fs";
import { LETTERS, LOOKALIKE } from "./book-games/letters.js";
import { READING } from "./book-games/reading.js";
import { SCIENCE } from "./book-games/science.js";
import { mathGames } from "./book-games/math.js";
import { ENGLISH_UNITS } from "./book-games/english.js";
import ingliz1 from "../src/books/ingliz-tili-1.js";
import alifbe from "../src/books/alifbe-1.js";
import oqish1 from "../src/books/oqish-1-1.js";
import oqish2 from "../src/books/oqish-1-2.js";
import matem1 from "../src/books/matematika-1-1.js";
import matem2 from "../src/books/matematika-1-2.js";
import tabiiy1 from "../src/books/tabiiy-fanlar-1-1.js";
import tabiiy2 from "../src/books/tabiiy-fanlar-1-2.js";

const OUT = new URL("../src/books/games.json", import.meta.url);
const L = (uz, ru) => ({ uz, ru });
const bi = (v) => (typeof v === "string" ? L(v, v) : L(v.uz, v.ru ?? v.uz));
const YES = { uz: "Ha", ru: "Да", emoji: "👍" };
const NO = { uz: "Yo‘q", ru: "Нет", emoji: "👎" };

const DIGRAPHS = ["o‘", "g‘", "sh", "ch", "ng"];
const firstLetter = (w) => DIGRAPHS.find((d) => w.startsWith(d)) ?? w[0];
const upper = (l) => l[0].toUpperCase() + l.slice(1);
const ALL_WORDS = LETTERS.flatMap((x) => x.words.map(([word, syl, emoji, ru]) => ({ word, syl, emoji, ru })));
const wordOpt = (w, withEmoji = true) => ({ uz: w.word, ru: w.word, ...(withEmoji ? { emoji: w.emoji } : {}) });

/** Boshqa harflardan chalg‘ituvchi so‘zlar (deterministik). */
function otherWords(index, skip, count = 2) {
  const out = [];
  for (let step = 5; out.length < count && step < ALL_WORDS.length * 2; step += 6) {
    const w = ALL_WORDS[(index * 7 + step) % ALL_WORDS.length];
    if (skip(w) || out.some((o) => o.word === w.word)) continue;
    out.push(w);
  }
  return out;
}

function letterGames({ topic, letter, words }, index) {
  const l = letter;
  const ws = words.map(([word, syl, emoji, ru]) => ({ word, syl, emoji, ru }));
  const isNg = l === "ng";
  const games = [];

  // 1) Tovushni topish
  const target = isNg ? ws[0] : (ws[1] ?? ws[0]);
  const soundSkip = isNg ? (w) => w.word.includes("ng") : (w) => firstLetter(w.word) === l;
  games.push({
    kind: "sound",
    prompt: isNg ? L("Qaysi rasm nomida [ng] tovushi bor?", "В названии какой картинки есть звук [ng]?") : L(`Qaysi rasm [${l}] tovushi bilan boshlanadi?`, `Какая картинка начинается со звука [${l}]?`),
    options: [wordOpt(target), ...otherWords(index, soundSkip).map((w) => wordOpt(w))],
    explanation: isNg ? L(`«${target.word}» so‘zida [ng] tovushi bor.`, `В слове «${target.word}» есть звук [ng].`) : L(`«${target.word}» [${l}] tovushi bilan boshlanadi.`, `«${target.word}» начинается со звука [${l}].`),
  });

  // 2) Harfni tanish: kichik harfning kattasi (ng uchun — so‘z oxiridagi ng)
  if (isNg) {
    const tong = ws.find((w) => w.word.endsWith("ng"));
    games.push({
      kind: "case",
      prompt: L("Qaysi rasm nomi «ng» bilan tugaydi?", "Название какой картинки кончается на «ng»?"),
      options: [wordOpt(tong), ...otherWords(index + 3, (w) => w.word.includes("ng") || w.word.endsWith("n") || w.word.endsWith("g")).map((w) => wordOpt(w))],
      explanation: L(`«${tong.word}» so‘zi «ng» bilan tugaydi.`, `Слово «${tong.word}» кончается на «ng».`),
    });
  } else {
    games.push({
      kind: "case",
      prompt: L(`Kichik «${l}» harfining katta shaklini toping!`, `Найди заглавную букву для маленькой «${l}»!`),
      display: l,
      options: [upper(l), ...LOOKALIKE[l].map(upper)].map((x) => L(x, x)),
      explanation: L(`«${l}» ning kattasi — «${upper(l)}».`, `Заглавная для «${l}» — «${upper(l)}».`),
    });
  }

  // 3) Tushib qolgan harf
  const miss = ws[0];
  const at = miss.word.indexOf(l);
  games.push({
    kind: "missing",
    prompt: L("Rasmga qarang: qaysi harf tushib qoldi?", "Посмотри на картинку: какой буквы не хватает?"),
    picture: miss.emoji,
    display: `${miss.word.slice(0, at)}_${miss.word.slice(at + l.length)}`,
    options: [l, ...LOOKALIKE[l]].map((x) => L(x, x)),
    explanation: L(`To‘g‘ri yozilishi: «${miss.word}».`, `Правильно: «${miss.word}» (${miss.ru}).`),
  });

  // 4) Bo‘g‘in yig‘ish
  const long = ws.find((w) => w.syl.length > 1);
  if (!long) throw new Error(`${topic}: 2+ bo‘g‘inli so‘z kerak`);
  const right = long.word;
  const reversed = [...long.syl].reverse().join("");
  const swapped = right.replace(l, LOOKALIKE[l][0]);
  const third = swapped !== right && swapped !== reversed ? swapped : long.syl[0] + long.syl[0];
  games.push({
    kind: "syllables",
    prompt: L("Bo‘g‘inlarni yig‘ing: qaysi so‘z hosil bo‘ladi?", "Собери слоги вместе: какое слово получится?"),
    picture: long.emoji,
    display: [...long.syl].reverse().join(" · "),
    options: [right, reversed, third].map((x) => L(x, x)),
    explanation: L(`${long.syl.join(" + ")} = «${right}».`, `${long.syl.join(" + ")} = «${right}» (${long.ru}).`),
  });

  return games;
}

/** Darsning lug‘at savolidan «so‘z ma’nosi» o‘yini. */
const MEANING = /^«([^»]+)» (so‘zi|so‘zining|iborasi)/;
function meaningGame(rawTopic) {
  for (const [prompt, correct, wrong, explanation] of rawTopic.questions ?? []) {
    const uz = bi(prompt).uz;
    const m = uz.match(MEANING);
    if (!m || !/(ma’no|anglatadi|bildiradi)/.test(uz)) continue;
    return {
      kind: "meaning",
      prompt: L(`Darsda uchragan «${m[1]}» so‘zi nima degani?`, `Что значит слово «${m[1]}» из урока?`),
      options: [bi(correct), bi(wrong[0]), bi(wrong[1])],
      explanation: explanation ? bi(explanation) : null,
    };
  }
  return null;
}

function readingGames(src, rawTopic) {
  const yn = (src.yn ?? []).map(([uz, ru, truth, eUz, eRu]) => ({
    kind: "yesno",
    prompt: L(uz, ru),
    options: [YES, NO],
    answer: truth ? 0 : 1,
    fixed: true,
    explanation: eUz ? L(eUz, eRu) : L("Ha, to‘g‘ri!", "Да, верно!"),
  }));
  const games = [];
  if (yn[0]) games.push(yn[0]);
  if (src.riddle) {
    const [uz, ru, [emoji, aUz, aRu], wrong] = src.riddle;
    games.push({
      kind: "riddle",
      prompt: L(uz, ru),
      options: [{ uz: aUz, ru: aRu, emoji }, ...wrong.map(([e, wUz, wRu]) => ({ uz: wUz, ru: wRu, emoji: e }))],
      explanation: L(`Javob: ${aUz}.`, `Ответ: ${aRu}.`),
    });
  }
  const meaning = meaningGame(rawTopic);
  if (meaning) games.push(meaning);
  games.push(...yn.slice(1));
  return games;
}

// --- Yig‘ish ---
const rawTopics = new Map();
for (const b of [alifbe, oqish1, oqish2, matem1, matem2, tabiiy1, tabiiy2, ingliz1]) for (const s of b.sections) for (const tp of s.topics) rawTopics.set(`${b.id}.${tp.id}`, tp);

const games = {};
LETTERS.forEach((x, i) => (games[`alifbe-1.${x.topic}`] = letterGames(x, i)));
for (const [id, src] of Object.entries(READING)) {
  const raw = rawTopics.get(id);
  if (!raw) throw new Error(`Noma’lum mavzu: ${id}`);
  games[id] = readingGames(src, raw);
}
// Tabiiy fanlar: «Ha / Yo‘q», topishmoq, savol, yana «Ha / Yo‘q»
for (const [id, src] of Object.entries(SCIENCE)) {
  if (!rawTopics.has(id)) throw new Error(`Noma’lum mavzu: ${id}`);
  const [yn1, yn2] = readingGames({ yn: src.yn }, {}).filter((g) => g.kind === "yesno");
  const [riddle] = readingGames({ riddle: src.riddle }, {});
  const [uz, ru, right, wrong, eUz, eRu] = src.choice;
  const opt = ([u, r, emoji]) => ({ uz: u, ru: r, ...(emoji ? { emoji } : {}) });
  games[id] = [yn1, riddle, { kind: "choice", prompt: L(uz, ru), options: [right, ...wrong].map(opt), explanation: eUz ? L(eUz, eRu) : null }, yn2];
}
// Matematika: har bir dars uchun sonli o‘yinlar
for (const b of [matem1, matem2]) for (const s of b.sections) for (const tp of s.topics) if (!tp.review) games[`${b.id}.${tp.id}`] = mathGames(tp.lesson);

// Ingliz tili: rasmdagi so‘z, so‘z ma’nosi, kerakli ibora, «Ha / Yo‘q»
ENGLISH_UNITS.forEach(([, , , lessons], u) =>
  lessons.forEach(([id, , words, say], i) => {
    const [w0, w1, w2] = words.map(([en, uz, ru, emoji, num]) => ({ en, uz, ru, emoji, num }));
    const en = (w) => ({ uz: w.en, ru: w.en });
    const mean = (w) => ({ uz: w.uz, ru: w.ru, ...(w.emoji ? { emoji: w.emoji } : {}) });
    const truth = (u + i) % 2 === 0;
    const claimed = truth ? w2 : w0;
    games[`ingliz-tili-1.${id}`] = [
      {
        kind: "choice",
        prompt: w0.num ? L("Bu son inglizcha qanday aytiladi?", "Как это число по-английски?") : L("Rasmdagi narsa inglizcha qanday ataladi?", "Как это называется по-английски?"),
        ...(w0.num ? { display: w0.num } : { picture: w0.emoji }),
        options: [w0, w1, w2].map(en),
        explanation: L(`«${w0.en}» — ${w0.uz}.`, `«${w0.en}» — ${w0.ru}.`),
      },
      {
        kind: "meaning",
        prompt: L(`Inglizcha «${w1.en}» so‘zi nima degani?`, `Что значит английское слово «${w1.en}»?`),
        options: [w1, w0, w2].map(mean),
        explanation: L(`«${w1.en}» — ${w1.uz}.`, `«${w1.en}» — ${w1.ru}.`),
      },
      {
        kind: "choice",
        prompt: L(say[0], say[1]),
        options: [say[2], ...say[3]].map((x) => L(x, x)),
        explanation: L(`To‘g‘ri javob: «${say[2]}».`, `Правильный ответ: «${say[2]}».`),
      },
      {
        kind: "yesno",
        prompt: L(`Inglizcha «${w2.en}» so‘zi «${claimed.uz}» degani.`, `Английское слово «${w2.en}» значит «${claimed.ru}».`),
        options: [YES, NO],
        answer: truth ? 0 : 1,
        fixed: true,
        explanation: L(`«${w2.en}» — ${w2.uz}.`, `«${w2.en}» — ${w2.ru}.`),
      },
    ];
  }),
);

// --- Tekshirish: qisqa savollar, 2–3 ta har xil javob ---
const wordCount = (s) => s.split(/\s+/).filter((w) => /\p{L}|\d/u.test(w)).length;
const problems = [];
for (const [id, list] of Object.entries(games)) {
  if (!rawTopics.has(id)) problems.push(`${id}: mavzu topilmadi`);
  if (list.length < 3) problems.push(`${id}: ${list.length} ta o‘yin (kamida 3)`);
  for (const g of list) {
    for (const lang of ["uz", "ru"]) {
      const n = wordCount(g.prompt[lang]);
      if (n < 4 || n > 11) problems.push(`${id} [${lang}] ${n} so‘z: ${g.prompt[lang]}`);
      if (new Set(g.options.map((o) => o[lang])).size !== g.options.length) problems.push(`${id} [${lang}] takror variant: ${g.prompt[lang]}`);
    }
    if (g.options.length < 2 || g.options.length > 3) problems.push(`${id}: ${g.options.length} ta variant`);
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

const out = {};
for (const [id, list] of Object.entries(games))
  out[id] = list.map((g, i) => ({ id: `${id}.g${String(i + 1).padStart(2, "0")}`, answer: 0, ...g, explanation: g.explanation ?? null }));
writeFileSync(OUT, `${JSON.stringify(out, null, 2)}\n`);
const total = Object.values(out).reduce((n, l) => n + l.length, 0);
const kinds = Object.values(out).flat().reduce((m, g) => ((m[g.kind] = (m[g.kind] ?? 0) + 1), m), {});
console.log(`games.json: ${Object.keys(out).length} ta mavzu, ${total} ta o‘yin`, kinds);
