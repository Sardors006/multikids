"use client";

import { readAppearance, saveAppearance } from "./appearance";

// Sayt dizayni: "asosiy rang - bezak rangi - fon - naqsh", masalan "yellow-yellow-dark-honeycomb".
// Ranglarning o‘zi globals.css da ([data-main], [data-accent], [data-pattern]). Ro‘yxatlar backend/src/design.js bilan bir xil.
export const COLORS = [
  { id: "red", name: "Qizil", hex: "#d1282e" },
  { id: "orange", name: "To‘q sariq", hex: "#f59331" },
  { id: "yellow", name: "Sariq", hex: "#f8c81c" },
  { id: "green", name: "Yashil", hex: "#1c8147" },
  { id: "teal", name: "Feruza", hex: "#007e8a" },
  { id: "blue", name: "Ko‘k", hex: "#2f6be0" },
  { id: "purple", name: "Binafsha", hex: "#8a44cf" },
  { id: "pink", name: "Pushti", hex: "#cf3a83" },
] as const;
export const PATTERNS = [
  { id: "leaves", name: "Barglar" },
  { id: "stars", name: "Yulduzlar" },
  { id: "bubbles", name: "Pufakchalar" },
  { id: "hearts", name: "Yurakchalar" },
  { id: "honeycomb", name: "Asalari uyasi" },
  { id: "clouds", name: "Bulutlar" },
] as const;

export type ColorId = (typeof COLORS)[number]["id"];
export type PatternId = (typeof PATTERNS)[number]["id"];
export type Mode = "light" | "dark";
export type Design = { main: ColorId; accent: ColorId; mode: Mode; pattern: PatternId };

export const PRESETS: { name: string; design: Design }[] = [
  { name: "Musaffo osmon", design: { main: "blue", accent: "blue", mode: "light", pattern: "clouds" } },
  { name: "Asalari", design: { main: "yellow", accent: "yellow", mode: "dark", pattern: "honeycomb" } },
  { name: "Shirin orzu", design: { main: "pink", accent: "purple", mode: "light", pattern: "hearts" } },
  { name: "Kosmos", design: { main: "purple", accent: "blue", mode: "dark", pattern: "stars" } },
  { name: "Bahor bog‘i", design: { main: "green", accent: "green", mode: "light", pattern: "leaves" } },
  { name: "Superqahramon", design: { main: "red", accent: "yellow", mode: "dark", pattern: "stars" } },
  { name: "Apelsin", design: { main: "orange", accent: "green", mode: "light", pattern: "leaves" } },
  { name: "Dengiz tubi", design: { main: "teal", accent: "blue", mode: "dark", pattern: "bubbles" } },
  { name: "Sehrli bulut", design: { main: "purple", accent: "pink", mode: "light", pattern: "clouds" } },
  { name: "Chempion", design: { main: "blue", accent: "yellow", mode: "light", pattern: "stars" } },
  { name: "Tungi shahar", design: { main: "pink", accent: "teal", mode: "dark", pattern: "bubbles" } },
  { name: "Quyoshli kun", design: { main: "yellow", accent: "orange", mode: "light", pattern: "bubbles" } },
];

const has = (list: readonly { id: string }[], id: string) => list.some((x) => x.id === id);

export function parseDesign(v: string | null | undefined): Design | null {
  const [main, accent, mode, pattern] = (v ?? "").split("-");
  if (!has(COLORS, main) || !has(COLORS, accent) || (mode !== "light" && mode !== "dark") || !has(PATTERNS, pattern)) return null;
  return { main: main as ColorId, accent: accent as ColorId, mode, pattern: pattern as PatternId };
}
export const designKey = (d: Design) => `${d.main}-${d.accent}-${d.mode}-${d.pattern}`;
export const colorName = (id: ColorId) => COLORS.find((c) => c.id === id)!.name;
export const colorHex = (id: ColorId) => COLORS.find((c) => c.id === id)!.hex;

/** Dizayndagi ranglar jufti: qorong‘i fonda ikkinchi rang — qora, yorug‘da — bezak rangi (bir xil bo‘lsa oq). */
export function designPair(d: Design): { name: string; hex: string }[] {
  const main: { name: string; hex: string } = { name: colorName(d.main), hex: colorHex(d.main) };
  const out = [main];
  if (d.accent !== d.main) out.push({ name: colorName(d.accent), hex: colorHex(d.accent) });
  if (d.mode === "dark") out.push({ name: "Qora", hex: "#16151b" });
  else if (out.length === 1) out.push({ name: "Oq", hex: "#ffffff" });
  return out;
}

export function randomDesign(): Design {
  const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
  const main = pick(COLORS).id;
  return { main, accent: pick(COLORS.filter((c) => c.id !== main)).id, mode: pick(["light", "dark"] as const), pattern: pick(PATTERNS).id };
}

const KEY = "multikids-design";
const DEFAULT_THEME_COLOR = "#23914f";

/** Butun sahifani shu dizaynga o‘tkazadi (saqlamaydi). `null` — odatdagi yashil ko‘rinish. */
export function paintDesign(d: Design | null) {
  const e = document.documentElement;
  if (d) {
    e.dataset.main = d.main;
    e.dataset.accent = d.accent;
    e.dataset.pattern = d.pattern;
  } else {
    delete e.dataset.main;
    delete e.dataset.accent;
    delete e.dataset.pattern;
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", d ? colorHex(d.main) : DEFAULT_THEME_COLOR);
}

/**
 * Profildagi dizaynni shu qurilmaga qo‘llaydi. Yorug‘/qorong‘i fon faqat dizayn o‘zgarganda almashadi —
 * keyin bola quyosh/oy tugmasi bilan o‘zgartirsa, uning tanlovi saqlanib qoladi.
 */
export function syncDesign(value: string | null) {
  const d = parseDesign(value);
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(KEY);
    if (d) localStorage.setItem(KEY, designKey(d));
    else localStorage.removeItem(KEY);
  } catch {}
  paintDesign(d);
  if ((d ? designKey(d) : null) !== stored) saveAppearance({ ...readAppearance(), theme: d?.mode ?? "light" });
}
