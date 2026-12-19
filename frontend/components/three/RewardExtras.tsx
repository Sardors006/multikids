"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { RewardModel } from "@/lib/data";

// 20 ta mukofot joyi uchun qo‘shimcha buyumlar va mashina tuningi.
// Har bir buyum o‘z joyining markazida chiziladi (joylar: Mascot.tsx, Vehicle.tsx, GlbMascot.tsx).

const toon = { roughness: 0.45, metalness: 0.05 };
const M = ({ color, ...rest }: { color: string } & Partial<THREE.MeshStandardMaterialParameters>) => <meshStandardMaterial color={color} {...toon} {...rest} />;

/** Yengil tebranish (uchib yuruvchi buyumlar uchun). */
function useBob(amp = 0.06, speed = 2) {
  const ref = useRef<THREE.Group>(null);
  useFrame((st) => {
    if (ref.current) ref.current.position.y = Math.sin(st.clock.elapsedTime * speed) * amp;
  });
  return ref;
}

/** Olov tilini miltillatadi. */
function useFlicker(speed = 16, base = 0.75, amp = 0.6) {
  const ref = useRef<THREE.Group>(null);
  useFrame((st) => {
    const g = ref.current;
    if (g) g.children.forEach((c, i) => (c.scale.y = base + Math.abs(Math.sin(st.clock.elapsedTime * speed + i)) * amp));
  });
  return ref;
}

const Fire = ({ r = 0.06, h = 0.2 }: { r?: number; h?: number }) => (
  <mesh rotation={[Math.PI, 0, 0]}>
    <coneGeometry args={[r, h, 14]} />
    <meshStandardMaterial color="#fdba74" emissive="#f97316" emissiveIntensity={1.3} transparent opacity={0.88} />
  </mesh>
);

// ---------- Oyoq kiyimlari (joy: oyoqlar ostida, ikki oyoq x = ±0.2) ----------

function Shoe({ x, color, sole = "#ffffff" }: { x: number; color: string; sole?: string }) {
  return (
    <group position={[x, 0, 0.06]}>
      <mesh position={[0, 0.05, 0.03]} scale={[1, 0.62, 1.45]} castShadow>
        <sphereGeometry args={[0.13, 20, 14]} />
        <M color={color} />
      </mesh>
      <mesh position={[0, 0.015, 0.03]}>
        <cylinderGeometry args={[0.13, 0.13, 0.03, 20]} />
        <M color={sole} />
      </mesh>
      <mesh position={[0, 0.1, 0.1]} rotation={[0.5, 0, 0]}>
        <boxGeometry args={[0.1, 0.012, 0.06]} />
        <M color="#ffffff" />
      </mesh>
    </group>
  );
}

function Sneakers() {
  return (
    <group>
      <Shoe x={-0.2} color="#ef4444" />
      <Shoe x={0.2} color="#ef4444" />
    </group>
  );
}

function RocketBoots() {
  const flame = useFlicker(18);
  return (
    <group>
      <Shoe x={-0.2} color="#64748b" sole="#334155" />
      <Shoe x={0.2} color="#64748b" sole="#334155" />
      <group ref={flame}>
        {[-0.2, 0.2].map((x) => (
          <group key={x} position={[x, -0.03, -0.06]}>
            <Fire r={0.05} h={0.14} />
          </group>
        ))}
      </group>
    </group>
  );
}

