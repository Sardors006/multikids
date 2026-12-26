"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { RewardModel } from "@/lib/data";

// Ertak malikasi uchun 20 ta sovg‘a (o‘zimizning original dizayn): bosh va qo‘ldagi buyumlar hamda
// malika atrofida asta-sekin to‘ladigan "ertak olami" — hayvonlar, uycha, quduq, qasr...
// Har biri o‘z markazida (yer sathida yoki osilgan holda) chiziladi; erkin turadiganlar FAIRY_FREE_POS da.

type V3 = [number, number, number];
const M = ({ color, ...rest }: { color: string } & Partial<THREE.MeshStandardMaterialParameters>) => <meshStandardMaterial color={color} roughness={0.5} metalness={0.02} {...rest} />;
const Gold = () => <meshStandardMaterial color="#f2c14e" roughness={0.25} metalness={0.85} emissive="#6b4a00" emissiveIntensity={0.15} />;
const Eye = ({ p, r = 0.018 }: { p: V3; r?: number }) => (
  <group position={p}>
    <mesh>
      <sphereGeometry args={[r, 12, 10]} />
      <M color="#1b1b24" roughness={0.15} />
    </mesh>
    <mesh position={[r * 0.35, r * 0.35, r * 0.7]}>
      <sphereGeometry args={[r * 0.3, 8, 6]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  </group>
);

function useSwing(ref: React.RefObject<THREE.Object3D | null>, axis: "x" | "y" | "z", amp: number, speed: number, base = 0, phase = 0) {
  useFrame((st) => {
    if (ref.current) ref.current.rotation[axis] = base + Math.sin(st.clock.elapsedTime * speed + phase) * amp;
  });
}

/** Erkin turadigan sovg‘alar: malika atrofidagi joylari (qahramon markazidan, yer sathi y = 0). */
export const FAIRY_FREE_POS: Partial<Record<RewardModel, V3>> = {
  bluebird: [0.6, 1.95, 0.3],
  mirror: [-0.72, 1.55, 0.15],
  squirrel: [-0.78, 0, 0.42],
  bunny: [0.22, 0, 0.98],
  fawn: [-1.2, 0, -0.3],
  basket: [-0.45, 0, 0.9],
  pie: [-0.98, 0, 0.82],
  gems: [0.6, 0, 1.08],
  lantern: [0.98, 0, 0.98],
  minecart: [0.98, 0, 0.32],
  horse: [1.3, 0, -1.0],
  cuckooclock: [-1.4, 0, -0.95],
  well: [0.95, 0, -1.9],
  cottage: [-1.3, 0, -2.0],
  castle: [0.05, 0, -3.6],
};

/** Tanaga kiyiladigan/qo‘lda ushlanadigan ertak sovg‘alari: qaysi joyda turadi. */
export const FAIRY_WORN: Partial<Record<RewardModel, "cap" | "crown" | "back" | "handR" | "handL">> = {
  ribbon: "cap",
  tiara: "crown",
  royalcape: "back",
  bouquet: "handR",
  redapple: "handL",
};
export const isFairyModel = (m: RewardModel) => m in FAIRY_WORN || m in FAIRY_FREE_POS;

// ---------- 15. Yaltiroq qizil olma (qo‘lda) ----------
function RedApple() {
  const ref = useRef<THREE.Group>(null);
  useSwing(ref, "y", 0.5, 1.3);
  return (
    <group ref={ref}>
      <mesh scale={[1, 0.92, 1]} castShadow>
        <sphereGeometry args={[0.075, 24, 18]} />
        <meshPhysicalMaterial color="#d3112b" roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.005, 0.007, 0.04, 6]} />
        <M color="#5b3a1e" />
      </mesh>
      <mesh position={[0.022, 0.08, 0]} rotation={[0, 0, -0.9]} scale={[1, 0.4, 0.15]}>
        <sphereGeometry args={[0.03, 10, 8]} />
        <M color="#4f9a3a" />
      </mesh>
    </group>
  );
}

// ---------- 1. Qizil ipak bant (bosh tepasi) ----------
function Ribbon() {
  return (
    <group position={[0, -0.12, 0]}>
      <mesh rotation={[Math.PI / 2 - 0.25, 0, 0]} scale={[1, 1, 0.55]}>
        <torusGeometry args={[0.4, 0.035, 12, 48, Math.PI * 1.15]} />
        <M color="#d7263d" roughness={0.3} />
      </mesh>
      <group position={[0.16, 0.12, 0.2]} rotation={[0.3, 0, -0.35]}>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.1 * s, 0, 0]} rotation={[0, 0, (Math.PI / 2) * s]} scale={[1, 1.15, 0.55]}>
            <sphereGeometry args={[0.1, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.75]} />
            <M color="#e0303f" roughness={0.28} side={THREE.DoubleSide} />
          </mesh>
        ))}
        <mesh scale={[1, 0.85, 0.8]}>
          <sphereGeometry args={[0.05, 14, 12]} />
          <M color="#b81d30" roughness={0.3} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={`t${s}`} position={[0.05 * s, -0.09, 0]} rotation={[0, 0, 0.35 * s]} scale={[1, 1, 0.3]}>
            <boxGeometry args={[0.045, 0.14, 0.04]} />
            <M color="#d7263d" roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ---------- 17. Malika toji ----------
