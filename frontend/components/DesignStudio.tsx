"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Calculator, Check, ChartColumn, ClipboardList, Dices, Flame, House, Languages, Leaf, Moon, Paintbrush, PencilRuler, Play, Star, Sun, Swords, UserRound } from "lucide-react";
import { MascotAvatar } from "@/components/MascotAvatar";
import { Button, Ico } from "@/components/ui";
import { CHARACTER_BY_ID, type MascotId } from "@/lib/data";
import { useT } from "@/lib/i18n";
import { readAppearance, applyAppearance } from "@/lib/appearance";
import { COLORS, PATTERNS, PRESETS, designKey, designPair, paintDesign, parseDesign, randomDesign, type ColorId, type Design } from "@/lib/design";

/** Namuna o‘z dizaynida chiziladi: ranglar faqat shu quti ichidagi o‘zgaruvchilardan (globals.css). */
const scope = (d: Design) => ({ "data-main": d.main, "data-accent": d.accent, "data-theme": d.mode, "data-pattern": d.pattern });
const PAGE = { background: "linear-gradient(170deg, var(--page-1), var(--page-2))" };
const CARD = { background: "var(--surface)", boxShadow: "0 3px 0 var(--color-blue-100), 0 0 0 1.5px var(--color-blue-100)" };
const PRIMARY = { background: "var(--color-blue-600)", color: "var(--on-primary)", boxShadow: "0 3px 0 var(--color-blue-800)" };
const INK = { color: "var(--ink-950)" };
const SOFT = { color: "var(--ink-slate-6)" };

/** Ro‘yxatdagi kichik namuna: sahifa, tugma va kartalar sxemasi. */
function Thumb({ d }: { d: Design }) {
  return (
    <span aria-hidden {...scope(d)} className="relative block h-28 overflow-hidden rounded-2xl p-2.5" style={PAGE}>
      <span className="design-pattern absolute inset-0" />
      <span className="relative flex h-full gap-2">
        <span className="flex w-7 flex-col items-center gap-1.5 rounded-lg py-1.5" style={CARD}>
          <span className="size-3.5 rounded-md" style={{ background: "var(--accent-500)" }} />
          <span className="h-2 w-4 rounded-full" style={{ background: "var(--color-blue-600)" }} />
          <span className="h-2 w-4 rounded-full" style={{ background: "var(--color-blue-200)" }} />
          <span className="h-2 w-4 rounded-full" style={{ background: "var(--color-blue-200)" }} />
        </span>
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="h-9 rounded-lg" style={{ background: "linear-gradient(110deg in oklch, var(--color-blue-700), var(--accent-700))" }} />
          <span className="flex flex-1 flex-col justify-between rounded-lg p-2" style={CARD}>
            <span className="h-2 w-3/4 rounded-full" style={{ background: "var(--ink-950)" }} />
            <span className="h-3.5 w-1/2 rounded-md" style={{ background: "var(--color-blue-600)" }} />
          </span>
        </span>
      </span>
    </span>
  );
}

const PAGES = [
  ["home", "Bosh sahifa", House],
  ["test", "Testlar", ClipboardList],
  ["books", "Darsliklar", BookOpen],
] as const;
type PageId = (typeof PAGES)[number][0];

