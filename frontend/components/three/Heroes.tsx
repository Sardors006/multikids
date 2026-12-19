"use client";

import { createContext, useContext, useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { CHARACTER_BY_ID, rewardLook, type Character, type RewardId } from "@/lib/data";
import { RewardItem, RewardSlot, headItemHeight } from "./Rewards";
import type { MascotProps } from "./Mascot";

// O‘zimizning original qahramonlar (kod bilan yasalgan 3D). Umumiy skelet: oyoqlar, tana, qo‘llar, bosh.
// Har bir qahramonning o‘z detallari va "tirik" harakatlari bor: qanot qoqish, dum silkitish, antenna tebranishi,
// ko‘z qisish, qosh harakati, salom berish, sakrash, xafa bo‘lganda ko‘z yoshi.

const HEAD_Y = 1.62;
const SHOULDER_Y = 1.12;
const HIP_Y = 0.42;
type V3 = [number, number, number];

/** Harakat kuchi (0 — xafa/sokin, 1 — juda xursand). Ikkinchi darajali harakatlar shunga qarab tezlashadi. */
const Energy = createContext<{ current: number }>({ current: 0.5 });

function Mat({ color, ...rest }: { color: string } & Partial<THREE.MeshStandardMaterialParameters>) {
  return <meshStandardMaterial color={color} roughness={0.5} metalness={0.02} {...rest} />;
}
const Fur = ({ color, ...rest }: { color: string } & Partial<THREE.MeshStandardMaterialParameters>) => <Mat color={color} roughness={0.78} {...rest} />;
const Shiny = ({ color, ...rest }: { color: string } & Partial<THREE.MeshStandardMaterialParameters>) => <Mat color={color} roughness={0.28} metalness={0.15} {...rest} />;
const Gold = () => <Mat color="#f2b81f" roughness={0.25} metalness={0.8} emissive="#7a4b00" emissiveIntensity={0.12} />;

/** Sinusoidal tebranish (qanot, dum, antenna...). Tezligi va kuchi kayfiyatga bog‘liq. */
function Swing({ axis = "z", amp, speed, phase = 0, base = 0, children, position, rotation }: { axis?: "x" | "y" | "z"; amp: number; speed: number; phase?: number; base?: number; children: ReactNode; position?: V3; rotation?: V3 }) {
  const energy = useContext(Energy);
  const ref = useRef<THREE.Group>(null);
  useFrame((st) => {
    const g = ref.current;
    if (!g) return;
    const e = energy.current;
    g.rotation[axis] = base + Math.sin(st.clock.elapsedTime * speed * (0.55 + e) + phase) * amp * (0.35 + e);
  });
  return (
    <group position={position} rotation={rotation}>
      <group ref={ref}>{children}</group>
    </group>
  );
}

/** Yuzaga joylashadigan dog‘lar uchun sferik koordinata. */
const onSphere = (r: number, theta: number, phi: number): V3 => [r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.cos(theta)];

type Look = {
  /** Bosh kiyimlari qo‘yiladigan balandlik (bosh markazidan). */
  capY: number;
  /** Ko‘zlar markazi (bosh markazidan). */
  eyes: V3;
  eyeSize: number;
  mouth: V3;
  float: number;
  /** Tanadagi mukofot joylarini almashtirish (masalan, kitob qahramonida). */
  slots?: Partial<Record<RewardId, V3>>;
};

function lookOf(c: Character): Look {
  const R = c.headR;
  const base: Look = { capY: R * 0.72, eyes: [0, 0.06, R * 0.9], eyeSize: 1, mouth: [0, -R * 0.34, R * 0.93], float: 0 };
  switch (c.extra) {
    case "astronaut":
      return { ...base, capY: R * 1.32, eyes: [0, 0.02, R * 0.9], mouth: [0, -R * 0.4, R * 0.92] };
    case "robodino":
      return { ...base, eyes: [0, 0.13, R * 0.82], mouth: [0, -R * 0.38, R * 1.12] };
    case "bear":
      return { ...base, eyes: [0, 0.1, R * 0.86], mouth: [0, -R * 0.42, R * 1.02] };
    case "ninjacat":
    case "princessfox":
      return { ...base, eyes: [0, 0.07, R * 0.86], mouth: [0, -R * 0.4, R * 1.0] };
    case "cloud":
      return { ...base, capY: R * 0.95, eyes: [0, 0.02, R * 0.9], float: 0.16 };
    case "mushroom":
      return { ...base, capY: R * 1.52, eyes: [0, -0.02, R * 0.9], mouth: [0, -R * 0.42, R * 0.9] };
    case "pony":
      return { ...base, eyes: [0, 0.12, R * 0.84], mouth: [0, -R * 0.42, R * 1.12] };
    case "bee":
      return { ...base, capY: R * 0.72 + 0.1 };
    case "owl":
      return { ...base, eyes: [0, 0.08, R * 0.88], eyeSize: 1.3, mouth: [0, -R * 0.44, R * 0.9] };
    case "silkdragon":
      return { ...base, eyes: [0, 0.12, R * 0.84], mouth: [0, -R * 0.38, R * 1.1] };
    case "book":
      return {
        ...base,
        capY: 0.28,
        eyes: [0, 0.02, 0.19],
        mouth: [0, -0.2, 0.19],
        slots: { clothing: [0, 0.72, -0.18], badge: [-0.27, 0.5, 0.2], belt: [0, 0.36, 0], backpack: [0, 0.85, -0.1], wings: [0, 1.0, -0.12] },
      };
    case "minion":
      return { ...base, eyes: [0, 0.06, R * 0.93] };
    default:
      return base;
  }
}

export function HeroMascot({ id, mood, equipped, reaction, reducedMotion }: MascotProps) {
  const c = CHARACTER_BY_ID[id];
  const R = c.headR;
  const L = useMemo(() => lookOf(c), [c]);
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Group>(null);
  const legR = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Group>(null);
  const laugh = useRef<THREE.Group>(null);
  const lids = useRef<THREE.Group>(null);
  const pupils = useRef<THREE.Group>(null);
  const browL = useRef<THREE.Group>(null);
  const browR = useRef<THREE.Group>(null);
  const tear = useRef<THREE.Group>(null);
  const trophyHolder = useRef<THREE.Group>(null);
  const energy = useRef(0.5);
  const react = useRef({ nonce: -1, at: -10, kickAt: null as number | null });
  const blink = useRef({ next: 2.5, until: 0, double: false });
  const wave = useRef({ next: 5, until: 0 });

  const has = (r: RewardId) => equipped.includes(r);
  const look = (r: RewardId) => rewardLook(id, r).model;
  const slot = (r: RewardId, def: V3): V3 => L.slots?.[r] ?? def;

  useFrame((state, delta) => {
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

    // Tinch holat: nafas olish, og‘irlikni oyoqdan oyoqqa o‘tkazish, atrofga qarash
    let y = L.float + Math.sin(t * 1.6) * (L.float ? 0.07 : 0.03) * k;
    let spin = 0;
    let lean = Math.sin(t * 0.8) * 0.025 * k;
    let headX = 0;
    let headY = Math.sin(t * 0.37) * 0.22 * k;
    let headZ = Math.sin(t * 0.9) * 0.04 * k;
    let aL = -0.16 - Math.sin(t * 1.6) * 0.05 * k;
    let aR = 0.16 + Math.sin(t * 1.6) * 0.05 * k;
    let aRx = 0;
    let lR = 0;
    let smile = 0.7;
    let mouthW = 1;
    let squash = 1 + Math.sin(t * 1.6) * 0.02 * k;
    let eyeOpen = 1;
    let brow = 0;
    let browTilt = 0;
    let lookUp = 0;
    let e = 0.5;

    switch (mood) {
      case "thinking":
        headZ = 0.2;
        headX = -0.12;
        headY = 0.15;
        aR = 1.9;
        aRx = -0.6;
        smile = 0.15;
        mouthW = 0.6;
        brow = 0.03;
        browTilt = -0.25;
        lookUp = 0.035;
        e = 0.35;
        break;
      case "happy": {
        // To‘g‘ri javob: cho‘kib oladi, keyin cho‘zilib sakraydi, qo‘llarini silkitib qah-qah uradi
        const crouch = since < 0.18;
        const hop = Math.abs(Math.sin((since - 0.18) * 7));
        y = L.float + (crouch ? -0.06 : hop * 0.32 * k);
        squash = crouch ? 0.84 : 1 + (hop - 0.5) * 0.12 * k;
        aL = -2.5 + Math.sin(t * 12) * 0.3 * k;
        aR = 2.5 - Math.sin(t * 12) * 0.3 * k;
        headZ = Math.sin(t * 16) * 0.08 * k;
        headX = -0.12;
        headY = 0;
        smile = 1;
        mouthW = 1.35;
        eyeOpen = 0.45;
        brow = 0.045;
        e = 1;
        break;
      }
      case "sad":
        // Xato javob: boshini egib, chuqur xo‘rsinadi, ko‘zidan yosh tomadi
        y = L.float - 0.06;
        headX = 0.42;
        headY = 0;
        headZ = Math.sin(t * 1.3) * 0.08 * k;
        aL = -0.04;
        aR = 0.04;
        smile = -0.8;
        mouthW = 0.8;
        squash = 0.94 + Math.sin(t * 1.4) * 0.025 * k;
        eyeOpen = 0.55;
        brow = 0.01;
        browTilt = 0.4;
        lean = 0;
        e = 0.12;
        break;
      case "celebrating":
        y = L.float + Math.abs(Math.sin(t * 6)) * 0.35 * k;
        spin = since < 1.3 ? THREE.MathUtils.smootherstep(since, 0, 1.3) * Math.PI * 2 * (reducedMotion ? 0 : 1) : 0;
        aL = -2.7 + Math.sin(t * 10) * 0.2 * k;
        aR = 2.7 - Math.sin(t * 10) * 0.2 * k;
        smile = 1;
        mouthW = 1.45;
        brow = 0.05;
        headY = 0;
        e = 1;
        break;
      case "wearing_rewards":
        // Mukofotlar bilan faxrlanib turadi: qo‘llar belda
        spin = Math.sin(t * 0.8) * 0.25 * k;
        aL = -0.62;
        aR = 0.62;
        smile = 0.9;
        mouthW = 1.15;
        headX = -0.1;
        brow = 0.02;
        e = 0.7;
        break;
    }

    // Tinch turganda vaqti-vaqti bilan qo‘l silkitib salom beradi
    const w = wave.current;
    if (mood === "idle" && !has("trophy")) {
      if (t > w.next) {
        w.until = t + 1.6;
        w.next = t + 7 + Math.random() * 4;
      }
      if (t < w.until && !reducedMotion) {
        aR = 2.55 + Math.sin(t * 11) * 0.35;
        smile = 1;
        brow = 0.03;
      }
    }
    // Kubok bo‘lsa — uni ushlab turadi; yangi olinganda baland ko‘taradi
    if (has("trophy") && mood !== "sad") {
      const raising = reaction.kind === "equip" && reaction.item === "trophy" && since < 1.8;
      aR = raising ? 2.8 : Math.max(aR, 1.0);
    }
    if (r.kickAt !== null) {
      const kt = t - r.kickAt;
      if (kt > -0.35 && kt < 0.5) lR = kt < 0 ? 0.5 * (1 + kt / 0.35) : -1.3 * Math.sin((kt / 0.5) * Math.PI);
    }
    // Ko‘z qisish (ba’zan ikki marta ketma-ket)
    const b = blink.current;
    if (t > b.next) {
      b.until = t + 0.12;
      b.double = Math.random() < 0.25;
      b.next = t + (b.double ? 0.28 : 2 + Math.random() * 3);
    }
    if (t < b.until) eyeOpen = 0.08;

    energy.current = damp(energy.current, reducedMotion ? e * 0.3 : e, 3);
    const px = state.pointer.x;
    const py = state.pointer.y;
    if (root.current) {
      root.current.position.y = damp(root.current.position.y, y, 10);
      root.current.rotation.y = mood === "celebrating" && spin ? spin : damp(root.current.rotation.y, spin + px * 0.25 * k, 4);
      root.current.rotation.z = damp(root.current.rotation.z, lean, 3);
    }
    if (body.current) body.current.scale.y = damp(body.current.scale.y, squash, 10);
    if (head.current) {
      head.current.rotation.x = damp(head.current.rotation.x, headX - py * 0.15 * k, 6);
      head.current.rotation.z = damp(head.current.rotation.z, headZ, 6);
      head.current.rotation.y = damp(head.current.rotation.y, headY * 0.6 + px * 0.35 * k, 5);
    }
    if (armL.current) armL.current.rotation.z = damp(armL.current.rotation.z, aL, 9);
    if (armR.current) {
      armR.current.rotation.z = damp(armR.current.rotation.z, aR, 9);
      armR.current.rotation.x = damp(armR.current.rotation.x, aRx, 7);
    }
    if (trophyHolder.current && armR.current) trophyHolder.current.rotation.z = -armR.current.rotation.z;
    if (legL.current) legL.current.rotation.x = damp(legL.current.rotation.x, 0, 12);
    if (legR.current) legR.current.rotation.x = damp(legR.current.rotation.x, lR, 14);
    if (mouth.current) {
      mouth.current.scale.y = damp(mouth.current.scale.y, smile, 8);
      mouth.current.scale.x = damp(mouth.current.scale.x, mouthW, 8);
    }
    if (lids.current) lids.current.scale.y = damp(lids.current.scale.y, eyeOpen, 25);
    if (pupils.current) {
      pupils.current.position.x = damp(pupils.current.position.x, px * 0.025 * L.eyeSize, 8);
      pupils.current.position.y = damp(pupils.current.position.y, py * 0.018 * L.eyeSize + lookUp, 8);
    }
    for (const [ref, s] of [
      [browL, -1],
      [browR, 1],
    ] as const) {
      const g = ref.current;
      if (!g) continue;
      g.position.y = damp(g.position.y, brow, 10);
      // Xafa: qoshlarning ichki uchlari ko‘tariladi; o‘ylash: bitta qosh ko‘tariladi
      const tilt = mood === "thinking" ? (s > 0 ? browTilt : 0) : browTilt * s;
      g.rotation.z = damp(g.rotation.z, tilt, 10);
    }
    if (laugh.current) {
      const open = mood === "happy" || mood === "celebrating" ? 0.8 + Math.abs(Math.sin(t * 16)) * 0.35 : 0;
      laugh.current.scale.setScalar(damp(laugh.current.scale.x, open, 14));
      laugh.current.visible = laugh.current.scale.x > 0.03;
    }
    if (tear.current) {
      const p = ((t - r.at) % 1.4) / 1.4;
      tear.current.visible = mood === "sad";
      tear.current.position.y = reducedMotion ? -0.08 : -p * 0.32;
      tear.current.scale.setScalar(reducedMotion ? 1 : p < 0.15 ? p / 0.15 : 1 - Math.max(0, p - 0.8) / 0.2);
    }
  });

  const legs = c.extra !== "cloud";
  const eyeSpread = c.extra === "owl" ? 0.2 : c.extra === "book" ? 0.19 : 0.17;
  const capY = L.capY;
  const shoulderX = c.extra === "book" ? 0.5 : 0.46;

  return (
    <Energy.Provider value={energy}>
      <group ref={root}>
        {/* Oyoqlar */}
        {legs && (
          <>
            <group ref={legL} position={[-0.2, HIP_Y, 0]}>
              <Leg c={c} side={-1} />
            </group>
            <group ref={legR} position={[0.2, HIP_Y, 0]}>
              <Leg c={c} side={1} />
            </group>
          </>
        )}

        {/* Tana */}
        <group ref={body} position={[0, HIP_Y, 0]}>
          <Torso c={c} />
          <RewardSlot active={has("clothing")} position={slot("clothing", [0, 0.78, 0])}>
            <RewardItem model={look("clothing")} />
          </RewardSlot>
          <RewardSlot active={has("belt")} position={slot("belt", [0, 0.2, 0])}>
            <RewardItem model={look("belt")} />
          </RewardSlot>
          <RewardSlot active={has("badge")} position={slot("badge", [-0.17, 0.56, 0.4])}>
            <RewardItem model={look("badge")} />
          </RewardSlot>
          <RewardSlot active={has("backpack")} position={slot("backpack", [0, 0.46, -0.46])}>
            <RewardItem model={look("backpack")} />
          </RewardSlot>
          <RewardSlot active={has("wings")} position={slot("wings", look("wings") === "cape" ? [0, 0.88, -0.34] : [0, 0.66, -0.44])}>
            <RewardItem model={look("wings")} capeColor={c.accent} />
          </RewardSlot>
        </group>

        {/* Qo‘llar */}
        <group ref={armL} position={[-shoulderX, SHOULDER_Y, 0]}>
          <Arm c={c} side={-1} />
          <RewardSlot active={has("watch")} position={[0, -0.33, 0]}>
            <RewardItem model={look("watch")} />
          </RewardSlot>
        </group>
        <group ref={armR} position={[shoulderX, SHOULDER_Y, 0]}>
          <Arm c={c} side={1} />
          <group ref={trophyHolder} position={[0, -0.5, 0.05]}>
            <RewardSlot active={has("trophy")} position={[0, -0.02, 0.08]}>
              <RewardItem model={look("trophy")} />
            </RewardSlot>
          </group>
        </group>

        {/* Bosh */}
        <group ref={head} position={[0, HEAD_Y, 0]}>
          <HeadShape c={c} />
          <group position={L.eyes}>
            <Eyes c={c} lidsRef={lids} pupilsRef={pupils} size={L.eyeSize} spread={eyeSpread} />
            <Brow groupRef={browL} side={-1} spread={eyeSpread} size={L.eyeSize} color={browColor(c)} />
            <Brow groupRef={browR} side={1} spread={eyeSpread} size={L.eyeSize} color={browColor(c)} />
            {/* Ko‘z yoshi */}
            <group position={[eyeSpread * 0.9, -0.09, 0.04]}>
              <group ref={tear} visible={false}>
                <mesh scale={[0.8, 1.15, 0.8]}>
                  <sphereGeometry args={[0.04, 14, 14]} />
                  <meshStandardMaterial color="#7dd3fc" transparent opacity={0.85} roughness={0.05} metalness={0.1} />
                </mesh>
              </group>
            </group>
          </group>
          {/* Og‘iz: scale.y > 0 — tabassum, < 0 — xafa */}
          <group ref={mouth} position={L.mouth}>
            <group ref={laugh} scale={0} visible={false}>
              <mesh position={[0, -0.005, -0.005]} rotation={[0, 0, Math.PI]}>
                <circleGeometry args={[0.088, 24, 0, Math.PI]} />
                <meshStandardMaterial color="#5b1a1a" roughness={0.8} />
              </mesh>
              <mesh position={[0, -0.06, 0]} scale={[1, 0.5, 1]}>
                <circleGeometry args={[0.04, 20]} />
                <meshStandardMaterial color="#f472b6" roughness={0.6} />
              </mesh>
            </group>
            <mesh rotation={[0, 0, Math.PI]} scale={c.extra === "owl" ? 0.7 : 1}>
              <torusGeometry args={[0.09, 0.022, 8, 20, Math.PI]} />
              <Mat color={c.extra === "robodino" ? "#0e7490" : "#3b1d1d"} />
            </mesh>
          </group>
          {/* Yonoqlardagi qizillik */}
          {c.extra !== "robodino" && c.extra !== "book" && (
            <>
              {[-1, 1].map((s) => (
                <mesh key={s} position={[(eyeSpread + 0.1) * s, L.eyes[1] - 0.2, L.eyes[2] - 0.04]} scale={[1.2, 0.75, 0.4]}>
                  <sphereGeometry args={[0.055, 14, 10]} />
                  <Mat color="#ff8fab" transparent opacity={0.55} />
                </mesh>
              ))}
            </>
          )}
          <RewardSlot active={has("glasses")} position={[0, L.eyes[1], L.eyes[2] + (c.extra === "book" ? 0.03 : 0.06)]}>
            <group scale={L.eyeSize > 1 ? 1.15 : 1}>
              <RewardItem model={look("glasses")} />
            </group>
          </RewardSlot>
          <RewardSlot active={has("cap")} position={[0, capY, 0]}>
            <RewardItem model={look("cap")} />
          </RewardSlot>
          <RewardSlot active={has("crown")} position={[0, has("cap") ? capY + headItemHeight(look("cap")) : capY + R * 0.3 + 0.04, 0]}>
            <RewardItem model={look("crown")} />
          </RewardSlot>
          <RewardSlot active={has("flower")} position={c.extra === "book" ? [0.36, 0.14, 0.18] : [R * 0.62, R * 0.5, R * 0.55]}>
            <RewardItem model={look("flower")} />
          </RewardSlot>
          <group scale={R / 0.5} position={c.extra === "book" ? [0, -0.1, 0] : [0, 0, 0]}>
            <RewardSlot active={has("headphones")} position={[0, 0.08, 0]}>
              <RewardItem model={look("headphones")} />
            </RewardSlot>
          </group>
        </group>

        {c.extra === "cloud" && <CloudDrops />}

        <RewardSlot active={has("ball")} position={[0.75, 0, 0.55]}>
          <RewardItem model={look("ball")} kick={react} />
        </RewardSlot>
        <RewardSlot active={has("shoes")} position={[0, 0, 0]}>
          <RewardItem model={look("shoes")} />
        </RewardSlot>
        <RewardSlot active={has("pet")} position={[-0.85, 0, 0.3]}>
          <RewardItem model={look("pet")} />
        </RewardSlot>
        <RewardSlot active={has("gift")} position={[-0.42, 0, 0.78]}>
          <RewardItem model={look("gift")} />
        </RewardSlot>
        <RewardSlot active={has("balloon")} position={[-0.72, 1.78, 0.05]}>
          <RewardItem model={look("balloon")} />
        </RewardSlot>
        <RewardSlot active={has("podium")} position={[0, 0, 0]}>
          <RewardItem model={look("podium")} />
        </RewardSlot>
        <RewardSlot active={has("stars")} position={[0, 1.15, 0]}>
          <RewardItem model={look("stars")} />
        </RewardSlot>
        <RewardSlot active={has("rainbow")} position={[0, 0.25, -0.85]}>
          <RewardItem model={look("rainbow")} />
        </RewardSlot>
      </group>
    </Energy.Provider>
  );
}

function Brow({ groupRef, side, spread, size, color }: { groupRef: React.RefObject<THREE.Group | null>; side: -1 | 1; spread: number; size: number; color: string }) {
  return (
    <group position={[spread * side, 0.13 * size, 0.03]}>
      <group ref={groupRef}>
        <mesh rotation={[0, 0, Math.PI / 2 - 0.12 * side]}>
          <capsuleGeometry args={[0.016, 0.08 * size, 4, 8]} />
          <Mat color={color} />
        </mesh>
      </group>
    </group>
  );
}

function browColor(c: Character) {
  switch (c.extra) {
    case "astronaut":
      return c.hair ?? "#4a2e1c";
    case "cloud":
      return "#a78bfa";
    case "bee":
    case "minion":
      return "#2b2b33";
    case "book":
      return "#0f1f45";
    case "robodino":
      return "#2f7d45";
    case "silkdragon":
      return "#0f766e";
    case "owl":
      return "#5b3a22";
    case "ninjacat":
      return "#1f232b";
    default:
      return "#5b3a1e";
  }
}

// ---------------- Ko‘zlar ----------------

function Eyes({ c, lidsRef, pupilsRef, size, spread }: { c: Character; lidsRef: React.RefObject<THREE.Group | null>; pupilsRef: React.RefObject<THREE.Group | null>; size: number; spread: number }) {
  const glow = c.extra === "robodino";
  const slit = c.extra === "ninjacat";
  const lashes = c.extra === "princessfox" || c.extra === "pony" || c.extra === "bee" || c.extra === "cloud";
  const iris = c.iris ?? "#3b2416";
  return (
    <group ref={lidsRef}>
      {[-1, 1].map((s) => (
        <group key={s} position={[spread * s, 0, 0]} scale={size}>
          {c.extra === "minion" && (
            <mesh>
              <torusGeometry args={[0.115, 0.032, 10, 28]} />
              <Mat color="#94a3b8" metalness={0.8} roughness={0.2} />
            </mesh>
          )}
          <mesh scale={[1, 1.12, 0.55]}>
            <sphereGeometry args={[0.088, 24, 18]} />
            <Mat color="#ffffff" roughness={0.25} />
          </mesh>
          {lashes &&
            [-0.5, 0, 0.5].map((a) => (
              <mesh key={a} position={[0.045 * s + a * 0.03 * s, 0.095, 0.015]} rotation={[0, 0, -(0.5 + a * 0.6) * s]}>
                <boxGeometry args={[0.012, 0.045, 0.01]} />
                <Mat color="#1f1b2e" />
              </mesh>
            ))}
        </group>
      ))}
      <group ref={pupilsRef}>
        {[-1, 1].map((s) => (
          <group key={s} position={[spread * s, -0.004, 0]} scale={size}>
            <mesh position={[0, 0, 0.034]} scale={[1, 1.08, 0.55]}>
              <sphereGeometry args={[0.062, 20, 16]} />
              <Mat color={iris} roughness={0.2} emissive={glow ? iris : "#000000"} emissiveIntensity={glow ? 0.9 : 0} />
            </mesh>
            <mesh position={[0, 0, 0.056]} scale={[slit ? 0.42 : 1, 1.1, 0.5]}>
              <sphereGeometry args={[0.034, 16, 12]} />
              <Mat color="#0f0e17" roughness={0.15} />
            </mesh>
            <mesh position={[0.022, 0.026, 0.074]}>
              <sphereGeometry args={[0.017, 10, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[-0.017, -0.022, 0.07]}>
              <sphereGeometry args={[0.008, 8, 6]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

// ---------------- Bosh ----------------

function HeadShape({ c }: { c: Character }) {
  const R = c.headR;
  switch (c.extra) {
    case "astronaut":
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[R, 40, 32]} />
            <Mat color={c.head} roughness={0.6} />
          </mesh>
          {/* Soch va peshonadagi tutam */}
          <mesh position={[0, R * 0.12, -R * 0.06]} scale={[1.06, 1, 1.06]}>
            <sphereGeometry args={[R, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
            <Fur color={c.hair!} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[-R * 0.25, R * 0.72, R * 0.55]} rotation={[0.6, 0, 0.5]} scale={[1.4, 0.7, 0.8]}>
            <sphereGeometry args={[R * 0.22, 16, 12]} />
            <Fur color={c.hair!} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[R * 0.98 * s, -0.02, 0]} scale={[0.5, 1, 0.8]}>
              <sphereGeometry args={[R * 0.2, 14, 10]} />
              <Mat color={c.head} />
            </mesh>
          ))}
          <mesh position={[0, -R * 0.12, R * 0.98]}>
            <sphereGeometry args={[0.04, 12, 10]} />
            <Mat color="#e8a77f" />
          </mesh>
          {/* Shisha shlem va bo‘yin halqasi */}
          <mesh position={[0, 0.03, 0]} renderOrder={2}>
            <sphereGeometry args={[R * 1.32, 48, 36]} />
            <meshStandardMaterial color="#e3f4ff" transparent opacity={0.16} roughness={0.04} metalness={0.2} depthWrite={false} envMapIntensity={1.6} />
          </mesh>
          <mesh position={[-R * 0.55, R * 0.7, R * 0.85]} rotation={[0.3, -0.5, 0.6]} scale={[1, 0.35, 0.2]}>
            <sphereGeometry args={[R * 0.22, 16, 10]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.55} />
          </mesh>
          <mesh position={[0, -R * 1.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[R * 0.9, 0.06, 14, 44]} />
            <Shiny color="#e6eaf1" />
          </mesh>
          <mesh position={[0, -R * 0.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[R * 0.97, 0.025, 10, 44]} />
            <Mat color={c.accent} />
          </mesh>
        </group>
      );
    case "robodino":
      return (
        <group>
          <mesh castShadow scale={[1, 0.94, 1]}>
            <sphereGeometry args={[R, 40, 32]} />
            <Shiny color={c.head} metalness={0.3} />
          </mesh>
          <mesh position={[0, -R * 0.26, R * 0.62]} scale={[0.9, 0.62, 1.05]} castShadow>
            <sphereGeometry args={[R * 0.62, 32, 24]} />
            <Shiny color={c.belly!} metalness={0.25} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.07 * s, -R * 0.08, R * 1.18]}>
              <sphereGeometry args={[0.022, 10, 8]} />
              <Mat color="#1f2937" />
            </mesh>
          ))}
          {[-0.12, -0.04, 0.04, 0.12].map((x) => (
            <mesh key={x} position={[x, -R * 0.52, R * 1.03]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.022, 0.05, 6]} />
              <Mat color="#ffffff" />
            </mesh>
          ))}
          {/* Tepadagi plastinkalar va "bolt" quloqlar */}
          {[0.3, 0, -0.32].map((a, i) => (
            <mesh key={a} position={onSphere(R * 0.98, Math.PI, 0.35 + i * 0.42)} rotation={[-(0.35 + i * 0.42) + Math.PI / 2 - Math.PI / 2, 0, 0]}>
              <coneGeometry args={[0.07 - i * 0.012, 0.18 - i * 0.03, 4]} />
              <Shiny color={c.accent} />
            </mesh>
          ))}
          {[-1, 1].map((s) => (
            <group key={s} position={[R * 0.96 * s, 0.02, -0.02]} rotation={[0, 0, Math.PI / 2]}>
              <mesh>
                <cylinderGeometry args={[0.085, 0.085, 0.07, 20]} />
                <Mat color="#8b97a8" metalness={0.7} roughness={0.25} />
              </mesh>
              <mesh position={[0, 0.04 * s, 0]}>
                <cylinderGeometry args={[0.045, 0.045, 0.02, 16]} />
                <Mat color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
              </mesh>
            </group>
          ))}
        </group>
      );
    case "bear":
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[R, 40, 32]} />
            <Fur color={c.head} />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s} position={[R * 0.72 * s, R * 0.72, -0.05]}>
              <mesh castShadow>
                <sphereGeometry args={[R * 0.3, 18, 14]} />
                <Fur color={c.head} />
              </mesh>
              <mesh position={[0, 0, 0.07]} scale={[1, 1, 0.5]}>
                <sphereGeometry args={[R * 0.18, 14, 10]} />
                <Fur color={c.belly!} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, -R * 0.28, R * 0.78]} scale={[1.2, 0.85, 0.75]}>
            <sphereGeometry args={[R * 0.36, 24, 18]} />
            <Fur color={c.belly!} />
          </mesh>
          <mesh position={[0, -R * 0.12, R * 1.02]} scale={[1.3, 0.9, 0.8]}>
            <sphereGeometry args={[0.055, 14, 10]} />
            <Mat color="#1f1b18" roughness={0.25} />
          </mesh>
        </group>
      );
    case "ninjacat":
    case "princessfox": {
      const fox = c.extra === "princessfox";
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[R, 40, 32]} />
            <Fur color={c.head} />
          </mesh>
          {/* Quloqlar */}
          {[-1, 1].map((s) => (
            <group key={s} position={[R * 0.56 * s, R * 0.86, -0.02]} rotation={[0, 0, -0.32 * s]}>
              <Swing axis="z" amp={0.06} speed={2.2} phase={s}>
                <mesh castShadow>
                  <coneGeometry args={[R * 0.3, R * 0.62, 24]} />
                  <Fur color={c.head} />
                </mesh>
                <mesh position={[0, -0.02, 0.06]} scale={[0.6, 0.75, 0.4]}>
                  <coneGeometry args={[R * 0.3, R * 0.62, 20]} />
                  <Fur color={fox ? c.belly! : "#f4a6b8"} />
                </mesh>
              </Swing>
            </group>
          ))}
          {/* Tumshuq, burun, mo‘ylov */}
          <mesh position={[0, -R * 0.3, R * 0.72]} scale={fox ? [1.25, 0.8, 1.05] : [1.15, 0.78, 0.8]}>
            <sphereGeometry args={[R * 0.4, 28, 20]} />
            <Fur color={c.belly!} />
          </mesh>
          <mesh position={[0, -R * 0.12, R * (fox ? 1.1 : 1.02)]} scale={[1.35, 0.95, 0.9]}>
            <sphereGeometry args={[0.045, 14, 10]} />
            <Mat color={fox ? "#2b2b33" : "#f4a6b8"} roughness={0.25} />
          </mesh>
          {!fox &&
            [-1, 1].flatMap((s) =>
              [0.035, -0.02].map((dy) => (
                <mesh key={`${s}${dy}`} position={[0.24 * s, -R * 0.2 + dy, R * 0.88]} rotation={[0, 0, Math.PI / 2 + dy * 4 * s]}>
                  <cylinderGeometry args={[0.005, 0.005, 0.24, 4]} />
                  <Mat color="#e5e7eb" />
                </mesh>
              )),
            )}
          {fox ? <FlowerCrown R={R} /> : <NinjaBand R={R} color={c.accent} />}
        </group>
      );
    }
    case "cloud":
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[R, 40, 32]} />
            <Mat color={c.head} roughness={0.85} />
          </mesh>
          {(
            [
              [-0.36, 0.22, -0.16, 0.3],
              [0.0, 0.34, -0.2, 0.34],
              [0.36, 0.22, -0.16, 0.3],
            ] as const
          ).map(([x, y, z, r], i) => (
            <Swing key={i} axis="x" amp={0.02} speed={1.5} phase={i}>
              <mesh position={[x * R * 2, y * R * 2, z]} castShadow>
                <sphereGeometry args={[r * R * 1.6, 28, 20]} />
                <Mat color={c.limbs} roughness={0.9} />
              </mesh>
            </Swing>
          ))}
        </group>
      );
    case "mushroom":
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[R, 40, 32]} />
            <Mat color={c.head} roughness={0.65} />
          </mesh>
          <Swing axis="z" amp={0.05} speed={1.6} position={[0, R * 0.35, 0]}>
            <MushroomCap R={R} color={c.accent} />
          </Swing>
        </group>
      );
    case "pony":
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[R, 40, 32]} />
            <Mat color={c.head} roughness={0.6} />
          </mesh>
          <mesh position={[0, -R * 0.3, R * 0.68]} scale={[0.95, 0.7, 0.95]} castShadow>
            <sphereGeometry args={[R * 0.52, 30, 22]} />
            <Mat color={c.belly!} roughness={0.6} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.07 * s, -R * 0.22, R * 1.15]} scale={[1, 1.3, 0.6]}>
              <sphereGeometry args={[0.02, 10, 8]} />
              <Mat color="#9d7fd6" />
            </mesh>
          ))}
          {[-1, 1].map((s) => (
            <group key={s} position={[R * 0.5 * s, R * 0.88, -0.04]} rotation={[0, 0, -0.25 * s]}>
              <Swing axis="z" amp={0.08} speed={2} phase={s * 2}>
                <mesh castShadow>
                  <coneGeometry args={[R * 0.18, R * 0.45, 20]} />
                  <Mat color={c.head} />
                </mesh>
                <mesh position={[0, -0.01, 0.04]} scale={[0.55, 0.75, 0.4]}>
                  <coneGeometry args={[R * 0.18, R * 0.45, 16]} />
                  <Mat color="#f9c5dc" />
                </mesh>
              </Swing>
            </group>
          ))}
          {/* Yol: peshonadagi tutam va orqaga tushgan jingalaklar */}
          <Swing axis="x" amp={0.05} speed={2.4}>
            {(
              [
                [0.06, 0.92, 0.42, 0.2],
                [-0.08, 0.98, 0.1, 0.22],
                [0, 0.86, -0.35, 0.24],
                [0, 0.5, -0.78, 0.22],
                [0, 0.05, -0.92, 0.2],
              ] as const
            ).map(([x, y, z, r], i) => (
              <mesh key={i} position={[x * R, y * R, z * R]} castShadow>
                <sphereGeometry args={[r * R * 1.3, 20, 16]} />
                <Mat color={i % 2 ? "#f9a8d4" : c.accent} roughness={0.55} />
              </mesh>
            ))}
          </Swing>
        </group>
      );
    case "bee":
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[R, 40, 32]} />
            <Fur color={c.head} roughness={0.7} />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s} position={[R * 0.32 * s, R * 0.88, 0.05]} rotation={[0.2, 0, -0.35 * s]}>
              <Swing axis="z" amp={0.18} speed={3.2} phase={s}>
                <mesh position={[0, 0.13, 0]}>
                  <cylinderGeometry args={[0.012, 0.012, 0.26, 6]} />
                  <Mat color="#2b2b33" />
                </mesh>
                <mesh position={[0, 0.27, 0]}>
                  <sphereGeometry args={[0.045, 14, 12]} />
                  <Mat color="#2b2b33" roughness={0.3} />
                </mesh>
              </Swing>
            </group>
          ))}
          {/* Rassom beretkasi */}
          <group position={[0.08, R * 0.82, -0.02]} rotation={[0.1, 0, -0.25]}>
            <mesh scale={[1, 0.32, 1]} castShadow>
              <sphereGeometry args={[R * 0.72, 32, 20]} />
              <Fur color="#e23b3b" />
            </mesh>
            <mesh position={[0, R * 0.24, 0]}>
              <cylinderGeometry args={[0.015, 0.02, 0.06, 8]} />
              <Fur color="#b91c1c" />
            </mesh>
          </group>
        </group>
      );
    case "book":
      return <BookHead c={c} />;
    case "owl":
      return (
        <group>
          <mesh castShadow scale={[1.05, 0.95, 1]}>
            <sphereGeometry args={[R, 40, 32]} />
            <Fur color={c.head} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.2 * s, 0.06, R * 0.72]} scale={[1, 1.1, 0.45]}>
              <sphereGeometry args={[0.2, 28, 20]} />
              <Fur color={c.belly!} />
            </mesh>
          ))}
          {[-1, 1].map((s) => (
            <group key={s} position={[R * 0.62 * s, R * 0.78, 0]} rotation={[0, 0, -0.55 * s]}>
              <Swing axis="z" amp={0.08} speed={1.8} phase={s * 1.3}>
                <mesh position={[0, 0.1, 0]} castShadow>
                  <coneGeometry args={[0.08, 0.24, 14]} />
                  <Fur color="#7a5133" />
                </mesh>
              </Swing>
            </group>
          ))}
          <mesh position={[0, -0.07, R * 1.0]} rotation={[Math.PI * 0.62, 0, 0]}>
            <coneGeometry args={[0.055, 0.15, 14]} />
            <Shiny color={c.accent} />
          </mesh>
        </group>
      );
    case "silkdragon":
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[R, 40, 32]} />
            <Shiny color={c.head} />
          </mesh>
          <mesh position={[0, -R * 0.26, R * 0.66]} scale={[0.95, 0.66, 0.95]} castShadow>
            <sphereGeometry args={[R * 0.56, 30, 22]} />
            <Shiny color="#5eead4" />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.08 * s, -R * 0.1, R * 1.17]}>
              <sphereGeometry args={[0.02, 10, 8]} />
              <Mat color="#0f766e" />
            </mesh>
          ))}
          {/* Oltin shoxlar va yonoqdagi qanotchalar */}
          {[-1, 1].map((s) => (
            <group key={s} position={[R * 0.4 * s, R * 0.84, -0.08]} rotation={[-0.55, 0, -0.25 * s]}>
              <mesh position={[0, 0.12, 0]} castShadow>
                <coneGeometry args={[0.055, 0.28, 16]} />
                <Gold />
              </mesh>
            </group>
          ))}
          {[-1, 1].map((s) => (
            <Swing key={s} axis="y" amp={0.15} speed={2.4} phase={s} position={[R * 0.95 * s, R * 0.05, -0.05]}>
              <mesh rotation={[0, 0, -1.2 * s]} scale={[0.35, 1, 0.15]}>
                <coneGeometry args={[0.14, 0.32, 3]} />
                <Mat color={c.wing!} />
              </mesh>
            </Swing>
          ))}
          {/* Peshonadagi naqsh — sakkiz qirrali yulduz */}
          <group position={[0, R * 0.55, R * 0.8]} rotation={[-0.6, 0, 0]}>
            <Naqsh size={0.075} />
          </group>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[R * 0.58 * s, R * 0.32, R * 0.7]}>
              <sphereGeometry args={[0.018, 8, 6]} />
              <Gold />
            </mesh>
          ))}
        </group>
      );
    case "minion":
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[R, 40, 32]} />
            <Mat color={c.head} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
            <torusGeometry args={[R * 1.0, 0.035, 8, 40]} />
            <Mat color="#1f2937" />
          </mesh>
          {[-0.08, 0, 0.08].map((x) => (
            <mesh key={x} position={[x, R + 0.06, 0]} rotation={[0, 0, x * 3]}>
              <cylinderGeometry args={[0.006, 0.006, 0.14, 4]} />
              <Mat color="#1f2937" />
            </mesh>
          ))}
        </group>
      );
    default:
      return (
        <mesh castShadow>
          <sphereGeometry args={[R, 40, 32]} />
          <Mat color={c.head} />
        </mesh>
      );
  }
}

