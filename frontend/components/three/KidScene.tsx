"use client";

import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import type { Gender } from "@/lib/api";
import { StageReady } from "./StageReady";

// Jins tanlash kartalaridagi 3D bolalar. Hammasi kod bilan "haykal qilib" yasaladi: silliq shar nuqtalari kerakli shaklga
// suriladi, shuning uchun soch chizig‘i, yonoq va burun alohida bo‘laklar emas, yaxlit yumshoq yuza bo‘lib chiqadi.

/** Sichqoncha kartaning qayerida (-1..1). Har harakatda qayta render bo‘lmasligi uchun ref orqali uzatiladi. */
export type KidLook = { x: number; y: number; hover: boolean };

type V3 = [number, number, number];
const { smoothstep, lerp, damp } = THREE.MathUtils;

const SKIN = "#ffdcc0";
const SKIN_SHADE = "#f7c09c";
const BLUSH = "#ff8f97";
const HAIR = { boy: "#4a2f20", girl: "#7b3d1f" };
const CAP = "#2f7be8";
const CAP_DARK = "#1f5cbd";
const PINK = "#f4569a";
const GOLD = "#ffcc33";
const SHIRT = { boy: "#ffc145", girl: "#b79bff" };

/* ---------- Haykal ---------- */

/** Choksiz birlik shar. Nuqtalarni birlashtirish — eng sekin qadam, shuning uchun har bir zichlik bir marta hisoblanadi. */
const spheres = new Map<number, THREE.BufferGeometry>();
function unitSphere(detail: number) {
  let g = spheres.get(detail);
  if (!g) {
    const raw = new THREE.IcosahedronGeometry(1, detail);
    raw.deleteAttribute("normal");
    raw.deleteAttribute("uv");
    g = mergeVertices(raw, 1e-4); // umumiy nuqtalar — choksiz, silliq normallar
    raw.dispose();
    spheres.set(detail, g);
  }
  return g.clone();
}

/** Birlik shar yo‘nalishlarini `shape` ga ko‘ra suradi; `paint` berilsa, har bir nuqtaga rang yozadi. */
function sculpt(detail: number, shape: (d: THREE.Vector3, out: THREE.Vector3) => void, paint?: (d: THREE.Vector3, out: THREE.Color) => void) {
  const g = unitSphere(detail);
  const pos = g.getAttribute("position");
  const colors = paint ? new Float32Array(pos.count * 3) : null;
  const d = new THREE.Vector3();
  const p = new THREE.Vector3();
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    d.fromBufferAttribute(pos, i).normalize();
    shape(d, p);
    pos.setXYZ(i, p.x, p.y, p.z);
    if (paint && colors) {
      paint(d, c);
      c.toArray(colors, i * 3);
    }
  }
  g.computeVertexNormals();
  if (colors) g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return g;
}

/** Yuzning old tomonidagi yo‘nalish: x — o‘ng/chap, y — tepa/past. */
const face = (x: number, y: number) => new THREE.Vector3(x, y, Math.sqrt(Math.max(0, 1 - x * x - y * y)));
/** Yo‘nalish atrofidagi yumshoq do‘nglik (0..1). */
const bump = (d: THREE.Vector3, at: THREE.Vector3, width: number) => Math.exp(-(d.angleTo(at) ** 2) / (2 * width * width));

const NOSE = face(0, -0.2);
const CHEEKS = [face(-0.56, -0.3), face(0.56, -0.3)];
const cheek = (d: THREE.Vector3, width: number) => Math.max(bump(d, CHEEKS[0], width), bump(d, CHEEKS[1], width));

function headRadius(d: THREE.Vector3) {
  const base = 1 / Math.sqrt((d.x / 1.04) ** 2 + (d.y / 0.97) ** 2 + (d.z / 0.97) ** 2);
  return base + 0.045 * cheek(d, 0.3) + 0.075 * bump(d, NOSE, 0.085);
}

/** Old tomondan (0) orqaga (π) burchak. */
const around = (d: THREE.Vector3) => Math.abs(Math.atan2(d.x, d.z));

