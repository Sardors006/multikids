"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { RewardModel } from "@/lib/data";
import { extraReward } from "./RewardExtras";
import { fairyReward } from "./RewardFairy";

/**
 * Mukofotni prujinali "pop" animatsiyasi bilan ko'rsatadi yoki olib tashlaydi.
 * Obyektlar doim sahnada qoladi (takroriy yaratish yo'q), faqat masshtab o'zgaradi.
 * Olib tashlanganda buyum aylanib yuqoriga uchadi va kichrayadi.
 */
export function RewardSlot({ active, children, position = [0, 0, 0] as [number, number, number] }: { active: boolean; children: React.ReactNode; position?: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  const s = useRef({ scale: 0, vel: 0, lift: 0, spin: 0 });
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const st = s.current;
    const d = Math.min(dt, 1 / 30);
    const target = active ? 1 : 0;
    // Prujina: ozgina oshib ketib, keyin joyiga tushadi.
    st.vel += (target - st.scale) * 180 * d;
    st.vel *= Math.exp(-11 * d);
    st.scale = Math.max(0, st.scale + st.vel * d);
    if (active) {
      st.lift = THREE.MathUtils.damp(st.lift, 0, 8, d);
      st.spin = THREE.MathUtils.damp(st.spin, 0, 8, d);
    } else if (st.scale > 0.01) {
      st.lift += d * 1.6;
      st.spin += d * 9;
    } else {
      st.lift = 0.5;
      st.spin = 0;
    }
    g.visible = st.scale > 0.01;
    g.scale.setScalar(st.scale);
    g.position.set(position[0], position[1] + st.lift, position[2]);
    g.rotation.y = st.spin;
  });
  return <group ref={ref}>{children}</group>;
}

const toon = { roughness: 0.45, metalness: 0.05 };

export function CapReward() {
  return (
    <group rotation={[-0.15, 0, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[0.42, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#2563eb" {...toon} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.01, 0.36]} rotation={[-0.08, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.035, 32, 1, false, -Math.PI / 2, Math.PI]} />
        <meshStandardMaterial color="#1d4ed8" {...toon} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#ffffff" {...toon} />
      </mesh>
    </group>
  );
}

export function ClothingReward() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.36, 0.1, 16, 40]} />
        <meshStandardMaterial color="#ef4444" {...toon} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <torusGeometry args={[0.36, 0.035, 8, 40]} />
        <meshStandardMaterial color="#ffffff" {...toon} />
      </mesh>
      <mesh position={[0.16, -0.24, 0.36]} rotation={[0.25, 0, 0.15]} castShadow>
        <boxGeometry args={[0.16, 0.38, 0.07]} />
        <meshStandardMaterial color="#ef4444" {...toon} />
      </mesh>
    </group>
  );
}

export function TrophyReward() {
  const gold = { color: "#fbbf24", metalness: 0.7, roughness: 0.25, emissive: "#7a4b00", emissiveIntensity: 0.15 };
  return (
    <group>
      <mesh position={[0, 0.02, 0]} castShadow>
        <boxGeometry args={[0.2, 0.06, 0.2]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.11, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.05, 0.13, 12]} />
        <meshStandardMaterial {...gold} />
      </mesh>
      <mesh position={[0, 0.27, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.06, 0.22, 24]} />
        <meshStandardMaterial {...gold} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.15 * s, 0.29, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.06, 0.018, 8, 16]} />
          <meshStandardMaterial {...gold} />
        </mesh>
      ))}
    </group>
  );
}