/** Sakkiz qirrali yulduz (o‘zbek naqshi uslubida). */
function Naqsh({ size, color }: { size: number; color?: string }) {
  return (
    <group>
      {[0, Math.PI / 4].map((r) => (
        <mesh key={r} rotation={[0, 0, r]}>
          <boxGeometry args={[size * 1.4, size * 1.4, 0.012]} />
          {color ? <Mat color={color} /> : <Gold />}
        </mesh>
      ))}
      <mesh position={[0, 0, 0.008]}>
        <circleGeometry args={[size * 0.42, 20]} />
        <Mat color="#1e40af" />
      </mesh>
    </group>
  );
}

function FlowerCrown({ R }: { R: number }) {
  const colors = ["#f472b6", "#fde047", "#ffffff", "#c084fc"];
  return (
    <group position={[0, R * 0.5, 0]} rotation={[-0.18, 0, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[R * 0.86, 0.022, 8, 40]} />
        <Mat color="#4ade80" />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return (
          <group key={i} position={[Math.sin(a) * R * 0.86, 0.02, Math.cos(a) * R * 0.86]} rotation={[0, a, 0]}>
            {[0, 1, 2, 3, 4].map((p) => (
              <mesh key={p} position={[Math.cos((p / 5) * Math.PI * 2) * 0.035, Math.sin((p / 5) * Math.PI * 2) * 0.035, 0.01]}>
                <sphereGeometry args={[0.028, 10, 8]} />
                <Mat color={colors[i % colors.length]} />
              </mesh>
            ))}
            <mesh position={[0, 0, 0.025]}>
              <sphereGeometry args={[0.022, 10, 8]} />
              <Mat color={i % 2 ? "#f59e0b" : "#fde047"} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function NinjaBand({ R, color }: { R: number; color: string }) {
  return (
    <group position={[0, R * 0.36, 0]} rotation={[-0.12, 0, 0.04]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1.6]}>
        <torusGeometry args={[R * 0.97, 0.035, 10, 44]} />
        <Mat color={color} />
      </mesh>
      <mesh position={[0, 0, R * 0.99]}>
        <boxGeometry args={[0.16, 0.09, 0.02]} />
        <Shiny color="#cbd5e1" metalness={0.7} />
      </mesh>
      <group position={[0.06, 0, -R * 0.98]}>
        <mesh>
          <sphereGeometry args={[0.05, 12, 10]} />
          <Mat color={color} />
        </mesh>
        {[-1, 1].map((s) => (
          <Swing key={s} axis="x" amp={0.25} speed={4} phase={s} base={0.4} position={[0.03 * s, -0.02, -0.02]}>
            <mesh position={[0, -0.16, -0.03]} rotation={[0, 0, 0.15 * s]}>
              <boxGeometry args={[0.07, 0.3, 0.015]} />
              <Mat color={color} side={THREE.DoubleSide} />
            </mesh>
          </Swing>
        ))}
      </group>
    </group>
  );
}

function MushroomCap({ R, color }: { R: number; color: string }) {
  const spots = useMemo(
    () =>
      [
        [0, 0.15, 0.14],
        [0.9, 0.55, 0.11],
        [-0.9, 0.55, 0.11],
        [2.2, 0.75, 0.1],
        [-2.2, 0.75, 0.1],
        [Math.PI, 0.6, 0.12],
        [0.2, 0.9, 0.08],
      ] as const,
    [],
  );
  const CR = R * 1.55;
  return (
    <group scale={[1, 0.72, 1]}>
      <mesh castShadow>
        <sphereGeometry args={[CR, 48, 28, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <Shiny color={color} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, CR * Math.cos(Math.PI * 0.55) + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[CR * Math.sin(Math.PI * 0.55), 40]} />
        <Mat color="#fbe3c0" side={THREE.DoubleSide} />
      </mesh>
      {spots.map(([th, ph, r], i) => (
        <mesh key={i} position={onSphere(CR * 0.99, th, ph)} rotation={[ph * Math.cos(th), 0, -ph * Math.sin(th)]} scale={[1, 0.3, 1]}>
          <sphereGeometry args={[r * CR, 18, 12]} />
          <Mat color="#ffffff" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function BookHead({ c }: { c: Character }) {
  return (
    <group position={[0, -0.32, 0]}>
      {/* Muqova: old va orqa taxta, chap tomonda umurtqa */}
      {[1, -1].map((s) => (
        <RoundedBox key={s} args={[0.98, 1.2, 0.035]} radius={0.015} smoothness={3} position={[0, 0, 0.16 * s]} castShadow>
          <Shiny color={c.head} roughness={0.45} />
        </RoundedBox>
      ))}
      <RoundedBox args={[0.07, 1.2, 0.36]} radius={0.03} smoothness={3} position={[-0.475, 0, 0]} castShadow>
        <Shiny color="#1d4fb0" roughness={0.45} />
      </RoundedBox>
      <mesh position={[0.02, 0, 0]}>
        <boxGeometry args={[0.92, 1.14, 0.29]} />
        <Mat color={c.belly!} roughness={0.85} />
      </mesh>
      {[-0.08, -0.03, 0.02, 0.07].map((z) => (
        <mesh key={z} position={[0.482, 0, z]}>
          <boxGeometry args={[0.004, 1.1, 0.006]} />
          <Mat color="#e2d6bd" />
        </mesh>
      ))}
      {/* Oltin hoshiya va naqsh */}
      {(
        [
          [0, 0.53, 0.86, 0.025],
          [0, -0.53, 0.86, 0.025],
          [0.43, 0, 0.025, 1.08],
          [-0.43, 0, 0.025, 1.08],
        ] as const
      ).map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, 0.18]}>
          <boxGeometry args={[w, h, 0.008]} />
          <Gold />
        </mesh>
      ))}
      <group position={[0, -0.4, 0.182]}>
        <Naqsh size={0.07} />
      </group>
      {/* Kitob xatcho‘pi */}
      <Swing axis="x" amp={0.12} speed={2.5} position={[0.25, 0.58, 0.02]}>
        <mesh position={[0, -0.12, 0.13]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.06, 0.32, 0.01]} />
          <Mat color="#e23b3b" side={THREE.DoubleSide} />
        </mesh>
      </Swing>
    </group>
  );
}

// ---------------- Tana ----------------

function Torso({ c }: { c: Character }) {
  const shell = (scale: V3 = [1, 1.1, 0.92], color = c.body, fur = false) => (
    <mesh position={[0, 0.42, 0]} scale={scale} castShadow>
      <sphereGeometry args={[0.46, 40, 30]} />
      {fur ? <Fur color={color} /> : <Mat color={color} />}
    </mesh>
  );
  switch (c.extra) {
    case "astronaut":
      return (
        <group>
          {shell([1.05, 1.1, 0.95])}
          <RoundedBox args={[0.34, 0.22, 0.06]} radius={0.03} smoothness={3} position={[0.03, 0.55, 0.42]} rotation={[-0.12, 0, 0]}>
            <Shiny color="#cfd6e2" />
          </RoundedBox>
          {(
            [
              ["#ef4444", -0.07],
              ["#22c55e", 0.03],
              ["#3b82f6", 0.13],
            ] as const
          ).map(([col, x]) => (
            <mesh key={col} position={[x, 0.56, 0.46]}>
              <sphereGeometry args={[0.028, 12, 10]} />
              <Mat color={col} emissive={col} emissiveIntensity={0.6} />
            </mesh>
          ))}
          <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.47, 0.035, 10, 44]} />
            <Mat color={c.accent} />
          </mesh>
          <mesh position={[0.26, 0.7, 0.32]} rotation={[-0.3, 0.6, 0]}>
            <circleGeometry args={[0.07, 24]} />
            <Mat color="#1e40af" side={THREE.DoubleSide} />
          </mesh>
        </group>
      );
    case "robodino":
      return (
        <group>
          {shell([1, 1.1, 0.95], c.body)}
          <mesh position={[0, 0.4, 0.27]} scale={[0.78, 0.95, 0.5]}>
            <sphereGeometry args={[0.38, 30, 22]} />
            <Shiny color={c.belly!} metalness={0.25} />
          </mesh>
          {[0.25, 0.4, 0.55].map((y) => (
            <mesh key={y} position={[0, y, 0.45]} rotation={[-0.1 + (y - 0.4) * -0.8, 0, 0]}>
              <boxGeometry args={[0.36, 0.015, 0.03]} />
              <Mat color="#8b97a8" metalness={0.7} roughness={0.25} />
            </mesh>
          ))}
          {[0.85, 0.62, 0.38, 0.16].map((y, i) => (
            <mesh key={y} position={[0, y, -0.42 + i * 0.01]} rotation={[-0.5, 0, 0]}>
              <coneGeometry args={[0.08 - i * 0.008, 0.2 - i * 0.02, 4]} />
              <Shiny color={c.accent} />
            </mesh>
          ))}
          <Tail color={c.limbs} tip={c.accent} kind="dino" />
        </group>
      );
    case "bear":
      return (
        <group>
          {shell([1.02, 1.08, 0.95], c.body)}
          {/* Futbolka yoqasi, 10-raqam, sport shorti */}
          <mesh position={[0, 0.84, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.26, 0.035, 10, 32]} />
            <Mat color="#ffffff" />
          </mesh>
          <group position={[0.02, 0.5, 0.44]} rotation={[-0.08, 0, 0]}>
            <mesh position={[-0.07, 0, 0]}>
              <boxGeometry args={[0.035, 0.17, 0.02]} />
              <Mat color="#ffffff" />
            </mesh>
            <mesh position={[0.06, 0, 0]} scale={[0.75, 1, 1]}>
              <torusGeometry args={[0.068, 0.017, 8, 24]} />
              <Mat color="#ffffff" />
            </mesh>
          </group>
          <mesh position={[0, 0.16, 0]} scale={[1, 0.62, 0.93]}>
            <sphereGeometry args={[0.455, 36, 20, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55]} />
            <Mat color="#ffffff" side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.2, -0.43]}>
            <sphereGeometry args={[0.1, 16, 12]} />
            <Fur color={c.head} />
          </mesh>
        </group>
      );
    case "ninjacat":
      return (
        <group>
          {shell([1, 1.1, 0.92], c.body)}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.09 * s, 0.6, 0.38]} rotation={[-0.35, 0, 0.55 * s]}>
              <boxGeometry args={[0.09, 0.44, 0.03]} />
              <Mat color="#5b6475" />
            </mesh>
          ))}
          <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.45, 0.045, 10, 40]} />
            <Mat color={c.accent} />
          </mesh>
          <group position={[0.12, 0.2, 0.44]}>
            <mesh>
              <sphereGeometry args={[0.05, 12, 10]} />
              <Mat color={c.accent} />
            </mesh>
            {[-1, 1].map((s) => (
              <Swing key={s} axis="z" amp={0.12} speed={3} phase={s}>
                <mesh position={[0.03 * s, -0.12, 0.01]} rotation={[0, 0, 0.25 * s]}>
                  <boxGeometry args={[0.055, 0.22, 0.015]} />
                  <Mat color={c.accent} />
                </mesh>
              </Swing>
            ))}
          </group>
          <Tail color={c.head} tip="#c9ced8" kind="cat" />
        </group>
      );
    case "cloud":
      return (
        <group position={[0, 0.06, 0]}>
          {shell([1.05, 0.9, 0.95], c.body)}
          {(
            [
              [-0.42, 0.35, 0.05, 0.26],
              [0.42, 0.35, 0.05, 0.26],
              [-0.25, 0.05, 0.12, 0.24],
              [0.25, 0.05, 0.12, 0.24],
              [0, 0.0, -0.1, 0.28],
            ] as const
          ).map(([x, y, z, r], i) => (
            <Swing key={i} axis="z" amp={0.03} speed={1.8} phase={i * 1.7}>
              <mesh position={[x, y, z]} castShadow>
                <sphereGeometry args={[r, 28, 20]} />
                <Mat color={i % 2 ? c.limbs : c.body} roughness={0.9} />
              </mesh>
            </Swing>
          ))}
          {/* Qorindagi kichik kamalak */}
          {["#f87171", "#fbbf24", "#4ade80", "#60a5fa"].map((col, i) => (
            <mesh key={col} position={[0, 0.3, 0.4]} rotation={[0, 0, 0]}>
              <torusGeometry args={[0.15 - i * 0.03, 0.022, 10, 28, Math.PI]} />
              <Mat color={col} emissive={col} emissiveIntensity={0.25} />
            </mesh>
          ))}
        </group>
      );
    case "princessfox":
      return (
        <group>
          {shell([0.92, 0.9, 0.85], c.body)}
          {/* Ko‘ylak etagi va oq burmali hoshiya */}
          <mesh position={[0, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.36, 0.62, 0.5, 40, 1, true]} />
            <Mat color={c.body} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.62, 0.04, 10, 48]} />
            <Mat color="#ffffff" />
          </mesh>
          <mesh position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.38, 0.035, 10, 40]} />
            <Mat color={c.accent} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.14 * s, 0.38, 0.36]} rotation={[0, 0, (Math.PI / 2) * s]}>
              <coneGeometry args={[0.06, 0.13, 4]} />
              <Mat color={c.accent} />
            </mesh>
          ))}
          <Tail color={c.head} tip="#ffffff" kind="fox" />
        </group>
      );
    case "mushroom":
      return (
        <group>
          <mesh position={[0, 0.42, 0]} castShadow>
            <capsuleGeometry args={[0.38, 0.3, 12, 32]} />
            <Mat color={c.body} roughness={0.7} />
          </mesh>
          {/* Eshik, dastasi va derazacha */}
          <group position={[0, 0.26, 0.375]}>
            <mesh scale={[1, 1.25, 0.25]}>
              <sphereGeometry args={[0.13, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <Mat color="#8a5a33" />
            </mesh>
            <mesh position={[0, -0.08, 0]}>
              <boxGeometry args={[0.26, 0.16, 0.035]} />
              <Mat color="#8a5a33" />
            </mesh>
            <mesh position={[0.07, -0.04, 0.03]}>
              <sphereGeometry args={[0.018, 10, 8]} />
              <Gold />
            </mesh>
          </group>
          <group position={[0.22, 0.62, 0.3]} rotation={[0, 0.6, 0]}>
            <mesh>
              <circleGeometry args={[0.065, 24]} />
              <Mat color="#fde68a" emissive="#fbbf24" emissiveIntensity={0.7} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, 0, 0.004]}>
              <boxGeometry args={[0.13, 0.012, 0.005]} />
              <Mat color="#8a5a33" />
            </mesh>
            <mesh position={[0, 0, 0.004]}>
              <boxGeometry args={[0.012, 0.13, 0.005]} />
              <Mat color="#8a5a33" />
            </mesh>
          </group>
          {Array.from({ length: 7 }, (_, i) => {
            const a = (i / 7) * Math.PI * 2;
            return (
              <mesh key={i} position={[Math.sin(a) * 0.36, -0.36, Math.cos(a) * 0.36]} rotation={[0.3 * Math.cos(a), 0, -0.3 * Math.sin(a)]}>
                <coneGeometry args={[0.04, 0.14, 6]} />
                <Mat color="#65c466" />
              </mesh>
            );
          })}
        </group>
      );
    case "pony":
      return (
        <group>
          {shell([1, 1.05, 0.95], c.body)}
          <mesh position={[0, 0.36, 0.3]} scale={[0.75, 0.85, 0.45]}>
            <sphereGeometry args={[0.36, 28, 20]} />
            <Mat color={c.belly!} />
          </mesh>
          {/* Qanotlar */}
          {[-1, 1].map((s) => (
            <group key={s} position={[0.24 * s, 0.66, -0.3]} rotation={[0.15, 0.5 * s, 0]}>
              <Swing axis="z" amp={0.35} speed={4} base={0.35 * s}>
                {[0, 1, 2].map((f) => (
                  <mesh key={f} position={[(0.22 + f * 0.06) * s, 0.12 - f * 0.1, -0.02 * f]} rotation={[0, 0, (0.6 - f * 0.35) * s]} scale={[1, 0.36, 0.12]} castShadow>
                    <sphereGeometry args={[0.3 - f * 0.04, 20, 14]} />
                    <Mat color={c.wing!} roughness={0.6} />
                  </mesh>
                ))}
              </Swing>
            </group>
          ))}
          {/* Sondagi yulduzcha belgi */}
          <group position={[0.42, 0.2, 0.12]} rotation={[0, Math.PI / 2 - 0.3, 0]}>
            <Star size={0.06} color="#fbbf24" />
          </group>
          <Tail color={c.accent} tip="#f9a8d4" kind="pony" />
        </group>
      );
    case "bee":
      return (
        <group>
          {shell([1.06, 1.08, 1], c.body, true)}
          {/* Qora yo‘llar */}
          {[0.6, 0.95].map((th) => (
            <mesh key={th} position={[0, 0.42, 0]} scale={[1.07, 1.09, 1.01]}>
              <sphereGeometry args={[0.46, 40, 10, 0, Math.PI * 2, th * 1.15, 0.22]} />
              <Fur color="#2b2b33" side={THREE.DoubleSide} />
            </mesh>
          ))}
          <mesh position={[0, 0.06, -0.38]} rotation={[-2.3, 0, 0]}>
            <coneGeometry args={[0.05, 0.16, 12]} />
            <Mat color="#2b2b33" />
          </mesh>
          {/* Shaffof qanotlar — tez pirpiraydi */}
          {[-1, 1].map((s) => (
            <group key={s} position={[0.16 * s, 0.72, -0.34]} rotation={[0.3, 0.35 * s, 0]}>
              <Swing axis="z" amp={0.28} speed={22} base={0.45 * s} phase={s}>
                {[0, 1].map((f) => (
                  <mesh key={f} position={[0.22 * s, f ? -0.08 : 0.08, 0]} rotation={[0, 0, (f ? 0.2 : 0.6) * s]} scale={[1, f ? 0.45 : 0.6, 0.08]}>
                    <sphereGeometry args={[f ? 0.2 : 0.26, 22, 14]} />
                    <meshStandardMaterial color={c.wing} transparent opacity={0.55} roughness={0.1} metalness={0.1} side={THREE.DoubleSide} depthWrite={false} />
                  </mesh>
                ))}
              </Swing>
            </group>
          ))}
        </group>
      );
    case "book":
      return (
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.12, 0.18, 0.3, 16]} />
          <Mat color={c.limbs} />
        </mesh>
      );
    case "owl":
      return (
        <group>
          {shell([1.06, 1.12, 0.96], c.body, true)}
          <mesh position={[0, 0.38, 0.27]} scale={[0.8, 1.0, 0.5]}>
            <sphereGeometry args={[0.38, 30, 22]} />
            <Fur color={c.belly!} />
          </mesh>
          {(
            [
              [-0.1, 0.55],
              [0.1, 0.55],
              [-0.16, 0.38],
              [0, 0.4],
              [0.16, 0.38],
              [-0.08, 0.22],
              [0.08, 0.22],
            ] as const
          ).map(([x, y], i) => (
            <mesh key={i} position={[x, y, 0.45 - Math.abs(x) * 0.25 - Math.abs(y - 0.4) * 0.3]} rotation={[0, 0, Math.PI]}>
              <torusGeometry args={[0.035, 0.009, 6, 12, Math.PI]} />
              <Mat color="#a8784f" />
            </mesh>
          ))}
          {[-1, 0, 1].map((s) => (
            <mesh key={s} position={[0.08 * s, 0.08, -0.42]} rotation={[-0.6, 0, 0.35 * s]} scale={[0.4, 1, 0.12]} castShadow>
              <sphereGeometry args={[0.16, 14, 10]} />
              <Fur color="#7a5133" />
            </mesh>
          ))}
        </group>
      );
    case "silkdragon":
      return (
        <group>
          {shell([1, 1.1, 0.95], c.body)}
          <mesh position={[0, 0.38, 0.28]} scale={[0.75, 0.95, 0.45]}>
            <sphereGeometry args={[0.38, 30, 22]} />
            <Shiny color={c.belly!} />
          </mesh>
          {[0.2, 0.36, 0.52].map((y) => (
            <mesh key={y} position={[0, y, 0.44 - Math.abs(y - 0.38) * 0.25]} rotation={[Math.PI / 2 - 0.15, 0, 0]}>
              <torusGeometry args={[0.18 - Math.abs(y - 0.38) * 0.35, 0.008, 6, 24, Math.PI]} />
              <Mat color="#e0a400" />
            </mesh>
          ))}
          {/* Orqadagi oltin tikonlar */}
          {[0.82, 0.6, 0.38].map((y, i) => (
            <mesh key={y} position={[0, y, -0.42]} rotation={[-0.45, 0, 0]}>
              <coneGeometry args={[0.065 - i * 0.008, 0.17, 10]} />
              <Gold />
            </mesh>
          ))}
          {/* Qanotlar — ko‘k pardali, oltin hoshiyali */}
          {[-1, 1].map((s) => (
            <group key={s} position={[0.26 * s, 0.66, -0.32]} rotation={[0.2, 0.55 * s, 0]}>
              <Swing axis="z" amp={0.3} speed={3} base={0.25 * s}>
                <mesh position={[0.28 * s, 0.1, 0]} rotation={[0, 0, 0.5 * s]} scale={[1, 0.55, 0.1]} castShadow>
                  <sphereGeometry args={[0.32, 24, 16]} />
                  <Shiny color={c.wing!} />
                </mesh>
                {[0, 1, 2].map((f) => (
                  <mesh key={f} position={[(0.12 + f * 0.17) * s, 0.02 + f * 0.09, 0.03]} rotation={[0, 0, (0.9 - f * 0.1) * s]}>
                    <cylinderGeometry args={[0.012, 0.012, 0.3, 6]} />
                    <Gold />
                  </mesh>
                ))}
              </Swing>
            </group>
          ))}
          <Tail color={c.limbs} tip={c.accent} kind="dragon" />
        </group>
      );
    case "minion":
      return (
        <group>
          {shell([1, 1.15, 0.95], c.body)}
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.47, 0.43, 0.42, 32]} />
            <Mat color="#2f6fd6" />
          </mesh>
        </group>
      );
    default:
      return shell();
  }
}