function Skates() {
  return (
    <group>
      {[-0.2, 0.2].map((x) => (
        <group key={x}>
          <Shoe x={x} color="#f8fafc" sole="#94a3b8" />
          <mesh position={[x, -0.015, 0.09]}>
            <boxGeometry args={[0.02, 0.03, 0.36]} />
            <M color="#cbd5e1" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ---------- Orqa (joy: tananing orqasida, oldi +z tomonga) ----------

function Backpack() {
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[0.48, 0.54, 0.2]} />
        <M color="#2563eb" />
      </mesh>
      <mesh position={[0, 0.27, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.48, 16, 1, false, 0, Math.PI]} />
        <M color="#2563eb" />
      </mesh>
      <mesh position={[0, -0.1, -0.12]} castShadow>
        <boxGeometry args={[0.34, 0.22, 0.06]} />
        <M color="#facc15" />
      </mesh>
      {[-0.16, 0.16].map((x) => (
        <mesh key={x} position={[x, 0.1, 0.12]} rotation={[0.15, 0, 0]}>
          <boxGeometry args={[0.06, 0.42, 0.03]} />
          <M color="#1e3a8a" />
        </mesh>
      ))}
    </group>
  );
}

function Jetpack() {
  const flame = useFlicker(16, 0.7, 0.7);
  return (
    <group>
      {[-0.13, 0.13].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.5, 20]} />
            <M color="#94a3b8" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <sphereGeometry args={[0.11, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <M color="#ef4444" />
          </mesh>
          <mesh position={[0, -0.28, 0]}>
            <cylinderGeometry args={[0.07, 0.1, 0.08, 16]} />
            <M color="#334155" metalness={0.6} />
          </mesh>
        </group>
      ))}
      <group ref={flame} position={[0, -0.42, 0]}>
        {[-0.13, 0.13].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <Fire r={0.07} h={0.22} />
          </group>
        ))}
      </group>
    </group>
  );
}

function Cape({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((st) => {
    if (ref.current) ref.current.rotation.x = 0.1 + Math.sin(st.clock.elapsedTime * 2.2) * 0.06;
  });
  return (
    <group>
      <mesh ref={ref} position={[0, -0.42, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.6, 0.86, 24, 1, true, Math.PI * 0.62, Math.PI * 0.76]} />
        <M color={color} side={THREE.DoubleSide} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.26 * s, 0.02, 0.22]}>
          <sphereGeometry args={[0.045, 12, 10]} />
          <M color="#facc15" metalness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Wings() {
  const l = useRef<THREE.Group>(null);
  const r = useRef<THREE.Group>(null);
  useFrame((st) => {
    const a = Math.sin(st.clock.elapsedTime * 5) * 0.25;
    if (l.current) l.current.rotation.y = 0.5 + a;
    if (r.current) r.current.rotation.y = -0.5 - a;
  });
  const wing = (
    <group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0.24 + i * 0.06, 0.1 - i * 0.12, 0]} rotation={[0, 0, 0.5 - i * 0.3]} scale={[1, 0.32, 0.12]} castShadow>
          <sphereGeometry args={[0.28 - i * 0.04, 16, 12]} />
          <M color="#ffffff" emissive="#e0f2fe" emissiveIntensity={0.25} />
        </mesh>
      ))}
    </group>
  );
  return (
    <group>
      <group ref={r}>{wing}</group>
      <group scale={[-1, 1, 1]}>
        <group ref={l}>{wing}</group>
      </group>
    </group>
  );
}

// ---------- Bel, ko‘krak, bilak ----------

function Belt({ champion = false }: { champion?: boolean }) {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.47, champion ? 0.06 : 0.04, 10, 44]} />
        <M color={champion ? "#111827" : "#78350f"} />
      </mesh>
      <mesh position={[0, 0, 0.48]} castShadow>
        <boxGeometry args={champion ? [0.34, 0.22, 0.05] : [0.14, 0.11, 0.04]} />
        <M color="#fbbf24" metalness={0.8} roughness={0.2} emissive="#7a4b00" emissiveIntensity={0.15} />
      </mesh>
      {champion && (
        <mesh position={[0, 0, 0.51]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.02, 20]} />
          <M color="#ef4444" metalness={0.5} />
        </mesh>
      )}
    </group>
  );
}

function starShape(outer: number, inner: number) {
  const sh = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const r = i % 2 ? inner : outer;
    if (i) sh.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else sh.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return sh;
}
const STAR = starShape(0.11, 0.045);
const SMALL_STAR = starShape(0.07, 0.03);

function Badge() {
  return (
    <mesh castShadow>
      <extrudeGeometry args={[STAR, { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }]} />
      <M color="#facc15" metalness={0.75} roughness={0.25} emissive="#7a4b00" emissiveIntensity={0.2} />
    </mesh>
  );
}

function Watch() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.1, 0.025, 8, 24]} />
        <M color="#2563eb" />
      </mesh>
      <mesh position={[0, 0, 0.11]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.03, 20]} />
        <M color="#f8fafc" metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.012, 0.128]}>
        <boxGeometry args={[0.008, 0.035, 0.004]} />
        <M color="#111827" />
      </mesh>
    </group>
  );
}