/** Soch chizig‘ining balandligi: shu balandlikdan tepasi — soch. */
function hairline(gender: Gender, d: THREE.Vector3) {
  const a = around(d);
  if (gender === "boy") {
    const front = 0.36 + 0.035 * Math.sin(Math.atan2(d.x, d.z) * 9);
    const temple = lerp(front, 0.02, smoothstep(a, 0.85, 1.15));
    const ear = lerp(temple, 0.2, smoothstep(a, 1.2, 1.4));
    return lerp(ear, -0.5, smoothstep(a, 1.8, 2.15));
  }
  // Qiz bola: yon tomonga ajratilgan kokil, ikki yonga silliq tushadi
  const part = Math.abs(Math.atan2(d.x, d.z) + 0.2);
  const bangs = 0.66 - 0.4 * smoothstep(part, 0, 0.8);
  const temple = lerp(bangs, -0.02, smoothstep(a, 0.85, 1.2));
  const ear = lerp(temple, 0.14, smoothstep(a, 1.25, 1.45));
  return lerp(ear, -0.55, smoothstep(a, 1.8, 2.15));
}

const CAP_EDGE = 0.36;
/** Kepka choklari kepka chetida tugaydi (yuzga osilib tushmaydi). */
const SEAM_FROM = 0.4;

function buildParts(gender: Gender) {
  const skin = new THREE.Color(SKIN);
  const shade = new THREE.Color(SKIN_SHADE);
  const blush = new THREE.Color(BLUSH);
  const head = sculpt(
    30,
    (d, p) => p.copy(d).multiplyScalar(headRadius(d)),
    (d, c) => {
      // Yonoq qizilligi va soch/kepka ostidagi yumshoq soya to‘g‘ridan-to‘g‘ri yuzaga bo‘yaladi
      const line = gender === "boy" ? Math.min(hairline("boy", d), CAP_EDGE) : hairline("girl", d);
      c.copy(skin).lerp(shade, 0.75 * smoothstep(d.y, line - 0.2, line));
      c.lerp(shade, 0.55 * smoothstep(-d.y, 0.62, 0.95));
      c.lerp(blush, 0.6 * cheek(d, 0.17));
    },
  );

  const hair = sculpt(40, (d, p) => {
    const on = smoothstep(d.y - hairline(gender, d), -0.05, 0.07);
    const a = Math.atan2(d.x, d.z);
    const flow = gender === "boy" ? a * 20 : Math.abs(a + 0.2) * 19 + d.y * 5;
    // Tepada (qutbda) tolalar bir nuqtaga yig‘ilmasligi uchun so‘nadi
    const strands = 0.012 * Math.sin(flow) * smoothstep(Math.hypot(d.x, d.z), 0.25, 0.7);
    p.copy(d).multiplyScalar(headRadius(d) * lerp(0.92, 1.09, on) + strands * on);
  });

  const torso = sculpt(18, (d, p) => {
    // Yelkalari yumaloq, pastga sal kengayadigan ko‘ylak
    const w = 0.8 + 0.16 * smoothstep(-d.y, -0.6, 0.8);
    p.set(Math.sign(d.x) * Math.abs(d.x) ** 0.86 * w, d.y * 0.95, d.z * 0.62);
  });

  const cap =
    gender === "boy"
      ? sculpt(30, (d, p) => {
          const on = smoothstep(d.y - CAP_EDGE, -0.05, 0.03);
          p.copy(d).multiplyScalar(lerp(0.9, 1.19, on));
        })
      : null;

  const brim =
    gender === "boy"
      ? sculpt(16, (d, p) => {
          p.set(d.x * 0.74, d.y * 0.05, d.z * 0.66);
          p.y -= 0.24 * p.x * p.x + 0.1 * Math.max(0, p.z) ** 2; // chetlari pastga egilgan soyabon
        })
      : null;

  const tail =
    gender === "girl"
      ? sculpt(18, (d, p) => {
          const down = (1 - d.y) / 2; // 0 — tepa, 1 — uchi
          const w = 0.35 * (1 - 0.45 * smoothstep(down, 0.55, 1)) * (0.75 + 0.25 * smoothstep(down, 0, 0.35));
          const strands = 1 + 0.035 * Math.sin(Math.atan2(d.x, d.z) * 9 + down * 3) * (1 - Math.abs(d.y));
          p.set(d.x * w * strands + 0.16 * down * down, -down * 1.02, d.z * w * strands);
        })
      : null;

  const lobe =
    gender === "girl"
      ? sculpt(14, (d, p) => {
          const u = (d.x + 1) / 2;
          p.set(u * 0.46, d.y * (0.07 + 0.2 * u ** 0.8), d.z * (0.06 + 0.07 * u) - 0.02 * u);
        })
      : null;

  return { head, hair, torso, cap, brim, tail, lobe };
}