/** To'p: tepilganda sakrab dumalaydi, keyin asta joyiga qaytadi. */
export function BallReward({ kick }: { kick: React.RefObject<{ kickAt: number | null }> }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    const kickAt = kick.current.kickAt;
    const t = kickAt === null ? 99 : state.clock.elapsedTime - kickAt;
    if (t >= 0 && t < 1.4) {
      const p = t / 1.4;
      g.position.x = 0.9 * Math.sin(p * Math.PI);
      g.position.z = 0.5 * Math.sin(p * Math.PI);
      g.position.y = Math.abs(Math.sin(p * Math.PI * 3)) * 0.45 * (1 - p);
      g.rotation.z -= 0.25;
    } else {
      g.position.set(0, 0, 0);
    }
  });
  return (
    <group ref={ref}>
      <mesh position={[0, 0.17, 0]} castShadow>
        <icosahedronGeometry args={[0.17, 1]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} flatShading />
      </mesh>
      <mesh position={[0, 0.17, 0]} scale={1.005}>
        <icosahedronGeometry args={[0.17, 0]} />
        <meshStandardMaterial color="#1d4ed8" wireframe />
      </mesh>
    </group>
  );
}

export function GlassesReward() {
  return (
    <group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.17 * s, 0, 0]}>
          <torusGeometry args={[0.11, 0.022, 10, 28]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`l${s}`} position={[0.17 * s, 0, -0.005]}>
          <circleGeometry args={[0.1, 24]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.45} metalness={0.4} roughness={0.1} />
        </mesh>
      ))}
      <mesh>
        <boxGeometry args={[0.12, 0.025, 0.02]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
    </group>
  );
}

export function CrownReward() {
  const gold = { color: "#facc15", metalness: 0.75, roughness: 0.25 };
  return (
    <group>
      <mesh castShadow>
        <cylinderGeometry args={[0.24, 0.26, 0.14, 24, 1, true]} />
        <meshStandardMaterial {...gold} side={THREE.DoubleSide} />
      </mesh>
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <group key={i}>
            <mesh position={[Math.sin(a) * 0.24, 0.13, Math.cos(a) * 0.24]} castShadow>
              <coneGeometry args={[0.05, 0.13, 8]} />
              <meshStandardMaterial {...gold} />
            </mesh>
            <mesh position={[Math.sin(a) * 0.255, 0, Math.cos(a) * 0.255]}>
              <sphereGeometry args={[0.025, 8, 8]} />
              <meshStandardMaterial color={i % 2 ? "#3b82f6" : "#ef4444"} roughness={0.2} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// ---------- Qahramonga xos mukofotlar ----------
// Bosh buyumlari kepka o‘rnida (asosi y=0, kengligi ~0.42), bo‘yin buyumlari sharf o‘rnida, taomlar kubok o‘rnida (qo‘lda).

const M = ({ color, ...rest }: { color: string } & Partial<THREE.MeshStandardMaterialParameters>) => <meshStandardMaterial color={color} {...toon} {...rest} />;

function Beanie({ color = "#ef4444" }: { color?: string }) {
  return (
    <group>
      <mesh castShadow>
        <sphereGeometry args={[0.43, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <M color={color} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.42, 0.07, 12, 40]} />
        <M color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.47, 0]} castShadow>
        <sphereGeometry args={[0.11, 16, 16]} />
        <M color="#ffffff" roughness={0.9} />
      </mesh>
    </group>
  );
}

function Bow({ color = "#ec4899" }: { color?: string }) {
  return (
    <group position={[0.2, 0.12, 0.12]} rotation={[0, 0, -0.35]}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.12 * s, 0, 0]} rotation={[0, 0, (Math.PI / 2) * s]} castShadow>
          <coneGeometry args={[0.1, 0.22, 4]} />
          <M color={color} />
        </mesh>
      ))}
      <mesh castShadow>
        <sphereGeometry args={[0.06, 16, 16]} />
        <M color={color} />
      </mesh>
    </group>
  );
}

