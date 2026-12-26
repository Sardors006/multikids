import { Footprints, Backpack, Award, BadgeCheck, Watch, PartyPopper, Cat, Gift, Headphones, Feather, Rainbow, TrafficCone, Disc3, Plane, Lightbulb, CircleDot, Package, Flame, Zap, Lamp, Megaphone, Shield, Egg, Bug, Rat, Rocket, Drone, Bird, Dumbbell, Box, Apple, Battery, BookOpen, Calculator, Candy, Fish, Flag, Flower2, HardHat, IceCreamCone, Medal, Siren, Sparkles, Bell, Hexagon, Crown, Glasses, Globe, GraduationCap, Languages, Leaf, Mountain, PenLine, Ribbon, Sprout, TreeDeciduous, Trophy, Volleyball, type LucideIcon } from "lucide-react";

/** 1–4-sinflar. Savollari tayyorligi — serverda (/api/curriculum). */
export type Grade = 1 | 2 | 3 | 4;
export type Subject = "mathematics" | "native-language" | "reading" | "natural-science" | "english" | "russian";
export type MascotId =
  // O‘g‘il bolalar uchun
  | "kosmonavt"
  | "robodino"
  | "futbolayiq"
  | "ekskavator"
  | "ninjamushuk"
  | "minioncha"
  | "sportcar"
  // Qiz bolalar uchun
  | "bulutcha"
  | "malikacha"
  | "muzmalika"
  | "malikatulki"
  | "qoziqorin"
  | "pegas"
  | "asalari"
  // Hamma uchun
  | "kitobdost"
  | "boyogli"
  | "samarqandajdar";
export type RewardId =
  | "cap" | "clothing" | "trophy" | "ball" | "glasses" | "crown" | "shoes" | "backpack" | "belt" | "badge"
  | "watch" | "balloon" | "pet" | "gift" | "flower" | "headphones" | "wings" | "podium" | "stars" | "rainbow";

export type EarStyle = "round" | "pointy" | "floppy" | "bunny" | "wide" | "none";
export type Extra =
  | "astronaut"
  | "robodino"
  | "bear"
  | "ninjacat"
  | "cloud"
  | "princessfox"
  | "mushroom"
  | "pony"
  | "bee"
  | "book"
  | "owl"
  | "silkdragon"
  | "minion"
  | "excavator"
  | "racecar"
  | "towtruck";

export type Character = {
  id: MascotId;
  name: string;
  tagline: string;
  head: string;
  body: string;
  limbs: string;
  belly?: string;
  accent: string;
  ears: EarStyle;
  extra: Extra;
  headR: number;
  /** "boy" — faqat o‘g‘il bolalarga, "all" — hammaga; bo‘lmasa — qiz bolalar (va jins tanlanmaganlar) uchun. */
  audience?: "boy" | "all";
  /** Ixtiyoriy alohida ranglar: oyoq (shim), oyoq kafti (poyabzal), ko‘z qorachig‘i, qanot. */
  legs?: string;
  feet?: string;
  iris?: string;
  wing?: string;
  hair?: string;
};

/** Mashina ko‘rinishidagi qahramonlar (qo‘l-oyoqsiz, g‘ildirakli). */
export const isVehicle = (c: Character) => c.extra === "racecar" || c.extra === "towtruck" || c.extra === "excavator";

