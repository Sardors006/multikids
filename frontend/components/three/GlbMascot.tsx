"use client";

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { MascotId } from "@/lib/data";
import { RewardItem, RewardSlot, headItemHeight } from "./Rewards";
import { rewardLook, REWARDS, type RewardId } from "@/lib/data";
import { FAIRY_FREE_POS, FAIRY_WORN, isFairyModel } from "./RewardFairy";
import type { MascotProps, Mood } from "./Mascot";

// Tayyor 3D model (.glb) qo‘llab-quvvatlash. Fayl public/models/<id>.glb joyida bo‘lsa, qahramon shu model bilan chiziladi;
// yo‘q yoki buzuq bo‘lsa — kod bilan yasalgan versiya ishlaydi. Qo‘llanma: public/models/README.md

/** Qaysi qahramonlar uchun tayyor model qidiriladi (boshqalar uchun keraksiz so‘rov yuborilmaydi). */
export const GLB_HEROES: MascotId[] = ["minioncha", "sportcar", "malikacha", "muzmalika"];

const glbUrl = (id: MascotId) => `/models/${id}.glb`;
const availability = new Map<string, boolean>();

/** null — hali tekshirilmoqda, true/false — model bor/yo‘q. Natija sessiya davomida eslab qolinadi. */
export function useGlbAvailable(id: MascotId): boolean | null {
  const wanted = GLB_HEROES.includes(id);
  const [res, setRes] = useState<{ id: MascotId; ok: boolean } | null>(null);
  useEffect(() => {
    if (!wanted || availability.has(id)) return;
    let live = true;
    fetch(glbUrl(id), { method: "HEAD" })
      .then((r) => r.ok && !(r.headers.get("content-type") ?? "").includes("text/html"))
      .catch(() => false)
      .then((ok) => {
        // Faqat "bor" natijasi eslab qolinadi; vaqtincha yuklanmagan model keyingi safar qayta tekshiriladi
        if (ok) availability.set(id, ok);
        if (live) setRes({ id, ok });
      });
    return () => {
      live = false;
    };
  }, [id, wanted]);
  if (!wanted) return false;
  if (availability.has(id)) return availability.get(id)!;
  return res?.id === id ? res.ok : null;
}

/** Model yuklanmasa yoki buzuq bo‘lsa, sahna qulamaydi: kod bilan yasalgan qahramon ko‘rsatiladi. */
export class GlbBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error) {
    console.warn("3D model yuklanmadi, oddiy qahramon ko‘rsatiladi:", error.message);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Ba'zi modellarda (masalan Tripo) TANGENT ma'lumoti buzuq (NaN) bo'ladi — yoritish ishlamay, model qop-qora ko'rinadi.
 *  Bunday holatda uni olib tashlaymiz: three.js normal xaritasini tangentsiz ham to'g'ri chizadi. */
export function dropBrokenTangents(root: THREE.Object3D) {
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const t = o.geometry.getAttribute("tangent");
    if (!t) return;
    const a = t.array as ArrayLike<number>;
    for (let i = 0; i < a.length; i++) {
      if (!Number.isFinite(a[i])) {
        o.geometry.deleteAttribute("tangent");
        return;
      }
    }
  });
}

// Kod bilan yasalgan qahramon bilan bir xil balandlik, shunda mukofotlar joyiga tushadi.
const TARGET_HEIGHT = 2.14;

function pickClip(names: string[], mood: Mood): string | undefined {
  const words: Record<Mood, RegExp> = {
    idle: /idle|stand|breath/i,
    thinking: /think|idle/i,
    happy: /happy|joy|jump|idle/i,
    sad: /sad|idle/i,
    celebrating: /celebrat|dance|cheer|happy|idle/i,
    wearing_rewards: /idle|stand|breath/i,
  };
  return names.find((n) => words[mood].test(n)) ?? names[0];
}