// ---------- Havo shari (joy: chap yelka tepasida) ----------

function Balloon() {
  const bob = useBob(0.05, 1.6);
  return (
    <group ref={bob}>
      <mesh scale={[1, 1.15, 1]} castShadow>
        <sphereGeometry args={[0.2, 24, 18]} />
        <M color="#f43f5e" roughness={0.25} />
      </mesh>
      <mesh position={[-0.06, 0.08, 0.15]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.7} />
      </mesh>
      <mesh position={[0, -0.25, 0]}>
        <coneGeometry args={[0.04, 0.06, 8]} />
        <M color="#f43f5e" />
      </mesh>
      <mesh position={[0.04, -0.7, 0]} rotation={[0, 0, 0.08]}>
        <cylinderGeometry args={[0.005, 0.005, 0.9, 4]} />
        <M color="#94a3b8" />
      </mesh>
    </group>
  );
}

// ---------- Do‘stlar (joy: yerda, chap tomonda) ----------

function Kitten() {
  const tail = useRef<THREE.Mesh>(null);
  useFrame((st) => {
    if (tail.current) tail.current.rotation.z = 0.6 + Math.sin(st.clock.elapsedTime * 3) * 0.3;
  });
  const fur = "#f59e0b";
  return (
    <group rotation={[0, 0.5, 0]}>
      <mesh position={[0, 0.13, 0]} scale={[1, 1.05, 1.1]} castShadow>
        <sphereGeometry args={[0.13, 18, 14]} />
        <M color={fur} />
      </mesh>
      <mesh position={[0, 0.3, 0.05]} castShadow>
        <sphereGeometry args={[0.11, 18, 14]} />
        <M color={fur} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.06 * s, 0.4, 0.04]} rotation={[0, 0, -0.3 * s]}>
          <coneGeometry args={[0.035, 0.07, 4]} />
          <M color={fur} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`e${s}`} position={[0.04 * s, 0.32, 0.15]}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <M color="#111827" />
        </mesh>
      ))}
      <mesh position={[0, 0.29, 0.16]}>
        <sphereGeometry args={[0.012, 8, 8]} />
        <M color="#f472b6" />
      </mesh>
      <mesh ref={tail} position={[-0.12, 0.12, -0.08]}>
        <capsuleGeometry args={[0.025, 0.2, 4, 8]} />
        <M color={fur} />
      </mesh>
    </group>
  );
}

function MouseFriend() {
  return (
    <group rotation={[0, 0.6, 0]}>
      <mesh position={[0, 0.08, 0]} scale={[1, 0.8, 1.4]} castShadow>
        <sphereGeometry args={[0.09, 16, 12]} />
        <M color="#9ca3af" />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.06 * s, 0.17, 0.06]} rotation={[Math.PI / 2 - 0.2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.01, 16]} />
          <M color="#f9a8d4" />
        </mesh>
      ))}
      <mesh position={[0, 0.08, 0.13]}>
        <sphereGeometry args={[0.015, 8, 8]} />
        <M color="#f472b6" />
      </mesh>
      <mesh position={[0, 0.06, -0.18]} rotation={[1.2, 0, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.2, 4]} />
        <M color="#f9a8d4" />
      </mesh>
    </group>
  );
}

/** Uchib yuruvchi do‘stlar (yerdan balandda tebranadi). */
function Flyer({ children, height = 0.8 }: { children: ReactNode; height?: number }) {
  const bob = useBob(0.08, 2.4);
  return (
    <group position={[0, height, 0]}>
      <group ref={bob}>{children}</group>
    </group>
  );
}

function FlapPair({ color, size = 0.09, speed = 18 }: { color: string; size?: number; speed?: number }) {
  const l = useRef<THREE.Mesh>(null);
  const r = useRef<THREE.Mesh>(null);
  useFrame((st) => {
    const a = Math.sin(st.clock.elapsedTime * speed) * 0.7;
    if (l.current) l.current.rotation.z = 0.3 + a;
    if (r.current) r.current.rotation.z = -0.3 - a;
  });
  return (
    <>
      <mesh ref={l} position={[-size * 0.8, 0.02, 0]} scale={[1, 0.15, 0.7]}>
        <sphereGeometry args={[size, 12, 8]} />
        <M color={color} transparent opacity={0.9} />
      </mesh>
      <mesh ref={r} position={[size * 0.8, 0.02, 0]} scale={[1, 0.15, 0.7]}>
        <sphereGeometry args={[size, 12, 8]} />
        <M color={color} transparent opacity={0.9} />
      </mesh>
    </>
  );
}