function Star({ size, color }: { size: number; color: string }) {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? size * 0.45 : size;
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    s.closePath();
    return s;
  }, [size]);
  return (
    <mesh>
      <extrudeGeometry args={[shape, { depth: 0.015, bevelEnabled: false }]} />
      <Mat color={color} emissive={color} emissiveIntensity={0.3} />
    </mesh>
  );
}

function Tail({ color, tip, kind }: { color: string; tip: string; kind: "dino" | "cat" | "fox" | "pony" | "dragon" }) {
  if (kind === "fox")
    return (
      <Swing axis="y" amp={0.45} speed={3} position={[0, 0.16, -0.36]}>
        <mesh position={[0.05, 0.12, -0.3]} rotation={[-1.0, 0, 0.2]} scale={[1, 1.9, 1]} castShadow>
          <sphereGeometry args={[0.18, 22, 16]} />
          <Fur color={color} />
        </mesh>
        <mesh position={[0.1, 0.36, -0.52]} castShadow>
          <sphereGeometry args={[0.12, 18, 14]} />
          <Fur color={tip} />
        </mesh>
      </Swing>
    );
  if (kind === "pony")
    return (
      <Swing axis="y" amp={0.4} speed={2.6} position={[0, 0.2, -0.38]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0.03 * Math.sin(i), 0.02 - i * 0.07, -0.1 - i * 0.1]} castShadow>
            <sphereGeometry args={[0.12 - i * 0.012, 18, 14]} />
            <Mat color={i % 2 ? tip : color} />
          </mesh>
        ))}
      </Swing>
    );
  if (kind === "cat")
    return (
      <Swing axis="y" amp={0.5} speed={2.4} position={[0, 0.18, -0.38]}>
        <mesh position={[0, 0.1, -0.18]} rotation={[-0.9, 0, 0]} castShadow>
          <capsuleGeometry args={[0.055, 0.32, 6, 12]} />
          <Fur color={color} />
        </mesh>
        <mesh position={[0, 0.34, -0.3]} rotation={[-0.2, 0, 0]} castShadow>
          <capsuleGeometry args={[0.055, 0.14, 6, 12]} />
          <Fur color={tip} />
        </mesh>
      </Swing>
    );
  // Dinozavr va ajdar: bo‘g‘imli dum, uchida tikon
  const dragon = kind === "dragon";
  return (
    <Swing axis="y" amp={0.3} speed={2} position={[0, 0.14, -0.36]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, -0.04 * i, -0.12 - i * 0.14]} castShadow>
          <sphereGeometry args={[0.15 - i * 0.035, 20, 14]} />
          {dragon ? <Shiny color={color} /> : <Shiny color={color} metalness={0.3} />}
        </mesh>
      ))}
      <mesh position={[0, -0.1, -0.56]} rotation={[-Math.PI / 2 - 0.2, 0, 0]}>
        <coneGeometry args={[0.07, 0.16, dragon ? 3 : 4]} />
        {dragon ? <Gold /> : <Shiny color={tip} />}
      </mesh>
    </Swing>
  );
}