function Flowers() {
  const colors = ["#f472b6", "#facc15", "#60a5fa", "#fb923c", "#a78bfa", "#f87171", "#34d399"];
  return (
    <group position={[0, 0.06, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.38, 0.035, 8, 40]} />
        <M color="#16a34a" />
      </mesh>
      {colors.map((col, i) => {
        const a = (i / colors.length) * Math.PI * 2;
        return (
          <group key={i} position={[Math.sin(a) * 0.38, 0.04, Math.cos(a) * 0.38]}>
            {Array.from({ length: 5 }, (_, j) => {
              const b = (j / 5) * Math.PI * 2;
              return (
                <mesh key={j} position={[Math.sin(b) * 0.055, 0, Math.cos(b) * 0.055]} castShadow>
                  <sphereGeometry args={[0.045, 10, 10]} />
                  <M color={col} />
                </mesh>
              );
            })}
            <mesh position={[0, 0.02, 0]}>
              <sphereGeometry args={[0.035, 10, 10]} />
              <M color="#fef08a" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Antenna() {
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((s) => {
    if (glow.current) glow.current.emissiveIntensity = 0.6 + Math.sin(s.clock.elapsedTime * 5) * 0.4;
  });
  return (
    <group>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.06, 20]} />
        <M color="#64748b" metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.34, 8]} />
        <M color="#94a3b8" metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.42, 0]} castShadow>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial ref={glow} color="#f43f5e" emissive="#f43f5e" emissiveIntensity={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

function HardHat() {
  return (
    <group>
      <mesh castShadow>
        <sphereGeometry args={[0.42, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <M color="#facc15" side={THREE.DoubleSide} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.01, 0.05]}>
        <cylinderGeometry args={[0.5, 0.5, 0.035, 32]} />
        <M color="#eab308" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.3, 0]} scale={[0.25, 1, 1.05]}>
        <sphereGeometry args={[0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <M color="#eab308" roughness={0.3} />
      </mesh>
    </group>
  );
}

function ChefHat() {
  return (
    <group>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.36, 0.26, 28]} />
        <M color="#ffffff" />
      </mesh>
      {[
        [0, 0.36, 0],
        [0.18, 0.32, 0.08],
        [-0.18, 0.32, 0.08],
        [0.08, 0.33, -0.18],
        [-0.1, 0.33, -0.16],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} castShadow>
          <sphereGeometry args={[0.2, 16, 16]} />
          <M color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

function Propeller() {
  const blades = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (blades.current) blades.current.rotation.y += Math.min(dt, 1 / 30) * 9;
  });
  const quarters = ["#ef4444", "#facc15", "#3b82f6", "#22c55e"];
  return (
    <group rotation={[-0.1, 0, 0]}>
      {quarters.map((col, i) => (
        <mesh key={i} castShadow>
          <sphereGeometry args={[0.42, 12, 16, (i * Math.PI) / 2, Math.PI / 2, 0, Math.PI / 2]} />
          <M color={col} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.14, 8]} />
        <M color="#475569" />
      </mesh>
      <group ref={blades} position={[0, 0.55, 0]}>
        {[0, Math.PI].map((r) => (
          <mesh key={r} rotation={[0.25, r, 0]} position={[Math.cos(r) * 0.17, 0, 0]}>
            <boxGeometry args={[0.32, 0.015, 0.08]} />
            <M color="#ef4444" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Headband() {
  return (
    <group position={[0, -0.1, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.47, 0.05, 10, 40]} />
        <M color="#ef4444" />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.08 * s, -0.08, -0.48]} rotation={[0.3, 0, 0.5 * s]} castShadow>
          <boxGeometry args={[0.08, 0.24, 0.02]} />
          <M color="#ef4444" />
        </mesh>
      ))}
    </group>
  );
}

function StrawHat() {
  return (
    <group>
      <mesh position={[0, 0.01, 0]} castShadow>
        <cylinderGeometry args={[0.68, 0.68, 0.03, 40]} />
        <M color="#e8c26b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.14, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.37, 0.26, 32]} />
        <M color="#e8c26b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.375, 0.375, 0.07, 32]} />
        <M color="#dc2626" />
      </mesh>
    </group>
  );
}

function TopHat() {
  return (
    <group>
      <mesh position={[0, 0.01, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 0.03, 36]} />
        <M color="#1f2937" />
      </mesh>
      <mesh position={[0, 0.24, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.29, 0.46, 32]} />
        <M color="#1f2937" />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.295, 0.295, 0.08, 32]} />
        <M color="#b91c1c" />
      </mesh>
    </group>
  );
}

function Nightcap() {
  return (
    <group>
      <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.4, 0.07, 12, 40]} />
        <M color="#ffffff" roughness={0.9} />
      </mesh>
      <mesh position={[0.08, 0.3, 0]} rotation={[0, 0, -0.45]} castShadow>
        <coneGeometry args={[0.4, 0.7, 28]} />
        <M color="#4f46e5" />
      </mesh>
      <mesh position={[0.32, 0.56, 0]} castShadow>
        <sphereGeometry args={[0.09, 14, 14]} />
        <M color="#fde047" emissive="#facc15" emissiveIntensity={0.25} />
      </mesh>
    </group>
  );
}