function Butterfly() {
  return (
    <Flyer height={0.95}>
      <mesh scale={[0.4, 0.4, 1.4]}>
        <sphereGeometry args={[0.04, 10, 8]} />
        <M color="#1f2937" />
      </mesh>
      <FlapPair color="#f472b6" size={0.11} speed={10} />
    </Flyer>
  );
}

function Bee() {
  return (
    <Flyer height={0.85}>
      <mesh scale={[1, 0.9, 1.3]}>
        <sphereGeometry args={[0.07, 14, 12]} />
        <M color="#facc15" />
      </mesh>
      {[-0.03, 0.03].map((z) => (
        <mesh key={z} position={[0, 0, z]} scale={[1, 0.9, 1]}>
          <torusGeometry args={[0.068, 0.012, 6, 20]} />
          <M color="#1f2937" />
        </mesh>
      ))}
      <group position={[0, 0.06, 0]}>
        <FlapPair color="#e0f2fe" size={0.06} speed={30} />
      </group>
    </Flyer>
  );
}

function BirdFriend() {
  return (
    <Flyer height={0.85}>
      <mesh scale={[1, 0.9, 1.2]}>
        <sphereGeometry args={[0.08, 16, 12]} />
        <M color="#38bdf8" />
      </mesh>
      <mesh position={[0, 0.07, 0.06]}>
        <sphereGeometry args={[0.055, 14, 12]} />
        <M color="#38bdf8" />
      </mesh>
      <mesh position={[0, 0.06, 0.13]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.02, 0.05, 8]} />
        <M color="#f59e0b" />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.025 * s, 0.09, 0.1]}>
          <sphereGeometry args={[0.01, 6, 6]} />
          <M color="#111827" />
        </mesh>
      ))}
      <FlapPair color="#0ea5e9" size={0.08} speed={14} />
    </Flyer>
  );
}

function DroneFriend() {
  const rotors = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (rotors.current) rotors.current.children.forEach((c) => (c.rotation.y += Math.min(dt, 1 / 30) * 30));
  });
  return (
    <Flyer height={1}>
      <mesh castShadow>
        <boxGeometry args={[0.16, 0.06, 0.16]} />
        <M color="#334155" metalness={0.5} />
      </mesh>
      <mesh position={[0, -0.01, 0.085]}>
        <sphereGeometry args={[0.025, 10, 10]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1} />
      </mesh>
      <group ref={rotors}>
        {[
          [0.12, 0.12],
          [-0.12, 0.12],
          [0.12, -0.12],
          [-0.12, -0.12],
        ].map(([x, z]) => (
          <group key={`${x}${z}`} position={[x, 0.04, z]}>
            <mesh>
              <boxGeometry args={[0.14, 0.006, 0.025]} />
              <M color="#cbd5e1" />
            </mesh>
          </group>
        ))}
      </group>
    </Flyer>
  );
}

function RocketToy() {
  const flame = useFlicker(16);
  return (
    <Flyer height={0.75}>
      <group rotation={[0, 0, 0.3]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.06, 0.06, 0.24, 16]} />
          <M color="#f8fafc" />
        </mesh>
        <mesh position={[0, 0.17, 0]}>
          <coneGeometry args={[0.06, 0.12, 16]} />
          <M color="#ef4444" />
        </mesh>
        <mesh position={[0, 0.03, 0.055]}>
          <sphereGeometry args={[0.025, 10, 10]} />
          <M color="#38bdf8" />
        </mesh>
        <group ref={flame} position={[0, -0.18, 0]}>
          <Fire r={0.05} h={0.12} />
        </group>
      </group>
    </Flyer>
  );
}

function EggNest() {
  return (
    <group>
      <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.13, 0.05, 8, 20]} />
        <M color="#a16207" roughness={1} />
      </mesh>
      <mesh position={[0, 0.15, 0]} scale={[1, 1.3, 1]} castShadow>
        <sphereGeometry args={[0.1, 18, 14]} />
        <M color="#a7f3d0" />
      </mesh>
      {[
        [0.05, 0.18, 0.07],
        [-0.06, 0.12, 0.07],
        [0.02, 0.23, -0.07],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <M color="#059669" />
        </mesh>
      ))}
    </group>
  );
}