// ---------------- Qo‘l va oyoq ----------------

function Arm({ c, side }: { c: Character; side: -1 | 1 }) {
  switch (c.extra) {
    case "owl":
      // Qanot-qo‘llar: patli, silkitganda qanot qoqadi
      return (
        <group position={[0.02 * side, 0, -0.02]}>
          {[0, 1, 2].map((f) => (
            <mesh key={f} position={[0.03 * side * f, -0.2 - f * 0.06, -0.03 * f]} rotation={[0, 0, 0.12 * side * f]} scale={[0.32, 1, 0.68]} castShadow>
              <sphereGeometry args={[0.24 - f * 0.03, 20, 14]} />
              <Fur color={f === 2 ? "#6b4529" : c.limbs} />
            </mesh>
          ))}
        </group>
      );
    case "cloud":
      return (
        <group>
          <mesh position={[0, -0.12, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.12, 6, 12]} />
            <Mat color={c.limbs} roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.26, 0]} castShadow>
            <sphereGeometry args={[0.12, 20, 16]} />
            <Mat color={c.head} roughness={0.85} />
          </mesh>
        </group>
      );
    default: {
      const thin = c.extra === "book" || c.extra === "bee";
      const short = c.extra === "robodino";
      const hand =
        c.extra === "astronaut" ? "#dfe4ec" : c.extra === "book" ? "#ffffff" : c.extra === "bee" ? "#ffd23f" : c.extra === "pony" ? c.feet! : c.extra === "minion" ? "#1f2937" : c.extra === "bear" || c.extra === "ninjacat" || c.extra === "princessfox" ? c.head : c.limbs;
      const sleeve = c.extra === "bear" ? c.body : c.extra === "princessfox" ? c.body : c.extra === "ninjacat" ? c.body : null;
      return (
        <group scale={short ? 0.78 : 1}>
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[thin ? 0.045 : 0.09, 0.26, 6, 14]} />
            {c.extra === "robodino" ? <Shiny color={c.limbs} metalness={0.3} /> : c.extra === "bear" || c.extra === "ninjacat" || c.extra === "princessfox" ? <Fur color={c.limbs} /> : <Mat color={c.limbs} />}
          </mesh>
          {sleeve && (
            <mesh position={[0, -0.04, 0]} scale={c.extra === "princessfox" ? 1.25 : 1} castShadow>
              <sphereGeometry args={[0.12, 18, 14]} />
              <Mat color={sleeve} />
            </mesh>
          )}
          {c.extra === "astronaut" && (
            <mesh position={[0, -0.33, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.095, 0.025, 8, 24]} />
              <Mat color={c.accent} />
            </mesh>
          )}
          {c.extra === "ninjacat" && (
            <mesh position={[0, -0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.09, 0.022, 8, 24]} />
              <Mat color="#cbd5e1" />
            </mesh>
          )}
          {c.extra === "silkdragon" && (
            <mesh position={[0, -0.33, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.092, 0.018, 8, 24]} />
              <Gold />
            </mesh>
          )}
          {c.extra === "pony" ? (
            <mesh position={[0, -0.41, 0]} castShadow>
              <cylinderGeometry args={[0.095, 0.1, 0.1, 20]} />
              <Shiny color={hand} />
            </mesh>
          ) : (
            <mesh position={[0, -0.42, 0]} castShadow>
              <sphereGeometry args={[c.extra === "astronaut" ? 0.11 : thin ? 0.075 : 0.1, 18, 14]} />
              {c.extra === "bear" || c.extra === "ninjacat" || c.extra === "princessfox" ? <Fur color={hand} /> : <Mat color={hand} />}
            </mesh>
          )}
          {c.extra === "robodino" &&
            [-1, 0, 1].map((k) => (
              <mesh key={k} position={[0.045 * k, -0.52, 0.03]} rotation={[0.3, 0, 0]}>
                <coneGeometry args={[0.018, 0.06, 6]} />
                <Mat color="#ffffff" />
              </mesh>
            ))}
          {c.extra === "bee" && side === -1 && <Paintbrush />}
        </group>
      );
    }
  }
}

