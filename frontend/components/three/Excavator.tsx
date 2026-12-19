"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { CHARACTER_BY_ID, rewardLook, type RewardId } from "@/lib/data";
import { RewardItem, RewardSlot, headItemHeight } from "./Rewards";
import { CarPodium, CarRainbow, CarStars } from "./RewardExtras";
import type { MascotProps } from "./Mascot";

// "Quruvchi Ekskavator" — o‘zimizning dizayn. Ko‘zlar kabina oynasida, og‘iz old panelda.
// Kayfiyatga qarab: xursand bo‘lsa cho‘michini ko‘tarib silkitadi va zanjirlari yuradi, xafa bo‘lsa cho‘michi yerga tushadi,
// o‘ylaganda cho‘mich bilan "boshini qashiydi", bayramda kabinasi aylanadi.

function Mat({ color, ...rest }: { color: string } & Partial<THREE.MeshStandardMaterialParameters>) {
  return <meshStandardMaterial color={color} roughness={0.42} metalness={0.12} {...rest} />;
}

const WHEEL_Z = [-0.66, -0.22, 0.22, 0.66];
const TREAD = 14;

export function ExcavatorMascot({ id, mood, equipped, reaction, reducedMotion }: MascotProps) {
  const c = CHARACTER_BY_ID[id];
  const root = useRef<THREE.Group>(null);
  const turret = useRef<THREE.Group>(null);
  const boom = useRef<THREE.Group>(null);
  const stick = useRef<THREE.Group>(null);
  const bucket = useRef<THREE.Group>(null);
  const treads = useRef<(THREE.Group | null)[]>([]);
  const wheels = useRef<(THREE.Group | null)[]>([]);
  const lids = useRef<THREE.Group>(null);
  const pupils = useRef<THREE.Group>(null);
  const brows = useRef<(THREE.Group | null)[]>([]);
  const mouth = useRef<THREE.Group>(null);
  const smoke = useRef<THREE.Group>(null);
  const neon = useRef<THREE.MeshStandardMaterial>(null);
  const react = useRef({ nonce: -1, at: -10, kickAt: null as number | null });
  const blink = useRef({ next: 2.5, until: 0 });
  const travel = useRef(0);
  const has = (r: RewardId) => equipped.includes(r);
  const look = (r: RewardId) => rewardLook(id, r).model;

  const bigTracks = has("shoes");
  const ts = bigTracks ? 1.18 : 1;
  const lift = 0.45 * (ts - 1);
  // Kadrga sig‘ishi uchun boshqa mashinalardan biroz kichikroq
  const grow = 0.84 * (1 + Math.min(equipped.length, 20) * 0.006);
  const gold = has("watch");

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 1 / 20);
    const k = reducedMotion ? 0.3 : 1;
    const r = react.current;
    if (reaction.nonce !== r.nonce) {
      r.nonce = reaction.nonce;
      r.at = t;
    }
    const since = t - r.at;
    const damp = (cur: number, target: number, speed = 7) => THREE.MathUtils.damp(cur, target, speed, dt);

    let y = Math.abs(Math.sin(t * 2.4)) * 0.012 * k;
    let spin = 0;
    let boomA = -0.55 + Math.sin(t * 1.1) * 0.06 * k;
    let stickA = 1.25 + Math.sin(t * 1.1 + 1) * 0.06 * k;
    let bucketA = 0.5;
    let speed = 0.2;
    let smile = 0.8;
    let eyeOpen = 1;
    let brow = 0;
    let browTilt = 0;
    let turretY = Math.sin(t * 0.5) * 0.12 * k;
    switch (mood) {
      case "thinking":
        // Cho‘mich bilan kabina tepasini qashiydi
        boomA = -1.05;
        stickA = 2.3 + Math.sin(t * 6) * 0.12 * k;
        bucketA = 1.4;
        smile = 0.2;
        brow = 0.03;
        browTilt = -0.25;
        turretY = 0.25;
        speed = 0;
        break;
      case "happy":
        y = Math.abs(Math.sin(t * 7)) * 0.12 * k;
        boomA = -1.0 + Math.sin(t * 9) * 0.15 * k;
        stickA = 0.7 + Math.sin(t * 9 + 1) * 0.25 * k;
        bucketA = -0.3 + Math.sin(t * 12) * 0.4 * k;
        speed = 3.5;
        smile = 1;
        eyeOpen = 0.5;
        brow = 0.04;
        turretY = Math.sin(t * 5) * 0.25 * k;
        break;
      case "sad":
        y = -0.03;
        boomA = 0.05;
        stickA = 1.55;
        bucketA = 1.1;
        speed = 0;
        smile = -0.8;
        eyeOpen = 0.5;
        browTilt = 0.4;
        turretY = 0;
        break;
      case "celebrating":
        y = Math.abs(Math.sin(t * 6)) * 0.2 * k;
        spin = since < 1.6 ? THREE.MathUtils.smootherstep(since, 0, 1.6) * Math.PI * 2 * (reducedMotion ? 0 : 1) : 0;
        boomA = -1.15 + Math.sin(t * 8) * 0.12 * k;
        stickA = 0.5;
        bucketA = -0.6 + Math.sin(t * 10) * 0.4 * k;
        speed = 4;
        smile = 1;
        brow = 0.05;
        turretY = 0;
        break;
      case "wearing_rewards":
        boomA = -0.9;
        stickA = 0.9;
        bucketA = 0;
        smile = 0.9;
        turretY = Math.sin(t * 0.8) * 0.3 * k;
        break;
    }
    const b = blink.current;
    if (t > b.next) {
      b.until = t + 0.12;
      b.next = t + 2 + Math.random() * 3;
    }
    if (t < b.until) eyeOpen = 0.08;

    const px = state.pointer.x;
    if (root.current) {
      root.current.position.y = damp(root.current.position.y, y, 10);
      root.current.rotation.y = damp(root.current.rotation.y, -0.42 + px * 0.3 * k, 4);
    }
    if (turret.current) turret.current.rotation.y = spin ? spin : damp(turret.current.rotation.y, turretY, 4);
    if (boom.current) boom.current.rotation.x = damp(boom.current.rotation.x, boomA, 6);
    if (stick.current) stick.current.rotation.x = damp(stick.current.rotation.x, stickA, 6);
    if (bucket.current) bucket.current.rotation.x = damp(bucket.current.rotation.x, bucketA, 8);
    // Zanjir tishlari va g‘ildiraklar aylanadi
    travel.current += speed * dt * k;
    for (const g of treads.current) {
      if (!g) continue;
      g.children.forEach((m, i) => {
        const p = (((i / TREAD + travel.current * 0.25) % 1) + 1) % 1;
        // Zanjir aylana bo‘ylab: tepada oldinga, pastda orqaga
        const z = p < 0.5 ? -0.86 + p * 2 * 1.72 : 0.86 - (p - 0.5) * 2 * 1.72;
        m.position.set(0, p < 0.5 ? 0.215 : -0.215, z);
      });
    }
    for (const w of wheels.current) if (w) w.rotation.x += speed * dt * k * 1.6;
    if (lids.current) lids.current.scale.y = damp(lids.current.scale.y, eyeOpen, 25);
    if (pupils.current) pupils.current.position.x = damp(pupils.current.position.x, px * 0.03, 8);
    brows.current.forEach((g, i) => {
      if (!g) return;
      const s = i ? 1 : -1;
      g.position.y = damp(g.position.y, 0.17 + brow, 10);
      g.rotation.z = damp(g.rotation.z, mood === "thinking" ? (s > 0 ? browTilt : 0) : browTilt * s, 10);
    });
    if (mouth.current) mouth.current.scale.y = damp(mouth.current.scale.y, smile, 8);
    if (smoke.current) {
      const on = mood === "happy" || mood === "celebrating";
      smoke.current.children.forEach((m, i) => {
        const p = (t * 0.9 + i / 3) % 1;
        m.position.set(Math.sin(i * 2) * 0.04, p * 0.5, 0);
        m.scale.setScalar(on ? 0.5 + p * 0.9 : 0.001);
        ((m as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = 0.55 * (1 - p);
      });
    }
    if (neon.current) neon.current.emissiveIntensity = 1.4 + Math.sin(t * 3) * 0.5;
  });

  // Kabina o‘ng tomonda (kameraga yaqin), strela chap tomonda — cho‘mich ko‘zlarni to‘smaydi
  const cabX = 0.22;
  const cabY = 1.17;
  const cabZ = 0.2;
  const roofY = cabY + 0.38;

  return (
    <group ref={root} scale={grow}>
      {/* Zanjirli yurish qismi */}
      {[-1, 1].map((s) => (
        <group key={s} position={[0.6 * s, 0.25 * ts, 0]} scale={ts}>
          <RoundedBox args={[0.34, 0.4, 1.75]} radius={0.17} smoothness={6} castShadow>
            <Mat color="#30353d" roughness={0.85} metalness={0} />
          </RoundedBox>
          <group ref={(g) => void (treads.current[s < 0 ? 0 : 1] = g)}>
            {Array.from({ length: TREAD }, (_, i) => (
              <mesh key={i}>
                <boxGeometry args={[0.36, 0.035, 0.07]} />
                <Mat color="#1c1f24" roughness={0.9} metalness={0} />
              </mesh>
            ))}
          </group>
          {WHEEL_Z.map((z, i) => (
            <group key={z} position={[0.175 * s, 0, z]} ref={(g) => void (wheels.current[(s < 0 ? 0 : 4) + i] = g)}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.13, 0.13, 0.03, 22]} />
                <Mat color={gold ? "#facc15" : "#9aa3b0"} metalness={gold ? 0.9 : 0.6} roughness={0.25} />
              </mesh>
              <mesh position={[0.016 * s, 0, 0]}>
                <boxGeometry args={[0.005, 0.2, 0.035]} />
                <Mat color={gold ? "#fde68a" : "#6b7280"} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      {/* Zanjirlar orasidagi rama */}
      <mesh position={[0, 0.3 * ts + lift * 0.2, 0]} castShadow>
        <boxGeometry args={[0.9, 0.2, 1.3]} />
        <Mat color="#3a4049" />
      </mesh>
      {has("belt") && (
        <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.7, 2.1]} />
          <meshStandardMaterial ref={neon} color="#22d3ee" emissive="#06b6d4" emissiveIntensity={1.6} transparent opacity={0.75} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Aylanuvchi yuqori qism */}
      <group position={[0, lift, 0]}>
        <group ref={turret}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 0.12, 32]} />
            <Mat color="#2b2f36" metalness={0.4} />
          </mesh>
          <RoundedBox args={[1.3, 0.36, 1.55]} radius={0.12} smoothness={4} position={[0, 0.72, -0.05]} castShadow>
            <Mat color={c.body} />
          </RoundedBox>
          {/* Orqa qarshi og‘irlik va tutun trubasi */}
          <RoundedBox args={[1.3, 0.42, 0.38]} radius={0.16} smoothness={4} position={[0, 0.82, -0.72]} castShadow>
            <Mat color="#e0a800" />
          </RoundedBox>
          {[-0.36, -0.22, -0.08].map((x) => (
            <mesh key={x} position={[0.35 + x, 0.91, -0.25]}>
              <boxGeometry args={[0.05, 0.01, 0.4]} />
              <Mat color="#2b2f36" />
            </mesh>
          ))}
          <group position={[0.45, 0.9, -0.5]}>
            <mesh position={[0, 0.16, 0]}>
              <cylinderGeometry args={[0.04, 0.045, 0.32, 14]} />
              <Mat color="#6b7280" metalness={0.7} roughness={0.3} />
            </mesh>
            <group ref={smoke} position={[0, 0.34, 0]}>
              {[0, 1, 2].map((i) => (
                <mesh key={i}>
                  <sphereGeometry args={[0.06, 12, 10]} />
                  <meshStandardMaterial color="#e5e7eb" transparent opacity={0.5} depthWrite={false} />
                </mesh>
              ))}
            </group>
          </group>
          {/* Ogohlantiruvchi chiziqlar */}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.655 * s, 0.72, -0.05]} rotation={[0, (Math.PI / 2) * s, 0]}>
              <planeGeometry args={[1.3, 0.08]} />
              <Mat color="#1f2937" side={THREE.DoubleSide} />
            </mesh>
          ))}

          {/* Kabina */}
          <RoundedBox args={[0.74, 0.76, 0.78]} radius={0.12} smoothness={4} position={[cabX, cabY, cabZ]} castShadow>
            <Mat color={c.head} />
          </RoundedBox>
          <mesh position={[cabX + 0.375, cabY + 0.06, cabZ - 0.02]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[0.5, 0.42]} />
            <meshStandardMaterial color="#bfe3ff" roughness={0.1} metalness={0.2} side={THREE.DoubleSide} />
          </mesh>
          {/* Old oyna: ko‘zlar shu yerda */}
          <group position={[cabX, cabY + 0.08, cabZ + 0.395]}>
            <RoundedBox args={[0.6, 0.46, 0.02]} radius={0.02} smoothness={2}>
              <meshStandardMaterial color="#eef8ff" roughness={0.12} metalness={0.05} />
            </RoundedBox>
            <group ref={lids}>
              {[-1, 1].map((s) => (
                <mesh key={s} position={[0.14 * s, -0.01, 0.02]} scale={[1, 1.15, 0.3]}>
                  <sphereGeometry args={[0.12, 22, 16]} />
                  <meshStandardMaterial color="#ffffff" roughness={0.3} />
                </mesh>
              ))}
              <group ref={pupils}>
                {[-1, 1].map((s) => (
                  <group key={s} position={[0.14 * s, -0.02, 0.055]}>
                    <mesh scale={[1, 1.1, 0.4]}>
                      <sphereGeometry args={[0.07, 18, 14]} />
                      <Mat color={c.iris ?? "#1e56c8"} roughness={0.2} metalness={0} />
                    </mesh>
                    <mesh position={[0, 0, 0.02]} scale={[1, 1.1, 0.4]}>
                      <sphereGeometry args={[0.038, 14, 10]} />
                      <Mat color="#111318" metalness={0} />
                    </mesh>
                    <mesh position={[0.022, 0.028, 0.04]}>
                      <sphereGeometry args={[0.015, 8, 6]} />
                      <meshBasicMaterial color="#ffffff" />
                    </mesh>
                  </group>
                ))}
              </group>
            </group>
            {[-1, 1].map((s, i) => (
              <group key={s} position={[0.14 * s, 0.17, 0.03]} ref={(g) => void (brows.current[i] = g)}>
                <mesh rotation={[0, 0, -0.1 * s]}>
                  <boxGeometry args={[0.2, 0.035, 0.03]} />
                  <Mat color="#8a5a00" />
                </mesh>
              </group>
            ))}
          </group>
          {/* Old panel: og‘iz va faralar */}
          <group position={[cabX, cabY - 0.27, cabZ + 0.4]}>
            <group ref={mouth}>
              <mesh rotation={[0, 0, Math.PI]} scale={[1.9, 1.2, 1]}>
                <torusGeometry args={[0.07, 0.018, 8, 24, Math.PI]} />
                <Mat color="#3b1d1d" metalness={0} />
              </mesh>
            </group>
          </group>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[0.05 + 0.45 * s, 0.78, 0.74]} scale={[1, 0.8, 0.4]}>
              <sphereGeometry args={[0.07, 16, 12]} />
              <meshStandardMaterial color="#fff6c8" emissive="#ffe27a" emissiveIntensity={0.5} />
            </mesh>
          ))}

          {/* Strela (boom) → dasta (stick) → cho‘mich (bucket) */}
          <group position={[-0.36, 0.95, 0.55]}>
            <group ref={boom}>
              <mesh position={[0, 0, 0.48]} castShadow>
                <boxGeometry args={[0.2, 0.2, 1.0]} />
                <Mat color={c.body} />
              </mesh>
              <mesh position={[0, -0.13, 0.35]} rotation={[0.05, 0, 0]}>
                <cylinderGeometry args={[0.035, 0.035, 0.6, 10]} />
                <Mat color="#cbd5e1" metalness={0.85} roughness={0.2} />
              </mesh>
              <group position={[0, 0, 0.96]}>
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.07, 0.07, 0.24, 16]} />
                  <Mat color="#2b2f36" metalness={0.5} />
                </mesh>
                <group ref={stick}>
                  <mesh position={[0, 0, 0.36]} castShadow>
                    <boxGeometry args={[0.16, 0.16, 0.74]} />
                    <Mat color="#e8ad00" />
                  </mesh>
                  <group position={[0, 0, 0.72]}>
                    <mesh rotation={[0, 0, Math.PI / 2]}>
                      <cylinderGeometry args={[0.055, 0.055, 0.22, 14]} />
                      <Mat color="#2b2f36" metalness={0.5} />
                    </mesh>
                    <group ref={bucket}>
                      <mesh position={[0, -0.08, 0.12]} rotation={[0, Math.PI / 2, 0]} castShadow>
                        <cylinderGeometry args={[0.2, 0.2, 0.36, 22, 1, false, 0, Math.PI]} />
                        <Mat color="#4b5563" metalness={0.5} roughness={0.35} side={THREE.DoubleSide} />
                      </mesh>
                      {[-1, 1].map((s) => (
                        <mesh key={s} position={[0.18 * s, -0.08, 0.12]} rotation={[0, Math.PI / 2, 0]}>
                          <circleGeometry args={[0.2, 22, 0, Math.PI]} />
                          <Mat color="#374151" side={THREE.DoubleSide} />
                        </mesh>
                      ))}
                      {[-0.12, -0.04, 0.04, 0.12].map((x) => (
                        <mesh key={x} position={[x, -0.29, 0.13]} rotation={[Math.PI, 0, 0]}>
                          <coneGeometry args={[0.025, 0.07, 6]} />
                          <Mat color="#d1d5db" metalness={0.8} roughness={0.2} />
                        </mesh>
                      ))}
                    </group>
                  </group>
                </group>
              </group>
            </group>
          </group>

          {/* Mukofotlar va tuning */}
          <RewardSlot active={has("cap")} position={[cabX, roofY - 0.02, cabZ]}>
            <RewardItem model={look("cap")} />
          </RewardSlot>
          <RewardSlot active={has("crown")} position={[cabX, roofY + (has("cap") ? headItemHeight(look("cap")) : 0.02), cabZ]}>
            <RewardItem model={look("crown")} />
          </RewardSlot>
          <RewardSlot active={has("glasses")} position={[cabX, cabY + 0.07, cabZ + 0.47]}>
            <RewardItem model={look("glasses")} />
          </RewardSlot>
          <RewardSlot active={has("headphones")} position={[cabX - 0.24, roofY - 0.02, cabZ - 0.1]}>
            <RewardItem model={look("headphones")} />
          </RewardSlot>
          <RewardSlot active={has("badge")} position={[0.66, 0.74, -0.3]}>
            <group>
              <RewardItem model={look("badge")} />
            </group>
          </RewardSlot>
          <RewardSlot active={has("clothing")} position={[-0.6, 0.9, 0.4]}>
            <RewardItem model={look("clothing")} />
          </RewardSlot>
          <RewardSlot active={has("trophy")} position={[-0.4, 0.9, -0.42]}>
            <RewardItem model={look("trophy")} />
          </RewardSlot>
          <RewardSlot active={has("backpack")} position={[0, 1.03, -0.7]}>
            <RewardItem model={look("backpack")} />
          </RewardSlot>
          <RewardSlot active={has("balloon")} position={[0.15, 0.9, -0.42]}>
            <group scale={0.8}>
              <RewardItem model={look("balloon")} />
            </group>
          </RewardSlot>
          <RewardSlot active={has("pet")} position={[0, 0.72, -0.95]}>
            <RewardItem model={look("pet")} />
          </RewardSlot>
          <RewardSlot active={has("gift")} position={[-0.12, 0.9, 0.05]}>
            <group scale={0.7}>
              <RewardItem model={look("gift")} />
            </group>
          </RewardSlot>
          <RewardSlot active={has("flower")} position={[0.05, 0.62, 0.73]}>
            <RewardItem model={look("flower")} />
          </RewardSlot>
          <RewardSlot active={has("wings")} position={[0, 0.7, -0.1]}>
            <RewardItem model={look("wings")} />
          </RewardSlot>
        </group>
      </group>

      <RewardSlot active={has("ball")} position={[1.05, 0, 0.95]}>
        <RewardItem model={look("ball")} kick={react} />
      </RewardSlot>
      <RewardSlot active={has("podium")} position={[0, 0, 0]}>
        <CarPodium />
      </RewardSlot>
      <RewardSlot active={has("stars")} position={[0, 1.1, 0]}>
        <CarStars />
      </RewardSlot>
      <RewardSlot active={has("rainbow")} position={[0, 0.15, -1.45]}>
        <CarRainbow />
      </RewardSlot>
    </group>
  );
}