function starGeometry(size: number) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? size * 0.52 : size;
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 6 });
}

function smileGeometry() {
  const pts = Array.from({ length: 13 }, (_, i) => {
    const k = i / 6 - 1;
    const d = face(k * 0.19, -0.47 + 0.085 * k * k);
    return d.multiplyScalar(headRadius(d) + 0.004);
  });
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.02, 10);
}

function openMouthGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-0.18, 0);
  s.quadraticCurveTo(0, -0.045, 0.18, 0);
  s.bezierCurveTo(0.19, -0.25, -0.19, -0.25, -0.18, 0);
  return new THREE.ExtrudeGeometry(s, { depth: 0.01, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.012, bevelSegments: 5, curveSegments: 24 });
}

/* ---------- Mayda bo‘laklar ---------- */

const Soft = ({ color, roughness = 0.55 }: { color: string; roughness?: number }) => <meshStandardMaterial color={color} roughness={roughness} metalness={0} />;

function Ball({ at = [0, 0, 0], size, color, roughness }: { at?: V3; size: number | V3; color: string; roughness?: number }) {
  return (
    <mesh position={at} scale={size}>
      <sphereGeometry args={[1, 32, 24]} />
      <Soft color={color} roughness={roughness} />
    </mesh>
  );
}

function Pill({ at, turn = 0, r, length, color, roughness }: { at: V3; turn?: number; r: number; length: number; color: string; roughness?: number }) {
  return (
    <mesh position={at} rotation={[0, 0, turn]}>
      <capsuleGeometry args={[r, length, 8, 20]} />
      <Soft color={color} roughness={roughness} />
    </mesh>
  );
}

const FRONT = new THREE.Vector3(0, 0, 1);

/** Bolani yuz yuzasiga "yopishtiradi": yuzaning egriligiga moslab buradi. */
function OnFace({ x, y, lift = 0, follow = 0.7, children }: { x: number; y: number; lift?: number; follow?: number; children: ReactNode }) {
  const { position, quaternion } = useMemo(() => {
    const d = face(x, y);
    const tilt = FRONT.clone().lerp(d, follow).normalize();
    return { position: d.clone().multiplyScalar(headRadius(d) + lift), quaternion: new THREE.Quaternion().setFromUnitVectors(FRONT, tilt) };
  }, [x, y, lift, follow]);
  return (
    <group position={position} quaternion={quaternion}>
      {children}
    </group>
  );
}

/** Tushirilgan qo‘lning burchagi. */
const REST_ARM = 0.27;
const EYE_X = 0.35;
const EYE_Y = -0.05;