function Tiara() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.022, 10, 48, Math.PI]} />
        <Gold />
      </mesh>
      {[-2, -1, 0, 1, 2].map((i) => {
        const a = Math.PI / 2 + i * 0.32;
        const h = i === 0 ? 0.17 : Math.abs(i) === 1 ? 0.11 : 0.07;
        return (
          <group key={i} position={[Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3]} rotation={[0, -a + Math.PI / 2, 0]}>
            <mesh position={[0, h / 2, 0]}>
              <coneGeometry args={[0.03, h, 4]} />
              <Gold />
            </mesh>
            <mesh position={[0, h + 0.012, 0]}>
              <sphereGeometry args={[0.018, 10, 8]} />
              <M color="#fffaf0" roughness={0.2} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, 0.1, 0.31]} rotation={[0, 0, Math.PI / 4]} scale={[1, 1, 0.5]}>
        <octahedronGeometry args={[0.045, 0]} />
        <meshStandardMaterial color="#e01e37" roughness={0.1} metalness={0.3} emissive="#7a0a17" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

// ---------- 14. Qirollik baxmal plashi (orqada) ----------
function RoyalCape() {
  const ref = useRef<THREE.Mesh>(null);
  useSwing(ref, "x", 0.06, 2.2, 0.1);
  return (
    <group>
      <mesh ref={ref} position={[0, -0.42, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.6, 0.86, 28, 1, true, Math.PI * 0.6, Math.PI * 0.8]} />
        <M color="#a3122a" roughness={0.75} side={THREE.DoubleSide} />
      </mesh>
            <mesh position={[0, 0.02, 0.3]} rotation={[0, 0, Math.PI / 4]} scale={[1, 1, 0.4]}>
        <boxGeometry args={[0.08, 0.08, 0.05]} />
        <Gold />
      </mesh>
    </group>
  );
}

// ---------- 6. O‘rmon gullari guldastasi (qo‘lda) ----------
function Bouquet() {
  const flowers: [V3, string][] = [
    [[0, 0.2, 0], "#ffffff"],
    [[0.06, 0.17, 0.04], "#7aa7ff"],
    [[-0.06, 0.17, 0.03], "#ffffff"],
    [[0.03, 0.15, -0.05], "#d7263d"],
    [[-0.04, 0.14, -0.04], "#7aa7ff"],
  ];
  return (
    <group rotation={[0.2, 0, -0.2]}>
      {[-0.02, 0, 0.02].map((x) => (
        <mesh key={x} position={[x, 0.04, 0]}>
          <cylinderGeometry args={[0.006, 0.006, 0.18, 6]} />
          <M color="#4f8a3a" />
        </mesh>
      ))}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.035, 0.03, 0.04, 14]} />
        <M color="#ffd23f" roughness={0.35} />
      </mesh>
      {flowers.map(([p, c], i) => (
        <group key={i} position={p}>
          {[0, 1, 2, 3, 4].map((k) => (
            <mesh key={k} position={[Math.cos((k / 5) * Math.PI * 2) * 0.022, Math.sin((k / 5) * Math.PI * 2) * 0.022, 0]}>
              <sphereGeometry args={[0.017, 8, 6]} />
              <M color={c} />
            </mesh>
          ))}
          <mesh position={[0, 0, 0.01]}>
            <sphereGeometry args={[0.012, 8, 6]} />
            <M color="#ffc83d" />
          </mesh>
        </group>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.07 * s, 0.11, 0]} rotation={[0, 0, -0.6 * s]} scale={[0.4, 1, 0.15]}>
          <sphereGeometry args={[0.05, 10, 8]} />
          <M color="#5fae4a" />
        </mesh>
      ))}
    </group>
  );
}

// ---------- 2. Moviy qushcha (atrofida uchib yuradi) ----------
function Bluebird() {
  const body = useRef<THREE.Group>(null);
  const wl = useRef<THREE.Group>(null);
  const wr = useRef<THREE.Group>(null);
  useFrame((st) => {
    const t = st.clock.elapsedTime;
    if (body.current) {
      body.current.position.set(Math.sin(t * 0.9) * 0.08, Math.sin(t * 2.1) * 0.05, Math.cos(t * 0.9) * 0.05);
      body.current.rotation.y = -0.5 + Math.sin(t * 0.9) * 0.3;
    }
    const f = Math.sin(t * 22) * 0.7;
    if (wl.current) wl.current.rotation.z = 0.3 + f;
    if (wr.current) wr.current.rotation.z = -0.3 - f;
  });
  return (
    <group ref={body} scale={0.9}>
      <mesh scale={[1, 0.95, 1.2]}>
        <sphereGeometry args={[0.075, 18, 14]} />
        <M color="#6fb6ff" />
      </mesh>
      <mesh position={[0, -0.02, 0.04]} scale={[0.8, 0.75, 0.8]}>
        <sphereGeometry args={[0.065, 14, 10]} />
        <M color="#fff3dd" />
      </mesh>
      <mesh position={[0, 0.07, 0.04]}>
        <sphereGeometry args={[0.05, 16, 12]} />
        <M color="#6fb6ff" />
      </mesh>
      <mesh position={[0, 0.065, 0.095]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.012, 0.03, 8]} />
        <M color="#ffb02e" />
      </mesh>
      <Eye p={[0.024, 0.08, 0.08]} r={0.009} />
      <Eye p={[-0.024, 0.08, 0.08]} r={0.009} />
      <group ref={wl} position={[0.06, 0.01, 0]}>
        <mesh position={[0.05, 0, 0]} scale={[1, 0.25, 0.6]}>
          <sphereGeometry args={[0.055, 12, 8]} />
          <M color="#4a90e2" />
        </mesh>
      </group>
      <group ref={wr} position={[-0.06, 0.01, 0]}>
        <mesh position={[-0.05, 0, 0]} scale={[1, 0.25, 0.6]}>
          <sphereGeometry args={[0.055, 12, 8]} />
          <M color="#4a90e2" />
        </mesh>
      </group>
      <mesh position={[0, 0.0, -0.1]} rotation={[-0.4, 0, 0]} scale={[1, 0.2, 1]}>
        <coneGeometry args={[0.04, 0.09, 4]} />
        <M color="#4a90e2" />
      </mesh>
    </group>
  );
}

