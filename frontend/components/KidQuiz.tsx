"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Star, X } from "lucide-react";
import { MascotView } from "@/components/MascotView";
import type { Mood, Reaction } from "@/components/three/Mascot";
import { api, type Bi, type BookAnswer, type BookGame, type User } from "@/lib/api";
import { useI18n, useT } from "@/lib/i18n";
import { confetti, playSound } from "@/lib/effects";
import { speak } from "@/lib/voice";
import { GameIcon, gameIcon } from "@/lib/game-icons";
import type { VoiceKind } from "@/lib/voice-lines";

/** Javob tugmalari ranglari: har biri aniq ajralib turadi. */
const COLORS = [
  "bg-sky-400 shadow-[0_8px_0_#0284c7] text-white",
  "bg-amber-400 shadow-[0_8px_0_#d97706] text-amber-950",
  "bg-pink-400 shadow-[0_8px_0_#db2777] text-white",
];
const YES_NO = ["bg-emerald-500 shadow-[0_8px_0_#047857] text-white", "bg-rose-500 shadow-[0_8px_0_#be123c] text-white"];

export type KidQuizProps = {
  user: User;
  quizId: string;
  title: string;
  games: BookGame[];
  /** Ikki tilli matnni joriy tilga o‘giradi. */
  tx: (v: Bi | null | undefined) => string;
  busy: boolean;
  onRestart: () => void;
  onBack: () => void;
  /** Natija ekranidagi «Keyingisi»: darslikdagi keyingi darsni ochadi (bo‘lmasa tugma ko‘rinmaydi). */
  onNext?: () => void;
  /** O‘yin tugaganda: to‘g‘ri javoblar soni, jami savollar va yulduzlar (0–3). */
  onFinish?: (score: number, total: number, stars: number) => void;
};

/**
 * 1-sinf (6–7 yosh) uchun o‘yin ekrani — uch qism:
 *   1) tepada: «Ortga» tugmasi va raund hisoblagichi;
 *   2) markazda: 3D qahramon va bitta qisqa savol (rasm bilan);
 *   3) pastda: 2–3 ta katta, rangli javob tugmasi.
 */
