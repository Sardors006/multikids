"use client";

import { useEffect, useState } from "react";
import type { MascotId } from "./data";

/** Tayyor 3D modeli (public/models/<id>.glb) bilan ko‘rsatiladigan qahramonlar. */
export const GLB_HEROES: MascotId[] = ["minioncha", "sportcar", "malikacha", "muzmalika"];

/**
 * Saytda modeli yo‘q GLB qahramonlar (masalan, model fayli faqat lokal kompyuterda).
 * Tanlov ro‘yxatida ular ko‘rsatilmaydi — bola tanlagan qahramon o‘rniga boshqasini ko‘rib hafsalasi pir bo‘lmasin.
 */
export function useMissingGlbHeroes(): Set<MascotId> {
  const [missing, setMissing] = useState<Set<MascotId>>(new Set());
  useEffect(() => {
    let live = true;
    Promise.all(
      GLB_HEROES.map((id) =>
        fetch(`/models/${id}.glb`, { method: "HEAD" })
          .then((r) => (r.ok && !(r.headers.get("content-type") ?? "").includes("text/html") ? null : id))
          .catch(() => null), // tarmoq xatosi — yashirmaymiz
      ),
    ).then((ids) => live && setMissing(new Set(ids.filter((x): x is MascotId => !!x))));
    return () => {
      live = false;
    };
  }, []);
  return missing;
}