// Barcha qahramonlar — original, protsedura yo'li bilan yaratilgan talqinlar.
export const CHARACTERS: Character[] = [
  // O‘g‘il bolalar uchun
  { id: "kosmonavt", name: "Kosmonavt Bek", tagline: "Yulduzlarga uchadigan jasur kosmonavt", head: "#f2c6a0", body: "#f4f6fa", limbs: "#f4f6fa", accent: "#ff8a1f", ears: "none", extra: "astronaut", headR: 0.44, iris: "#6b4423", legs: "#e6eaf1", feet: "#8f98a8", hair: "#4a2e1c", audience: "boy" },
  { id: "robodino", name: "Robo-Dino", tagline: "Kelajakdan kelgan robot dinozavr", head: "#4fbf6a", body: "#4fbf6a", limbs: "#3fa85a", belly: "#c9f2d3", accent: "#ff9a3c", ears: "none", extra: "robodino", headR: 0.48, iris: "#22d3ee", audience: "boy" },
  { id: "futbolayiq", name: "Futbolchi Ayiq", tagline: "Gol urishni yaxshi ko‘radigan ayiq", head: "#a86b3c", body: "#1e7be0", limbs: "#a86b3c", belly: "#f0d2a8", accent: "#ffffff", ears: "round", extra: "bear", headR: 0.5, legs: "#a86b3c", feet: "#1f2937", iris: "#3b2416", audience: "boy" },
  { id: "ekskavator", name: "Quruvchi Ekskavator", tagline: "Hamma narsani quradigan mehnatkash", head: "#ffc21a", body: "#ffc21a", limbs: "#2b2f36", accent: "#2b2f36", ears: "none", extra: "excavator", headR: 0.5, iris: "#1e56c8", audience: "boy" },
  { id: "ninjamushuk", name: "Ninja Mushuk", tagline: "Epchil va jasur ninja mushuk", head: "#6b7385", body: "#2f3b5c", limbs: "#6b7385", belly: "#e2e6ee", accent: "#e23b3b", ears: "pointy", extra: "ninjacat", headR: 0.5, iris: "#8be04e", audience: "boy" },
  { id: "minioncha", name: "Minioncha", tagline: "Quvnoq sariq yordamchi", head: "#ffd93b", body: "#ffd93b", limbs: "#2f6fd6", accent: "#2f6fd6", ears: "none", extra: "minion", headR: 0.5, audience: "boy" },
  { id: "sportcar", name: "Sport mashina", tagline: "Shamoldek uchqur sport mashinasi", head: "#eef1f5", body: "#eef1f5", limbs: "#1f2937", accent: "#1f2a44", ears: "none", extra: "racecar", headR: 0.5, iris: "#1f2a44", audience: "boy" },
  // Qiz bolalar uchun
  { id: "muzmalika", name: "Ertak malikasi", tagline: "O‘rmon do‘stlari bilan mehribon malika", head: "#f6d5bf", body: "#2f5fb8", limbs: "#f6d5bf", belly: "#ffd84d", accent: "#d7263d", ears: "none", extra: "princessfox", headR: 0.48, iris: "#5b3a1e", feet: "#ffd84d" },
  { id: "malikacha", name: "Malikacha", tagline: "Quvnoq va mehribon malika", head: "#f2c6a0", body: "#c4a1f0", limbs: "#f2c6a0", belly: "#fff4e6", accent: "#a855f7", ears: "none", extra: "princessfox", headR: 0.48, iris: "#3f9a4a", feet: "#c084fc" },
  { id: "bulutcha", name: "Bulutcha", tagline: "Kamalak sochadigan quvnoq bulut", head: "#f4f6ff", body: "#dfe6ff", limbs: "#cfd9ff", accent: "#c4b5fd", ears: "none", extra: "cloud", headR: 0.55, iris: "#7c5cff" },
  { id: "malikatulki", name: "Malika Tulki", tagline: "Gullarni sevuvchi mehribon malika", head: "#f08a3c", body: "#f9a8d4", limbs: "#f08a3c", belly: "#fff4e6", accent: "#ec4899", ears: "pointy", extra: "princessfox", headR: 0.48, iris: "#3f9a4a", feet: "#f472b6" },
  { id: "qoziqorin", name: "Qo‘ziqorin Uycha", tagline: "O‘rmondagi sehrli uycha", head: "#fde9c8", body: "#fde9c8", limbs: "#f5d9ad", accent: "#e2453c", ears: "none", extra: "mushroom", headR: 0.46, iris: "#6b4423", legs: "#f5d9ad", feet: "#7c4a26" },
  { id: "pegas", name: "Uchar Pony", tagline: "Bulutlar ustida uchadigan pony", head: "#ece2ff", body: "#ece2ff", limbs: "#ece2ff", belly: "#ffffff", accent: "#f472b6", ears: "none", extra: "pony", headR: 0.48, iris: "#7c3aed", feet: "#a78bfa", wing: "#ffffff" },
  { id: "asalari", name: "Rassom Asalari", tagline: "Gullarga rang beradigan asalari", head: "#ffd23f", body: "#ffd23f", limbs: "#2b2b33", accent: "#2b2b33", ears: "none", extra: "bee", headR: 0.48, iris: "#6b4423", wing: "#dbeafe" },
  // Hamma uchun
  { id: "kitobdost", name: "Kitob-do‘st", tagline: "Har kuni yangi ertak aytib beradi", head: "#2f6fd6", body: "#2f6fd6", limbs: "#24324f", belly: "#fff7e6", accent: "#f2b81f", ears: "none", extra: "book", headR: 0.5, iris: "#1e1b2e", feet: "#e23b3b", audience: "all" },
  { id: "boyogli", name: "Olimcha Boyo‘g‘li", tagline: "Hamma narsani biladigan dono boyo‘g‘li", head: "#9a6a44", body: "#9a6a44", limbs: "#85593a", belly: "#f3dfc0", accent: "#f59e0b", ears: "none", extra: "owl", headR: 0.52, iris: "#f2b81f", audience: "all" },
  { id: "samarqandajdar", name: "Samarqand Ajdari", tagline: "Naqshinkor firuza ajdarcha", head: "#22b8b0", body: "#22b8b0", limbs: "#1aa39c", belly: "#fde68a", accent: "#f2b81f", ears: "none", extra: "silkdragon", headR: 0.5, iris: "#1e3a8a", wing: "#1e40af", audience: "all" },
];