// ---------- 3. Mitti olmaxon ----------
function Squirrel() {
  const tail = useRef<THREE.Group>(null);
  useSwing(tail, "x", 0.12, 2.4, 0);
  return (
    <group rotation={[0, 0.5, 0]} scale={1.1}>
      <mesh position={[0, 0.1, 0]} scale={[0.9, 1.1, 0.85]} castShadow>
        <sphereGeometry args={[0.08, 18, 14]} />
        <M color="#b5582b" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.09, 0.05]} scale={[0.6, 0.9, 0.5]}>
        <sphereGeometry args={[0.07, 14, 10]} />
        <M color="#f3d2a8" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.22, 0.02]} castShadow>
        <sphereGeometry args={[0.06, 18, 14]} />
        <M color="#b5582b" roughness={0.8} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.035 * s, 0.285, 0]} rotation={[0, 0, -0.3 * s]}>
          <coneGeometry args={[0.018, 0.05, 8]} />
          <M color="#a14c24" />
        </mesh>
      ))}
      <Eye p={[0.024, 0.235, 0.05]} r={0.011} />
      <Eye p={[-0.024, 0.235, 0.05]} r={0.011} />
      <mesh position={[0, 0.215, 0.062]}>
        <sphereGeometry args={[0.009, 8, 6]} />
        <M color="#3b2416" />
      </mesh>
      {/* Yong‘oq */}
      <group position={[0, 0.13, 0.085]}>
        <mesh scale={[1, 1.15, 1]}>
          <sphereGeometry args={[0.022, 12, 10]} />
          <M color="#a86b2d" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.02, 0]} scale={[1.1, 0.5, 1.1]}>
          <sphereGeometry args={[0.022, 12, 8]} />
          <M color="#6b4423" roughness={0.9} />
        </mesh>
      </group>
      <group ref={tail} position={[0, 0.06, -0.07]}>
        <mesh position={[0, 0.14, -0.06]} rotation={[0.4, 0, 0]} scale={[0.75, 1.5, 0.75]} castShadow>
          <sphereGeometry args={[0.075, 16, 12]} />
          <M color="#c96a35" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.27, -0.01]} scale={[0.8, 0.8, 0.8]}>
          <sphereGeometry args={[0.06, 14, 10]} />
          <M color="#c96a35" roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

// ---------- 4. O‘rmon quyonchasi ----------
function Bunny() {
  const ears = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);
  useFrame((st) => {
    const t = st.clock.elapsedTime;
    if (ears.current) ears.current.rotation.z = Math.sin(t * 3) * 0.08;
    if (root.current) root.current.position.y = Math.max(0, Math.sin(t * 2.4)) * 0.04;
  });
  return (
    <group ref={root} rotation={[0, -0.3, 0]}>
      <mesh position={[0, 0.09, 0]} scale={[1, 0.9, 1.1]} castShadow>
        <sphereGeometry args={[0.1, 18, 14]} />
        <M color="#c9a27e" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.07, 0.06]} scale={[0.7, 0.75, 0.6]}>
        <sphereGeometry args={[0.09, 14, 10]} />
        <M color="#fffaf3" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.2, 0.06]} castShadow>
        <sphereGeometry args={[0.07, 18, 14]} />
        <M color="#c9a27e" roughness={0.85} />
      </mesh>
      <group ref={ears} position={[0, 0.26, 0.04]}>
        {[-1, 1].map((s) => (
          <group key={s} position={[0.03 * s, 0, 0]} rotation={[0, 0, -0.15 * s]}>
            <mesh position={[0, 0.07, 0]} scale={[0.45, 1.6, 0.35]}>
              <sphereGeometry args={[0.05, 12, 10]} />
              <M color="#c9a27e" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.07, 0.012]} scale={[0.25, 1.3, 0.2]}>
              <sphereGeometry args={[0.05, 10, 8]} />
              <M color="#f4b6c2" />
            </mesh>
          </group>
        ))}
      </group>
      <Eye p={[0.03, 0.215, 0.115]} r={0.012} />
      <Eye p={[-0.03, 0.215, 0.115]} r={0.012} />
      <mesh position={[0, 0.19, 0.128]}>
        <sphereGeometry args={[0.011, 8, 6]} />
        <M color="#f28aa0" />
      </mesh>
      <mesh position={[0, 0.08, -0.11]}>
        <sphereGeometry args={[0.035, 12, 10]} />
        <M color="#ffffff" roughness={0.95} />
      </mesh>
    </group>
  );
}

