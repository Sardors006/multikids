"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { RewardId } from "@/lib/data";
import type { MascotProps } from "../Mascot";
import { createCarPaint, type CarPaintUniforms } from "./carPaint";
import { CarUpgrades, TURNTABLE_H } from "./CarUpgrades";
import { ImpactCtx, MaterialsProvider, createProbe, type Probe } from "./kit";

// "Sport mashina" qahramoni (public/models/sportcar.glb). Har bir to‘g‘ri javob — bitta haqiqiy tuning
// (tartib backend’da qat’iy: oyna → faralar → … → uchqunlar). Xato javobda oxirgi tuning yechiladi.

/** Model uzunligi 1.0 → sahnada 2.9 birlik (boshqa qahramonlar kadriga mos). */
const CAR_SCALE = 2.9;
const STRIPE = new THREE.Color("#2563eb");

// Yuzani o‘lchash (raycast) — har bir model uchun bir marta, sessiya davomida eslab qolinadi
const probes = new WeakMap<THREE.BufferGeometry, Probe>();

export function SportCar({ id, mood, equipped, reaction, reducedMotion }: MascotProps) {
  const gltf = useGLTF(`/models/${id}.glb`, false, true);
  const has = (r: RewardId) => equipped.includes(r);
  const drive = mood === "happy" || mood === "celebrating";

  const { mesh, paint, probe } = useMemo(() => {
    let src: THREE.Mesh | null = null;
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => {
      if (!src && (o as THREE.Mesh).isMesh) src = o as THREE.Mesh;
    });
    if (!src) throw new Error("Mashina modelida mesh topilmadi");
    const s = src as THREE.Mesh;
    // Ba’zi Tripo modellarida tangentlar buzuq — yoritish qorayib ketmasligi uchun olib tashlaymiz
    const t = s.geometry.getAttribute("tangent");
    if (t && Array.from(t.array as ArrayLike<number>).some((v) => !Number.isFinite(v))) s.geometry.deleteAttribute("tangent");
    const orig = (Array.isArray(s.material) ? s.material[0] : s.material) as THREE.MeshStandardMaterial;
    const paint = createCarPaint(orig);
    const m = new THREE.Mesh(s.geometry, paint.material);
    m.matrixAutoUpdate = false;
    m.matrix.copy(s.matrixWorld);
    m.castShadow = true;
    m.receiveShadow = true;
    let probe = probes.get(s.geometry);
    if (!probe) {
      probe = createProbe(s.geometry, 1);
      probes.set(s.geometry, probe);
    }
    return { mesh: m, paint, probe };
  }, [gltf]);
  useEffect(() => () => paint.material.dispose(), [paint]);

  const root = useRef<THREE.Group>(null);
  const chassis = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);
  const react = useRef({ nonce: -1, at: -10 });
  const flash = useRef({ v: 0, n: 0 });
  const shake = useRef({ v: 0 });
  const impact = useMemo(() => ({ kick: (strength: number) => (shake.current.v = Math.min(1, Math.max(shake.current.v, strength))) }), []);

  const glass = has("cap");
  const stripes = has("crown");
  const gtWing = has("pet");
  const turntable = has("stars");
  const grow = CAR_SCALE * (1 + Math.min(equipped.length, 20) * 0.004);

  useFrame((state, dt) => {
    const d = Math.min(dt, 1 / 20);
    const t = state.clock.elapsedTime;
    const k = reducedMotion ? 0.3 : 1;
    const damp = (cur: number, target: number, speed = 7) => THREE.MathUtils.damp(cur, target, speed, d);

    // Kuzov: asl lakli bo‘yoq doim; oyna/tom (1), ko‘k sport chiziq (6), asl qanotni yashirish (13 — GT qanot o‘rniga)
    const m = body.current;
    if (m) {
      const mat = m.material as THREE.MeshPhysicalMaterial;
      const u = mat.userData.uniforms as CarPaintUniforms;
      const first = !mat.userData.ready;
      mat.userData.ready = true;
      u.uPaint.value = 1;
      u.uStripeColor.value.copy(STRIPE);
      u.uFrontZ.value = 1;
      u.uHideWheels.value = 1;
      // Bir tekis "purkash": oldindan orqaga ~1 soniyada (ochilishda — darhol)
      const ramp = (cur: number, target: number, rate: number) => (first ? target : cur + Math.sign(target - cur) * Math.min(Math.abs(target - cur), rate * d));
      u.uGlass.value = ramp(u.uGlass.value, glass ? 1 : 0, 0.9);
      u.uStripeOn.value = ramp(u.uStripeOn.value, stripes ? 1 : 0, 0.75);
      // Asl katta qanot boshidan yashirin (oddiy mashina); 13-tuningda o‘rniga GT qanot uchib keladi
      u.uCutWing.value = 1;
      mat.normalScale.setScalar(1);
      // Kuzovga ta’sir qiluvchi tuning qo‘shilganda qisqa oq chaqnash
      const n = +glass + +stripes + +gtWing;
      const f = flash.current;
      if (!first && n > f.n) f.v = 1;
      f.n = n;
      f.v = Math.max(0, f.v - d * 1.6);
      mat.emissive.setScalar(f.v * f.v * 0.4);
    }

    // Kayfiyat: xursand — sakraydi, bayram — aylanadi, xafa — cho‘kadi
    const r = react.current;
    if (reaction.nonce !== r.nonce) {
      r.nonce = reaction.nonce;
      r.at = t;
    }
    const since = t - r.at;
    const base = turntable ? TURNTABLE_H * grow : 0;
    let y = base + Math.abs(Math.sin(t * 2.2)) * 0.012 * k;
    let spin = 0;
    let tiltX = 0;
    let tiltZ = 0;
    switch (mood) {
      case "thinking":
        tiltZ = 0.04;
        break;
      case "happy":
        y = base + Math.abs(Math.sin(t * 7)) * 0.14 * k;
        tiltX = -Math.abs(Math.sin(t * 7)) * 0.06 * k;
        break;
      case "sad":
        y = base - 0.02;
        tiltX = 0.06;
        break;
      case "celebrating":
        y = base + Math.abs(Math.sin(t * 6)) * 0.24 * k;
        spin = since < 1.3 ? THREE.MathUtils.smootherstep(since, 0, 1.3) * Math.PI * 2 * (reducedMotion ? 0 : 1) : 0;
        break;
      case "wearing_rewards":
        spin = Math.sin(t * 0.8) * 0.25 * k;
        break;
    }
    const g = root.current;
    if (g) {
      g.position.y = damp(g.position.y, y, 10);
      g.rotation.y = mood === "celebrating" && spin ? -0.42 + spin : damp(g.rotation.y, -0.42 + spin + state.pointer.x * 0.3 * k, 4);
    }
    // Detal o‘rnashganda mashina silkinadi (prujinali tebranish)
    const sh = shake.current;
    sh.v = Math.max(0, sh.v - d * 2.2);
    const jolt = sh.v * sh.v;
    if (chassis.current) {
      chassis.current.rotation.x = damp(chassis.current.rotation.x, tiltX, 8) + Math.sin(t * 31) * jolt * 0.035;
      chassis.current.rotation.z = damp(chassis.current.rotation.z, tiltZ, 6) + Math.sin(t * 43) * jolt * 0.03;
      chassis.current.position.y = -jolt * 0.05;
    }
  });

  return (
    <group ref={root}>
      <group ref={chassis} scale={grow}>
        <primitive ref={body} object={mesh} />
        <ImpactCtx.Provider value={impact}>
          <MaterialsProvider>
            <CarUpgrades has={has} probe={probe} drive={drive} />
          </MaterialsProvider>
        </ImpactCtx.Provider>
      </group>
    </group>
  );
}