/** Jinsga qarab qahramonlar ro‘yxati. Hozirgi tanlangan qahramon har doim ro‘yxatda qoladi. */
export function charactersFor(gender: "boy" | "girl" | null | undefined, current?: MascotId | null): Character[] {
  const boy = gender === "boy";
  return CHARACTERS.filter((c) => c.audience === "all" || (boy ? c.audience === "boy" : c.audience !== "boy") || c.id === current);
}

export const CHARACTER_BY_ID = Object.fromEntries(CHARACTERS.map((c) => [c.id, c])) as Record<MascotId, Character>;

export const GRADES: { id: Grade; title: string; note: string; icon: LucideIcon }[] = [
  { id: 1, title: "1-sinf", note: "Harflar, sonlar va birinchi kashfiyotlar", icon: Sprout },
  { id: 2, title: "2-sinf", note: "Ko‘paytirish va yangi so‘zlar", icon: Leaf },
  { id: 3, title: "3-sinf", note: "Murakkabroq masalalar va matnlar", icon: TreeDeciduous },
  { id: 4, title: "4-sinf", note: "Kasrlar, adabiyot va tabiat sirlari", icon: Mountain },
];

export const gradeLabel = (t: (key: string, vars?: Record<string, string | number>) => string, grade: number | null | undefined) => t("{n}-sinf", { n: grade ?? "" });

/** `tint` — ikonka foni, `ink` — ikonka rangi. */
export const SUBJECTS: { id: Subject; title: string; description: string; icon: LucideIcon; tint: string; ink: string }[] = [
  { id: "mathematics", title: "Matematika", description: "Sonlar, misollar va masalalar", icon: Calculator, tint: "#dbeafe", ink: "#1d4ed8" },
  { id: "native-language", title: "Ona tili", description: "Harflar, so‘zlar va gaplar", icon: PenLine, tint: "#e0f2fe", ink: "#0369a1" },
  { id: "reading", title: "O‘qish", description: "Ertaklar, she’rlar va matnlar", icon: BookOpen, tint: "#e0e7ff", ink: "#4338ca" },
  { id: "natural-science", title: "Tabiiy fanlar", description: "Tabiat, hayvonlar va olam", icon: Leaf, tint: "#dcfce7", ink: "#15803d" },
  { id: "english", title: "Ingliz tili", description: "Words, colours and numbers", icon: Globe, tint: "#fce7f3", ink: "#be185d" },
  { id: "russian", title: "Rus tili", description: "Слова, цвета и числа", icon: Languages, tint: "#fef3c7", ink: "#b45309" },
];

export const SUBJECT_BY_ID = Object.fromEntries(SUBJECTS.map((s) => [s.id, s])) as Record<Subject, (typeof SUBJECTS)[number]>;