// ---------- 5. Kichkina kiyikcha ----------
function Fawn() {
  const head = useRef<THREE.Group>(null);
  useSwing(head, "z", 0.06, 1.6, 0);
  const brown = "#c7883f";
  return (
    <group rotation={[0, 0.9, 0]} scale={1.05}>
      <mesh position={[0, 0.32, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.09, 0.2, 8, 16]} />
        <M color={brown} roughness={0.8} />
      </mesh>
      {[
        [0.1, 0.05],
        [0.1, -0.05],
        [-0.1, 0.05],
        [-0.1, -0.05],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.13, z]}>
          <mesh>
            <cylinderGeometry args={[0.018, 0.014, 0.26, 8]} />
            <M color={brown} roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.13, 0]}>
            <sphereGeometry args={[0.018, 8, 6]} />
            <M color="#3b2416" />
          </mesh>
        </group>
      ))}
      {[
        [0.05, 0.41, 0.06],
        [-0.04, 0.42, 0.05],
        [0.0, 0.42, -0.06],
        [0.09, 0.4, -0.05],
        [-0.09, 0.4, 0.0],
      ].map((p, i) => (
        <mesh key={i} position={p as V3}>
          <sphereGeometry args={[0.014, 8, 6]} />
          <M color="#fff6e6" />
        </mesh>
      ))}
      <mesh position={[-0.2, 0.36, 0]} rotation={[0, 0, 0.8]}>
        <coneGeometry args={[0.025, 0.06, 8]} />
        <M color="#fff6e6" />
      </mesh>
      <group ref={head} position={[0.18, 0.44, 0]}>
        <mesh position={[0, 0.05, 0]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.035, 0.045, 0.14, 10]} />
          <M color={brown} roughness={0.8} />
        </mesh>
        <mesh position={[0.05, 0.14, 0]}>
          <sphereGeometry args={[0.065, 16, 12]} />
          <M color={brown} roughness={0.8} />
        </mesh>
        <mesh position={[0.11, 0.12, 0]} scale={[1.1, 0.8, 0.8]}>
          <sphereGeometry args={[0.035, 12, 10]} />
          <M color="#f3dcbc" roughness={0.8} />
        </mesh>
        <mesh position={[0.145, 0.125, 0]}>
          <sphereGeometry args={[0.012, 8, 6]} />
          <M color="#2b1a10" />
        </mesh>
        <Eye p={[0.085, 0.16, 0.045]} r={0.014} />
        <Eye p={[0.085, 0.16, -0.045]} r={0.014} />
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.01, 0.2, 0.05 * s]} rotation={[0.6 * s, 0, 0.2]} scale={[0.35, 1, 0.6]}>
            <sphereGeometry args={[0.04, 10, 8]} />
            <M color={brown} roughness={0.8} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ---------- 7. To‘qilgan savatcha ----------
function Basket() {
  return (
    <group rotation={[0, 0.3, 0]}>
      <mesh position={[0, 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.1, 0.12, 20, 3, true]} />
        <M color="#c08a4a" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      {[0.02, 0.06, 0.1].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.1 + y * 0.25, 0.006, 6, 28]} />
          <M color="#a8743a" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.1, 20]} />
        <M color="#a8743a" />
      </mesh>
      {/* Katakli mato va ichidagi rezavorlar */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.08 * s, 0.12, 0.02]} rotation={[0.3, 0, 0.6 * s]}>
          <boxGeometry args={[0.1, 0.006, 0.08]} />
          <M color={s > 0 ? "#e8463f" : "#ffffff"} />
        </mesh>
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[Math.cos(i * 2.1) * 0.06, 0.12 + (i % 3) * 0.008, Math.sin(i * 2.1) * 0.06]}>
          <sphereGeometry args={[0.017, 8, 6]} />
          <M color={i % 3 ? "#c4122f" : "#3b3a8f"} roughness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, 0.2, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.11, 0.008, 6, 24, Math.PI]} />
        <M color="#a8743a" roughness={0.9} />
      </mesh>
    </group>
  );
}