/** Saytning kichik nusxasi: bola tanlagan dizaynda uning ismi va qahramoni bilan. */
export function DesignMock({ d, name, mascot }: { d: Design; name: string; mascot: MascotId | null }) {
  const t = useT();
  const [page, setPage] = useState<PageId>("home");
  const hero = CHARACTER_BY_ID[mascot ?? "kitobdost"];
  return (
    <div>
      <div className="mb-3 flex flex-wrap justify-center gap-2" role="group" aria-label={t("Namuna sahifasi")}>
        {PAGES.map(([id, label, icon]) => (
          <button
            key={id}
            type="button"
            aria-pressed={page === id}
            onClick={() => setPage(id)}
            className={`min-h-10 rounded-full px-4 text-sm font-extrabold transition ${page === id ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-blue-200 hover:bg-blue-50"}`}
          >
            <Ico icon={icon} /> {t(label)}
          </button>
        ))}
      </div>
      <div {...scope(d)} data-testid="design-mock" className="overflow-hidden rounded-3xl shadow-[0_24px_50px_-24px_rgb(0_0_0/0.45)]" style={{ border: "3px solid var(--color-blue-300)" }}>
        <div aria-hidden className="flex items-center gap-1.5 px-4 py-2.5" style={{ background: "var(--color-blue-100)" }}>
          <span className="size-2.5 rounded-full bg-[#f87171]" />
          <span className="size-2.5 rounded-full bg-[#fbbf24]" />
          <span className="size-2.5 rounded-full bg-[#34d399]" />
          <span className="ml-3 flex-1 truncate rounded-full px-3 py-0.5 text-xs font-bold" style={{ background: "var(--surface)", ...SOFT }}>
            multikids
          </span>
        </div>
        <div className="relative flex min-h-80" style={PAGE}>
          <span aria-hidden className="design-pattern absolute inset-0" />
          <div aria-hidden className="relative hidden w-36 shrink-0 flex-col gap-1.5 p-3 text-xs font-bold sm:flex" style={{ background: "var(--surface)", ...SOFT }}>
            <span className="mb-2 flex items-center gap-1.5 text-sm font-black" style={{ color: "var(--ink-700)" }}>
              <span className="grid size-7 place-items-center rounded-lg" style={{ background: "var(--accent-500)", color: "var(--on-accent)" }}>{t("M")}</span>
              {t("MultiKids")}
            </span>
            {([...PAGES, ["duel", "Duel", Swords], ["progress", "Natijalar", ChartColumn], ["profile", "Profil", UserRound]] as const).map(([id, label, I]) => (
              <span key={id} className="flex items-center gap-2 rounded-xl px-2.5 py-2" style={id === page ? PRIMARY : undefined}>
                <I className="size-4 shrink-0" strokeWidth={2.25} /> {t(label)}
              </span>
            ))}
          </div>
          <div className="relative min-w-0 flex-1 p-3 sm:p-4">
            {page === "home" && (
              <div className="space-y-3">
                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-xl font-black" style={INK}>{t("Salom, {name}!", { name })}</p>
                    <p className="text-sm font-semibold" style={SOFT}>{t("Bugun nimalarni o‘rganamiz?")}</p>
                  </div>
                  <span className="shrink-0 rounded-2xl p-1" style={CARD}>
                    <MascotAvatar character={hero} size={64} />
                  </span>
                </div>
                <div className="rounded-2xl p-3" style={CARD}>
                  <div className="flex items-center justify-between gap-2 text-xs font-black" style={INK}>
                    <span>{t("{n}-daraja", { n: 3 })}</span>
                    <span className="flex gap-1.5">
                      <span className="rounded-full bg-[#fcd34d] px-2 py-0.5 text-[#451a03]"><Ico icon={Star} /> 120</span>
                      <span className="rounded-full bg-[#fdba74] px-2 py-0.5 text-[#431407]"><Ico icon={Flame} /> 5</span>
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full" style={{ background: "var(--color-blue-100)" }}>
                    <div className="h-full w-2/3 rounded-full" style={{ background: "linear-gradient(90deg in oklch, var(--color-blue-500), var(--accent-500))" }} />
                  </div>
                </div>
                <div className="rounded-2xl p-3.5 text-white" style={{ background: "linear-gradient(120deg in oklch, var(--color-blue-700), var(--accent-700))" }}>
                  <p className="font-black">{t("Bilimingni sinab ko‘r!")}</p>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-sm font-extrabold" style={{ background: "var(--surface)", color: "var(--ink-700)" }}>
                    <Ico icon={Play} /> {t("Testlarni ko‘rish")}
                  </span>
                </div>
              </div>
            )}
            {page === "test" && (
              <div className="space-y-3">
                <div className="h-2.5 overflow-hidden rounded-full" style={{ background: "var(--color-blue-100)" }}>
                  <div className="h-full w-2/5 rounded-full" style={{ background: "var(--color-blue-600)" }} />
                </div>
                <p className="rounded-2xl p-5 text-center text-3xl font-black" style={{ ...CARD, ...INK }}>7 + 5 = ?</p>
                <div className="grid grid-cols-2 gap-2.5 text-center text-lg font-black">
                  {["11", "12", "13", "14"].map((x) => (
                    <span key={x} className="rounded-2xl py-3" style={x === "12" ? PRIMARY : { ...CARD, ...INK }}>
                      {x === "12" && <Ico icon={Check} />} {x}
                    </span>
                  ))}
                </div>
                <p className="text-center text-sm font-extrabold" style={{ color: "var(--ink-700)" }}>{t("To‘g‘ri! Barakalla!")}</p>
              </div>
            )}
            {page === "books" && (
              <div className="grid grid-cols-2 gap-2.5">
                {([["Matematika", Calculator], ["O‘qish", BookOpen], ["Tabiiy fanlar", Leaf], ["Ingliz tili", Languages]] as const).map(([label, I], i) => (
                  <div key={label} className="rounded-2xl p-3" style={CARD}>
                    <span className="grid size-10 place-items-center rounded-xl" style={i % 2 ? { background: "var(--accent-500)", color: "var(--on-accent)" } : { background: "var(--color-blue-100)", color: "var(--ink-700)" }}>
                      <I aria-hidden className="size-5" strokeWidth={2.25} />
                    </span>
                    <p className="mt-2 font-black leading-tight" style={INK}>{t(label)}</p>
                    <span className="mt-2 inline-block rounded-lg px-2.5 py-1 text-xs font-extrabold" style={PRIMARY}>{t("Boshlash")}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Ranglar jufti: «Sariq va qora» — doirachalar va nom. */
export function PairLabel({ d }: { d: Design }) {
  const t = useT();
  const pair = designPair(d);
  return (
    <span className="flex items-center justify-center gap-2">
      <span aria-hidden className="flex -space-x-1.5">
        {pair.map((c) => (
          <span key={c.name} className="size-4.5 rounded-full ring-2 ring-slate-300" style={{ background: c.hex }} />
        ))}
      </span>
      <span>{pair.map((c, i) => (i ? t(c.name).toLowerCase() : t(c.name))).join(" + ")}</span>
    </span>
  );
}

function Swatches({ label, value, onPick, taken }: { label: string; value: ColorId; onPick: (c: ColorId) => void; taken?: ColorId }) {
  const t = useT();
  return (
    <fieldset>
      <legend className="mb-2 font-extrabold text-blue-950">{label}</legend>
      <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label={label}>
        {COLORS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={value === c.id}
            aria-label={t(c.name)}
            title={t(c.name)}
            onClick={() => onPick(c.id)}
            className={`grid size-11 place-items-center rounded-full ring-offset-2 transition hover:scale-110 ${value === c.id ? "ring-4 ring-slate-500" : taken === c.id ? "opacity-60 ring-1 ring-slate-300" : "ring-1 ring-slate-300"}`}
            style={{ background: c.hex }}
          >
            {value === c.id && <Check aria-hidden className={`size-6 ${c.id === "yellow" || c.id === "orange" ? "text-[#2a1e00]" : "text-[#ffffff]"}`} strokeWidth={3.5} />}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

const chip = (on: boolean) => `min-h-11 rounded-2xl px-4 font-bold ring-2 transition ${on ? "bg-blue-600 text-white ring-blue-600" : "bg-white text-slate-700 ring-blue-100 hover:ring-blue-300"}`;

/**
 * Dizayn tanlash: tayyor juftliklar → ko‘rinishi (Davom etish / Tahrirlash) → xohlasa rang, fon va naqshni o‘zi yig‘adi.
 * Tanlash paytida butun sahifa ham shu rangga kiradi; saqlanmasa, avvalgi ko‘rinish qaytadi.
 */
export function DesignStudio({ saved, name, mascot, busy, onDone, onBack, backLabel }: { saved: string | null; name: string; mascot: MascotId | null; busy: boolean; onDone: (design: string) => void; onBack: () => void; backLabel: string }) {
  const t = useT();
  const still = useReducedMotion();
  const [view, setView] = useState<"list" | "preview" | "edit">("list");
  const [design, setDesign] = useState<Design | null>(() => parseDesign(saved));

  // Jonli ko‘rinish: sahifaning o‘zi ham tanlangan dizaynda
  useEffect(() => {
    if (!design || view === "list") return;
    paintDesign(design);
    document.documentElement.dataset.theme = design.mode;
  }, [design, view]);
  // Saqlamasdan chiqilsa — profildagi ko‘rinish qaytadi
  useEffect(
    () => () => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem("multikids-design");
      } catch {}
      paintDesign(parseDesign(stored));
      applyAppearance(readAppearance());
    },
    [],
  );
  useEffect(() => {
    // Yangi Chrome’da scrollTo Promise qaytaradi — uni effektdan qaytarmaslik kerak
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  }, [view, still]);

  const open = (d: Design, next: "preview" | "edit") => {
    setDesign(d);
    setView(next);
  };
  const change = (patch: Partial<Design>) => setDesign((d) => ({ ...d!, ...patch }));

  if (view === "list" || !design)
    return (
      <section>
        <h1 className="text-center text-3xl font-black text-blue-950">{t("Saytingiz qanday rangda bo‘lsin?")}</h1>
        <p className="mb-6 mt-1 text-center font-semibold text-slate-600">{t("Yoqqanini bosing — sayt qanday ko‘rinishini darrov ko‘rasiz")}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {PRESETS.map((p, i) => {
            const on = !!design && designKey(design) === designKey(p.design);
            return (
              <motion.button
                key={p.name}
                type="button"
                onClick={() => open(p.design, "preview")}
                aria-pressed={on}
                initial={still ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.03 } }}
                whileHover={still ? undefined : { y: -5 }}
                className={`relative flex flex-col rounded-3xl bg-white p-2.5 pb-3 text-center ring-2 transition ${on ? "ring-blue-500 shadow-[0_8px_0_var(--color-blue-200)]" : "ring-blue-100 hover:ring-blue-300"}`}
              >
                <Thumb d={p.design} />
                {on && <span className="absolute right-4 top-4 grid size-7 place-items-center rounded-full bg-blue-600 text-white"><Check aria-hidden className="size-4" strokeWidth={3} /></span>}
                <span className="mt-2.5 block text-lg font-black leading-tight text-blue-950">{t(p.name)}</span>
                <span className="mt-1 block text-sm font-bold text-slate-600"><PairLabel d={p.design} /></span>
              </motion.button>
            );
          })}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => open(design ?? PRESETS[0].design, "edit")} className="flex min-h-16 items-center gap-4 rounded-3xl bg-white p-4 text-left ring-2 ring-blue-100 transition hover:ring-blue-300">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-violet-100 text-violet-800"><Paintbrush aria-hidden className="size-6" /></span>
            <span>
              <span className="block text-lg font-black text-blue-950">{t("O‘zim yasayman")}</span>
              <span className="text-sm font-semibold text-slate-600">{t("Rang, fon va naqshni o‘zingiz tanlang")}</span>
            </span>
          </button>
          <button type="button" onClick={() => open(randomDesign(), "preview")} className="flex min-h-16 items-center gap-4 rounded-3xl bg-white p-4 text-left ring-2 ring-blue-100 transition hover:ring-blue-300">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-amber-100 text-amber-900"><Dices aria-hidden className="size-6" /></span>
            <span>
              <span className="block text-lg font-black text-blue-950">{t("Omadimni sinayman")}</span>
              <span className="text-sm font-semibold text-slate-600">{t("Kutilmagan ranglar chiqadi")}</span>
            </span>
          </button>
        </div>
        <div className="mt-8 flex justify-center">
          <Button variant="secondary" onClick={onBack}>{backLabel}</Button>
        </div>
      </section>
    );

  const preset = PRESETS.find((p) => designKey(p.design) === designKey(design));
  const edit = view === "edit";
  return (
    <section className={edit ? "" : "mx-auto max-w-3xl"}>
      <h1 className="text-center text-3xl font-black text-blue-950">{edit ? t("Dizaynni o‘zingizga moslang") : t("Saytingiz shunday ko‘rinadi!")}</h1>
      <div className="mb-5 mt-2 text-center font-bold text-slate-600">
        {!edit && preset && <p className="text-lg font-black text-blue-700">{t(preset.name)}</p>}
        <PairLabel d={design} />
      </div>
      <div className={edit ? "grid items-start gap-6 lg:grid-cols-[380px_1fr]" : ""}>
        {edit && (
          <div className="space-y-5 rounded-3xl bg-white p-5 ring-2 ring-blue-100">
            <Swatches label={t("Asosiy rang")} value={design.main} onPick={(main) => change({ main, ...(design.accent === design.main ? { accent: main } : {}) })} />
            <Swatches label={t("Bezak rangi")} value={design.accent} taken={design.main} onPick={(accent) => change({ accent })} />
            <fieldset>
              <legend className="mb-2 font-extrabold text-blue-950">{t("Fon")}</legend>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("Fon")}>
                {([["light", "Oq", Sun], ["dark", "Qora", Moon]] as const).map(([m, label, icon]) => (
                  <button key={m} type="button" role="radio" aria-checked={design.mode === m} onClick={() => change({ mode: m })} className={chip(design.mode === m)}>
                    <Ico icon={icon} /> {t(label)}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-2 font-extrabold text-blue-950">{t("Naqsh")}</legend>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("Naqsh")}>
                {PATTERNS.map((p) => (
                  <button key={p.id} type="button" role="radio" aria-checked={design.pattern === p.id} onClick={() => change({ pattern: p.id })} className={chip(design.pattern === p.id)}>
                    {t(p.name)}
                  </button>
                ))}
              </div>
            </fieldset>
            <Button variant="soft" className="w-full" onClick={() => setDesign(randomDesign())}>
              <Ico icon={Dices} /> {t("Omadimni sinayman")}
            </Button>
          </div>
        )}
        <motion.div initial={still ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }}>
          <DesignMock d={design} name={name} mascot={mascot} />
        </motion.div>
      </div>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button variant="secondary" disabled={busy} onClick={() => setView("list")}>{t("← Boshqa dizaynlar")}</Button>
        {!edit && (
          <Button variant="secondary" disabled={busy} onClick={() => setView("edit")}>
            <Ico icon={PencilRuler} /> {t("Tahrirlash")}
          </Button>
        )}
        <Button loading={busy} onClick={() => onDone(designKey(design))}>{t("Davom etish →")}</Button>
      </div>
    </section>
  );
}
