"use client";

import { toCyrillic } from "./translit";
import { VOICE_LINES, type VoiceKind, type VoiceLang } from "./voice-lines";

let current: HTMLAudioElement | null = null;
const last: Partial<Record<VoiceKind, number>> = {};

/**
 * Qahramon gapiradi: tasodifiy ibora (ketma-ket bir xil emas) va uning matni (gap pufagi uchun) qaytariladi.
 * Ovoz o‘chiq bo‘lsa ham matn qaytadi. Audio fayl topilmasa yoki brauzer ijro etmasa — jim qoladi.
 */
export function speak(kind: VoiceKind, locale: string, enabled: boolean): string {
  const lang: VoiceLang = locale === "ru" ? "ru" : "uz";
  const lines = VOICE_LINES[lang][kind];
  let i = Math.floor(Math.random() * lines.length);
  if (lines.length > 1 && i === last[kind]) i = (i + 1) % lines.length;
  last[kind] = i;
  if (enabled && typeof window !== "undefined") {
    try {
      current?.pause();
      current = new Audio(`/voice/${lang}/${kind}-${i}.wav`);
      void current.play().catch(() => {});
    } catch {}
  }
  return locale === "uz-cyrl" ? toCyrillic(lines[i]) : lines[i];
}

/** Hozirgi ibora tugagach (ko‘pi bilan 5 soniya kutib) audioni ijro etadi. Yangi so‘z boshlansa yoki stopVoice() bo‘lsa — bekor. */
export function playAfterCurrent(src: string, onStart?: () => void) {
  const prev = current;
  const play = () => {
    if (current !== prev) return;
    try {
      current = new Audio(src);
      onStart?.();
      void current.play().catch(() => {});
    } catch {}
  };
  if (!prev || prev.ended || prev.paused) return play();
  const timer = setTimeout(play, 5000);
  prev.addEventListener("ended", () => (clearTimeout(timer), play()), { once: true });
}

export function stopVoice() {
  current?.pause();
  current = null;
}