// ---------- 8. O‘rmon pirogi ----------
function Pie() {
  return (
    <group>
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.13, 0.06, 28]} />
        <M color="#f4efe6" roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.145, 0.145, 0.03, 28]} />
        <M color="#d9913f" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.087, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.145, 0.016, 8, 32]} />
        <M color="#e2a252" roughness={0.6} />
      </mesh>
      {[-0.08, -0.03, 0.03, 0.08].flatMap((p) => [
        <mesh key={`a${p}`} position={[p, 0.09, 0]}>
          <boxGeometry args={[0.02, 0.01, 0.26 - Math.abs(p) * 1.4]} />
          <M color="#e8ad5e" roughness={0.6} />
        </mesh>,
        <mesh key={`b${p}`} position={[0, 0.092, p]}>
          <boxGeometry args={[0.26 - Math.abs(p) * 1.4, 0.01, 0.02]} />
          <M color="#e8ad5e" roughness={0.6} />
        </mesh>,
      ])}
      {[0, 2.1, 4.2].map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.05, 0.1, Math.sin(a) * 0.05]} rotation={[-Math.PI / 2, 0, a]} scale={[1, 0.5, 1]}>
          <circleGeometry args={[0.025, 5]} />
          <M color="#c98a3c" side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

// ---------- 9. Tilaklar qudug‘i ----------
function Well() {
  const bucket = useRef<THREE.Group>(null);
  useSwing(bucket, "z", 0.12, 1.4);
  return (
    <group rotation={[0, -0.5, 0]}>
      <mesh position={[0, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.26, 0.24, 20]} />
        <M color="#9aa0a6" roughness={0.95} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={i} position={[Math.cos((i / 10) * Math.PI * 2) * 0.255, 0.05 + (i % 2) * 0.12, Math.sin((i / 10) * Math.PI * 2) * 0.255]}>
          <sphereGeometry args={[0.045, 8, 6]} />
          <M color={i % 3 ? "#8c9399" : "#7a9a5a"} roughness={1} />
        </mesh>
      ))}
      <mesh position={[0, 0.235, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.2, 20]} />
        <M color="#2a5c8a" roughness={0.1} metalness={0.2} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.22 * s, 0.45, 0]}>
          <boxGeometry args={[0.04, 0.46, 0.04]} />
          <M color="#7a4a2a" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, 0.44, 10]} />
        <M color="#8a5a33" />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={`r${s}`} position={[0, 0.78, 0.13 * s]} rotation={[0.85 * s, 0, 0]} castShadow>
          <boxGeometry args={[0.56, 0.02, 0.3]} />
          <M color="#a0522d" roughness={0.8} />
        </mesh>
      ))}
      <group ref={bucket} position={[0, 0.6, 0]}>
        <mesh position={[0, -0.12, 0]}>
          <cylinderGeometry args={[0.003, 0.003, 0.22, 4]} />
          <M color="#5b4636" />
        </mesh>
        <mesh position={[0, -0.26, 0]}>
          <cylinderGeometry args={[0.05, 0.04, 0.07, 12]} />
          <M color="#8a5a33" />
        </mesh>
      </group>
    </group>
  );
}

// ---------- 10. Kakku soati (ustunda) ----------
function CuckooClock() {
  const bird = useRef<THREE.Group>(null);
  const pend = useRef<THREE.Group>(null);
  useSwing(pend, "z", 0.35, 3);
  useFrame((st) => {
    const t = st.clock.elapsedTime % 6;
    if (bird.current) bird.current.position.z = 0.04 + (t > 5 ? Math.sin((t - 5) * Math.PI) * 0.06 : 0);
  });
  return (
    <group rotation={[0, 0.6, 0]}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.025, 0.03, 1.0, 8]} />
        <M color="#6b4423" />
      </mesh>
      <group position={[0, 1.08, 0]}>
        <RoundedBox args={[0.24, 0.26, 0.1]} radius={0.02} smoothness={3} castShadow>
          <M color="#8a5a33" roughness={0.7} />
        </RoundedBox>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.07 * s, 0.17, 0]} rotation={[0, 0, -0.75 * s]}>
            <boxGeometry args={[0.19, 0.025, 0.13]} />
            <M color="#5b3a1e" />
          </mesh>
        ))}
        <mesh position={[0, -0.02, 0.051]}>
          <circleGeometry args={[0.075, 24]} />
          <M color="#f7ecd3" />
        </mesh>
        {[0, 1].map((i) => (
          <mesh key={i} position={[0, -0.02 + (i ? 0.02 : 0.012), 0.053]} rotation={[0, 0, i ? 0 : -1.2]}>
            <boxGeometry args={[0.006, i ? 0.05 : 0.035, 0.002]} />
            <M color="#2b1a10" />
          </mesh>
        ))}
        <mesh position={[0, 0.1, 0.051]}>
          <circleGeometry args={[0.028, 16]} />
          <M color="#2b1a10" />
        </mesh>
        <group ref={bird} position={[0, 0.1, 0.04]}>
          <mesh>
            <sphereGeometry args={[0.02, 10, 8]} />
            <M color="#f2c14e" />
          </mesh>
          <mesh position={[0, 0, 0.022]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.006, 0.015, 6]} />
            <M color="#e07a1f" />
          </mesh>
        </group>
        {[-1, 1].map((s) => (
          <mesh key={`l${s}`} position={[0.1 * s, 0.06, 0.052]} rotation={[0, 0, 0.5 * s]} scale={[0.5, 1, 0.2]}>
            <sphereGeometry args={[0.03, 8, 6]} />
            <M color="#4f8a3a" />
          </mesh>
        ))}
        <group ref={pend} position={[0, -0.13, 0.02]}>
          {[-0.05, 0.05].map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, -0.08, 0]}>
                <cylinderGeometry args={[0.002, 0.002, 0.16, 4]} />
                <M color="#2b1a10" />
              </mesh>
              <mesh position={[0, -0.18, 0]} scale={[1, 1.5, 1]}>
                <sphereGeometry args={[0.022, 10, 8]} />
                <M color="#7a5230" roughness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