function Fishbowl() {
  const fish = useRef<THREE.Group>(null);
  useFrame((st) => {
    if (fish.current) fish.current.rotation.y = st.clock.elapsedTime * 1.5;
  });
  return (
    <group>
      <mesh position={[0, 0.17, 0]}>
        <sphereGeometry args={[0.17, 24, 18]} />
        <meshStandardMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.05} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.03, 20]} />
        <M color="#fde68a" />
      </mesh>
      <group ref={fish} position={[0, 0.16, 0]}>
        <mesh position={[0.07, 0, 0]} scale={[1.4, 0.8, 0.5]}>
          <sphereGeometry args={[0.035, 10, 8]} />
          <M color="#fb923c" />
        </mesh>
      </group>
    </group>
  );
}

// ---------- Yerdagi buyumlar ----------

function GiftBox() {
  return (
    <group rotation={[0, 0.4, 0]}>
      <mesh position={[0, 0.13, 0]} castShadow>
        <boxGeometry args={[0.26, 0.26, 0.26]} />
        <M color="#22c55e" />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[0.27, 0.27, 0.06]} />
        <M color="#facc15" />
      </mesh>
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[0.06, 0.27, 0.27]} />
        <M color="#facc15" />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.05 * s, 0.29, 0]} rotation={[0, 0, (Math.PI / 2.5) * s]}>
          <torusGeometry args={[0.04, 0.015, 6, 14]} />
          <M color="#facc15" />
        </mesh>
      ))}
    </group>
  );
}

function Yarn() {
  return (
    <group position={[0, 0.15, 0]}>
      <mesh castShadow>
        <sphereGeometry args={[0.15, 20, 16]} />
        <M color="#f472b6" />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[i * 1.1, i * 0.7, 0]}>
          <torusGeometry args={[0.15, 0.01, 6, 30]} />
          <M color="#db2777" />
        </mesh>
      ))}
    </group>
  );
}

function Frisbee() {
  return (
    <group position={[0, 0.03, 0]} rotation={[0.2, 0, 0.1]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.2, 0.17, 0.04, 28]} />
        <M color="#f97316" />
      </mesh>
      <mesh position={[0, 0.022, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.005, 20]} />
        <M color="#fde047" />
      </mesh>
    </group>
  );
}

function Dumbbell() {
  return (
    <group position={[0, 0.1, 0]} rotation={[0, 0.5, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.4, 10]} />
        <M color="#94a3b8" metalness={0.7} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.17 * s, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.08, 20]} />
          <M color="#1f2937" />
        </mesh>
      ))}
    </group>
  );
}

function ToyBlock() {
  return (
    <group rotation={[0, 0.5, 0]}>
      <mesh position={[0, 0.13, 0]} castShadow>
        <boxGeometry args={[0.26, 0.26, 0.26]} />
        <M color="#3b82f6" />
      </mesh>
      <mesh position={[0, 0.13, 0.131]}>
        <planeGeometry args={[0.14, 0.14]} />
        <M color="#facc15" />
      </mesh>
      <mesh position={[0.131, 0.13, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.14, 0.14]} />
        <M color="#ef4444" />
      </mesh>
    </group>
  );
}

// ---------- Bosh atrofida ----------

function EarFlower() {
  return (
    <group rotation={[0, 0.6, 0.2]}>
      {Array.from({ length: 6 }, (_, j) => {
        const b = (j / 6) * Math.PI * 2;
        return (
          <mesh key={j} position={[Math.sin(b) * 0.065, Math.cos(b) * 0.065, 0]} scale={[1, 1, 0.4]} castShadow>
            <sphereGeometry args={[0.05, 12, 10]} />
            <M color="#f472b6" />
          </mesh>
        );
      })}
      <mesh position={[0, 0, 0.02]}>
        <sphereGeometry args={[0.04, 12, 10]} />
        <M color="#fde047" />
      </mesh>
    </group>
  );
}