function FinishFlag() {
  const cloth = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (cloth.current) cloth.current.rotation.y = Math.sin(s.clock.elapsedTime * 6) * 0.25;
  });
  return (
    <group>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.6, 8]} />
        <M color="#cbd5e1" metalness={0.6} />
      </mesh>
      <group ref={cloth} position={[0, 0.48, 0]}>
        {Array.from({ length: 12 }, (_, i) => (
          <mesh key={i} position={[0.04 + (i % 4) * 0.07, Math.floor(i / 4) * -0.07, 0]}>
            <boxGeometry args={[0.07, 0.07, 0.012]} />
            <M color={(i + Math.floor(i / 4)) % 2 ? "#111827" : "#ffffff"} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Beacon() {
  const light = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((s) => {
    if (light.current) light.current.emissiveIntensity = Math.sin(s.clock.elapsedTime * 8) > 0 ? 1.2 : 0.2;
  });
  return (
    <group>
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[0.5, 0.06, 0.16]} />
        <M color="#334155" />
      </mesh>
      <mesh position={[0, 0.14, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.11, 0.18, 20]} />
        <meshStandardMaterial ref={light} color="#fb923c" emissive="#f97316" emissiveIntensity={0.8} transparent opacity={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

function BowTie({ color = "#dc2626" }: { color?: string }) {
  return (
    <group position={[0, -0.02, 0.36]}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.09 * s, 0, 0]} rotation={[0, 0, (Math.PI / 2) * s]} castShadow>
          <coneGeometry args={[0.08, 0.17, 4]} />
          <M color={color} />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.05, 14, 14]} />
        <M color={color} />
      </mesh>
    </group>
  );
}

function Collar() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.34, 0.045, 10, 40]} />
        <M color="#2563eb" />
      </mesh>
      <mesh position={[0, -0.1, 0.36]} castShadow>
        <sphereGeometry args={[0.075, 16, 16]} />
        <M color="#facc15" metalness={0.7} roughness={0.25} />
      </mesh>
    </group>
  );
}

function Medal() {
  return (
    <group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.1 * s, -0.12, 0.32]} rotation={[0.2, 0, 0.45 * s]}>
          <boxGeometry args={[0.07, 0.26, 0.015]} />
          <M color={s < 0 ? "#2563eb" : "#dc2626"} />
        </mesh>
      ))}
      <mesh position={[0, -0.3, 0.36]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.03, 28]} />
        <M color="#fbbf24" metalness={0.75} roughness={0.25} emissive="#7a4b00" emissiveIntensity={0.15} />
      </mesh>
    </group>
  );
}

function Pennant() {
  const cloth = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (cloth.current) cloth.current.rotation.y = -0.3 + Math.sin(s.clock.elapsedTime * 7) * 0.3;
  });
  return (
    <group>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.5, 6]} />
        <M color="#94a3b8" metalness={0.6} />
      </mesh>
      <mesh ref={cloth} position={[0, 0.43, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.07, 0.26, 3]} />
        <M color="#22c55e" />
      </mesh>
    </group>
  );
}

// O‘z bosh kiyimi bor qahramonlar uchun: kepka o‘rniga ko‘krakka taqiladi (bosh tepasidan pastga suriladi).
const CHEST: [number, number, number] = [0, -0.98, 0.43];

