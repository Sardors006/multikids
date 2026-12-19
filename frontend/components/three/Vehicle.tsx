"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { CHARACTER_BY_ID, rewardLook, type RewardId } from "@/lib/data";
import { RewardItem, RewardSlot, headItemHeight } from "./Rewards";
import { CarPodium, CarRainbow, CarStars } from "./RewardExtras";
import type { MascotProps } from "./Mascot";

// Mashina ko'rinishidagi qahramonlar (o'zimizning dizayn): poyga mashinasi va yuk (tortuvchi) mashina.
// Ko'zlar old oynada, og'iz old bamperda; g'ildiraklar aylanadi, kayfiyatga qarab sakraydi, aylanadi yoki "xafa" bo'lib cho'kadi.

function Mat({ color, ...rest }: { color: string } & Partial<THREE.MeshStandardMaterialParameters>) {
  return <meshStandardMaterial color={color} roughness={0.4} metalness={0.15} {...rest} />;
}

const WHEELS: [number, number][] = [
  [-1, 1],
  [1, 1],
  [-1, -1],
  [1, -1],
];

export function VehicleMascot({ id, mood, equipped, reaction, reducedMotion }: MascotProps) {
  const c = CHARACTER_BY_ID[id];
  const truck = c.extra === "towtruck";
  const root = useRef<THREE.Group>(null);
  const chassis = useRef<THREE.Group>(null);
  const wheels = useRef<(THREE.Group | null)[]>([]);
  const eyes = useRef<THREE.Group>(null);
  const pupils = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Group>(null);
  const hook = useRef<THREE.Group>(null);
  const react = useRef({ nonce: -1, at: -10, kickAt: null as number | null });
  const blink = useRef({ next: 2.5, until: 0 });
  const has = (r: RewardId) => equipped.includes(r);
  const look = (r: RewardId) => rewardLook(id, r).model;

  // O'lchamlar: yuk mashinasi balandroq kabinali
  const bodyY = truck ? 0.55 : 0.45;
  const cabY = truck ? 1.08 : 0.82;
  const cabZ = truck ? 0.42 : -0.05;
  const cabH = truck ? 0.66 : 0.38;
  const cabFront = cabZ + (truck ? 0.47 : 0.5);
  const roofY = cabY + cabH / 2;
  const rearZ = truck ? -1.1 : -1.05;
  const frontZ = truck ? 1.1 : 1.05;
  // Tuning: katta g'ildiraklar kuzovni ko'taradi, har bir mukofot mashinani biroz kattalashtiradi
  const bigWheels = has("shoes");
  const ws = bigWheels ? 1.22 : 1;
  const lift = 0.3 * (ws - 1);
  const grow = 1 + Math.min(equipped.length, 20) * 0.006;
  const neon = useRef<THREE.MeshStandardMaterial>(null);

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

    let y = Math.abs(Math.sin(t * 2.2)) * 0.015 * k; // dvigatel titrashi
    let spin = 0;
    let tiltZ = 0;
    let tiltX = 0;
    let wheelSpeed = 0.6;
    let smile = 0.8;
    let mouthW = 1;
    let eyeOpen = 1;

    switch (mood) {
      case "thinking":
        tiltZ = 0.06;
        smile = 0.2;
        mouthW = 0.7;
        wheelSpeed = 0;
        break;
      case "happy":
        y = Math.abs(Math.sin(t * 7)) * 0.16 * k;
        tiltX = -Math.abs(Math.sin(t * 7)) * 0.08 * k;
        wheelSpeed = 9;
        smile = 1;
        mouthW = 1.3;
        break;
      case "sad":
        y = -0.05;
        tiltX = 0.08;
        wheelSpeed = 0;
        smile = -0.8;
        mouthW = 0.75;
        eyeOpen = 0.5;
        break;
      case "celebrating":
        y = Math.abs(Math.sin(t * 6)) * 0.28 * k;
        spin = since < 1.3 ? THREE.MathUtils.smootherstep(since, 0, 1.3) * Math.PI * 2 * (reducedMotion ? 0 : 1) : 0;
        wheelSpeed = 12;
        smile = 1;
        mouthW = 1.4;
        break;
      case "wearing_rewards":
        spin = Math.sin(t * 0.8) * 0.25 * k;
        smile = 0.9;
        mouthW = 1.15;
        break;
    }

    const b = blink.current;
    if (t > b.next) {
      b.until = t + 0.12;
      b.next = t + 2 + Math.random() * 3;
    }
    if (t < b.until) eyeOpen = 0.08;

    const px = state.pointer.x;
    const py = state.pointer.y;
    if (root.current) {
      root.current.position.y = damp(root.current.position.y, y, 10);
      // Biroz yon tomondan (3/4 ko'rinish) turadi, ko'rsatkichga qarab buriladi
      const base = -0.42;
      root.current.rotation.y = mood === "celebrating" && spin ? base + spin : damp(root.current.rotation.y, base + spin + px * 0.3 * k, 4);
    }
    if (chassis.current) {
      chassis.current.rotation.z = damp(chassis.current.rotation.z, tiltZ, 6);
      chassis.current.rotation.x = damp(chassis.current.rotation.x, tiltX, 8);
    }
    for (const w of wheels.current) if (w) w.rotation.x += wheelSpeed * dt * k;
    if (eyes.current) eyes.current.scale.y = damp(eyes.current.scale.y, eyeOpen, 25);
    if (pupils.current) {
      pupils.current.position.x = damp(pupils.current.position.x, px * 0.03, 8);
      pupils.current.position.y = damp(pupils.current.position.y, py * 0.02, 8);
    }
    if (mouth.current) {
      mouth.current.scale.y = damp(mouth.current.scale.y, smile, 8);
      mouth.current.scale.x = damp(mouth.current.scale.x, mouthW, 8);
    }
    if (hook.current) hook.current.rotation.x = Math.sin(t * 2.4) * 0.18 * k;
    if (neon.current) neon.current.emissiveIntensity = 1.4 + Math.sin(t * 3) * 0.5;
  });

  return (
    <group ref={root} scale={grow}>
      {/* G'ildiraklar */}
      {WHEELS.map(([sx, sz], i) => (
        <group key={i} position={[0.74 * sx + (bigWheels ? 0.04 * sx : 0), 0.3 * ws, (truck ? 0.72 : 0.68) * sz]} scale={ws}>
          <group ref={(g) => void (wheels.current[i] = g)}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.3, 0.3, 0.26, 28]} />
              <Mat color="#1f2329" roughness={0.8} metalness={0} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]} position={[0.135 * sx, 0, 0]}>
              <cylinderGeometry args={[0.16, 0.16, 0.02, 20]} />
              <Mat color={has("watch") ? "#facc15" : truck ? "#c9ced6" : c.accent} metalness={has("watch") ? 0.9 : 0.6} roughness={0.25} />
            </mesh>
            {[0, 1, 2].map((j) => (
              <mesh key={j} position={[0.148 * sx, 0, 0]} rotation={[(j * Math.PI) / 3, 0, 0]}>
                <boxGeometry args={[0.01, 0.28, 0.04]} />
                <Mat color={has("watch") ? "#fde68a" : "#8a919c"} metalness={0.8} />
              </mesh>
            ))}
          </group>
        </group>
      ))}

      <group position={[0, lift, 0]}>
      <group ref={chassis}>
        {/* Neon (tuning) */}
        {has("belt") && (
          <mesh position={[0, bodyY - 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.55, truck ? 2.25 : 2.15]} />
            <meshStandardMaterial ref={neon} color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.6} transparent opacity={0.75} side={THREE.DoubleSide} />
          </mesh>
        )}
        {/* Asosiy kuzov */}
        <RoundedBox args={[1.5, truck ? 0.5 : 0.42, truck ? 2.2 : 2.1]} radius={0.16} smoothness={4} position={[0, bodyY, 0]} castShadow>
          <Mat color={c.body} />
        </RoundedBox>
        {/* Kabina */}
        <RoundedBox args={[truck ? 1.26 : 1.1, cabH, truck ? 0.95 : 1.0]} radius={truck ? 0.14 : 0.17} smoothness={4} position={[0, cabY, cabZ]} castShadow>
          <Mat color={c.head} />
        </RoundedBox>

        {/* Old oyna — ko'zlar shu yerda */}
        <group position={[0, cabY + (truck ? 0.04 : 0.01), cabFront + 0.005]}>
          <RoundedBox args={[truck ? 1.08 : 0.94, truck ? 0.44 : 0.27, 0.02]} radius={0.01} smoothness={2}>
            <meshStandardMaterial color="#f8fbff" roughness={0.15} metalness={0.05} />
          </RoundedBox>
          <group ref={eyes}>
            {[-1, 1].map((s) => (
              <group key={s} position={[(truck ? 0.25 : 0.22) * s, 0, 0.02]}>
                <mesh scale={[1, truck ? 1.25 : 0.85, 0.3]}>
                  <sphereGeometry args={[truck ? 0.15 : 0.13, 20, 14]} />
                  <meshStandardMaterial color="#ffffff" roughness={0.3} />
                </mesh>
              </group>
            ))}
            <group ref={pupils}>
              {[-1, 1].map((s) => (
                <group key={s} position={[(truck ? 0.25 : 0.22) * s, -0.005, 0.06]}>
                  <mesh scale={[1, 1, 0.4]}>
                    <sphereGeometry args={[truck ? 0.085 : 0.075, 16, 12]} />
                    <Mat color={c.iris ?? "#1e56c8"} roughness={0.2} metalness={0} />
                  </mesh>
                  <mesh position={[0, 0, 0.02]} scale={[1, 1, 0.4]}>
                    <sphereGeometry args={[truck ? 0.045 : 0.04, 12, 10]} />
                    <Mat color="#111318" metalness={0} />
                  </mesh>
                  <mesh position={[0.02, 0.025, 0.04]}>
                    <sphereGeometry args={[0.013, 8, 6]} />
                    <meshBasicMaterial color="#ffffff" />
                  </mesh>
                </group>
              ))}
            </group>
          </group>
          {/* Qovoqlar (qoshlar) */}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[(truck ? 0.25 : 0.22) * s, truck ? 0.2 : 0.13, 0.03]} rotation={[0, 0, -0.12 * s]}>
              <boxGeometry args={[truck ? 0.3 : 0.26, 0.04, 0.03]} />
              <Mat color={truck ? "#1f6f68" : "#c4560f"} />
            </mesh>
          ))}
        </group>

        {/* Old bamper: og'iz va faralar */}
        <group position={[0, bodyY - 0.02, (truck ? 1.1 : 1.05) + 0.005]}>
          <group ref={mouth} position={[0, 0.02, 0]}>
            <mesh rotation={[0, 0, Math.PI]} scale={[2.6, 1.3, 1]}>
              <torusGeometry args={[0.09, 0.022, 8, 24, Math.PI]} />
              <Mat color="#3b1d1d" metalness={0} />
            </mesh>
          </group>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.56 * s, 0.06, -0.02]} scale={[1, 0.8, 0.4]}>
              <sphereGeometry args={[0.08, 16, 12]} />
              <meshStandardMaterial color="#fff6c8" emissive="#ffe27a" emissiveIntensity={0.5} />
            </mesh>
          ))}
        </group>

        {truck ? (
          <>
            {/* Tom chirog'i */}
            <mesh position={[0, roofY + 0.06, cabZ]}>
              <boxGeometry args={[0.46, 0.1, 0.16]} />
              <Mat color={c.accent} emissive={c.accent} emissiveIntensity={0.45} />
            </mesh>
            {/* Orqadagi ko'targich (strela) va ilgak */}
            <mesh position={[0, 1.05, -0.55]} rotation={[0.55, 0, 0]} castShadow>
              <boxGeometry args={[0.16, 0.8, 0.16]} />
              <Mat color="#59606b" metalness={0.5} />
            </mesh>
            <group ref={hook} position={[0, 1.36, -0.78]}>
              <mesh position={[0, -0.2, 0]}>
                <cylinderGeometry args={[0.012, 0.012, 0.4, 6]} />
                <Mat color="#2b2f36" />
              </mesh>
              <mesh position={[0, -0.44, 0.03]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.07, 0.022, 8, 20, Math.PI * 1.4]} />
                <Mat color="#c9ced6" metalness={0.7} roughness={0.25} />
              </mesh>
            </group>
            {/* Yon tomondagi chiziq */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[0.755 * s, bodyY, 0]}>
                <boxGeometry args={[0.01, 0.1, 1.9]} />
                <Mat color={c.accent} />
              </mesh>
            ))}
          </>
        ) : (
          <>
            {/* Orqa qanot (spoyler) */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[0.42 * s, 0.78, -0.92]}>
                <boxGeometry args={[0.06, 0.26, 0.08]} />
                <Mat color="#1f2329" />
              </mesh>
            ))}
            <RoundedBox args={[1.3, 0.06, 0.3]} radius={0.025} smoothness={2} position={[0, 0.92, -0.95]} castShadow>
              <Mat color={c.accent} />
            </RoundedBox>
            {/* Kapot bo'ylab ikki chiziq va yon tomonda raqam doirasi */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[0.16 * s, bodyY + 0.215, 0.55]}>
                <boxGeometry args={[0.1, 0.01, 0.9]} />
                <Mat color={c.accent} />
              </mesh>
            ))}
            {[-1, 1].map((s) => (
              <group key={s} position={[0.755 * s, bodyY + 0.02, -0.05]} rotation={[0, (Math.PI / 2) * s, 0]}>
                <mesh>
                  <circleGeometry args={[0.16, 24]} />
                  <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} />
                </mesh>
                <mesh position={[0, 0, 0.005]}>
                  <ringGeometry args={[0.1, 0.135, 24]} />
                  <meshStandardMaterial color={c.accent} side={THREE.DoubleSide} />
                </mesh>
              </group>
            ))}
          </>
        )}

        {/* Mukofotlar: kepka va toj tomda, ko'zoynak oynada, kubok kapotda */}
        <RewardSlot active={has("cap")} position={[0, roofY - 0.02, cabZ]}>
          <RewardItem model={look("cap")} />
        </RewardSlot>
        <RewardSlot active={has("crown")} position={[0, roofY + (has("cap") ? headItemHeight(look("cap")) : 0.02), cabZ]}>
          <RewardItem model={look("crown")} />
        </RewardSlot>
        <RewardSlot active={has("glasses")} position={[0, cabY + 0.02, cabFront + 0.08]}>
          <RewardItem model={look("glasses")} />
        </RewardSlot>
        <RewardSlot active={has("clothing")} position={[-0.48, bodyY + 0.2, 0.55]}>
          <RewardItem model={look("clothing")} />
        </RewardSlot>
        <RewardSlot active={has("trophy")} position={[0.45, bodyY + 0.22, 0.7]}>
          <RewardItem model={look("trophy")} />
        </RewardSlot>
        {/* Tuning qismlari */}
        <RewardSlot active={has("backpack")} position={[0, bodyY + (truck ? 0.25 : 0.21), rearZ + 0.14]}>
          <RewardItem model={look("backpack")} />
        </RewardSlot>
        <RewardSlot active={has("balloon")} position={[0, bodyY + (truck ? 0.25 : 0.21), truck ? -0.45 : -0.5]}>
          <RewardItem model={look("balloon")} />
        </RewardSlot>
        <RewardSlot active={has("badge")} position={[0.765, bodyY, truck ? -0.3 : 0.35]}>
          <RewardItem model={look("badge")} />
        </RewardSlot>
        <RewardSlot active={has("pet")} position={[0, bodyY - 0.1, rearZ]}>
          <RewardItem model={look("pet")} />
        </RewardSlot>
        <RewardSlot active={has("gift")} position={[-0.32, bodyY + (truck ? 0.25 : 0.21), truck ? 0.92 : 0.78]}>
          <group scale={0.8}>
            <RewardItem model={look("gift")} />
          </group>
        </RewardSlot>
        <RewardSlot active={has("flower")} position={[0, bodyY - 0.08, frontZ + 0.02]}>
          <RewardItem model={look("flower")} />
        </RewardSlot>
        <RewardSlot active={has("headphones")} position={[0.42, roofY - 0.02, cabZ]}>
          <RewardItem model={look("headphones")} />
        </RewardSlot>
        <RewardSlot active={has("wings")} position={[0, bodyY + 0.05, -0.15]}>
          <RewardItem model={look("wings")} />
        </RewardSlot>
      </group>
      </group>

      <RewardSlot active={has("ball")} position={[1.05, 0, 0.9]}>
        <RewardItem model={look("ball")} kick={react} />
      </RewardSlot>
      <RewardSlot active={has("podium")} position={[0, 0, 0]}>
        <CarPodium />
      </RewardSlot>
      <RewardSlot active={has("stars")} position={[0, 0.95, 0]}>
        <CarStars />
      </RewardSlot>
      <RewardSlot active={has("rainbow")} position={[0, 0.15, -1.45]}>
        <CarRainbow />
      </RewardSlot>
    </group>
  );
}