// ---------- 11. Konchi fonusi ----------
function Lantern() {
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((st) => {
    if (glow.current) glow.current.emissiveIntensity = 1.8 + Math.sin(st.clock.elapsedTime * 9) * 0.3 + Math.sin(st.clock.elapsedTime * 23) * 0.2;
  });
  return (
    <group>
      <mesh position={[0, 0.015, 0]}>
        <cylinderGeometry args={[0.07, 0.08, 0.03, 16]} />
        <Gold />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.14, 16]} />
        <meshStandardMaterial color="#fff1c2" transparent opacity={0.45} roughness={0.05} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.03, 12, 10]} />
        <meshStandardMaterial ref={glow} color="#000000" emissive="#ffc04d" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.cos((i * Math.PI) / 2) * 0.062, 0.1, Math.sin((i * Math.PI) / 2) * 0.062]}>
          <boxGeometry args={[0.008, 0.15, 0.008]} />
          <Gold />
        </mesh>
      ))}
      <mesh position={[0, 0.19, 0]}>
        <coneGeometry args={[0.075, 0.06, 16]} />
        <Gold />
      </mesh>
      <mesh position={[0, 0.25, 0]}>
        <torusGeometry args={[0.04, 0.006, 8, 20, Math.PI]} />
        <Gold />
      </mesh>
      <pointLight position={[0, 0.1, 0]} color="#ffc04d" intensity={0.6} distance={1.2} decay={2} />
    </group>
  );
}

// ---------- 12. Rangli olmoslar ----------
const GEM_COLORS = ["#e01e37", "#2f6bff", "#18b26b", "#f4f8ff", "#a855f7"];
function Gem({ p, c, s = 1 }: { p: V3; c: string; s?: number }) {
  return (
    <mesh position={p} scale={[s, s * 1.2, s]} rotation={[0, p[0] * 9, 0]} castShadow>
      <octahedronGeometry args={[0.045, 0]} />
      <meshStandardMaterial color={c} roughness={0.08} metalness={0.25} emissive={c} emissiveIntensity={0.35} flatShading />
    </mesh>
  );
}
function Gems() {
  const ref = useRef<THREE.Group>(null);
  useFrame((st) => {
    if (ref.current) ref.current.rotation.y = st.clock.elapsedTime * 0.3;
  });
  return (
    <group ref={ref}>
      <Gem p={[0, 0.07, 0]} c={GEM_COLORS[0]} s={1.4} />
      <Gem p={[0.08, 0.045, 0.03]} c={GEM_COLORS[1]} />
      <Gem p={[-0.08, 0.045, 0.02]} c={GEM_COLORS[2]} />
      <Gem p={[0.02, 0.04, -0.08]} c={GEM_COLORS[3]} />
      <Gem p={[-0.04, 0.035, 0.08]} c={GEM_COLORS[4]} s={0.8} />
    </group>
  );
}

// ---------- 13. Olmosli kon aravachasi ----------
function MineCart() {
  return (
    <group rotation={[0, -0.6, 0]}>
      <mesh position={[0, 0.13, 0]} castShadow>
        <boxGeometry args={[0.32, 0.14, 0.2]} />
        <M color="#8a5a33" roughness={0.85} />
      </mesh>
      {[-0.1, 0.1].map((x) => (
        <mesh key={x} position={[x, 0.13, 0]}>
          <boxGeometry args={[0.015, 0.15, 0.21]} />
          <M color="#5f6670" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {[
        [-0.11, 0.1],
        [0.11, 0.1],
        [-0.11, -0.1],
        [0.11, -0.1],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.045, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.02, 14]} />
          <M color="#3a3f47" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 0.2, 0]} scale={[1, 0.45, 0.7]}>
        <sphereGeometry args={[0.15, 14, 10]} />
        <M color="#6b6f78" roughness={0.9} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => (
        <Gem key={i} p={[Math.cos(i * 2.4) * 0.1, 0.23 + (i % 3) * 0.015, Math.sin(i * 2.4) * 0.06]} c={GEM_COLORS[i % 5]} s={0.6} />
      ))}
    </group>
  );
}