function Eye({ side, girl }: { side: -1 | 1; girl: boolean }) {
  return (
    <>
      <mesh scale={[0.112, 0.15, 0.05]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color="#2b1d1a" roughness={0.12} />
      </mesh>
      <mesh position={[0.034, 0.058, 0.043]} scale={[0.036, 0.042, 0.014]}>
        <sphereGeometry args={[1, 20, 16]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <mesh position={[-0.032, -0.06, 0.042]} scale={[0.018, 0.02, 0.01]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      {girl && (
        <group scale={[side, 1, 1]}>
          {([[0.085, 0.13, -0.55], [0.125, 0.085, -0.95]] as const).map(([x, y, turn]) => (
            <Pill key={turn} at={[x, y, 0.012]} turn={turn} r={0.012} length={0.06} color="#2b1d1a" roughness={0.4} />
          ))}
        </group>
      )}
    </>
  );
}

/* ---------- Bola ---------- */

type KidProps = { gender: Gender; selected: boolean; look: RefObject<KidLook>; reducedMotion: boolean };

function Kid({ gender, selected, look, reducedMotion }: KidProps) {
  const girl = gender === "girl";
  const hairColor = HAIR[gender];
  const shirt = SHIRT[gender];

  const parts = useMemo(() => buildParts(gender), [gender]);
  const small = useMemo(() => ({ star: starGeometry(0.13), smile: smileGeometry(), mouth: openMouthGeometry() }), []);
  useEffect(() => () => Object.values(parts).forEach((g) => g?.dispose()), [parts]);
  useEffect(() => () => Object.values(small).forEach((g) => g.dispose()), [small]);

  // "Kamroq harakat"da kadrlar faqat so‘ralganda chiziladi — tanlov o‘zgarsa, yangi kadr so‘raymiz
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => invalidate(), [invalidate, selected]);

  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<(THREE.Group | null)[]>([]);
  const brows = useRef<THREE.Group>(null);
  const smile = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Group>(null);
  const arm = useRef<THREE.Group>(null);
  const forearm = useRef<THREE.Group>(null);
  const tails = useRef<(THREE.Group | null)[]>([]);
  const anim = useRef({ joy: 0, arm: 0, open: 1, blinkAt: girl ? 1.6 : 2.4, chosenAt: -100, was: false });

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const s = anim.current;
    if (!root.current || !head.current) return;

    if (selected && !s.was) s.chosenAt = t;
    s.was = selected;
    const since = selected ? t - s.chosenAt : 100;

    // "Kamroq harakat" sozlamasida holat darrov almashadi, tebranish bo‘lmaydi
    const live = reducedMotion ? 0 : 1;
    const dt = reducedMotion ? 10 : Math.min(delta, 1 / 20);
    const phase = girl ? 1.3 : 0;
    const aim = look.current;

    const hover = aim.hover && live ? 1 : 0;
    s.joy = damp(s.joy, selected ? 1 : 0, 9, dt);

    // Bosh: tinch tebranadi, sichqoncha ustida bo‘lsa — unga qaraydi
    const h = head.current.rotation;
    h.y = damp(h.y, hover ? aim.x * 0.42 : Math.sin(t * 0.5 + phase) * 0.16 * live, 6, dt);
    h.x = damp(h.x, hover ? aim.y * 0.2 : Math.sin(t * 0.7 + phase) * 0.03 * live, 6, dt);
    h.z = damp(h.z, (selected ? (girl ? -0.09 : 0.09) : 0) + Math.sin(t * 0.9 + phase) * 0.03 * live, 5, dt);

    // Tanlanganda bir marta quvnoq sakraydi, keyin sekin nafas oladi
    const hop = live && since < 0.7 ? Math.sin((since / 0.7) * Math.PI) * 0.13 : 0;
    root.current.position.y = hop + Math.sin(t * 1.7 + phase) * 0.014 * live;
    const squash = 1 + Math.sin(t * 1.7 + phase) * 0.006 * live + (live && since < 0.9 ? Math.sin(since * 14) * 0.025 * (1 - since / 0.9) : 0);
    root.current.scale.set(2 - squash, squash, 2 - squash);

    // Ko‘z qisish
    if (t > s.blinkAt + 0.15) s.blinkAt = t + 2.2 + Math.random() * 2.8;
    const blinking = live && t > s.blinkAt ? 0.08 : 1;
    s.open = damp(s.open, blinking, 38, dt);
    for (const e of eyes.current) e?.scale.set(1, s.open, 1);
    if (brows.current) brows.current.position.y = s.joy * 0.035 + hover * 0.015;

    // Yopiq tabassum → ochiq kulgi
    if (smile.current) smile.current.visible = s.joy < 0.4;
    if (mouth.current) {
      mouth.current.visible = s.joy >= 0.4;
      mouth.current.scale.set(0.75 + 0.25 * s.joy, s.joy, 1);
    }

    // Salom berish: qo‘l ko‘tariladi, silkinadi va tushadi
    s.arm = damp(s.arm, live && since < 2.8 ? 1 : 0, 7, dt);
    if (arm.current) arm.current.rotation.z = lerp(REST_ARM, 2.5, s.arm);
    if (arm.current) arm.current.rotation.x = -0.35 * s.arm;
    if (forearm.current) forearm.current.rotation.z = s.arm * (0.1 + Math.sin(t * 11) * 0.32);

    // Soch dumchalari boshdan sal kechikib tebranadi
    tails.current.forEach((g, i) => {
      if (g) g.rotation.z = 0.32 + Math.sin(t * 1.7 + i) * 0.045 * live + hop * 1.6 + s.arm * Math.sin(t * 6 + i) * 0.05;
    });
  });

  return (
    <group ref={root}>
      {/* Tana */}
      <mesh geometry={parts.torso} position={[0, -1.8, -0.06]}>
        <Soft color={shirt} roughness={0.72} />
      </mesh>
      <mesh position={[0, -0.86, -0.04]}>
        <cylinderGeometry args={[0.3, 0.34, 0.4, 32]} />
        <Soft color={SKIN_SHADE} />
      </mesh>
      <mesh position={[0, -0.98, -0.02]} rotation={[Math.PI / 2 - 0.16, 0, 0]}>
        <torusGeometry args={[0.38, 0.08, 20, 48]} />
        <Soft color={girl ? "#ffffff" : CAP} roughness={0.7} />
      </mesh>
      <Pill at={[-0.77, -1.76, 0.02]} turn={-0.27} r={0.18} length={0.62} color={shirt} roughness={0.72} />
      <group ref={arm} position={[0.67, -1.4, 0.04]} rotation={[0, 0, REST_ARM]}>
        <Pill at={[0, -0.18, 0]} r={0.18} length={0.36} color={shirt} roughness={0.72} />
        <group ref={forearm} position={[0, -0.38, 0]}>
          <Pill at={[0, -0.17, 0]} r={0.105} length={0.3} color={SKIN} />
          <Ball at={[0, -0.46, 0]} size={[0.155, 0.17, 0.11]} color={SKIN} />
          <Pill at={[-0.14, -0.41, 0.02]} turn={-0.75} r={0.05} length={0.08} color={SKIN} />
        </group>
      </group>

      {/* Bosh (bo‘yindan buriladi) */}
      <group position={[0, -0.6, 0]}>
        <group ref={head}>
          <group position={[0, 0.66, 0]}>
            <mesh geometry={parts.head}>
              <meshStandardMaterial vertexColors roughness={0.52} />
            </mesh>
            <mesh geometry={parts.hair}>
              <Soft color={hairColor} roughness={0.46} />
            </mesh>

            {([-1, 1] as const).map((side) => (
              <group key={side} position={[side * 1.04, -0.08, -0.02]} rotation={[0, side * 0.35, side * -0.12]}>
                <Ball size={[0.13, 0.2, 0.12]} color={SKIN} />
                <Ball at={[side * 0.035, 0, 0.055]} size={[0.07, 0.12, 0.07]} color={SKIN_SHADE} />
              </group>
            ))}

            {([-1, 1] as const).map((side, i) => (
              <OnFace key={side} x={side * EYE_X} y={EYE_Y}>
                <group
                  ref={(g) => {
                    eyes.current[i] = g;
                  }}
                >
                  <Eye side={side} girl={girl} />
                </group>
              </OnFace>
            ))}
            <group ref={brows}>
              {([-1, 1] as const).map((side) => (
                <OnFace key={side} x={side * 0.36} y={0.2} lift={0.004}>
                  <Pill at={[0, 0, 0]} turn={Math.PI / 2 - side * 0.16} r={girl ? 0.018 : 0.026} length={0.13} color={hairColor} />
                </OnFace>
              ))}
            </group>

            <group ref={smile}>
              <mesh geometry={small.smile}>
                <Soft color="#a14a3c" roughness={0.5} />
              </mesh>
            </group>
            <OnFace x={0} y={-0.4} lift={-0.012} follow={0.8}>
              <group ref={mouth} visible={false}>
                <mesh geometry={small.mouth}>
                  <Soft color="#8c2f35" roughness={0.6} />
                </mesh>
                <Ball at={[0, -0.135, 0.018]} size={[0.085, 0.04, 0.014]} color="#ff8791" roughness={0.45} />
                <Pill at={[0, -0.034, 0.018]} turn={Math.PI / 2} r={0.018} length={0.19} color="#ffffff" roughness={0.3} />
              </group>
            </OnFace>

            {parts.cap && parts.brim && (
              <group rotation={[-0.1, 0.3, 0.04]}>
                <mesh geometry={parts.cap}>
                  <Soft color={CAP} roughness={0.62} />
                </mesh>
                {[0, 1, 2].map((i) => (
                  <mesh key={i} rotation={[0, (i * Math.PI) / 3 + Math.PI / 6, SEAM_FROM]} scale={1.004}>
                    <torusGeometry args={[1.19, 0.01, 8, 72, Math.PI - 2 * SEAM_FROM]} />
                    <Soft color={CAP_DARK} roughness={0.7} />
                  </mesh>
                ))}
                <mesh position={[0, CAP_EDGE * 1.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[1.095, 0.05, 20, 96]} />
                  <Soft color={CAP_DARK} roughness={0.62} />
                </mesh>
                <mesh geometry={parts.brim} position={[0, CAP_EDGE * 1.16 + 0.03, 0.98]} rotation={[0.02, 0, 0]}>
                  <Soft color={CAP_DARK} roughness={0.55} />
                </mesh>
                <Ball at={[0, 1.215, 0]} size={[0.1, 0.055, 0.1]} color={GOLD} roughness={0.35} />
                <mesh geometry={small.star} position={[0, 0.82, 0.845]} rotation={[-0.76, 0, 0]}>
                  <Soft color={GOLD} roughness={0.32} />
                </mesh>
              </group>
            )}

            {parts.tail && parts.lobe && (
              <>
                {([-1, 1] as const).map((side, i) => (
                  <group key={side} position={[side * 0.98, 0.42, -0.16]} scale={[side, 1, 1]}>
                    <mesh rotation={[0, Math.PI / 2, 0.5]} position={[0.07, 0.02, 0]}>
                      <torusGeometry args={[0.12, 0.065, 20, 40]} />
                      <Soft color={PINK} roughness={0.4} />
                    </mesh>
                    <group
                      ref={(g) => {
                        tails.current[i] = g;
                      }}
                      position={[0.14, 0.14, 0]}
                    >
                      <mesh geometry={parts.tail!}>
                        {/* scale.x = -1 bo‘lgan tomonda yuzalar teskari qaraydi */}
                        <meshStandardMaterial color={hairColor} roughness={0.46} />
                      </mesh>
                    </group>
                  </group>
                ))}
                <group position={[0.42, 0.95, 0.42]} rotation={[-0.42, 0.25, -0.42]} scale={0.92}>
                  {([-1, 1] as const).map((side) => (
                    <mesh key={side} geometry={parts.lobe!} rotation={[0, side < 0 ? Math.PI : 0, side * 0.16]}>
                      <Soft color={PINK} roughness={0.42} />
                    </mesh>
                  ))}
                  <Ball at={[0, 0, 0.03]} size={[0.095, 0.11, 0.09]} color="#ff86b8" roughness={0.38} />
                </group>
              </>
            )}
          </group>
        </group>
      </group>
    </group>
  );
}

export default function KidScene({ onReady, ...kid }: KidProps & { onReady: () => void }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={kid.reducedMotion ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power", toneMapping: THREE.NeutralToneMapping }}
      camera={{ position: [0, 0.05, 8], fov: 25 }}
      onCreated={({ camera }) => camera.lookAt(0, -0.2, 0)}
    >
      <hemisphereLight args={["#ffffff", "#ffe6d6", 1.9]} />
      <directionalLight position={[-2.5, 4, 6]} intensity={1.75} color="#fff8f0" />
      <directionalLight position={[4, 1.5, -3]} intensity={0.8} color={kid.gender === "girl" ? "#ffd0e6" : "#cfe4ff"} />
      <StageReady
        env={`kid-${kid.gender}`}
        intensity={0.6}
        onReady={onReady}
        lamps={
          <>
            <Lightformer form="rect" intensity={2.4} position={[-2, 5, 4]} scale={[7, 4, 1]} />
            <Lightformer form="rect" intensity={1.2} position={[5, 1, 2]} scale={[3, 6, 1]} color="#fff0e0" />
            <Lightformer form="rect" intensity={1} position={[-5, 0, -2]} scale={[3, 6, 1]} color={kid.gender === "girl" ? "#ffdcec" : "#d6e8ff"} />
          </>
        }
      >
        <Kid {...kid} />
      </StageReady>
    </Canvas>
  );
}
