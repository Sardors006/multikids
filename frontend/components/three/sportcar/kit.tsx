"use client";

import { createContext, useContext, useEffect, useMemo, useRef, type DependencyList, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type V3 = [number, number, number];

// ---------------- Geometriya va materiallarni tozalash ----------------

/** useMemo + unmount/o‘zgarishda dispose (geometriya, material, tekstura). */
export function useDisposable<T extends { dispose: () => void }>(factory: () => T, deps: DependencyList): T {
  // Bog‘liqliklar chaqiruvchidan keladi (useMemo kabi) — shuning uchun lint qoidasi bu yerda o‘chirilgan
  // eslint-disable-next-line
  const value = useMemo(factory, deps);
  useEffect(() => () => value.dispose(), [value]);
  return value;
}

// ---------------- Umumiy materiallar ----------------

function carbonTexture() {
  // Karbon tola to‘qimasi (2×2 twill) — kichik kanvasda chiziladi, tashqi fayl kerak emas.
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const cell = 16;
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < 4; x++) {
      const horizontal = (x + y) % 2 === 0;
      const grad = horizontal ? g.createLinearGradient(x * cell, 0, x * cell + cell, 0) : g.createLinearGradient(0, y * cell, 0, y * cell + cell);
      grad.addColorStop(0, "#15171b");
      grad.addColorStop(0.5, "#3a3f47");
      grad.addColorStop(1, "#15171b");
      g.fillStyle = grad;
      g.fillRect(x * cell, y * cell, cell, cell);
    }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(70, 70);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export type GarageMaterials = ReturnType<typeof createMaterials>;

function createMaterials() {
  const carbonMap = carbonTexture();
  const m = {
    carbon: new THREE.MeshPhysicalMaterial({ color: "#ffffff", map: carbonMap, roughness: 0.42, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.06 }),
    chrome: new THREE.MeshPhysicalMaterial({ color: "#e6eaf0", roughness: 0.12, metalness: 1, clearcoat: 0.6 }),
    gunmetal: new THREE.MeshPhysicalMaterial({ color: "#5b636e", roughness: 0.24, metalness: 1, clearcoat: 0.8, clearcoatRoughness: 0.1 }),
    darkChrome: new THREE.MeshPhysicalMaterial({ color: "#20242b", roughness: 0.18, metalness: 1, clearcoat: 1, clearcoatRoughness: 0.05 }),
    satinBlack: new THREE.MeshPhysicalMaterial({ color: "#0e1013", roughness: 0.55, metalness: 0.2 }),
    rimBarrel: new THREE.MeshPhysicalMaterial({ color: "#1b1f25", roughness: 0.35, metalness: 0.9 }),
    brakeDisc: new THREE.MeshPhysicalMaterial({ color: "#7c848f", roughness: 0.38, metalness: 1 }),
    caliper: new THREE.MeshPhysicalMaterial({ color: "#d1122b", roughness: 0.22, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }),
    lens: new THREE.MeshPhysicalMaterial({ color: "#dfeaf6", roughness: 0.04, metalness: 0.1, clearcoat: 1, transparent: true, opacity: 0.45 }),
    smoked: new THREE.MeshPhysicalMaterial({ color: "#1a0508", roughness: 0.08, metalness: 0.2, clearcoat: 1 }),
    titanium: new THREE.MeshPhysicalMaterial({ color: "#c9d0da", roughness: 0.22, metalness: 1, iridescence: 1, iridescenceIOR: 1.8, iridescenceThicknessRange: [160, 420] }),
    // Nurli qismlar: rang × intensivlik > 1 — faqat shular Bloom bilan yonadi
    ledWhite: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#d6ecff", emissiveIntensity: 3.5, toneMapped: false }),
    ledRed: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#ff1e38", emissiveIntensity: 3.5, toneMapped: false }),
    neon: new THREE.MeshStandardMaterial({ color: "#000000", emissive: "#22d3ee", emissiveIntensity: 4, toneMapped: false }),
    flash: new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
  };
  return {
    ...m,
    dispose() {
      carbonMap.dispose();
      Object.values(m).forEach((mat) => mat.dispose());
    },
  };
}

const MaterialsCtx = createContext<GarageMaterials | null>(null);

export function MaterialsProvider({ children }: { children: ReactNode }) {
  const mats = useDisposable(createMaterials, []);
  return <MaterialsCtx.Provider value={mats}>{children}</MaterialsCtx.Provider>;
}
export function useMats() {
  const m = useContext(MaterialsCtx);
  if (!m) throw new Error("MaterialsProvider topilmadi");
  return m;
}

// ---------------- Yuzaga nur otish (raycast) ----------------

export type Hit = { p: THREE.Vector3; n: THREE.Vector3 };
export type Probe = { hit: (origin: V3, dir: V3) => Hit | null };

/**
 * Mashina yuzasini o‘lchash: detallar havoda osilib qolmasligi va kuzov ichiga kirib ketmasligi uchun
 * har bir detal joyi nur bilan topiladi. Koordinatalar "kanonik" — burun doim +Z tomonda (frontZ = -1 bo‘lsa aylantiriladi).
 */
export function createProbe(geometry: THREE.BufferGeometry, frontZ: 1 | -1): Probe {
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  mesh.updateMatrixWorld(true);
  const rc = new THREE.Raycaster();
  const flip = (v: V3): V3 => (frontZ === 1 ? v : [-v[0], v[1], -v[2]]);
  const cache = new Map<string, Hit | null>();
  return {
    hit(origin, dir) {
      const key = `${origin.join(",")}|${dir.join(",")}`;
      if (cache.has(key)) return cache.get(key)!;
      const o = flip(origin);
      const d = flip(dir);
      rc.set(new THREE.Vector3(...o), new THREE.Vector3(...d).normalize());
      const h = rc.intersectObject(mesh, false)[0];
      let res: Hit | null = null;
      if (h?.face) {
        const n = h.face.normal.clone();
        if (n.dot(new THREE.Vector3(...d)) > 0) n.negate();
        const p = h.point.clone();
        if (frontZ === -1) {
          p.set(-p.x, p.y, -p.z);
          n.set(-n.x, n.y, -n.z);
        }
        res = { p, n: n.normalize() };
      }
      cache.set(key, res);
      return res;
    },
  };
}

/** Normalga qarab burish: lokal o‘q (odatda +Z yoki +Y) yuza normaliga to‘g‘ri keladi. */
export function alignTo(n: THREE.Vector3, axis: V3 = [0, 0, 1]) {
  return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...axis), n.clone().normalize());
}