export function GlbModel({ id, mood, equipped, reaction, reducedMotion }: MascotProps) {
  const gltf = useGLTF(glbUrl(id), false, true);
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const react = useRef({ nonce: -1, at: -10, kickAt: null as number | null, twirlAt: -10, nextTwirl: 6 });
  const look = (r: (typeof equipped)[number]) => rewardLook(id, r).model;
  // Ertak sovg‘alari (RewardFairy) o‘z joylarida chiziladi — oddiy joylar ularni o‘tkazib yuboradi
  const has = (r: (typeof equipped)[number]) => equipped.includes(r) && !isFairyModel(look(r));
  const fairy = (Object.keys(REWARDS) as RewardId[]).filter((r) => isFairyModel(look(r))).map((r) => ({ r, m: look(r), on: equipped.includes(r) }));
  const fairyAt = (where: string) => fairy.filter((f) => FAIRY_WORN[f.m] === where);
  const ribbonOn = fairy.some((f) => f.m === "ribbon" && f.on);

  // Modelni klonlab, balandligini va joylashuvini standartga keltiramiz (oyoq polda, markaz o‘rtada).
  // Mukofot joylari model o‘lchamidan hisoblanadi (bosh, yuz, bo‘yin, bel, orqa, yon tomonlar).
  const { scene, fit, A } = useMemo(() => {
    const s = cloneSkinned(gltf.scene) as THREE.Group;
    dropBrokenTangents(s);
    s.traverse((o) => {
      if (o instanceof THREE.Mesh) o.castShadow = true;
    });
    const box = new THREE.Box3().setFromObject(s);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const k = TARGET_HEIGHT / Math.max(size.y, 1e-6);
    const H = TARGET_HEIGHT;
    const halfD = Math.min((size.z * k) / 2, 0.45);
    // Model vertekslaridan bosh va tana o‘lchamini o‘lchaymiz — buyumlar har qanday proporsiyaga moslashadi
    // (multfilmcha katta bosh ham, haqiqiy odam proporsiyasi ham).
    const offset = new THREE.Vector3(-center.x * k, -box.min.y * k, -center.z * k);
    const pts: THREE.Vector3[] = [];
    const v = new THREE.Vector3();
    s.updateMatrixWorld(true);
    s.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const pos = o.geometry.getAttribute("position");
      const step = Math.max(1, Math.floor(pos.count / 40000));
      for (let i = 0; i < pos.count; i += step) pts.push(v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).multiplyScalar(k).add(offset).clone());
    });
    const band = (y0: number, y1: number) => pts.filter((p) => p.y >= y0 && p.y <= y1);
    const maxAbsX = (ps: THREE.Vector3[], fallback: number) => (ps.length ? Math.max(...ps.map((p) => Math.abs(p.x))) : fallback);
    const headR = THREE.MathUtils.clamp(maxAbsX(band(H * 0.84, H), 0.5) * 0.92, 0.1, 0.62);
    const headY = H - headR * 1.02;
    const faceBand = band(headY - headR * 0.3, headY + headR * 0.3).filter((p) => Math.abs(p.x) < headR * 0.5);
    const faceZ = faceBand.length ? Math.max(...faceBand.map((p) => p.z)) : halfD;
    const neckY = Math.max(H * 0.47, headY - headR * 1.25);
    const chestBand = band(neckY - 0.25, neckY - 0.1);
    const chestW = THREE.MathUtils.clamp(maxAbsX(chestBand, 0.46), 0.12, 0.6);
    const chestZ = chestBand.length ? Math.max(...chestBand.filter((p) => Math.abs(p.x) < chestW * 0.5).map((p) => p.z), 0.05) : halfD;
    // Bel: odam proporsiyasida balandlikning ~62% i, katta boshli multfilm qahramonida — bo‘yindan pastroq
    const waistY = Math.min(neckY - 0.3, H * 0.62);
    const waistW = THREE.MathUtils.clamp(maxAbsX(band(waistY - 0.04, waistY + 0.04), 0.46), 0.12, 0.6);
    const A = {
      top: H - 0.02,
      headY,
      headR,
      hs: headR / 0.5, // bosh buyumlari R = 0.5 bosh uchun yasalgan
      faceZ,
      neckY,
      chestY: neckY - 0.17,
      chestZ,
      bs: Math.min(1, chestW / 0.46), // tana buyumlari (sharf, nishon, ryukzak)
      waistY,
      ws: waistW / 0.46,
      backZ: -Math.min(halfD, chestW * 0.8),
      side: Math.max(chestW + 0.25, 0.45),
    };
    return { scene: s, fit: { scale: k, offset: [-center.x * k, -box.min.y * k, -center.z * k] as [number, number, number] }, A };
  }, [gltf.scene]);

  // Model ichida animatsiya bo‘lsa (Idle, Happy...), kayfiyatga qarab o‘ynaladi.
  const { actions, names } = useAnimations(gltf.animations, scene);
  useEffect(() => {
    const clip = pickClip(names, mood);
    const action = clip ? actions[clip] : null;
    action?.reset().fadeIn(0.25).play();
    return () => {
      action?.fadeOut(0.25);
    };
  }, [actions, names, mood]);

  useFrame((state, delta) => {
    const g = root.current;
    const b = body.current;
    if (!g || !b) return;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 1 / 20);
    const k = reducedMotion ? 0.3 : 1;
    const r = react.current;
    if (reaction.nonce !== r.nonce) {
      r.nonce = reaction.nonce;
      r.at = t;
      if (reaction.kind === "equip" && reaction.item === "ball") r.kickAt = t + 0.35;
    }
    const since = t - r.at;
    const damp = (cur: number, target: number, speed = 7) => THREE.MathUtils.damp(cur, target, speed, dt);

    // Tinch holat: nafas, yengil chayqalish, ko‘rsatkichga qarash; vaqti-vaqti bilan bir marta aylanib oladi
    let y = Math.sin(t * 1.6) * 0.02 * k;
    let tiltX = 0;
    let tiltZ = Math.sin(t * 0.9) * 0.035 * k;
    let spin = 0;
    let sy = 1 + Math.sin(t * 1.6) * 0.012 * k;
    switch (mood) {
      case "thinking":
        tiltZ = 0.1 + Math.sin(t * 1.2) * 0.03 * k;
        tiltX = -0.04;
        break;
      case "happy": {
        // To‘g‘ri javob: cho‘kib oladi → cho‘zilib baland sakraydi → yerga tushib siqiladi (takrorlanadi)
        const p = (since % 0.62) / 0.62;
        const air = p > 0.18 && p < 0.86;
        const h = air ? Math.sin(((p - 0.18) / 0.68) * Math.PI) : 0;
        y = h * 0.34 * k;
        sy = air ? 1 + (0.5 - Math.abs(p - 0.52)) * 0.18 * k : 1 - 0.14 * k;
        spin = since < 0.7 ? THREE.MathUtils.smootherstep(since, 0, 0.7) * Math.PI * 2 * (reducedMotion ? 0 : 1) : 0;
        break;
      }
      case "sad":
        // Xato javob: boshini egib, kichrayib qoladi, sekin chayqaladi
        y = -0.03;
        tiltX = 0.2;
        tiltZ = Math.sin(t * 1.3) * 0.05 * k;
        sy = 0.93 + Math.sin(t * 1.4) * 0.015 * k;
        break;
      case "celebrating": {
        y = Math.abs(Math.sin(t * 6)) * 0.3 * k;
        spin = since < 1.6 ? THREE.MathUtils.smootherstep(since, 0, 1.6) * Math.PI * 4 * (reducedMotion ? 0 : 1) : 0;
        sy = 1 + Math.sin(t * 12) * 0.04 * k;
        break;
      }
      case "wearing_rewards":
        spin = Math.sin(t * 0.8) * 0.35 * k;
        tiltX = -0.04;
        break;
    }
    // Tinch turganda har 8–12 soniyada malikadek bir marta aylanib, ta’zim qiladi
    if (mood === "idle" && !reducedMotion) {
      if (t > r.nextTwirl) {
        r.twirlAt = t;
        r.nextTwirl = t + 8 + Math.random() * 4;
      }
      const tw = t - r.twirlAt;
      if (tw < 1.6) {
        spin = THREE.MathUtils.smootherstep(tw, 0, 1.1) * Math.PI * 2;
        y += Math.sin(Math.min(tw / 1.1, 1) * Math.PI) * 0.08;
        tiltX = tw > 1.1 ? Math.sin(((tw - 1.1) / 0.5) * Math.PI) * 0.22 : 0;
      }
    }
    g.position.y = damp(g.position.y, y, mood === "happy" ? 30 : 10);
    g.rotation.x = damp(g.rotation.x, tiltX, 6);
    g.rotation.z = damp(g.rotation.z, tiltZ, 6);
    g.rotation.y = spin ? spin + state.pointer.x * 0.2 * k : damp(g.rotation.y, state.pointer.x * 0.25 * k, 4);
    b.scale.y = damp(b.scale.y, sy, 18);
    const xz = 1 / Math.sqrt(Math.max(0.5, b.scale.y));
    b.scale.x = b.scale.z = xz;
  });

  const capLook = look("cap");
  return (
    <group ref={root}>
      <group ref={body}>
        <group position={fit.offset} scale={fit.scale}>
          <primitive object={scene} />
        </group>
        {/* Bosh: buyumlar bosh o‘lchamiga moslab kichraytiriladi/kattalashtiriladi */}
        <group position={[0, A.headY, 0]} scale={A.hs}>
          <RewardSlot active={has("cap")} position={[0, (A.top - A.headY) / A.hs - 0.14, 0]}>
            <RewardItem model={capLook} />
          </RewardSlot>
          <RewardSlot active={has("crown")} position={[0, (A.top - A.headY) / A.hs - 0.14 + (has("cap") ? headItemHeight(capLook) : 0.16), 0]}>
            <RewardItem model={look("crown")} />
          </RewardSlot>
          <RewardSlot active={has("glasses")} position={[0, 0.06, A.faceZ / A.hs + 0.02]}>
            <RewardItem model={look("glasses")} />
          </RewardSlot>
          <RewardSlot active={has("flower")} position={[0.36, 0.28, 0.24]}>
            <RewardItem model={look("flower")} />
          </RewardSlot>
          <RewardSlot active={has("headphones")} position={[0, 0.08, 0]}>
            <RewardItem model={look("headphones")} />
          </RewardSlot>
          {fairyAt("cap").map((f) => (
            <RewardSlot key={f.r} active={f.on} position={[0, (A.top - A.headY) / A.hs - 0.14, 0]}>
              <RewardItem model={f.m} />
            </RewardSlot>
          ))}
          {fairyAt("crown").map((f) => (
            <RewardSlot key={f.r} active={f.on} position={[0, (A.top - A.headY) / A.hs - 0.14 + (ribbonOn ? 0.08 : 0.06), 0]}>
              <RewardItem model={f.m} />
            </RewardSlot>
          ))}
        </group>
        {/* Tana: bo‘yin, ko‘krak, bel, orqa — tana kengligiga moslab */}
        <group position={[0, A.neckY, 0]} scale={A.bs}>
          <RewardSlot active={has("clothing")} position={[0, 0, A.chestZ / A.bs - 0.36]}>
            <RewardItem model={look("clothing")} />
          </RewardSlot>
          <RewardSlot active={has("badge")} position={[-0.17, -0.17 / A.bs, A.chestZ / A.bs]}>
            <RewardItem model={look("badge")} />
          </RewardSlot>
          <RewardSlot active={has("backpack")} position={[0, -0.25 / A.bs, A.backZ / A.bs]}>
            <RewardItem model={look("backpack")} />
          </RewardSlot>
          <RewardSlot active={has("wings")} position={look("wings") === "cape" ? [0, 0, A.backZ / A.bs + 0.1] : [0, -0.17 / A.bs, A.backZ / A.bs]}>
            <RewardItem model={look("wings")} capeColor="#ec4899" />
          </RewardSlot>
          {fairyAt("back").map((f) => (
            <RewardSlot key={f.r} active={f.on} position={[0, 0, 0]}>
              <RewardItem model={f.m} />
            </RewardSlot>
          ))}
        </group>
        <group position={[0, A.waistY, 0]} scale={[A.ws, 1, A.ws]}>
          <RewardSlot active={has("belt")} position={[0, 0, 0]}>
            <RewardItem model={look("belt")} />
          </RewardSlot>
        </group>
        {/* Qo‘l yonida: kubok (ushlab turgandek) va soat o‘rnida uchib yuruvchi buyum */}
        <RewardSlot active={has("trophy")} position={[A.side, A.waistY + 0.05, 0.18]}>
          <RewardItem model={look("trophy")} />
        </RewardSlot>
        <RewardSlot active={has("watch")} position={[-A.side, A.chestY, 0.15]}>
          <RewardItem model={look("watch")} />
        </RewardSlot>
        {/* Oyoq ostida va atrofda */}
        <RewardSlot active={has("shoes")} position={[0, 0, 0]}>
          <RewardItem model={look("shoes")} />
        </RewardSlot>
        {[...fairyAt("handR"), ...fairyAt("handL")].map((f) => (
          <RewardSlot key={f.r} active={f.on} position={[FAIRY_WORN[f.m] === "handR" ? A.side : -A.side, A.waistY + 0.05, 0.18]}>
            <RewardItem model={f.m} />
          </RewardSlot>
        ))}
      </group>
      {/* Ertak olami: malika atrofida asta-sekin to‘ladi */}
      {fairy
        .filter((f) => FAIRY_FREE_POS[f.m])
        .map((f) => (
          <RewardSlot key={f.r} active={f.on} position={FAIRY_FREE_POS[f.m]!}>
            <RewardItem model={f.m} />
          </RewardSlot>
        ))}
      <RewardSlot active={has("ball")} position={[0.85, 0, 0.55]}>
        <RewardItem model={look("ball")} kick={react} />
      </RewardSlot>
      <RewardSlot active={has("pet")} position={[-0.9, 0, 0.3]}>
        <RewardItem model={look("pet")} />
      </RewardSlot>
      <RewardSlot active={has("gift")} position={[-0.5, 0, 0.8]}>
        <RewardItem model={look("gift")} />
      </RewardSlot>
      <RewardSlot active={has("balloon")} position={[-0.8, 1.8, 0.05]}>
        <RewardItem model={look("balloon")} />
      </RewardSlot>
      <RewardSlot active={has("podium")} position={[0, 0, 0]}>
        <RewardItem model={look("podium")} />
      </RewardSlot>
      <RewardSlot active={has("stars")} position={[0, 1.15, 0]}>
        <RewardItem model={look("stars")} />
      </RewardSlot>
      <RewardSlot active={has("rainbow")} position={[0, 0.25, -0.9]}>
        <RewardItem model={look("rainbow")} />
      </RewardSlot>
    </group>
  );
}