/** Quloqchin: bosh radiusi ~0.5 uchun (joyida R/0.5 ga masshtablanadi). */
function Headphones() {
  return (
    <group>
      <mesh position={[0, 0.02, 0]}>
        <torusGeometry args={[0.52, 0.035, 10, 32, Math.PI]} />
        <M color="#1f2937" />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[0.52 * s, 0, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.13, 0.13, 0.09, 24]} />
            <M color="#ec4899" />
          </mesh>
          <mesh position={[0.05 * s, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.02, 20]} />
            <M color="#1f2937" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ---------- Atrofdagi effektlar ----------

function Podium({ radius = 0.8 }: { radius?: number }) {
  return (
    <group>
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <cylinderGeometry args={[radius, radius + 0.05, 0.06, 48]} />
        <M color="#fde68a" metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.14, radius - 0.06, 48]} />
        <M color="#f59e0b" metalness={0.6} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.sin(a) * (radius + 0.02), -0.04, Math.cos(a) * (radius + 0.02)]} rotation={[0, a, 0]}>
            <extrudeGeometry args={[SMALL_STAR, { depth: 0.01, bevelEnabled: false }]} />
            <M color="#facc15" emissive="#facc15" emissiveIntensity={0.3} />
          </mesh>
        );
      })}
    </group>
  );
}