// ---------- 16. Sehrli ko‘zgu (osilib turadi) ----------
function Mirror() {
  const glass = useRef<THREE.MeshStandardMaterial>(null);
  const root = useRef<THREE.Group>(null);
  useFrame((st) => {
    const t = st.clock.elapsedTime;
    if (glass.current) glass.current.emissiveIntensity = 0.5 + Math.sin(t * 2) * 0.25;
    if (root.current) root.current.position.y = Math.sin(t * 1.5) * 0.04;
  });
  return (
    <group ref={root} rotation={[0, 0.4, 0]}>
      <mesh scale={[1, 1.35, 1]}>
        <torusGeometry args={[0.13, 0.022, 10, 36]} />
        <Gold />
      </mesh>
      <mesh scale={[1, 1.35, 1]} position={[0, 0, -0.005]}>
        <circleGeometry args={[0.13, 32]} />
        <meshStandardMaterial ref={glass} color="#7fe0d9" emissive="#3ecfc4" emissiveIntensity={0.5} roughness={0.05} metalness={0.4} />
      </mesh>
      {[0, Math.PI].map((a) => (
        <mesh key={a} position={[0, Math.cos(a) * 0.2, 0]} rotation={[0, 0, a]}>
          <coneGeometry args={[0.03, 0.05, 6]} />
          <Gold />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`c${s}`} position={[0.15 * s, 0, 0]} scale={[0.4, 1, 0.4]}>
          <sphereGeometry args={[0.03, 10, 8]} />
          <Gold />
        </mesh>
      ))}
    </group>
  );
}

// ---------- 18. Oq qirollik oti ----------
function Horse() {
  const tail = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  useSwing(tail, "y", 0.25, 2);
  useSwing(head, "z", 0.04, 1.2, 0.1);
  const white = "#f7f7fb";
  const mane = "#e9e3d6";
  return (
    <group rotation={[0, -1.25, 0]} scale={1.15}>
      <mesh position={[0, 0.46, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.13, 0.3, 10, 18]} />
        <M color={white} roughness={0.6} />
      </mesh>
      {[
        [0.15, 0.08],
        [0.15, -0.08],
        [-0.15, 0.08],
        [-0.15, -0.08],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.2, z]}>
          <mesh>
            <cylinderGeometry args={[0.03, 0.025, 0.38, 10]} />
            <M color={white} roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.19, 0]}>
            <cylinderGeometry args={[0.032, 0.034, 0.04, 10]} />
            <M color="#8a8f98" />
          </mesh>
        </group>
      ))}
      {/* Egar */}
      <mesh position={[0, 0.58, 0]} scale={[1, 0.3, 1.1]}>
        <sphereGeometry args={[0.13, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <M color="#2f4fb8" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.135, 0.012, 8, 32]} />
        <Gold />
      </mesh>
      <group ref={head} position={[0.27, 0.62, 0]}>
        <mesh position={[0.03, 0.08, 0]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.06, 0.08, 0.24, 12]} />
          <M color={white} roughness={0.6} />
        </mesh>
        <mesh position={[0.12, 0.2, 0]} rotation={[0, 0, -1.2]} scale={[0.8, 1.2, 0.75]}>
          <capsuleGeometry args={[0.055, 0.1, 8, 14]} />
          <M color={white} roughness={0.6} />
        </mesh>
        <Eye p={[0.12, 0.24, 0.05]} r={0.014} />
        <Eye p={[0.12, 0.24, -0.05]} r={0.014} />
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.07, 0.3, 0.03 * s]} rotation={[0.2 * s, 0, 0.1]}>
            <coneGeometry args={[0.018, 0.06, 8]} />
            <M color={white} />
          </mesh>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <mesh key={`m${i}`} position={[-0.02 + i * 0.03, 0.02 + i * 0.07, 0]} scale={[0.6, 1, 0.5]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <M color={mane} roughness={0.7} />
          </mesh>
        ))}
        <mesh position={[0.17, 0.17, 0]} rotation={[0, 0, -1.2]}>
          <torusGeometry args={[0.055, 0.006, 6, 20]} />
          <Gold />
        </mesh>
      </group>
      <group ref={tail} position={[-0.28, 0.5, 0]}>
        <mesh position={[-0.05, -0.12, 0]} rotation={[0, 0, 0.35]} scale={[0.6, 1.6, 0.6]}>
          <sphereGeometry args={[0.06, 12, 10]} />
          <M color={mane} roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

// ---------- 19. O‘rmondagi uycha ----------
function Cottage() {
  const smoke = useRef<THREE.Group>(null);
  useFrame((st) => {
    const g = smoke.current;
    if (!g) return;
    g.children.forEach((c, i) => {
      const p = (st.clock.elapsedTime * 0.35 + i / 3) % 1;
      c.position.set(Math.sin(i * 2 + p * 3) * 0.03, p * 0.35, 0);
      c.scale.setScalar(0.4 + p);
      ((c as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = 0.5 * (1 - p);
    });
  });
  return (
    <group rotation={[0, 0.55, 0]}>
      <RoundedBox args={[0.6, 0.38, 0.45]} radius={0.03} smoothness={3} position={[0, 0.19, 0]} castShadow>
        <M color="#f3e2c2" roughness={0.85} />
      </RoundedBox>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, 0.5, 0.13 * s]} rotation={[0.95 * s, 0, 0]} castShadow>
          <boxGeometry args={[0.7, 0.05, 0.42]} />
          <M color="#e3b24a" roughness={0.95} />
        </mesh>
      ))}
      <mesh position={[0, 0.66, 0]}>
        <boxGeometry args={[0.72, 0.06, 0.08]} />
        <M color="#d39f39" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.13, 0.227]}>
        <boxGeometry args={[0.13, 0.22, 0.01]} />
        <M color="#7a4a2a" />
      </mesh>
      <mesh position={[0, 0.24, 0.227]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.065, 0.065, 0.01, 16, 1, false, -Math.PI / 2, Math.PI]} />
        <M color="#7a4a2a" />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={`w${s}`} position={[0.19 * s, 0.22, 0.227]}>
          <mesh>
            <boxGeometry args={[0.1, 0.1, 0.01]} />
            <meshStandardMaterial color="#000000" emissive="#ffc861" emissiveIntensity={1.4} toneMapped={false} />
          </mesh>
          <mesh position={[0, -0.07, 0.02]}>
            <boxGeometry args={[0.13, 0.035, 0.04]} />
            <M color="#8a5a33" />
          </mesh>
          {[-0.04, 0, 0.04].map((x) => (
            <mesh key={x} position={[x, -0.045, 0.03]}>
              <sphereGeometry args={[0.014, 8, 6]} />
              <M color={x ? "#f472b6" : "#ffd23f"} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0.18, 0.66, -0.08]}>
        <boxGeometry args={[0.08, 0.2, 0.08]} />
        <M color="#9aa0a6" roughness={1} />
      </mesh>
      <group ref={smoke} position={[0.18, 0.78, -0.08]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.035, 10, 8]} />
            <meshStandardMaterial color="#e5e7eb" transparent opacity={0.4} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ---------- 20. Ertak qasri (eng oliy mukofot) ----------