function Paintbrush() {
  return (
    <group position={[0, -0.44, 0.08]} rotation={[0.9, 0, -0.2]}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.016, 0.02, 0.3, 10]} />
        <Mat color="#b7793e" />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.022, 0.018, 0.06, 10]} />
        <Mat color="#cbd5e1" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <coneGeometry args={[0.024, 0.1, 10]} />
        <Mat color="#ec4899" />
      </mesh>
    </group>
  );
}

function Leg({ c, side }: { c: Character; side: -1 | 1 }) {
  switch (c.extra) {
    case "owl":
      return (
        <group>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.14, 6, 12]} />
            <Fur color={c.limbs} />
          </mesh>
          {[-1, 0, 1].map((k) => (
            <mesh key={k} position={[0.05 * k, -0.39, 0.08]} rotation={[Math.PI / 2 - 0.2, 0, 0.3 * k]}>
              <capsuleGeometry args={[0.025, 0.08, 4, 8]} />
              <Shiny color={c.accent} />
            </mesh>
          ))}
        </group>
      );
    case "pony":
      return (
        <group>
          <mesh position={[0, -0.2, 0]} castShadow>
            <capsuleGeometry args={[0.11, 0.18, 6, 14]} />
            <Mat color={c.limbs} />
          </mesh>
          <mesh position={[0, -0.37, 0.02]} castShadow>
            <cylinderGeometry args={[0.12, 0.13, 0.1, 20]} />
            <Shiny color={c.feet!} />
          </mesh>
        </group>
      );
    case "book":
      return (
        <group>
          <mesh position={[0, -0.08, 0]} castShadow>
            <capsuleGeometry args={[0.045, 0.5, 6, 12]} />
            <Mat color={c.limbs} />
          </mesh>
          <ShoeMesh color={c.feet!} />
        </group>
      );
    default: {
      const thin = c.extra === "bee";
      const fur = c.extra === "bear" || c.extra === "ninjacat" || c.extra === "princessfox";
      const legColor = c.legs ?? c.limbs;
      const foot = c.feet ?? (c.extra === "bee" ? "#2b2b33" : c.extra === "minion" ? "#1f2937" : c.limbs);
      return (
        <group>
          <mesh position={[0, -0.2, 0]} castShadow>
            <capsuleGeometry args={[thin ? 0.05 : c.extra === "robodino" ? 0.15 : 0.12, 0.2, 6, 14]} />
            {fur ? <Fur color={legColor} /> : c.extra === "robodino" ? <Shiny color={legColor} metalness={0.3} /> : <Mat color={legColor} />}
          </mesh>
          {c.extra === "bear" && (
            <mesh position={[0, -0.24, 0]}>
              <cylinderGeometry args={[0.128, 0.128, 0.14, 20]} />
              <Mat color="#ffffff" />
            </mesh>
          )}
          {c.extra === "robodino" ? (
            <group>
              <mesh position={[0, -0.36, 0.06]} scale={[1.1, 0.55, 1.35]} castShadow>
                <sphereGeometry args={[0.15, 18, 12]} />
                <Shiny color={legColor} metalness={0.3} />
              </mesh>
              {[-1, 0, 1].map((k) => (
                <mesh key={k} position={[0.06 * k, -0.38, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
                  <coneGeometry args={[0.025, 0.07, 6]} />
                  <Mat color="#ffffff" />
                </mesh>
              ))}
            </group>
          ) : (
            <ShoeMesh color={foot} stripe={c.extra === "bear" || c.extra === "astronaut" ? (c.extra === "bear" ? "#ffffff" : c.accent) : undefined} big={c.extra === "astronaut"} fur={fur && !c.feet} side={side} />
          )}
        </group>
      );
    }
  }
}