function OrbitStars({ radius = 0.95 }: { radius?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((st) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y = st.clock.elapsedTime * 0.9;
    g.children.forEach((c, i) => (c.position.y = Math.sin(st.clock.elapsedTime * 2 + i) * 0.15));
  });
  const colors = ["#facc15", "#f472b6", "#38bdf8", "#a78bfa", "#34d399", "#fb923c"];
  return (
    <group ref={ref}>
      {colors.map((col, i) => {
        const a = (i / colors.length) * Math.PI * 2;
        return (
          <group key={col} position={[Math.sin(a) * radius, 0, Math.cos(a) * radius]}>
            <mesh rotation={[0, a, 0]}>
              <extrudeGeometry args={[SMALL_STAR, { depth: 0.02, bevelEnabled: false }]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function RainbowArc({ radius = 1.35 }: { radius?: number }) {
  const colors = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#8b5cf6"];
  return (
    <group>
      {colors.map((col, i) => (
        <mesh key={col} position={[0, 0, -i * 0.005]}>
          <torusGeometry args={[radius - i * 0.075, 0.04, 8, 48, Math.PI]} />
          <M color={col} emissive={col} emissiveIntensity={0.15} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <group key={s} position={[(radius - 0.2) * s, 0.02, 0.05]}>
          {[
            [0, 0, 0.14],
            [0.12, 0.03, 0.11],
            [-0.12, 0.02, 0.1],
          ].map(([x, y, r], i) => (
            <mesh key={i} position={[x, y, 0]}>
              <sphereGeometry args={[r, 14, 12]} />
              <M color="#ffffff" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

// ---------- Mashina tuningi ----------

function Cone() {
  return (
    <group>
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.32, 0.04, 0.32]} />
        <M color="#f97316" />
      </mesh>
      <mesh position={[0, 0.24, 0]} castShadow>
        <coneGeometry args={[0.12, 0.42, 24]} />
        <M color="#f97316" />
      </mesh>
      {[0.16, 0.29].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.122 - (y - 0.03) * 0.285 + 0.004, 0.122 - (y - 0.08) * 0.285 + 0.004, 0.05, 24]} />
          <M color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

function Spoiler() {
  return (
    <group>
      {[-0.35, 0.35].map((x) => (
        <mesh key={x} position={[x, 0.1, 0]}>
          <boxGeometry args={[0.05, 0.2, 0.08]} />
          <M color="#1f2937" />
        </mesh>
      ))}
      <mesh position={[0, 0.22, -0.02]} rotation={[0.15, 0, 0]} castShadow>
        <boxGeometry args={[1.3, 0.04, 0.3]} />
        <M color="#111827" metalness={0.3} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.66 * s, 0.25, -0.02]}>
          <boxGeometry args={[0.03, 0.14, 0.32]} />
          <M color="#ef4444" />
        </mesh>
      ))}
    </group>
  );
}

/** Yon eshikdagi poyga raqami (joy: o‘ng yon, tashqariga qaragan). */
function RaceNumber() {
  return (
    <group rotation={[0, Math.PI / 2, 0]}>
      <mesh position={[0, 0, -0.002]}>
        <circleGeometry args={[0.2, 28]} />
        <M color="#111827" />
      </mesh>
      <mesh>
        <circleGeometry args={[0.18, 28]} />
        <M color="#ffffff" />
      </mesh>
      <mesh position={[0.01, 0, 0.004]}>
        <boxGeometry args={[0.045, 0.22, 0.005]} />
        <M color="#dc2626" />
      </mesh>
      <mesh position={[-0.035, 0.07, 0.004]} rotation={[0, 0, -0.7]}>
        <boxGeometry args={[0.04, 0.09, 0.005]} />
        <M color="#dc2626" />
      </mesh>
    </group>
  );
}

function RoofBox() {
  return (
    <group>
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, 0.03, 0]}>
          <boxGeometry args={[0.04, 0.06, 0.7]} />
          <M color="#334155" />
        </mesh>
      ))}
      <mesh position={[0, 0.16, 0]} scale={[1, 0.4, 1.1]} castShadow>
        <sphereGeometry args={[0.38, 24, 16]} />
        <M color="#1e293b" roughness={0.3} />
      </mesh>
    </group>
  );
}

/** Orqadagi turbo olov (joy: orqa bamper, olov −z tomonga). */
function Flames() {
  const ref = useFlicker(15, 0.7, 0.7);
  return (
    <group>
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.1, 14]} />
          <M color="#94a3b8" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      <group ref={ref}>
        {[-0.3, 0.3].map((x) => (
          <group key={x} position={[x, 0, -0.12]} rotation={[-Math.PI / 2, 0, 0]}>
            <Fire r={0.07} h={0.28} />
          </group>
        ))}
      </group>
    </group>
  );
}

function Nitro() {
  return (
    <group>
      {[-0.17, 0.17].map((x) => (
        <group key={x} position={[x, 0.1, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <capsuleGeometry args={[0.09, 0.4, 6, 16]} />
            <M color="#2563eb" metalness={0.6} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.06, 10]} />
            <M color="#cbd5e1" metalness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function FogLights() {
  return (
    <group>
      {[-0.42, 0.42].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.05, 20]} />
            <M color="#1f2937" />
          </mesh>
          <mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.01, 20]} />
            <meshStandardMaterial color="#fef08a" emissive="#facc15" emissiveIntensity={1.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Horn() {
  return (
    <group>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[0.08, 0.1, 0.08]} />
        <M color="#334155" />
      </mesh>
      <mesh position={[0, 0.12, 0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.03, 0.24, 20, 1, true]} />
        <M color="#e2e8f0" metalness={0.7} roughness={0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function CarWings() {
  const l = useRef<THREE.Group>(null);
  const r = useRef<THREE.Group>(null);
  useFrame((st) => {
    const a = Math.sin(st.clock.elapsedTime * 4) * 0.2;
    if (l.current) l.current.rotation.z = 0.3 + a;
    if (r.current) r.current.rotation.z = 0.3 + a;
  });
  const wing = (
    <mesh position={[0.35, 0, 0]} scale={[1, 0.12, 0.55]} castShadow>
      <sphereGeometry args={[0.38, 16, 10]} />
      <M color="#ffffff" emissive="#e0f2fe" emissiveIntensity={0.2} />
    </mesh>
  );
  return (
    <group>
      <group ref={r} position={[0.72, 0, 0]}>
        {wing}
      </group>
      <group position={[-0.72, 0, 0]} scale={[-1, 1, 1]}>
        <group ref={l}>{wing}</group>
      </group>
    </group>
  );
}

/** Qo‘shimcha mukofotlar. `undefined` — bu model shu faylda emas; `null` — mashinaning o‘zi chizadi (g‘ildirak, neon, disk). */
export function extraReward(model: RewardModel, opts: { capeColor?: string } = {}): ReactNode | null | undefined {
  switch (model) {
    case "shoes":
      return <Sneakers />;
    case "rocketboots":
      return <RocketBoots />;
    case "skates":
      return <Skates />;
    case "backpack":
      return <Backpack />;
    case "jetpack":
      return <Jetpack />;
    case "wings":
      return <Wings />;
    case "cape":
      return <Cape color={opts.capeColor ?? "#7c3aed"} />;
    case "belt":
      return <Belt />;
    case "championbelt":
      return <Belt champion />;
    case "badge":
      return <Badge />;
    case "watch":
      return <Watch />;
    case "balloon":
      return <Balloon />;
    case "pet":
      return <Kitten />;
    case "mouse":
      return <MouseFriend />;
    case "butterfly":
      return <Butterfly />;
    case "bee":
      return <Bee />;
    case "bird":
      return <BirdFriend />;
    case "drone":
      return <DroneFriend />;
    case "rocket":
      return <RocketToy />;
    case "egg":
      return <EggNest />;
    case "fishbowl":
      return <Fishbowl />;
    case "gift":
      return <GiftBox />;
    case "flower":
      return <EarFlower />;
    case "headphones":
      return <Headphones />;
    case "podium":
      return <Podium />;
    case "stars":
      return <OrbitStars />;
    case "rainbow":
      return <RainbowArc />;
    case "yarn":
      return <Yarn />;
    case "frisbee":
      return <Frisbee />;
    case "dumbbell":
      return <Dumbbell />;
    case "block":
      return <ToyBlock />;
    case "gradcap":
      return <GradCap />;
    case "doppi":
      return <Doppi />;
    case "cone":
      return <Cone />;
    case "spoiler":
      return <Spoiler />;
    case "racenumber":
      return <RaceNumber />;
    case "roofbox":
      return <RoofBox />;
    case "flames":
      return <Flames />;
    case "nitro":
      return <Nitro />;
    case "foglights":
      return <FogLights />;
    case "horn":
      return <Horn />;
    case "carwings":
      return <CarWings />;
    case "bigwheels":
    case "neon":
    case "rims":
      return null;
    default:
      return undefined;
  }
}

// ---------- Bosh kiyimlari: bitiruvchi qalpog‘i va o‘zbek do‘ppisi (joy: bosh tepasi) ----------

function GradCap() {
  const tassel = useRef<THREE.Group>(null);
  useFrame((st) => {
    if (tassel.current) tassel.current.rotation.z = 0.15 + Math.sin(st.clock.elapsedTime * 2.6) * 0.18;
  });
  return (
    <group>
      <mesh position={[0, 0.07, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.33, 0.16, 28]} />
        <M color="#1f2937" />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <boxGeometry args={[0.66, 0.03, 0.66]} />
        <M color="#111827" />
      </mesh>
      <mesh position={[0, 0.195, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.025, 12]} />
        <M color="#f2b81f" metalness={0.7} roughness={0.25} />
      </mesh>
      <group ref={tassel} position={[0, 0.19, 0]}>
        <mesh position={[0.17, -0.005, 0.17]} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[0.48, 0.012, 0.012]} />
          <M color="#f2b81f" />
        </mesh>
        <mesh position={[0.33, -0.1, 0.33]}>
          <cylinderGeometry args={[0.02, 0.035, 0.18, 10]} />
          <M color="#f2b81f" />
        </mesh>
      </group>
    </group>
  );
}

function Doppi() {
  // Qora do‘ppi, oq qalampir naqshlari — to‘rt qirrali, tepasi biroz uchli
  const peppers = [0, 1, 2, 3].map((i) => (i / 4) * Math.PI * 2 + Math.PI / 4);
  return (
    <group>
      <mesh position={[0, 0.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.36, 0.22, 4, 1]} />
        <M color="#111827" />
      </mesh>
      <mesh position={[0, 0.22, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.24, 0.07, 4]} />
        <M color="#111827" />
      </mesh>
      <mesh position={[0, 0.0, 0]} rotation={[0, Math.PI / 4, 0]}>
        <cylinderGeometry args={[0.365, 0.365, 0.03, 4]} />
        <M color="#f8fafc" />
      </mesh>
      {peppers.map((a) => (
        <group key={a} position={[Math.sin(a) * 0.215, 0.11, Math.cos(a) * 0.215]} rotation={[0, a, -0.0]}>
          <mesh rotation={[0.42, 0, 0.6]} scale={[0.55, 1.6, 0.3]}>
            <sphereGeometry args={[0.04, 12, 10]} />
            <M color="#f8fafc" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Mashina uchun kattaroq podium va kamalak. */
export const CarPodium = () => <Podium radius={1.55} />;
export const CarStars = () => <OrbitStars radius={1.6} />;
export const CarRainbow = () => <RainbowArc radius={1.65} />;