// 20 ta mukofot joyi. To‘g‘ri javobda shulardan tasodifiy biri tushadi (backend: quizEngine.js → REWARD_POOL).
export const REWARDS: Record<RewardId, { title: string; icon: LucideIcon }> = {
  cap: { title: "Kepka", icon: GraduationCap },
  clothing: { title: "Sharf", icon: Ribbon },
  trophy: { title: "Kubok", icon: Trophy },
  ball: { title: "To‘p", icon: Volleyball },
  glasses: { title: "Ko‘zoynak", icon: Glasses },
  crown: { title: "Toj", icon: Crown },
  shoes: { title: "Krossovka", icon: Footprints },
  backpack: { title: "Ryukzak", icon: Backpack },
  belt: { title: "Kamar", icon: Award },
  badge: { title: "Yulduz nishon", icon: BadgeCheck },
  watch: { title: "Soat", icon: Watch },
  balloon: { title: "Havo shari", icon: PartyPopper },
  pet: { title: "Mushukcha do‘st", icon: Cat },
  gift: { title: "Sovg‘a", icon: Gift },
  flower: { title: "Gul", icon: Flower2 },
  headphones: { title: "Quloqchin", icon: Headphones },
  wings: { title: "Qanotlar", icon: Feather },
  podium: { title: "Shohsupa", icon: Medal },
  stars: { title: "Sehrli yulduzlar", icon: Sparkles },
  rainbow: { title: "Kamalak", icon: Rainbow },
};

/** Mukofotning 3D ko‘rinishi (components/three/Rewards.tsx → RewardItem). */
export type RewardModel =
  | RewardId
  | "beanie" | "bow" | "flowers" | "antenna" | "hardhat" | "chefhat" | "propeller" | "headband" | "strawhat" | "tophat" | "nightcap" | "flag" | "beacon"
  | "bowtie" | "collar" | "medal" | "pennant" | "binoculars" | "starbadge"
  | "bamboo" | "fish" | "bone" | "honey" | "apple" | "icecream" | "lollipop" | "battery"
  | "cape" | "jetpack" | "rocketboots" | "skates" | "drone" | "butterfly" | "mouse" | "bee" | "bird" | "egg" | "fishbowl" | "rocket"
  | "yarn" | "frisbee" | "dumbbell" | "block" | "championbelt" | "gradcap" | "doppi"
  // Mashina tuningi
  | "cone" | "bigwheels" | "spoiler" | "neon" | "racenumber" | "rims" | "roofbox" | "flames" | "nitro" | "foglights" | "horn" | "carwings"
  // Ertak malikasi sovg‘alari (RewardFairy.tsx)
  | "ribbon" | "tiara" | "royalcape" | "bouquet" | "bluebird" | "squirrel" | "bunny" | "fawn" | "basket" | "pie" | "well" | "cuckooclock"
  | "lantern" | "gems" | "minecart" | "mirror" | "horse" | "cottage" | "castle" | "redapple";
export type RewardLook = { title: string; icon: LucideIcon; model: RewardModel };

const L = (title: string, icon: LucideIcon, model: RewardModel): RewardLook => ({ title, icon, model });
type Looks = Partial<Record<RewardId, RewardLook>>;

// Mashinalar: 20 ta joyning hammasi — tuning. Har bir tuning mashinani biroz kattalashtiradi (Vehicle.tsx).
const CAR: Looks = {
  ball: L("Yo‘l konusi", TrafficCone, "cone"),
  shoes: L("Katta g‘ildiraklar", Disc3, "bigwheels"),
  backpack: L("Spoyler", Plane, "spoiler"),
  belt: L("Neon chiroq", Lightbulb, "neon"),
  badge: L("Poyga raqami", BadgeCheck, "racenumber"),
  watch: L("Oltin disklar", CircleDot, "rims"),
  balloon: L("Tom yukxonasi", Package, "roofbox"),
  pet: L("Turbo olov", Flame, "flames"),
  gift: L("Nitro ballonlar", Zap, "nitro"),
  flower: L("Tuman chiroqlari", Lamp, "foglights"),
  headphones: L("Karnay", Megaphone, "horn"),
  wings: L("Uchar qanotlar", Feather, "carwings"),
  podium: L("Aylanma shohsupa", Medal, "podium"),
  stars: L("Uchqunlar", Sparkles, "stars"),
  rainbow: L("Tezlik kamalagi", Rainbow, "rainbow"),
};

