// Alifbe harf darslari uchun so‘z banki: generator undan 4 xil mini-o‘yin yasaydi
// (tovushni topish, harfni tanish, tushib qolgan harf, bo‘g‘in yig‘ish).
// Har bir so‘z: [so‘z, bo‘g‘inlar, rasm (emoji), ruscha ma’nosi]. Kamida bitta so‘z 2+ bo‘g‘inli bo‘lishi kerak.

/** Alifbe darsi (mavzu ID) → harf. Tartib — darslikdagidek. */
export const LETTERS = [
  { topic: "o", letter: "o", words: [["olma", ["ol", "ma"], "🍎", "яблоко"], ["oy", ["oy"], "🌙", "луна"]] },
  { topic: "t", letter: "t", words: [["tovuq", ["to", "vuq"], "🐔", "курица"], ["tarvuz", ["tar", "vuz"], "🍉", "арбуз"]] },
  { topic: "a", letter: "a", words: [["ayiq", ["a", "yiq"], "🐻", "медведь"], ["ari", ["a", "ri"], "🐝", "пчела"]] },
  { topic: "n", letter: "n", words: [["non", ["non"], "🍞", "хлеб"], ["nok", ["nok"], "🍐", "груша"], ["nilufar", ["ni", "lu", "far"], "🪷", "кувшинка"]] },
  { topic: "i", letter: "i", words: [["ilon", ["i", "lon"], "🐍", "змея"], ["it", ["it"], "🐕", "собака"]] },
  { topic: "l", letter: "l", words: [["lola", ["lo", "la"], "🌷", "тюльпан"], ["limon", ["li", "mon"], "🍋", "лимон"]] },
  { topic: "m", letter: "m", words: [["mushuk", ["mu", "shuk"], "🐱", "кошка"], ["maymun", ["may", "mun"], "🐒", "обезьяна"]] },
  { topic: "u", letter: "u", words: [["uzum", ["u", "zum"], "🍇", "виноград"], ["uy", ["uy"], "🏠", "дом"]] },
  { topic: "d", letter: "d", words: [["daraxt", ["da", "raxt"], "🌳", "дерево"], ["delfin", ["del", "fin"], "🐬", "дельфин"]] },
  { topic: "k", letter: "k", words: [["kitob", ["ki", "tob"], "📕", "книга"], ["kalit", ["ka", "lit"], "🔑", "ключ"]] },
  { topic: "o-tutuq", letter: "o‘", words: [["o‘rdak", ["o‘r", "dak"], "🦆", "утка"], ["o‘rmon", ["o‘r", "mon"], "🌲", "лес"]] },
  { topic: "b", letter: "b", words: [["baliq", ["ba", "liq"], "🐟", "рыба"], ["banan", ["ba", "nan"], "🍌", "банан"]] },
  { topic: "e", letter: "e", words: [["eshik", ["e", "shik"], "🚪", "дверь"], ["echki", ["ech", "ki"], "🐐", "коза"]] },
  { topic: "y", letter: "y", words: [["yulduz", ["yul", "duz"], "⭐", "звезда"], ["yomg‘ir", ["yom", "g‘ir"], "🌧️", "дождь"]] },
  { topic: "r", letter: "r", words: [["raketa", ["ra", "ke", "ta"], "🚀", "ракета"], ["ruchka", ["ruch", "ka"], "🖊️", "ручка"]] },
  { topic: "q", letter: "q", words: [["quyon", ["qu", "yon"], "🐰", "заяц"], ["qor", ["qor"], "❄️", "снег"]] },
  { topic: "s", letter: "s", words: [["sigir", ["si", "gir"], "🐄", "корова"], ["soat", ["so", "at"], "⏰", "часы"]] },
  { topic: "z", letter: "z", words: [["zontik", ["zon", "tik"], "☂️", "зонтик"], ["zina", ["zi", "na"], "🪜", "лестница"]] },
  { topic: "v", letter: "v", words: [["varrak", ["var", "rak"], "🪁", "воздушный змей"], ["velosiped", ["ve", "lo", "si", "ped"], "🚲", "велосипед"]] },
  { topic: "p", letter: "p", words: [["piyoz", ["pi", "yoz"], "🧅", "лук"], ["poyezd", ["po", "yezd"], "🚂", "поезд"]] },
  { topic: "g", letter: "g", words: [["gilos", ["gi", "los"], "🍒", "черешня"], ["gul", ["gul"], "🌸", "цветок"]] },
  { topic: "g-tutuq", letter: "g‘", words: [["g‘oz", ["g‘oz"], "🪿", "гусь"], ["g‘isht", ["g‘isht"], "🧱", "кирпич"], ["g‘ildirak", ["g‘il", "di", "rak"], "🛞", "колесо"]] },
  { topic: "h", letter: "h", words: [["hamyon", ["ham", "yon"], "👛", "кошелёк"], ["hasharot", ["ha", "sha", "rot"], "🐞", "насекомое"]] },
  { topic: "sh", letter: "sh", words: [["sher", ["sher"], "🦁", "лев"], ["shar", ["shar"], "🎈", "шарик"], ["shaftoli", ["shaf", "to", "li"], "🍑", "персик"]] },
  { topic: "f", letter: "f", words: [["fil", ["fil"], "🐘", "слон"], ["futbol", ["fut", "bol"], "⚽", "футбол"]] },
  { topic: "ch", letter: "ch", words: [["chumoli", ["chu", "mo", "li"], "🐜", "муравей"], ["choynak", ["choy", "nak"], "🫖", "чайник"]] },
  { topic: "j", letter: "j", words: [["jo‘xori", ["jo‘", "xo", "ri"], "🌽", "кукуруза"], ["jo‘ja", ["jo‘", "ja"], "🐥", "цыплёнок"]] },
  { topic: "x", letter: "x", words: [["xo‘roz", ["xo‘", "roz"], "🐓", "петух"], ["xat", ["xat"], "✉️", "письмо"]] },
  // ng so‘z boshida kelmaydi — o‘yinlar so‘z o‘rtasi/oxiri bo‘yicha.
  { topic: "ng", letter: "ng", words: [["dengiz", ["de", "ngiz"], "🌊", "море"], ["tong", ["tong"], "🌅", "утро"]] },
];

/** O‘xshash harflar — chalg‘ituvchi variantlar uchun. */
export const LOOKALIKE = {
  o: ["a", "u"], t: ["d", "l"], a: ["o", "e"], n: ["m", "l"], i: ["e", "u"], l: ["t", "n"], m: ["n", "b"], u: ["o", "i"],
  d: ["t", "b"], k: ["q", "g"], "o‘": ["o", "u"], b: ["p", "d"], e: ["i", "a"], y: ["i", "v"], r: ["l", "n"], q: ["k", "g‘"],
  s: ["z", "sh"], z: ["s", "j"], v: ["f", "b"], p: ["b", "f"], g: ["k", "g‘"], "g‘": ["g", "q"], h: ["x", "k"], sh: ["s", "ch"],
  f: ["v", "p"], ch: ["sh", "j"], j: ["ch", "y"], x: ["h", "k"], ng: ["n", "g"],
};