function Castle() {
  const flags = useRef<THREE.Group>(null);
  useFrame((st) => {
    flags.current?.children.forEach((f, i) => (f.rotation.y = Math.sin(st.clock.elapsedTime * 3 + i) * 0.4));
  });
  const stone = "#f4ecdf";
  const towers: [number, number, number, number][] = [
    [-0.5, 0, 0.13, 1.15],
    [0.5, 0, 0.13, 1.15],
    [-0.24, -0.15, 0.11, 1.45],
    [0.24, -0.15, 0.11, 1.45],
    [0, -0.3, 0.15, 1.9],
  ];
  return (
    <group scale={1.6}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.95, 0.7, 0.35]} />
        <M color={stone} roughness={0.85} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[-0.42 + i * 0.105, 0.74, 0.15]}>
          <boxGeometry args={[0.06, 0.08, 0.06]} />
          <M color={stone} roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 0.2, 0.176]}>
        <boxGeometry args={[0.22, 0.4, 0.01]} />
        <M color="#7a4a2a" />
      </mesh>
      <mesh position={[0, 0.4, 0.176]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.01, 20, 1, false, -Math.PI / 2, Math.PI]} />
        <M color="#7a4a2a" />
      </mesh>
      <group ref={flags}>
        {towers.map(([x, z, r, h], i) => (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, h / 2, 0]} castShadow>
              <cylinderGeometry args={[r, r * 1.05, h, 20]} />
              <M color={stone} roughness={0.85} />
            </mesh>
            <mesh position={[0, h + r * 1.3, 0]} castShadow>
              <coneGeometry args={[r * 1.25, r * 2.6, 20]} />
              <meshStandardMaterial color="#f2c14e" roughness={0.3} metalness={0.6} emissive="#8a5a00" emissiveIntensity={0.25} />
            </mesh>
            {[0.35, 0.65].map((f) => (
              <mesh key={f} position={[0, h * f, r * 0.98]}>
                <boxGeometry args={[r * 0.5, r * 0.8, 0.01]} />
                <meshStandardMaterial color="#000000" emissive="#ffd27a" emissiveIntensity={0.8} toneMapped={false} />
              </mesh>
            ))}
            <group position={[0, h + r * 2.6, 0]}>
              <mesh position={[0, 0.06, 0]}>
                <cylinderGeometry args={[0.006, 0.006, 0.14, 4]} />
                <M color="#5b4636" />
              </mesh>
              <mesh position={[0.05, 0.1, 0]}>
                <boxGeometry args={[0.09, 0.05, 0.005]} />
                <M color={i % 2 ? "#2f6bff" : "#e01e37"} side={THREE.DoubleSide} />
              </mesh>
            </group>
          </group>
        ))}
      </group>
    </group>
  );
}

/** RewardItem uchun: ertak sovg‘asini qaytaradi (aks holda undefined). */
export function fairyReward(model: RewardModel) {
  switch (model) {
    case "ribbon":
      return <Ribbon />;
    case "redapple":
      return <RedApple />;
    case "tiara":
      return <Tiara />;
    case "royalcape":
      return <RoyalCape />;
    case "bouquet":
      return <Bouquet />;
    case "bluebird":
      return <Bluebird />;
    case "squirrel":
      return <Squirrel />;
    case "bunny":
      return <Bunny />;
    case "fawn":
      return <Fawn />;
    case "basket":
      return <Basket />;
    case "pie":
      return <Pie />;
    case "well":
      return <Well />;
    case "cuckooclock":
      return <CuckooClock />;
    case "lantern":
      return <Lantern />;
    case "gems":
      return <Gems />;
    case "minecart":
      return <MineCart />;
    case "mirror":
      return <Mirror />;
    case "horse":
      return <Horse />;
    case "cottage":
      return <Cottage />;
    case "castle":
      return <Castle />;
    default:
      return undefined;
  }
}
