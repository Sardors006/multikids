"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

// 3D sahna sahifani qotirmasdan ochilishi uchun:
// 1) yorug‘lik xaritasi tayyor fayldan olinadi (brauzerda hisoblash protsessorni 1 soniyagacha band qilardi);
// 2) shaderlar orqa fonda tayyorlanadi, qahramon faqat hammasi tayyor bo‘lgach ko‘rinadi.

const WIDTH = 336;
const HEIGHT = 256;
const maps = new Map<string, Promise<Uint32Array>>();

async function download(name: string) {
  const res = await fetch(`/env/${name}.bin`);
  if (!res.ok || !res.body) throw new Error(`env ${name}: ${res.status}`);
  const raw = await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  if (raw.byteLength !== WIDTH * HEIGHT * 4) throw new Error(`env ${name}: hajmi noto‘g‘ri`);
  return new Uint32Array(raw);
}

function loadMap(name: string) {
  let p = maps.get(name);
  if (!p) {
    p = download(name);
    p.catch(() => maps.delete(name)); // keyingi safar qayta urinib ko‘riladi
    maps.set(name, p);
  }
  return p;
}

function toTexture(data: Uint32Array) {
  const tex = new THREE.DataTexture(data, WIDTH, HEIGHT, THREE.RGBFormat, THREE.UnsignedInt5999Type);
  tex.mapping = THREE.CubeUVReflectionMapping as THREE.Texture["mapping"]; // tayyor (filtrlangan) xarita — three qayta hisoblamaydi
  tex.minFilter = tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

type Props = {
  /** public/env/<env>.bin; berilmasa, sahna faqat chiroqlar bilan yoritiladi. */
  env?: string;
  intensity?: number;
  /** Fayl ochilmasa, shu lampalardan brauzerning o‘zi hisoblaydi. */
  lamps?: ReactNode;
  onReady?: () => void;
  children: ReactNode;
};

export function StageReady({ env, intensity = 1, lamps, onReady, children }: Props) {
  const get = useThree((s) => s.get);
  const group = useRef<THREE.Group>(null);
  const ready = useRef(onReady);
  const [failed, setFailed] = useState(false);
  const [lit, setLit] = useState(false); // yorug‘lik tayyor — endi qahramon quriladi (alohida qadamda, sahifa orada nafas oladi)
  useEffect(() => {
    ready.current = onReady;
  }, [onReady]);

  useLayoutEffect(() => {
    if (group.current) group.current.visible = false;
  }, []);

  useEffect(() => {
    const { scene } = get();
    let live = true;
    let tex: THREE.Texture | null = null;
    (async () => {
      if (env) {
        try {
          const data = await loadMap(env);
          if (!live) return;
          tex = toTexture(data);
          scene.environment = tex;
          scene.environmentIntensity = intensity;
        } catch {
          if (live) setFailed(true);
        }
      }
      if (live) setLit(true);
    })();
    return () => {
      live = false;
      if (tex && scene.environment === tex) scene.environment = null;
      tex?.dispose();
    };
  }, [env, intensity, get]);

  useEffect(() => {
    if (!lit) return;
    const { gl, scene, camera, invalidate } = get();
    let live = true;
    // Tayyorlab bo‘lmasa yoki cho‘zilib ketsa ham qahramon ko‘rinsin: shader birinchi kadrda yig‘iladi
    const compiled = Promise.resolve().then(() => gl.compileAsync(scene, camera));
    const limit = new Promise((resolve) => setTimeout(resolve, 5000));
    Promise.race([compiled, limit])
      .catch(() => {})
      .then(() => {
        if (!live || !group.current) return;
        group.current.visible = true;
        invalidate();
        ready.current?.();
      });
    return () => {
      live = false;
    };
  }, [lit, get]);

  return (
    <>
      {failed && lamps && (
        <Environment resolution={128} environmentIntensity={intensity}>
          {lamps}
        </Environment>
      )}
      <group ref={group}>{lit && children}</group>
    </>
  );
}