// ---------------- O‘rnatish animatsiyasi ----------------

/** Detal o‘rnatilganda mashinani silkitish (SportCar.tsx beradi). */
export const ImpactCtx = createContext<{ kick: (strength: number) => void }>({ kick: () => {} });

export type InstallKind = "fly" | "pop" | "power" | "rise";

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
// LED/neon yoqilganda miltillash: [boshlanish, tugash] oraliqlarida ko‘rinadi
const FLICKER: [number, number][] = [
  [0.0, 0.06],
  [0.16, 0.22],
  [0.3, 0.33],
  [0.42, 0.55],
  [0.62, 10],
];
const SPARKS = 26;

type InstallProps = {
  on: boolean;
  position?: V3 | THREE.Vector3;
  quaternion?: THREE.Quaternion;
  /** fly — havodan uchib keladi; pop — prujinali kattalashadi; power — miltillab yonadi; rise — yerdan ko‘tariladi */
  kind?: InstallKind;
  /** fly: qayerdan uchib keladi (ota-guruh koordinatalarida, nishonga nisbatan) */
  from?: V3;
  /** Uchishda aylanish o‘qi (radian, umumiy burilish) */
  tumble?: V3;
  /** Kechikish (s) — masalan, 4 g‘ildirak ketma-ket */
  delay?: number;
  duration?: number;
  /** Yechilganda avval joyida aylanib bo‘shaydi (g‘ildirak boltlari) */
  unbolt?: boolean;
  /** Yechilib tushganda yer sathi (nishonga nisbatan y) — sakrab dumalaydi */
  floorY?: number;
  sparks?: boolean;
  flash?: boolean;
  /** Urilish kuchi (mashina silkinishi) */
  impact?: number;
  sparkColor?: string;
  children: ReactNode;
};