// Har qahramonning o‘ziga xos mukofotlari (qolgan joylarda — umumiy buyumlar).
const LOOKS: Partial<Record<MascotId, Looks>> = {
  kosmonavt: { cap: L("Chiroqli antenna", Sparkles, "antenna"), clothing: L("Kosmonavt medali", Medal, "medal"), trophy: L("Kosmik muzqaymoq", IceCreamCone, "icecream"), backpack: L("Reaktiv ranets", Rocket, "jetpack"), shoes: L("Raketa etiklar", Rocket, "rocketboots"), pet: L("Kichik raketa", Rocket, "rocket") },
  robodino: { cap: L("Chiroqli antenna", Sparkles, "antenna"), clothing: L("Kapalak bo‘yinbog‘", Ribbon, "bowtie"), trophy: L("Batareya", Battery, "battery"), backpack: L("Reaktiv ranets", Rocket, "jetpack"), shoes: L("Raketa etiklar", Rocket, "rocketboots"), pet: L("Dron do‘st", Drone, "drone"), wings: L("Qahramon plashi", Shield, "cape") },
  futbolayiq: { cap: L("Sport bog‘ichi", Ribbon, "headband"), clothing: L("Oltin medal", Medal, "medal"), trophy: L("Asal", Hexagon, "honey"), shoes: L("Butsalar", Footprints, "shoes"), belt: L("Chempion kamari", Award, "championbelt"), pet: L("Asalari do‘st", Bug, "bee"), ball: L("Gantel", Dumbbell, "dumbbell") },
  ekskavator: { ...CAR, cap: L("Mayoq chiroq", Siren, "beacon"), clothing: L("Bayroqcha", Flag, "pennant"), backpack: L("Qo‘shimcha motor", Plane, "spoiler") },
  ninjamushuk: { cap: L("Somon shlyapa", Sparkles, "strawhat"), clothing: L("Qo‘ng‘iroqli tasma", Bell, "collar"), trophy: L("Baliq", Fish, "fish"), ball: L("Ip koptok", Volleyball, "yarn"), pet: L("Sichqoncha do‘st", Rat, "mouse"), wings: L("Ninja plashi", Shield, "cape") },
  minioncha: { cap: L("Quruvchi kaskasi", HardHat, "hardhat"), trophy: L("Muzqaymoq", IceCreamCone, "icecream") },
  // Sport mashina: 20 ta haqiqiy tuning, qat’iy tartibda (components/three/sportcar/CarUpgrades.tsx)
  sportcar: {
    cap: L("Qoraytirilgan oynalar", Glasses, "cap"),
    clothing: L("LED faralar", Lightbulb, "clothing"),
    trophy: L("Orqa LED chiziq", Siren, "trophy"),
    ball: L("Sport disklar", Disc3, "ball"),
    glasses: L("Qizil tormoz supportlari", Hexagon, "glasses"),
    crown: L("Ko‘k sport chiziqlar", Ribbon, "crown"),
    shoes: L("Karbon splitter", Shield, "shoes"),
    backpack: L("Karbon yon yubkalar", Box, "backpack"),
    belt: L("Kapot havo teshiklari", Mountain, "belt"),
    badge: L("Tom havo olgichi", Package, "badge"),
    watch: L("Karbon diffuzor", Feather, "watch"),
    balloon: L("Poyga raqami", BadgeCheck, "balloon"),
    pet: L("GT orqa qanot", Plane, "pet"),
    gift: L("LED tuman chiroqlari", Lamp, "gift"),
    flower: L("Tagki neon", Zap, "flower"),
    headphones: L("Disk neon halqalari", CircleDot, "headphones"),
    wings: L("Titan trubalar", Rocket, "wings"),
    podium: L("Nitro olov", Flame, "podium"),
    stars: L("Aylanma shohsupa", Medal, "stars"),
    rainbow: L("Uchqunlar", Sparkles, "rainbow"),
  },
  // Ertak malikasi: sovg‘alar shu tartibda beriladi (1 — bant ... 20 — ertak qasri)
  muzmalika: {
    cap: L("Qizil ipak bant", Ribbon, "ribbon"),
    clothing: L("Moviy qushcha", Bird, "bluebird"),
    trophy: L("Mitti olmaxon", Rat, "squirrel"),
    ball: L("O‘rmon quyonchasi", Cat, "bunny"),
    glasses: L("Kichkina kiyikcha", Leaf, "fawn"),
    crown: L("O‘rmon gullari guldastasi", Flower2, "bouquet"),
    shoes: L("To‘qilgan savatcha", Package, "basket"),
    backpack: L("O‘rmon pirogi", Candy, "pie"),
    belt: L("Tilaklar qudug‘i", Sparkles, "well"),
    badge: L("Kakku soati", Bell, "cuckooclock"),
    watch: L("Konchi fonusi", Lamp, "lantern"),
    balloon: L("Rangli olmoslar", Hexagon, "gems"),
    pet: L("Olmosli kon aravachasi", Box, "minecart"),
    gift: L("Qirollik qizil plashi", Shield, "royalcape"),
    flower: L("Yaltiroq qizil olma", Apple, "redapple"),
    headphones: L("Sehrli ko‘zgu", Sparkles, "mirror"),
    wings: L("Oltin malika toji", Crown, "tiara"),
    podium: L("Oq qirollik oti", Medal, "horse"),
    stars: L("O‘rmondagi uycha", TreeDeciduous, "cottage"),
    rainbow: L("Ertak qasri", Trophy, "castle"),
  },
  malikacha: { cap: L("Bant", Ribbon, "bow"), clothing: L("Kapalak bo‘yinbog‘", Ribbon, "bowtie"), trophy: L("Olma", Apple, "apple"), shoes: L("Yulduz izlari", Sparkles, "stars"), backpack: L("Kapalak qanotlar", Feather, "wings"), wings: L("Malika plashi", Shield, "cape"), watch: L("Kapalak", Bug, "butterfly"), pet: L("Qushcha do‘st", Bird, "bird") },
  bulutcha: { cap: L("Bant", Ribbon, "bow"), trophy: L("Konfet", Candy, "lollipop"), shoes: L("Yulduz izlari", Sparkles, "stars"), pet: L("Kapalak", Bug, "butterfly") },
  malikatulki: { cap: L("Bant", Ribbon, "bow"), trophy: L("Olma", Apple, "apple"), wings: L("Malika plashi", Shield, "cape"), pet: L("Kapalak", Bug, "butterfly") },
  qoziqorin: { cap: L("Bant", Ribbon, "bow"), trophy: L("Olma", Apple, "apple"), pet: L("Kapalak", Bug, "butterfly"), ball: L("Kubik", Box, "block") },
  pegas: { cap: L("Bant", Ribbon, "bow"), trophy: L("Olma", Apple, "apple"), wings: L("Sehrli plash", Shield, "cape"), pet: L("Kapalak", Bug, "butterfly") },
  asalari: { cap: L("Gulchambar", Flower2, "flowers"), trophy: L("Asal", Hexagon, "honey"), wings: L("Sehrli plash", Shield, "cape"), pet: L("Kapalak", Bug, "butterfly") },
  kitobdost: { cap: L("Bitiruvchi qalpoq", GraduationCap, "gradcap"), clothing: L("Kapalak bo‘yinbog‘", Ribbon, "bowtie"), trophy: L("Olma", Apple, "apple"), pet: L("Qushcha do‘st", Bird, "bird") },
  boyogli: { cap: L("Bitiruvchi qalpoq", GraduationCap, "gradcap"), clothing: L("Kapalak bo‘yinbog‘", Ribbon, "bowtie"), pet: L("Sichqoncha do‘st", Rat, "mouse"), wings: L("Olim plashi", Shield, "cape") },
  samarqandajdar: { cap: L("Do‘ppi", Sparkles, "doppi"), trophy: L("Olma", Apple, "apple"), wings: L("Sehrli plash", Shield, "cape"), pet: L("Ajdar tuxumi", Egg, "egg") },
};

/** Qahramonga mos mukofot: nomi, ikonkasi va 3D ko‘rinishi. */
export function rewardLook(mascot: MascotId | null | undefined, r: RewardId): RewardLook {
  return (mascot && LOOKS[mascot]?.[r]) || { ...REWARDS[r], model: r };
}
