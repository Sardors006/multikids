"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import type { Gender } from "@/lib/api";
import { useWebGL } from "@/lib/webgl";
import { KidFace } from "./KidFace";
import type { KidLook } from "./three/KidScene";

const KidScene = dynamic(() => import("./three/KidScene"), { ssr: false });

const STAGE: Record<Gender, { background: string; glow: string }> = {
  boy: { background: "radial-gradient(circle at 34% 22%, #f1f8ff 0%, #c9e2ff 46%, #93c1fb 100%)", glow: "rgb(59 130 246 / 0.28)" },
  girl: { background: "radial-gradient(circle at 34% 22%, #fff5fa 0%, #ffd6e8 46%, #ffa9cd 100%)", glow: "rgb(236 77 143 / 0.26)" },
};

/** Jins tanlash kartasi: 3D bola. 3D yuklanguncha yoki WebGL bo‘lmasa, oddiy rasm (KidFace) ko‘rinadi. */
export function KidCard({ gender, label, selected, onSelect }: { gender: Gender; label: string; selected: boolean; onSelect: () => void }) {
  const webgl = useWebGL();
  const reduced = useReducedMotion() ?? false;
  const [ready, setReady] = useState(false);
  // Ikki 3D sahna bir paytda qurilsa, sahifa sezilarli to‘xtaydi: qiz bola sal keyinroq boshlanadi
  const [start, setStart] = useState(gender === "boy");
  useEffect(() => {
    const id = setTimeout(() => setStart(true), 450);
    return () => clearTimeout(id);
  }, []);
  const look = useRef<KidLook>({ x: 0, y: 0, hover: false });

  function follow(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    look.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1, hover: true };
  }

  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      onPointerMove={follow}
      onPointerLeave={() => {
        look.current = { ...look.current, hover: false };
      }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={`relative flex flex-col items-center gap-3 rounded-[2rem] bg-white px-4 pb-4 pt-6 ring-2 transition-shadow duration-300 sm:gap-5 sm:p-7 ${selected ? "ring-blue-500 shadow-[0_8px_0_var(--color-blue-200)]" : "ring-blue-100 hover:ring-blue-300"}`}
    >
      {selected && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
          className="absolute right-2 top-2 z-10 grid size-7 place-items-center rounded-full bg-blue-600 text-white sm:right-3 sm:top-3 sm:size-8"
        >
          <Check aria-hidden className="size-4.5" strokeWidth={3} />
        </motion.span>
      )}
      <span aria-hidden className="relative block aspect-square w-full max-w-60">
        <span
          className="absolute inset-0 rounded-full"
          style={{ background: STAGE[gender].background, boxShadow: `0 18px 34px -14px ${STAGE[gender].glow}, inset 0 -10px 24px ${STAGE[gender].glow}, inset 0 6px 14px rgb(255 255 255 / 0.8)` }}
        />
        <span className={`absolute inset-0 transition-opacity duration-300 [&>svg]:size-full ${ready ? "opacity-0" : "opacity-100"}`}>
          <KidFace gender={gender} />
        </span>
        {/* Pastki yarmi doira bo‘ylab kesiladi, bosh va qo‘l esa doiradan chiqib turishi mumkin */}
        {webgl && start && (
          <span className={`pointer-events-none absolute inset-0 overflow-hidden rounded-b-full transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
            <KidScene gender={gender} selected={selected} look={look} reducedMotion={reduced} onReady={() => setReady(true)} />
          </span>
        )}
      </span>
      <span className="text-xl font-black text-blue-950 sm:text-2xl">{label}</span>
    </motion.button>
  );
}