function Binoculars() {
  return (
    <group position={CHEST}>
      <mesh position={[0, 0.2, -0.2]} rotation={[0.9, 0, 0]}>
        <torusGeometry args={[0.24, 0.012, 6, 32, Math.PI]} />
        <M color="#78350f" />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[0.065 * s, 0, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.055, 0.06, 0.16, 18]} />
            <M color="#1f2937" />
          </mesh>
          <mesh position={[0, 0, 0.081]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.005, 18]} />
            <M color="#38bdf8" metalness={0.5} roughness={0.1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function StarBadge() {
  const shape = (() => {
    const sh = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      const r = i % 2 ? 0.045 : 0.11;
      if (i) sh.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      else sh.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    return sh;
  })();
  return (
    <group position={[0.14, CHEST[1] + 0.1, CHEST[2] + 0.02]}>
      <mesh castShadow>
        <extrudeGeometry args={[shape, { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }]} />
        <M color="#facc15" metalness={0.75} roughness={0.25} emissive="#7a4b00" emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}

// ---------- Taomlar (qo‘lda) ----------

function BambooFood() {
  return (
    <group rotation={[0, 0, 0.25]}>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, 0.07 + i * 0.15, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.045, 0.045, 0.14, 12]} />
            <M color="#65a30d" />
          </mesh>
          <mesh position={[0, 0.075, 0]}>
            <cylinderGeometry args={[0.052, 0.052, 0.02, 12]} />
            <M color="#3f6212" />
          </mesh>
        </group>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.08 * s, 0.48, 0]} rotation={[0, 0, -0.9 * s]} scale={[0.35, 1, 0.1]}>
          <sphereGeometry args={[0.12, 10, 10]} />
          <M color="#4ade80" />
        </mesh>
      ))}
    </group>
  );
}

function FishFood() {
  return (
    <group position={[0, 0.18, 0]} rotation={[0, 0, 1.2]}>
      <mesh scale={[1, 0.55, 0.35]} castShadow>
        <sphereGeometry args={[0.17, 20, 16]} />
        <M color="#60a5fa" metalness={0.3} roughness={0.3} />
      </mesh>
      <mesh position={[-0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.3]}>
        <coneGeometry args={[0.09, 0.12, 3]} />
        <M color="#3b82f6" />
      </mesh>
      <mesh position={[0.11, 0.03, 0.055]}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <M color="#111827" />
      </mesh>
    </group>
  );
}

function BoneFood() {
  return (
    <group position={[0, 0.2, 0]} rotation={[0, 0, 1.1]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.3, 12]} />
        <M color="#f5f0e1" />
      </mesh>
      {[
        [-0.04, 0.15],
        [0.04, 0.15],
        [-0.04, -0.15],
        [0.04, -0.15],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0]} castShadow>
          <sphereGeometry args={[0.06, 14, 14]} />
          <M color="#f5f0e1" />
        </mesh>
      ))}
    </group>
  );
}

function HoneyFood() {
  return (
    <group>
      <mesh position={[0, 0.15, 0]} castShadow>
        <sphereGeometry args={[0.16, 24, 20]} />
        <M color="#d97706" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.05, 20]} />
        <M color="#b45309" />
      </mesh>
      <mesh position={[0, 0.28, 0.02]} scale={[1, 0.35, 1]}>
        <sphereGeometry args={[0.13, 16, 12]} />
        <M color="#fbbf24" roughness={0.15} />
      </mesh>
      <mesh position={[0, 0.17, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.01, 20]} />
        <M color="#fef3c7" />
      </mesh>
    </group>
  );
}

function AppleFood() {
  return (
    <group>
      <mesh position={[0, 0.15, 0]} scale={[1, 0.92, 1]} castShadow>
        <sphereGeometry args={[0.15, 24, 20]} />
        <M color="#dc2626" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.3, 0]} rotation={[0, 0, 0.2]}>
        <cylinderGeometry args={[0.012, 0.012, 0.08, 6]} />
        <M color="#78350f" />
      </mesh>
      <mesh position={[0.05, 0.31, 0]} rotation={[0, 0, -0.8]} scale={[1, 0.4, 0.15]}>
        <sphereGeometry args={[0.06, 10, 10]} />
        <M color="#22c55e" />
      </mesh>
    </group>
  );
}