function ShoeMesh({ color, stripe, big, fur }: { color: string; stripe?: string; big?: boolean; fur?: boolean; side?: number }) {
  return (
    <group position={[0, -0.36, 0.06]}>
      <mesh scale={big ? [1.15, 0.7, 1.45] : [1, 0.6, 1.3]} castShadow>
        <sphereGeometry args={[0.14, 20, 14]} />
        {fur ? <Fur color={color} /> : <Shiny color={color} />}
      </mesh>
      {stripe && (
        <mesh position={[0, 0.0, 0.02]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1.3, 1]}>
          <torusGeometry args={[0.14, 0.016, 8, 28]} />
          <Mat color={stripe} />
        </mesh>
      )}
    </group>
  );
}

/** Bulutcha ostidan tushib turadigan kichik kamalak tomchilari. */
function CloudDrops() {
  const ref = useRef<THREE.Group>(null);
  useFrame((st) => {
    const g = ref.current;
    if (!g) return;
    g.children.forEach((m, i) => {
      const p = (st.clock.elapsedTime * 0.6 + i / 3) % 1;
      m.position.y = 0.5 - p * 0.5;
      m.scale.setScalar(p < 0.1 ? p * 10 : 1 - Math.max(0, p - 0.8) * 5);
    });
  });
  const colors = ["#93c5fd", "#c4b5fd", "#f9a8d4"];
  return (
    <group ref={ref}>
      {colors.map((col, i) => (
        <mesh key={col} position={[(i - 1) * 0.22, 0.4, 0.1]} scale={[0.8, 1.2, 0.8]}>
          <sphereGeometry args={[0.035, 12, 10]} />
          <meshStandardMaterial color={col} transparent opacity={0.85} roughness={0.1} emissive={col} emissiveIntensity={0.3} />
        </mesh>
      ))}
    </group>
  );
}