export function KidQuiz({ user, quizId, title, games, tx, busy, onRestart, onBack, onNext, onFinish }: KidQuizProps) {
  const t = useT();
  const { locale } = useI18n();
  const sound = user.child?.soundEnabled ?? true;
  const equipped = user.child?.equipped ?? [];
  const total = games.length;
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [answer, setAnswer] = useState<BookAnswer | null>(null);
  const [score, setScore] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood>("thinking");
  const [reaction, setReaction] = useState<Reaction>({ kind: "none", nonce: 0 });
  const [speech, setSpeech] = useState<{ text: string; sad: boolean; id: number } | null>(null);
  const speechTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const done = index >= total;
  const g = games[index];
  const stars = score >= Math.ceil(total * 0.9) ? 3 : score >= Math.ceil(total * 0.6) ? 2 : score > 0 ? 1 : 0;

  useEffect(() => () => clearTimeout(speechTimer.current), []);

  const say = useCallback(
    (kind: VoiceKind, delay = 300) => {
      clearTimeout(speechTimer.current);
      speechTimer.current = setTimeout(() => {
        setSpeech({ text: speak(kind, locale, sound), sad: kind === "wrong" || kind === "finishTry", id: Date.now() });
        speechTimer.current = setTimeout(() => setSpeech(null), 3200);
      }, delay);
    },
    [locale, sound],
  );

  async function pick(i: number) {
    if (answer || sending) return;
    setSending(true);
    setChosen(i);
    setError(null);
    try {
      const r = await api<BookAnswer>("/api/books/answer", { method: "POST", body: { quizId, questionId: g.id, answer: i } });
      setAnswer(r);
      if (r.correct) {
        setScore((s) => s + 1);
        playSound("correct", sound);
        setMood("happy");
        say("correct");
      } else {
        playSound("wrong", sound);
        setMood("sad");
        say("wrong");
      }
    } catch (e) {
      setChosen(null);
      setError(e instanceof Error ? e.message : t("Javobni yuborib bo‘lmadi"));
    } finally {
      setSending(false);
    }
  }

  function next() {
    setIndex(index + 1);
    setChosen(null);
    setAnswer(null);
    if (index + 1 < total) {
      setMood("thinking");
      return;
    }
    const good = score >= Math.ceil(total * 0.6);
    onFinish?.(score, total, score >= Math.ceil(total * 0.9) ? 3 : good ? 2 : score > 0 ? 1 : 0);
    setMood(good ? "celebrating" : equipped.length ? "wearing_rewards" : "idle");
    setReaction((p) => ({ kind: "celebrate", nonce: p.nonce + 1 }));
    say(good ? "finishGood" : "finishTry", 500);
    if (good) {
      playSound("win", sound);
      confetti(score === total ? 1.5 : 1);
    }
  }

  const colors = g?.kind === "yesno" ? YES_NO : COLORS;
  const pictureIcon = gameIcon(g?.picture);
  const longText = g?.options.some((o) => !gameIcon(o.emoji) && tx(o).length > 14);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-4 py-4">
      {/* 1) Tepa: Ortga + raund hisoblagichi */}
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-14 items-center gap-2 rounded-full bg-white px-5 text-lg font-black text-blue-800 shadow-[0_5px_0_var(--color-blue-100)] ring-2 ring-blue-100 active:translate-y-1 active:shadow-none"
        >
          <ArrowLeft aria-hidden className="size-6" strokeWidth={3} /> {t("Ortga")}
        </button>
        <div className="flex flex-col items-end gap-1.5" aria-label={t("{i}-raund, jami {n}", { i: Math.min(index + 1, total), n: total })}>
          <span className="rounded-full bg-blue-600 px-4 py-1.5 text-lg font-black text-white">
            {t("Raund")} {Math.min(index + 1, total)}/{total}
          </span>
          <span className="flex gap-1.5" aria-hidden>
            {games.map((x, i) => (
              <span key={x.id} className={`size-3 rounded-full ${i < index ? "bg-emerald-500" : i === index && !done ? "bg-blue-600 ring-4 ring-blue-200" : "bg-blue-100"}`} />
            ))}
          </span>
        </div>
      </header>

      {/* 2) Markaz: 3D qahramon + bitta savol + ovoz tugmasi */}
      <section className="flex flex-1 flex-col items-center gap-3">
        <div className="relative w-full max-w-md">
          <MascotView id={user.profile.mascot ?? "pandacha"} mood={mood} equipped={equipped} reaction={reaction} className="h-44 sm:h-60" />
          <AnimatePresence>
            {speech && (
              <motion.div
                key={speech.id}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.95 }}
                className={`pointer-events-none absolute left-1/2 top-0 z-10 w-[min(92%,18rem)] -translate-x-1/2 rounded-3xl px-4 py-2 text-center text-base font-extrabold shadow-lg ring-2 ${speech.sad ? "bg-amber-50 text-amber-900 ring-amber-200" : "bg-emerald-50 text-emerald-900 ring-emerald-200"}`}
              >
                {speech.text}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {done ? (
          <div className="w-full rounded-[2rem] bg-white p-6 text-center shadow-[0_8px_0_var(--color-blue-100)] ring-2 ring-blue-100">
            <div className="flex justify-center gap-2" aria-label={`${stars}/3`}>
              {[0, 1, 2].map((i) => (
                <Star key={i} aria-hidden className={`size-14 ${i < stars ? "fill-amber-400 text-amber-500" : "text-slate-200"}`} />
              ))}
            </div>
            <p className="mt-2 text-4xl font-black text-blue-950">
              {score} / {total}
            </p>
            <p className="mt-1 text-lg font-bold text-slate-600">{stars === 3 ? t("Ajoyib! Sen bu mavzuni yaxshi bilasan!") : stars >= 2 ? t("Yaxshi natija! Yana bir bor urinib ko‘r.") : t("Darslikni qayta o‘qib, yana urinib ko‘r!")}</p>
          </div>
        ) : (
          <motion.div
            key={g.id}
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="w-full rounded-[2rem] bg-white px-5 py-5 text-center shadow-[0_8px_0_var(--color-blue-100)] ring-2 ring-blue-100"
          >
            <p className="text-base font-black text-blue-500">{title}</p>
            {(pictureIcon || g.display) && (
              <div className="mt-2 flex items-center justify-center gap-4">
                {pictureIcon && (
                  <span aria-hidden className="grid size-24 place-items-center rounded-full sm:size-28" style={{ background: `${pictureIcon[1]}1f` }}>
                    <GameIcon emoji={g.picture} className="size-14 sm:size-16" />
                  </span>
                )}
                {g.display && <span className="rounded-2xl bg-blue-50 px-4 py-2 font-mono text-4xl font-black tracking-[0.2em] text-blue-900 sm:text-5xl">{g.display}</span>}
              </div>
            )}
            <h1 className="mt-3 text-2xl font-black leading-snug text-slate-800 sm:text-3xl">{tx(g.prompt)}</h1>
          </motion.div>
        )}
        {error && (
          <p role="alert" className="font-bold text-red-700">
            {error}
          </p>
        )}
      </section>

      {/* 3) Past: 2–3 ta katta, rangli javob tugmasi (yoki keyingi qadam) */}
      <section className="pb-2">
        {done ? (
          <div className={`grid gap-3 ${onNext ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            <BigButton className="bg-emerald-500 text-white shadow-[0_8px_0_#047857]" onClick={onRestart} disabled={busy}>
              <RotateCcw aria-hidden className="size-7" strokeWidth={3} /> {t("Yana o‘ynash")}
            </BigButton>
            <BigButton className="bg-white text-blue-800 shadow-[0_8px_0_var(--color-blue-100)] ring-2 ring-blue-100" onClick={onBack}>
              {t("Boshqa mavzu")}
            </BigButton>
            {onNext && (
              <BigButton className="bg-sky-500 text-white shadow-[0_8px_0_#0369a1]" onClick={onNext} disabled={busy}>
                {t("Keyingisi")} <ArrowRight aria-hidden className="size-7" strokeWidth={3} />
              </BigButton>
            )}
          </div>
        ) : (
          <>
            <div className={`grid gap-3 ${longText ? "grid-cols-1 sm:grid-cols-3" : g.options.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
              {g.options.map((o, i) => {
                const isRight = answer && i === answer.correctIndex;
                const isWrong = answer && i === chosen && !answer.correct;
                const faded = answer && !isRight && !isWrong;
                return (
                  <motion.button
                    key={`${g.id}-${i}`}
                    type="button"
                    disabled={!!answer || sending}
                    onClick={() => pick(i)}
                    whileTap={{ scale: 0.95 }}
                    animate={isWrong ? { x: [0, -10, 10, -6, 6, 0] } : isRight ? { scale: [1, 1.06, 1] } : {}}
                    className={`relative flex min-h-28 flex-col items-center justify-center gap-1 rounded-3xl px-3 py-3 text-center font-black transition sm:min-h-32 ${colors[i % colors.length]} ${
                      isRight ? "ring-8 ring-emerald-300" : ""
                    } ${isWrong ? "ring-8 ring-red-300" : ""} ${faded ? "opacity-40" : ""}`}
                  >
                    {gameIcon(o.emoji) && (
                      <span aria-hidden className="grid size-16 place-items-center rounded-full bg-white sm:size-20">
                        <GameIcon emoji={o.emoji} className="size-10 sm:size-12" />
                      </span>
                    )}
                    <span className={gameIcon(o.emoji) ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}>{tx(o)}</span>
                    {isRight && <Check aria-hidden className="absolute right-2 top-2 size-8 rounded-full bg-white p-1 text-emerald-600" strokeWidth={4} />}
                    {isWrong && <X aria-hidden className="absolute right-2 top-2 size-8 rounded-full bg-white p-1 text-red-600" strokeWidth={4} />}
                  </motion.button>
                );
              })}
            </div>
            {answer && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 space-y-3">
                {tx(answer.explanation) && <p className={`rounded-2xl px-4 py-3 text-center text-lg font-bold ${answer.correct ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900"}`}>{tx(answer.explanation)}</p>}
                <BigButton className="w-full bg-blue-600 text-white shadow-[0_8px_0_#1e40af]" onClick={next}>
                  {index + 1 >= total ? t("Natijani ko‘rish") : t("Keyingisi")} →
                </BigButton>
              </motion.div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

function BigButton({ className, children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" {...rest} className={`inline-flex min-h-16 items-center justify-center gap-2 rounded-3xl px-6 text-2xl font-black active:translate-y-1 active:shadow-none disabled:opacity-60 ${className ?? ""}`}>
      {children}
    </button>
  );
}