function IceCreamFood() {
  return (
    <group>
      <mesh position={[0, 0.12, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.09, 0.24, 18]} />
        <M color="#d4a15a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.27, 0]} castShadow>
        <sphereGeometry args={[0.1, 18, 16]} />
        <M color="#f9a8d4" />
      </mesh>
      <mesh position={[0, 0.39, 0]} castShadow>
        <sphereGeometry args={[0.085, 18, 16]} />
        <M color="#fef3c7" />
      </mesh>
      <mesh position={[0, 0.48, 0]}>
        <sphereGeometry args={[0.03, 10, 10]} />
        <M color="#dc2626" />
      </mesh>
    </group>
  );
}

function LollipopFood() {
  return (
    <group>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.28, 8]} />
        <M color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.05, 28]} />
        <M color="#f472b6" />
      </mesh>
      <mesh position={[0, 0.36, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.09, 0.02, 8, 24]} />
        <M color="#ffffff" />
      </mesh>
    </group>
  );
}

function BatteryFood() {
  return (
    <group rotation={[0, 0, 0.2]}>
      <mesh position={[0, 0.17, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.3, 20]} />
        <M color="#22c55e" metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.081, 0.081, 0.08, 20]} />
        <M color="#1f2937" metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.04, 12]} />
        <M color="#cbd5e1" metalness={0.8} />
      </mesh>
    </group>
  );
}

/** Qahramonga mos mukofotni chizadi (model nomi — lib/data.ts → rewardLook). */
export function RewardItem({ model, kick, capeColor }: { model: RewardModel; kick?: React.RefObject<{ kickAt: number | null }>; capeColor?: string }) {
  const extra = extraReward(model, { capeColor });
  if (extra !== undefined) return extra;
  const fairy = fairyReward(model);
  if (fairy !== undefined) return fairy;
  switch (model) {
    case "cap":
      return <CapReward />;
    case "clothing":
      return <ClothingReward />;
    case "trophy":
      return <TrophyReward />;
    case "glasses":
      return <GlassesReward />;
    case "crown":
      return <CrownReward />;
    case "ball":
      return kick ? <BallReward kick={kick} /> : null;
    case "beanie":
      return <Beanie />;
    case "bow":
      return <Bow />;
    case "flowers":
      return <Flowers />;
    case "antenna":
      return <Antenna />;
    case "hardhat":
      return <HardHat />;
    case "chefhat":
      return <ChefHat />;
    case "propeller":
      return <Propeller />;
    case "headband":
      return <Headband />;
    case "strawhat":
      return <StrawHat />;
    case "tophat":
      return <TopHat />;
    case "nightcap":
      return <Nightcap />;
    case "flag":
      return <FinishFlag />;
    case "beacon":
      return <Beacon />;
    case "bowtie":
      return <BowTie />;
    case "collar":
      return <Collar />;
    case "medal":
      return <Medal />;
    case "pennant":
      return <Pennant />;
    case "binoculars":
      return <Binoculars />;
    case "starbadge":
      return <StarBadge />;
    case "bamboo":
      return <BambooFood />;
    case "fish":
      return <FishFood />;
    case "bone":
      return <BoneFood />;
    case "honey":
      return <HoneyFood />;
    case "apple":
      return <AppleFood />;
    case "icecream":
      return <IceCreamFood />;
    case "lollipop":
      return <LollipopFood />;
    case "battery":
      return <BatteryFood />;
  }
}

/** Bosh buyumi ustiga toj qo‘yilganda qancha balandga ko‘tarish kerak. */
export const headItemHeight = (model: RewardModel) =>
  ({ gradcap: 0.3, doppi: 0.26, tophat: 0.5, chefhat: 0.55, nightcap: 0.62, propeller: 0.62, antenna: 0.5, flag: 0.62, beanie: 0.56, hardhat: 0.42, strawhat: 0.3, flowers: 0.12, bow: 0.05, ribbon: 0.06, headband: 0.04, beacon: 0.24, binoculars: 0.04, starbadge: 0.04 } as Partial<Record<RewardModel, number>>)[model] ?? 0.28;