/**
 * Tuning detalining "jonli" o‘rnatilishi: uchib keladi → joyiga urilib o‘rnashadi (siqilish, uchqunlar, chaqnash,
 * mashina silkinadi). Yechilganda uziladi va og‘irlik bilan yerga qulab, sakrab, yo‘qoladi.
 * Sahifa ochilganda detal darhol joyida turadi — animatsiya faqat keyingi o‘zgarishlarda.
 */
export function Appear({ on, position, quaternion, kind = "pop", from = [0, 0.4, 0], tumble = [0, 0, 0], delay = 0, duration = 0.85, unbolt = false, floorY = -Infinity, sparks = true, flash = true, impact = 0.5, sparkColor = "#ffcf6b", children }: InstallProps) {
  const mats = useMats();
  const { kick } = useContext(ImpactCtx);
  const motion = useRef<THREE.Group>(null);
  const flashMesh = useRef<THREE.Mesh>(null);
  const sparkPts = useRef<THREE.Points>(null);
  const st = useRef({ phase: on ? "on" : "off", t: 0, sq: 0, f: 0, sparkT: -1, vel: new THREE.Vector3(), pos: new THREE.Vector3(), rot: new THREE.Euler(), spinV: 0 });
  const flashMat = useMemo(() => mats.flash.clone(), [mats]);
  const sparkGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3));
    return g;
  }, []);
  const sparkVelRef = useRef(new Float32Array(SPARKS * 3));
  const sparkMat = useMemo(
    () => new THREE.PointsMaterial({ color: new THREE.Color(sparkColor).multiplyScalar(2.2), size: 0.11, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
    [sparkColor],
  );
  useEffect(
    () => () => {
      flashMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
    },
    [flashMat, sparkGeo, sparkMat],
  );

  const fromV = useMemo(() => new THREE.Vector3(...from), [from]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 1 / 30);
    const s = st.current;
    const g = motion.current;
    if (!g) return;

    // Holat almashishi
    if (on && (s.phase === "off" || s.phase === "out")) {
      s.phase = "in";
      s.t = -delay;
    } else if (!on && (s.phase === "on" || s.phase === "in")) {
      s.phase = "out";
      s.t = 0;
      s.pos.set(0, 0, 0);
      s.rot.set(0, 0, 0);
      // Uzilib, tashqariga va yuqoriga otiladi
      const dir = fromV.lengthSq() > 0 ? fromV.clone().normalize() : new THREE.Vector3(0, 1, 0);
      s.vel.copy(dir).multiplyScalar(0.55).add(new THREE.Vector3(0, 0.55, 0));
      s.spinV = 7 + Math.random() * 4;
    }
    s.t += d;

    let visible = true;
    let scale = 1;
    g.position.set(0, 0, 0);
    g.rotation.set(0, 0, 0);

    if (s.phase === "off") visible = false;
    else if (s.phase === "in") {
      if (s.t < 0) visible = false;
      else {
        const e = Math.min(1, s.t / duration);
        if (kind === "fly") {
          const k = easeInOut(e);
          g.position.copy(fromV).multiplyScalar(1 - k);
          g.position.y += Math.sin(Math.PI * e) * 0.06;
          const r = Math.pow(1 - e, 2);
          g.rotation.set(tumble[0] * r, tumble[1] * r, tumble[2] * r);
          scale = Math.min(1, e / 0.12);
        } else if (kind === "pop") {
          const x = Math.min(1, s.t / 0.5);
          scale = x < 1 ? easeOutCubic(x) * (1 + Math.sin(x * Math.PI) * 0.25) : 1;
        } else if (kind === "power") {
          visible = FLICKER.some(([a, b]) => s.t >= a && s.t < b);
        } else if (kind === "rise") {
          const k = easeOutCubic(e);
          g.position.y = -(1 - k) * 0.06;
          scale = Math.max(0.02, k);
        }
        if (e >= 1 || (kind === "power" && s.t >= 0.62)) {
          s.phase = "on";
          // Urilish: siqilish, uchqunlar, chaqnash, mashina silkinadi
          if (kind !== "power") s.sq = 1;
          if (flash) s.f = 1;
          if (sparks) s.sparkT = 0;
          if (impact > 0) kick(impact);
          const sparkVel = sparkVelRef.current;
          const pos = sparkPts.current?.geometry.getAttribute("position") as THREE.BufferAttribute | undefined;
          for (let i = 0; i < SPARKS && pos; i++) {
            pos.setXYZ(i, 0, 0, 0);
            const a = Math.random() * Math.PI * 2;
            const up = 0.2 + Math.random() * 0.8;
            const sp = 0.25 + Math.random() * 0.45;
            sparkVel[i * 3] = Math.cos(a) * sp;
            sparkVel[i * 3 + 1] = up * sp;
            sparkVel[i * 3 + 2] = Math.sin(a) * sp;
          }
          if (pos) pos.needsUpdate = true;
        }
      }
    } else if (s.phase === "out") {
      if (kind === "power") {
        visible = !FLICKER.slice(0, 3).some(([a, b]) => s.t * 1.6 >= a && s.t * 1.6 < b) && s.t < 0.4;
        if (s.t >= 0.4) s.phase = "off";
      } else {
        const bolt = unbolt ? 0.35 : 0;
        if (s.t < bolt) {
          // Boltlar bo‘shamoqda: joyida tez aylanadi, ozgina tashqariga suriladi
          g.rotation.z = s.t * s.t * 60;
          g.position.copy(fromV).normalize().multiplyScalar((s.t / bolt) * 0.012);
        } else {
          s.vel.y -= 1.6 * d;
          s.pos.addScaledVector(s.vel, d);
          if (s.pos.y < floorY && s.vel.y < 0) {
            s.pos.y = floorY;
            s.vel.y = -s.vel.y * 0.45;
            s.vel.x *= 0.8;
            s.vel.z *= 0.8;
          }
          s.rot.x += s.spinV * d * (unbolt ? 0.2 : 1);
          s.rot.z += s.spinV * d * (unbolt ? 1 : 0.6);
          g.position.copy(s.pos);
          g.rotation.copy(s.rot);
          const left = 1.25 - s.t;
          scale = Math.min(1, Math.max(0, left / 0.35));
          if (left <= 0) s.phase = "off";
        }
      }
    }

    // Urilgandan keyingi siqilish-cho‘zilish
    if (s.sq > 0) {
      s.sq = Math.max(0, s.sq - d * 3.2);
      scale *= 1 + Math.sin((1 - s.sq) * Math.PI * 3) * s.sq * 0.12;
    }
    g.visible = visible && scale > 0.003;
    g.scale.setScalar(Math.max(1e-4, scale));

    const fm = flashMesh.current;
    if (fm) {
      s.f = Math.max(0, s.f - d * 1.9);
      fm.visible = s.f > 0.01;
      fm.scale.setScalar(0.012 + (1 - s.f) * 0.1);
      (fm.material as THREE.MeshBasicMaterial).opacity = s.f * s.f;
    }
    const sp = sparkPts.current;
    if (sp) {
      if (s.sparkT >= 0) {
        s.sparkT += d;
        const sparkVel = sparkVelRef.current;
        const pos = sp.geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < SPARKS; i++) {
          sparkVel[i * 3 + 1] -= 1.4 * d;
          pos.setXYZ(i, pos.getX(i) + sparkVel[i * 3] * d, pos.getY(i) + sparkVel[i * 3 + 1] * d, pos.getZ(i) + sparkVel[i * 3 + 2] * d);
        }
        pos.needsUpdate = true;
        (sp.material as THREE.PointsMaterial).opacity = Math.max(0, 1 - s.sparkT / 0.7);
        if (s.sparkT > 0.7) s.sparkT = -1;
      }
      sp.visible = s.sparkT >= 0;
    }
  });

  const pos = position instanceof THREE.Vector3 ? position.toArray() : position;
  return (
    <group position={pos}>
      <group ref={motion}>
        <group quaternion={quaternion}>{children}</group>
      </group>
      <mesh ref={flashMesh} material={flashMat} visible={false}>
        <sphereGeometry args={[1, 20, 14]} />
      </mesh>
      <points ref={sparkPts} geometry={sparkGeo} material={sparkMat} visible={false} frustumCulled={false} />
    </group>
  );
}
