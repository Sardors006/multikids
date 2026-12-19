"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Appear, alignTo, useDisposable, useMats, type Probe, type V3 } from "./kit";
import type { RewardId } from "@/lib/data";

// 10 bosqichli tuning. Barcha o‘lchamlar modelning lokal koordinatalarida (x ±0.238, y 0..0.282, z ±0.5),
// burun doim +Z (kanonik). Joylar nur bilan mashina yuzasidan olinadi; nur topa olmasa — zaxira koordinata.

export type Calibration = { wheelX: number; wheelY: number; wheelZ: number };
// O‘lchovlar sportcar.glb bo‘yicha: g‘ildirak markazi z ≈ ±0.275, y ≈ 0.074, shina tashqi yuzasi x ≈ 0.212.
export const CALIBRATION: Calibration = { wheelX: 0.218, wheelY: 0.075, wheelZ: 0.275 };

type Props = { has: (r: RewardId) => boolean; probe: Probe; drive: boolean };

const lin = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));

/**
 * 20 ta tuning — har biri bitta mukofot joyiga bog‘langan (tartib: backend REWARD_POOL, Sport mashina uchun qat’iy):
 * cap oyna · clothing LED fara · trophy orqa LED · ball disklar · glasses supportlar · crown sport chiziq (bo‘yoqda) ·
 * shoes splitter · backpack yon yubkalar · belt kapot teshiklari · badge tom havo olgichi · watch diffuzor ·
 * balloon poyga raqami · pet GT qanot · gift tuman chiroqlari · flower tagki neon · headphones disk neon halqalari ·
 * wings titan trubalar · podium nitro olov · stars aylanma shohsupa · rainbow uchqunlar.
 */
export function CarUpgrades({ has, probe, drive }: Props) {
  const calib = CALIBRATION;
  return (
    <group>
      <Headlights on={has("clothing")} probe={probe} />
      <Taillights bar={has("trophy")} diffuser={has("watch")} probe={probe} />
      {(
        [
          [-1, 1],
          [1, 1],
          [-1, -1],
          [1, -1],
        ] as const
      ).map(([sx, sz], idx) => (
        <Wheel key={`${sx}${sz}`} idx={idx} rims={has("ball")} calipers={has("glasses")} halo={has("headphones")} side={sx} position={[sx * calib.wheelX, calib.wheelY, sz * calib.wheelZ]} drive={drive} />
      ))}
      <Aero splitter={has("shoes")} skirts={has("backpack")} probe={probe} />
      <Vents hood={has("belt")} roof={has("badge")} probe={probe} />
      <RaceNumber on={has("balloon")} probe={probe} />
      <GTWing on={has("pet")} probe={probe} />
      <FogLights on={has("gift")} probe={probe} />
      <Underglow on={has("flower")} />
      <Nitro pipes={has("wings")} flames={has("podium")} sparkles={has("rainbow")} probe={probe} drive={drive} />
      <Turntable on={has("stars")} />
    </group>
  );
}

// ---------------- 2. LED faralar ----------------

function headlightShape() {
  // Burchakli, yirtqich ko‘rinishdagi fara (parallelogramm, yumaloq burchakli)
  const s = new THREE.Shape();
  s.moveTo(-0.036, -0.01);
  s.quadraticCurveTo(-0.038, -0.013, -0.033, -0.013);
  s.lineTo(0.03, -0.006);
  s.quadraticCurveTo(0.038, -0.005, 0.038, 0.002);
  s.lineTo(0.036, 0.01);
  s.quadraticCurveTo(0.034, 0.014, 0.028, 0.013);
  s.lineTo(-0.03, 0.004);
  s.quadraticCurveTo(-0.037, 0.002, -0.036, -0.01);
  return s;
}

function Headlights({ on, probe }: { on: boolean; probe: Probe }) {
  const mats = useMats();
  const housing = useDisposable(() => new THREE.ExtrudeGeometry(headlightShape(), { depth: 0.004, bevelEnabled: true, bevelThickness: 0.0025, bevelSize: 0.0022, bevelSegments: 4, curveSegments: 16 }), []);
  const lensGeo = useDisposable(() => {
    const g = new THREE.ExtrudeGeometry(headlightShape(), { depth: 0.001, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.001, bevelSegments: 3, curveSegments: 16 });
    g.scale(0.9, 0.82, 1);
    return g;
  }, []);
  const drl = useDisposable(
    () =>
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([new THREE.Vector3(-0.031, -0.0075, 0.0085), new THREE.Vector3(-0.005, -0.004, 0.009), new THREE.Vector3(0.025, 0.0, 0.0088), new THREE.Vector3(0.032, 0.008, 0.0082)]),
        48,
        0.0022,
        12,
        false,
      ),
    [],
  );
  const projector = useDisposable(() => new THREE.LatheGeometry([new THREE.Vector2(0, 0.006), new THREE.Vector2(0.004, 0.0055), new THREE.Vector2(0.0062, 0.003), new THREE.Vector2(0.0066, 0)], 24), []);

  const sides = useMemo(
    () =>
      ([-1, 1] as const).map((s) => {
        const h = probe.hit([s * 0.165, 0.095, 1], [0, 0, -1]);
        const p = h ? h.p.clone().addScaledVector(h.n, 0.0005) : new THREE.Vector3(s * 0.165, 0.095, 0.45);
        const n = h?.n ?? new THREE.Vector3(0, 0, 1);
        return { s, p, q: alignTo(n), target: new THREE.Object3D() };
      }),
    [probe],
  );

  return (
    <>
      {sides.map(({ s, p, q, target }) => (
        <Appear key={s} on={on} position={p} quaternion={q} kind="fly" from={[s * 0.12, 0.18, 0.42]} tumble={[0, 0, s * 2]} impact={0.3} delay={s > 0 ? 0.15 : 0}>
          <group scale={[s, 1, 1]}>
            <mesh geometry={housing} material={mats.darkChrome} position={[0, 0, -0.004]} castShadow />
            <mesh geometry={lensGeo} material={mats.lens} position={[0, 0, 0.0035]} />
            {[-0.017, 0.004].map((x) => (
              <mesh key={x} geometry={projector} material={mats.chrome} position={[x, 0.001 + x * 0.12, 0.002]} rotation={[Math.PI / 2, 0, 0]} />
            ))}
            <mesh geometry={drl} material={mats.ledWhite} />
          </group>
          {/* Yo‘lni yorituvchi nur */}
          <primitive object={target} position={[0, -0.09, 0.9]} />
          <spotLight target={target} color="#e6f2ff" intensity={on ? 28 : 0} angle={0.42} penumbra={0.75} distance={9} decay={2} position={[0, 0, 0.01]} />
        </Appear>
      ))}
    </>
  );
}

// ---------------- 3. Orqa LED chiziq va diffuzor ----------------

function finShape() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(0.058, 0);
  s.quadraticCurveTo(0.062, 0, 0.061, 0.005);
  s.lineTo(0.056, 0.018);
  s.quadraticCurveTo(0.053, 0.022, 0.047, 0.02);
  s.quadraticCurveTo(0.02, 0.008, 0, 0.003);
  s.closePath();
  return s;
}

function Taillights({ bar: on, diffuser, probe }: { bar: boolean; diffuser: boolean; probe: Probe }) {
  const mats = useMats();
  const pts = useMemo(
    () =>
      lin(-0.192, 0.192, 15).map((x) => {
        const h = probe.hit([x, 0.115, -1], [0, 0, 1]);
        return h ? h : { p: new THREE.Vector3(x, 0.115, -0.47 + Math.abs(x) * 0.25), n: new THREE.Vector3(0, 0, -1) };
      }),
    [probe],
  );
  const bar = useDisposable(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((h) => h.p.clone().addScaledVector(h.n, 0.0032))), 120, 0.0036, 12, false), [pts]);
  const housing = useDisposable(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((h) => h.p.clone().addScaledVector(h.n, 0.0005))), 120, 0.0062, 12, false), [pts]);
  const fin = useDisposable(() => new THREE.ExtrudeGeometry(finShape(), { depth: 0.002, bevelEnabled: true, bevelThickness: 0.0012, bevelSize: 0.0012, bevelSegments: 3, curveSegments: 12 }), []);
  const panel = useDisposable(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.15, 0);
    s.lineTo(0.15, 0);
    s.quadraticCurveTo(0.165, 0, 0.16, 0.02);
    s.lineTo(0.14, 0.064);
    s.lineTo(-0.14, 0.064);
    s.lineTo(-0.16, 0.02);
    s.quadraticCurveTo(-0.165, 0, -0.15, 0);
    return new THREE.ExtrudeGeometry(s, { depth: 0.003, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.002, bevelSegments: 3 });
  }, []);
  // Diffuzor: orqa bamperning pastki yuzasi (pastdan yuqoriga nur)
  const under = useMemo(() => probe.hit([0, -1, -0.44], [0, 1, 0])?.p.y ?? 0.04, [probe]);
  const center = pts[Math.floor(pts.length / 2)].p;

  return (
    <>
      <Appear on={on} position={[0, center.y, center.z - 0.004]} kind="power" impact={0} sparkColor="#ff4d5e">
        <group position={[0, -center.y, -center.z + 0.004]}>
          <mesh geometry={housing} material={mats.smoked} />
          <mesh geometry={bar} material={mats.ledRed} />
        </group>
      </Appear>
      <Appear on={diffuser} position={[0, Math.min(under, 0.05) - 0.003, -0.405]} kind="fly" from={[0, -0.01, -0.5]} tumble={[0.7, 0, 0]} impact={0.35}>
        {/* Karbon panel (orqaga qarab biroz ko‘tarilgan) va qirralar */}
        <group rotation={[0.12, 0, 0]}>
          <mesh geometry={panel} material={mats.carbon} rotation={[Math.PI / 2, 0, Math.PI]} position={[0, 0, 0]} castShadow />
          {[-0.1, -0.05, 0, 0.05, 0.1].map((x) => (
            <mesh key={x} geometry={fin} material={mats.satinBlack} position={[x, -0.003, 0]} rotation={[0, -Math.PI / 2, Math.PI]} castShadow />
          ))}
        </group>
      </Appear>
    </>
  );
}

// ---------------- 5 / 9. Disklar, supportlar, neon halqalar ----------------

function spokeShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.0055, 0.012);
  s.lineTo(0.0055, 0.012);
  s.quadraticCurveTo(0.0045, 0.03, 0.0036, 0.05);
  s.quadraticCurveTo(0, 0.0525, -0.0036, 0.05);
  s.quadraticCurveTo(-0.0045, 0.03, -0.0055, 0.012);
  return s;
}

function caliperShape() {
  const s = new THREE.Shape();
  const r0 = 0.03;
  const r1 = 0.047;
  const a0 = -0.6;
  const a1 = 0.6;
  s.absarc(0, 0, r1, a0, a1, false);
  s.absarc(0, 0, r0, a1, a0, true);
  s.closePath();
  return s;
}

function stockSpokeShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.0075, 0.013);
  s.lineTo(0.0075, 0.013);
  s.lineTo(0.0068, 0.05);
  s.quadraticCurveTo(0, 0.052, -0.0068, 0.05);
  s.closePath();
  return s;
}

/** Shina (har ikki g‘ildirak turida bir xil): protektor, yelkalar va yon devorlar. */
function useTireGeometry() {
  return useDisposable(
    () =>
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.057, -0.069),
          new THREE.Vector2(0.066, -0.072),
          new THREE.Vector2(0.0725, -0.069),
          new THREE.Vector2(0.0752, -0.061),
          new THREE.Vector2(0.0756, -0.032),
          new THREE.Vector2(0.0752, -0.002),
          new THREE.Vector2(0.0725, 0.006),
          new THREE.Vector2(0.066, 0.0095),
          new THREE.Vector2(0.057, 0.0085),
        ],
        72,
      ),
    [],
  );
}

function Wheel({ rims: on, calipers, halo, side, idx, position, drive }: { rims: boolean; calipers: boolean; halo: boolean; side: -1 | 1; idx: number; position: V3; drive: boolean }) {
  const mats = useMats();
  const spinStock = useRef<THREE.Group>(null);
  const spinSport = useRef<THREE.Group>(null);
  const speed = useRef(0);
  const tire = useTireGeometry();
  const rubber = useDisposable(() => new THREE.MeshPhysicalMaterial({ color: "#17191d", roughness: 0.88, metalness: 0, sheen: 0.3, sheenColor: new THREE.Color("#3a3f47") }), []);
  // Disk tagligi va shina ichki devori ikki tomonlama — uchib ketayotgan g‘ildirak ichi bo‘sh ko‘rinmasin
  const inner = useDisposable(() => new THREE.MeshStandardMaterial({ color: "#14161a", roughness: 0.8, side: THREE.DoubleSide }), []);
  const innerWall = useDisposable(() => new THREE.RingGeometry(0.03, 0.0575, 48), []);
  const silver = useDisposable(() => new THREE.MeshPhysicalMaterial({ color: "#c4c9d0", roughness: 0.38, metalness: 0.65, clearcoat: 0.4 }), []);
  const lip = useDisposable(
    () =>
      new THREE.LatheGeometry(
        [new THREE.Vector2(0.0515, -0.02), new THREE.Vector2(0.053, -0.004), new THREE.Vector2(0.0565, 0.0), new THREE.Vector2(0.0588, 0.0026), new THREE.Vector2(0.0582, 0.0048), new THREE.Vector2(0.0552, 0.0052), new THREE.Vector2(0.052, 0.002)],
        64,
      ),
    [],
  );
  const stockLip = useDisposable(() => new THREE.LatheGeometry([new THREE.Vector2(0.052, -0.018), new THREE.Vector2(0.054, 0.0), new THREE.Vector2(0.0575, 0.0025), new THREE.Vector2(0.0572, 0.0045), new THREE.Vector2(0.053, 0.004)], 56), []);
  const barrel = useDisposable(() => new THREE.CylinderGeometry(0.0515, 0.0515, 0.024, 48, 1, true), []);
  const dish = useDisposable(() => new THREE.CircleGeometry(0.0515, 48), []);
  const spoke = useDisposable(() => new THREE.ExtrudeGeometry(spokeShape(), { depth: 0.0035, bevelEnabled: true, bevelThickness: 0.0014, bevelSize: 0.0012, bevelSegments: 3, curveSegments: 10 }), []);
  const stockSpoke = useDisposable(() => new THREE.ExtrudeGeometry(stockSpokeShape(), { depth: 0.004, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0012, bevelSegments: 2, curveSegments: 8 }), []);
  const hub = useDisposable(() => new THREE.LatheGeometry([new THREE.Vector2(0, 0.012), new THREE.Vector2(0.006, 0.0115), new THREE.Vector2(0.0125, 0.008), new THREE.Vector2(0.0155, 0.002), new THREE.Vector2(0.016, 0)], 40), []);
  const nut = useDisposable(() => new THREE.CylinderGeometry(0.0072, 0.0072, 0.006, 6), []);
  const disc = useDisposable(() => new THREE.RingGeometry(0.02, 0.046, 48), []);
  const caliper = useDisposable(() => new THREE.ExtrudeGeometry(caliperShape(), { depth: 0.008, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 4, curveSegments: 20 }), []);
  const ring = useDisposable(() => new THREE.TorusGeometry(0.049, 0.0019, 12, 72), []);

  useFrame((_, dt) => {
    speed.current = THREE.MathUtils.damp(speed.current, drive ? 14 : 0, 2.5, Math.min(dt, 1 / 30));
    for (const g of [spinStock.current, spinSport.current]) if (g) g.rotation.z -= speed.current * dt * side;
  });

  // Support yuqori-orqa tomonda: o‘ng g‘ildirakda lokal +X — orqa, chapda — old
  const calAngle = side === 1 ? Math.PI / 4 : (3 * Math.PI) / 4;
  const tireMesh = (
    <>
      <mesh geometry={tire} material={rubber} rotation={[Math.PI / 2, 0, 0]} castShadow />
      <mesh geometry={innerWall} material={inner} position={[0, 0, -0.068]} />
    </>
  );

  return (
    <group position={position} rotation={[0, (side * Math.PI) / 2, 0]}>
      {/* Zavod g‘ildiragi: oddiy kumush disk. Sport disk o‘rnatilganda boltlari bo‘shab, uchib tushib ketadi */}
      <Appear on={!on} kind="fly" from={[0, 0.05, 0.4]} unbolt floorY={0.001} impact={0.25} delay={0.1 + idx * 0.1} sparks={false} flash={false}>
        <group ref={spinStock}>
          {tireMesh}
          <mesh geometry={dish} material={inner} position={[0, 0, -0.022]} />
          <mesh geometry={stockLip} material={silver} rotation={[Math.PI / 2, 0, 0]} />
          {Array.from({ length: 5 }, (_, i) => (
            <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 5]}>
              <mesh geometry={stockSpoke} material={silver} position={[0, 0, -0.006]} castShadow />
            </group>
          ))}
          <mesh geometry={hub} material={silver} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.004]} scale={0.8} />
        </group>
      </Appear>
      <Appear on={calipers} kind="pop" impact={0.15} sparkColor="#ff6b6b">
        <mesh geometry={disc} material={mats.brakeDisc} position={[0, 0, -0.021]} />
        <mesh geometry={caliper} material={mats.caliper} position={[0, 0, -0.0195]} rotation={[0, 0, calAngle]} castShadow />
      </Appear>
      {/* Sport g‘ildirak: aylanib uchib keladi va "taq" etib o‘rnashadi */}
      <Appear on={on} kind="fly" from={[0, 0.24, 0.5]} tumble={[0, 0, -14]} delay={0.55 + idx * 0.14} duration={0.75} unbolt floorY={0.001} impact={0.4}>
        <group ref={spinSport}>
          {tireMesh}
          <mesh geometry={barrel} material={mats.rimBarrel} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.012]} />
          <mesh geometry={dish} material={inner} position={[0, 0, -0.0235]} />
          <mesh geometry={lip} material={mats.chrome} rotation={[Math.PI / 2, 0, 0]} castShadow />
          {Array.from({ length: 10 }, (_, i) => {
            // 5 juft parrak; botiq ko‘rinish uchun tashqi uchi oldinga egilgan
            const a = Math.floor(i / 2) * ((Math.PI * 2) / 5) + (i % 2 ? 0.17 : -0.17);
            return (
              <group key={i} rotation={[0, 0, a]}>
                <mesh geometry={spoke} material={mats.gunmetal} position={[0, 0, -0.01]} rotation={[0.22, 0, 0]} castShadow />
              </group>
            );
          })}
          <mesh geometry={hub} material={mats.gunmetal} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.006]} />
          <mesh geometry={nut} material={mats.caliper} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.007]} />
        </group>
      </Appear>
      <Appear on={halo} kind="power" impact={0} sparks={false}>
        <mesh geometry={ring} material={mats.neon} position={[0, 0, -0.004]} />
      </Appear>
    </group>
  );
}

// ---------------- 6. Karbon splitter va yon yubkalar ----------------

function Aero({ splitter: splitOn, skirts: on, probe }: { splitter: boolean; skirts: boolean; probe: Probe }) {
  const mats = useMats();
  const front = useMemo(
    () =>
      lin(-0.198, 0.198, 13).map((x) => {
        const h = probe.hit([x, 0.045, 1], [0, 0, -1]);
        return new THREE.Vector2(x, h ? h.p.z : 0.47 - x * x * 1.6);
      }),
    [probe],
  );
  const splitter = useDisposable(() => {
    const s = new THREE.Shape();
    const out = front.map((p) => new THREE.Vector2(p.x, p.y + 0.016));
    const back = [...front].reverse().map((p) => new THREE.Vector2(p.x * 0.97, p.y - 0.03));
    s.moveTo(out[0].x, out[0].y);
    s.splineThru(out.slice(1));
    s.lineTo(back[0].x, back[0].y);
    s.splineThru(back.slice(1));
    s.closePath();
    // Shakl XY tekisligida (y — oldinga qarab z); yotqizilganda qalinligi pastga tushadi
    return new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: true, bevelThickness: 0.0016, bevelSize: 0.002, bevelSegments: 4, curveSegments: 24 });
  }, [front]);
  const rod = useDisposable(() => new THREE.CapsuleGeometry(0.0018, 0.016, 4, 10), []);
  const sideX = useMemo(() => {
    const xs = lin(-0.15, 0.15, 5)
      .map((z) => probe.hit([1, 0.035, z], [-1, 0, 0])?.p.x)
      .filter((x): x is number => typeof x === "number");
    return xs.length ? Math.max(...xs) : 0.205;
  }, [probe]);
  const skirt = useDisposable(() => {
    // Yon yubka kesimi: pastda tashqariga chiqqan pichoq shakli
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(0.011, 0);
    s.quadraticCurveTo(0.016, 0.001, 0.015, 0.006);
    s.quadraticCurveTo(0.012, 0.014, 0.003, 0.02);
    s.lineTo(0, 0.02);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.0015, bevelSegments: 4, curveSegments: 12 });
  }, []);
  const mid = front[Math.floor(front.length / 2)];

  return (
    <>
      <Appear on={splitOn} position={[0, 0.028, mid.y]} kind="fly" from={[0, 0.04, 0.6]} tumble={[0, 0, 0.6]} impact={0.45}>
        <group position={[0, 0, -mid.y]}>
          <mesh geometry={splitter} material={mats.carbon} rotation={[Math.PI / 2, 0, 0]} castShadow />
          {[-0.075, 0.075].map((x) => (
            <mesh key={x} geometry={rod} material={mats.chrome} position={[x, 0.009, mid.y - 0.008 - Math.abs(x) * 0.08]} />
          ))}
        </group>
      </Appear>
      {([-1, 1] as const).map((s) => (
        <Appear key={s} on={on} position={[s * (sideX - 0.003), 0.012, 0]} kind="fly" from={[s * 0.5, 0.06, 0]} tumble={[0, 0, s * 0.9]} impact={0.35} delay={s > 0 ? 0.18 : 0}>
          <mesh geometry={skirt} material={mats.carbon} scale={[s, 1, 1]} position={[0, 0, -0.17]} castShadow />
        </Appear>
      ))}
    </>
  );
}

// ---------------- 7. Kapot ventilyatsiyasi va tom havo olgichi ----------------

function Vents({ hood: on, roof: roofOn, probe }: { hood: boolean; roof: boolean; probe: Probe }) {
  const mats = useMats();
  const base = useDisposable(() => {
    const s = new THREE.Shape();
    const w = 0.026;
    const d = 0.023;
    const r = 0.007;
    s.moveTo(-w + r, -d);
    s.lineTo(w - r, -d);
    s.quadraticCurveTo(w, -d, w, -d + r);
    s.lineTo(w - 0.004, d - r);
    s.quadraticCurveTo(w - 0.004, d, w - 0.004 - r, d);
    s.lineTo(-w + 0.004 + r, d);
    s.quadraticCurveTo(-w + 0.004, d, -w + 0.004, d - r);
    s.lineTo(-w, -d + r);
    s.quadraticCurveTo(-w, -d, -w + r, -d);
    return new THREE.ExtrudeGeometry(s, { depth: 0.0015, bevelEnabled: true, bevelThickness: 0.0015, bevelSize: 0.0015, bevelSegments: 4, curveSegments: 10 });
  }, []);
  const vents = useMemo(
    () =>
      ([-1, 1] as const).map((s) => {
        const h = probe.hit([s * 0.085, 1, 0.24], [0, -1, 0]);
        const p = h ? h.p.clone() : new THREE.Vector3(s * 0.085, 0.19, 0.24);
        const q = alignTo(h?.n ?? new THREE.Vector3(0, 1, 0), [0, 1, 0]).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, s * 0.18, 0)));
        return { s, p, q };
      }),
    [probe],
  );
  const scoopGeo = useDisposable(() => {
    // Yon profil: oldinga qaragan og‘izli past havo olgich
    const s = new THREE.Shape();
    s.moveTo(-0.06, 0);
    s.quadraticCurveTo(-0.02, 0.003, 0.01, 0.016);
    s.quadraticCurveTo(0.022, 0.021, 0.036, 0.021);
    s.lineTo(0.038, 0.004);
    s.quadraticCurveTo(0.038, 0, 0.032, 0);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.0025, bevelSegments: 5, curveSegments: 16 });
    g.translate(0, 0, -0.035);
    return g;
  }, []);
  const mouth = useDisposable(() => new THREE.PlaneGeometry(0.066, 0.013), []);
  const roof = useMemo(() => {
    const h = probe.hit([0, 1, -0.1], [0, -1, 0]);
    return { p: h ? h.p.clone() : new THREE.Vector3(0, 0.269, -0.1), q: alignTo(h?.n ?? new THREE.Vector3(0, 1, 0), [0, 1, 0]) };
  }, [probe]);

  return (
    <>
      {vents.map(({ s, p, q }) => (
        <Appear key={s} on={on} position={p} quaternion={q} kind="fly" from={[s * 0.1, 0.48, 0.05]} tumble={[1.6, 0, 0]} impact={0.3} delay={s > 0 ? 0.14 : 0}>
          <mesh geometry={base} material={mats.carbon} rotation={[-Math.PI / 2, 0, 0]} castShadow />
          <mesh position={[0, 0.0032, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.042, 0.036]} />
            <meshStandardMaterial color="#050608" roughness={0.9} />
          </mesh>
          {[-0.012, -0.004, 0.004, 0.012].map((z) => (
            <RoundedBox key={z} args={[0.04, 0.0028, 0.0055]} radius={0.0012} smoothness={3} position={[0, 0.0045, z]} rotation={[0.45, 0, 0]} material={mats.darkChrome} />
          ))}
        </Appear>
      ))}
      <Appear on={roofOn} position={roof.p} quaternion={roof.q} kind="fly" from={[0, 0.5, 0.12]} tumble={[0, 3.2, 0]} impact={0.35}>
        <group rotation={[0, -Math.PI / 2, 0]}>
          <mesh geometry={scoopGeo} material={mats.carbon} castShadow />
        </group>
        <mesh geometry={mouth} position={[0, 0.0125, 0.0405]}>
          <meshStandardMaterial color="#030405" roughness={1} />
        </mesh>
      </Appear>
    </>
  );
}

// ---------------- 8. GT qanot ----------------

function airfoil(chord: number) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0, 0.009, chord * 0.3, 0.0125, chord, 0.0045);
  s.lineTo(chord, 0.0018);
  s.bezierCurveTo(chord * 0.55, -0.0012, chord * 0.18, -0.0042, 0, 0);
  return s;
}

function GTWing({ on, probe }: { on: boolean; probe: Probe }) {
  const mats = useMats();
  const SPAN = 0.44;
  const CHORD = 0.108;
  const LEAD_Z = -0.372;
  const WING_Y = 0.302;
  const blade = useDisposable(() => {
    const g = new THREE.ExtrudeGeometry(airfoil(CHORD), { depth: SPAN, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0012, bevelSegments: 4, curveSegments: 28 });
    g.translate(0, 0, -SPAN / 2);
    return g;
  }, []);
  const endplate = useDisposable(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.012, -0.045);
    s.lineTo(0.1, -0.03);
    s.quadraticCurveTo(0.125, -0.026, 0.124, 0.0);
    s.lineTo(0.12, 0.024);
    s.quadraticCurveTo(0.116, 0.034, 0.1, 0.032);
    s.lineTo(0.0, 0.022);
    s.quadraticCurveTo(-0.018, 0.018, -0.018, 0.0);
    s.quadraticCurveTo(-0.018, -0.03, -0.012, -0.045);
    return new THREE.ExtrudeGeometry(s, { depth: 0.002, bevelEnabled: true, bevelThickness: 0.0012, bevelSize: 0.0012, bevelSegments: 3, curveSegments: 16 });
  }, []);
  const pylons = useDisposable(() => {
    const list = ([-1, 1] as const).map((s) => {
      // Nur asl qanot ostidan boshlanadi (asl qanot shader bilan yashirilgan) — palubaga tushadi
      const deckY = probe.hit([s * 0.08, 0.212, -0.405], [0, -1, 0])?.p.y ?? 0.205;
      const x = s * 0.08;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, deckY - 0.002, -0.41),
        new THREE.Vector3(x, deckY + 0.05, -0.43),
        new THREE.Vector3(x, WING_Y + 0.03, -0.432),
        new THREE.Vector3(x, WING_Y + 0.036, -0.408),
        new THREE.Vector3(x, WING_Y + 0.016, -0.393),
      ]);
      return { s, deckY, geo: new THREE.TubeGeometry(curve, 64, 0.0042, 14, false) };
    });
    return { list, dispose: () => list.forEach((p) => p.geo.dispose()) };
  }, [probe]);
  const foot = useDisposable(() => new THREE.CylinderGeometry(0.009, 0.011, 0.004, 24), []);

  return (
    <Appear on={on} position={[0, WING_Y, -0.42]} kind="fly" from={[0, 0.6, -0.4]} tumble={[0.9, 0, 0]} duration={1.0} delay={0.45} impact={0.9}>
      <group position={[0, -WING_Y, 0.42]}>
        <group position={[0, WING_Y, LEAD_Z]} rotation={[0.14, 0, 0]}>
          <mesh geometry={blade} material={mats.carbon} rotation={[0, Math.PI / 2, 0]} castShadow />
          {/* Gurney lip */}
          <RoundedBox args={[SPAN, 0.006, 0.0025]} radius={0.001} smoothness={3} position={[0, 0.006, -CHORD + 0.002]} material={mats.satinBlack} />
          {([-1, 1] as const).map((s) => (
            <mesh key={s} geometry={endplate} material={mats.carbon} position={[s * (SPAN / 2 + 0.0035) - 0.001, 0, 0]} rotation={[0, Math.PI / 2, 0]} castShadow />
          ))}
        </group>
        {pylons.list.map(({ s, deckY, geo }) => (
          <group key={s}>
            <mesh geometry={geo} material={mats.darkChrome} castShadow />
            <mesh geometry={foot} material={mats.darkChrome} position={[s * 0.08, deckY, -0.41]} />
          </group>
        ))}
      </group>
    </Appear>
  );
}

// ---------------- 9. Tagki neon ----------------

function Underglow({ on }: { on: boolean }) {
  const mats = useMats();
  const tube = useDisposable(() => {
    const W = 0.165;
    const L = 0.36;
    const r = 0.05;
    const pts: THREE.Vector3[] = [];
    // Yumaloq burchakli to‘rtburchak
    for (let i = 0; i <= 64; i++) {
      const t = (i / 64) * Math.PI * 2;
      const cx = Math.cos(t);
      const cz = Math.sin(t);
      pts.push(new THREE.Vector3(Math.sign(cx) * Math.min(W, Math.abs(cx) * (W + r)), 0, Math.sign(cz) * Math.min(L, Math.abs(cz) * (L + r))));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 220, 0.0034, 10, true);
  }, []);
  const pulse = useRef<THREE.PointLight[]>([]);
  useFrame((st) => {
    const k = 2.2 + Math.sin(st.clock.elapsedTime * 2.4) * 0.5;
    pulse.current.forEach((l) => l && (l.intensity = on ? k : 0));
  });
  return (
    <Appear on={on} position={[0, 0.014, 0]} kind="power" impact={0} sparks={false} flash={false}>
      <mesh geometry={tube} material={mats.neon} />
      {[-0.22, 0.22].map((z, i) => (
        <pointLight key={z} ref={(l) => void (l && (pulse.current[i] = l))} position={[0, 0.005, z]} color="#22d3ee" intensity={2.2} distance={2.6} decay={2} />
      ))}
    </Appear>
  );
}

// ---------------- 10. Nitro ----------------

const flameVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const flameFragment = /* glsl */ `
uniform float uTime;
uniform float uPower;
varying vec2 vUv;
void main() {
  float t = vUv.y; // 0 — truba og‘zi, 1 — olov uchi
  float flick = 0.65 + 0.35 * sin(vUv.x * 18.0 + uTime * 31.0) * sin(t * 14.0 - uTime * 42.0);
  float a = pow(1.0 - t, 1.4) * flick * uPower;
  vec3 hot = vec3(1.8, 2.2, 3.2);
  vec3 cool = vec3(0.15, 0.55, 2.6);
  vec3 col = mix(hot, cool, smoothstep(0.0, 0.7, t));
  gl_FragColor = vec4(col * a, a);
}`;

function Nitro({ pipes: on, flames: flameOn, sparkles, probe, drive }: { pipes: boolean; flames: boolean; sparkles: boolean; probe: Probe; drive: boolean }) {
  const mats = useMats();
  const pipe = useDisposable(
    () =>
      new THREE.LatheGeometry(
        [new THREE.Vector2(0.0085, -0.004), new THREE.Vector2(0.0085, 0.022), new THREE.Vector2(0.0098, 0.026), new THREE.Vector2(0.0118, 0.026), new THREE.Vector2(0.0122, 0.022), new THREE.Vector2(0.0116, -0.004)],
        40,
      ),
    [],
  );
  const cone = useDisposable(() => {
    const g = new THREE.ConeGeometry(0.0112, 0.068, 28, 10, true);
    g.rotateX(-Math.PI / 2);
    g.translate(0, 0, -0.034);
    return g;
  }, []);
  const coreCone = useDisposable(() => {
    const g = new THREE.ConeGeometry(0.006, 0.036, 20, 6, true);
    g.rotateX(-Math.PI / 2);
    g.translate(0, 0, -0.018);
    return g;
  }, []);
  const flameMat = useDisposable(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uPower: { value: 1 } },
        vertexShader: flameVertex,
        fragmentShader: flameFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    [],
  );
  const flames = useRef<THREE.Group>(null);
  const tips = useMemo(
    () =>
      ([-1, 1] as const).map((s) => {
        const h = probe.hit([s * 0.085, 0.05, -1], [0, 0, 1]);
        return { s, p: new THREE.Vector3(s * 0.085, 0.05, (h ? h.p.z : -0.46) - 0.006) };
      }),
    [probe],
  );

  useFrame((st) => {
    const g = flames.current;
    if (!g) return;
    const t = st.clock.elapsedTime;
    const power = (drive ? 1.25 : 0.9) + Math.sin(t * 9) * 0.15;
    g.children.forEach((c, i) => {
      c.scale.z = (drive ? 1.3 : 1) * (0.8 + 0.25 * Math.abs(Math.sin(t * 13 + i * 1.7)));
      const mat = (c.children[0] as THREE.Mesh).material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uPower.value = power;
    });
  });

  return (
    <>
      {tips.map(({ s, p }) => (
        <Appear key={s} on={on} position={p} kind="fly" from={[s * 0.06, 0.02, -0.45]} tumble={[0, 0, 6]} impact={0.25} delay={s > 0 ? 0.15 : 0}>
          <mesh geometry={pipe} material={mats.titanium} rotation={[-Math.PI / 2, 0, 0]} castShadow />
          <mesh position={[0, 0, -0.006]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[0.0085, 24]} />
            <meshStandardMaterial color="#050608" roughness={1} />
          </mesh>
        </Appear>
      ))}
      <Appear on={flameOn && on} kind="power" impact={0.3} flash={false} sparkColor="#7dd3fc">
        <group ref={flames}>
          {tips.map(({ s, p }) => (
            <group key={s} position={[p.x, p.y, p.z - 0.022]}>
              <mesh geometry={cone} material={flameMat} />
              <mesh geometry={coreCone} material={flameMat} />
            </group>
          ))}
        </group>
        <pointLight position={[0, 0.05, -0.56]} color="#60a5fa" intensity={1.6} distance={2.2} decay={2} />
      </Appear>
      <Appear on={sparkles} kind="pop" impact={0} sparks={false} flash={false}>
        {/* Mashina atrofidagi energiya uchqunlari */}
        <Sparkles count={55} scale={[0.62, 0.32, 1.15]} position={[0, 0.16, 0]} size={2.6} speed={0.45} color="#fcd34d" opacity={0.9} />
        <Sparkles count={45} scale={[0.66, 0.34, 1.2]} position={[0, 0.16, 0]} size={2.2} speed={0.6} color="#67e8f9" opacity={0.85} />
      </Appear>
    </>
  );
}

// ---------------- 12. Poyga raqami (yon eshiklarda) ----------------

function oneGlyph() {
  // "1" raqami: oyoqli tayanch, ustun va tepadagi bayroqcha
  const s = new THREE.Shape();
  s.moveTo(-0.014, -0.026);
  s.lineTo(0.016, -0.026);
  s.lineTo(0.016, -0.019);
  s.lineTo(0.006, -0.019);
  s.lineTo(0.006, 0.027);
  s.lineTo(-0.002, 0.027);
  s.lineTo(-0.016, 0.016);
  s.lineTo(-0.012, 0.01);
  s.lineTo(-0.003, 0.016);
  s.lineTo(-0.003, -0.019);
  s.lineTo(-0.014, -0.019);
  s.closePath();
  return s;
}

function RaceNumber({ on, probe }: { on: boolean; probe: Probe }) {
  const mats = useMats();
  const glyph = useDisposable(() => new THREE.ExtrudeGeometry(oneGlyph(), { depth: 0.0008, bevelEnabled: true, bevelThickness: 0.0004, bevelSize: 0.0006, bevelSegments: 2 }), []);
  const disc = useDisposable(() => new THREE.CircleGeometry(0.04, 48), []);
  const ring = useDisposable(() => new THREE.RingGeometry(0.04, 0.0445, 64), []);
  const white = useDisposable(() => new THREE.MeshPhysicalMaterial({ color: "#f8fafc", roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }), []);
  const sides = useMemo(
    () =>
      ([-1, 1] as const).map((s) => {
        const h = probe.hit([s, 0.115, 0.02], [-s, 0, 0]);
        const n = h?.n ?? new THREE.Vector3(s, 0, 0);
        const p = h ? h.p.clone().addScaledVector(n, 0.0012) : new THREE.Vector3(s * 0.205, 0.115, 0.02);
        return { s, p, q: alignTo(n) };
      }),
    [probe],
  );
  return (
    <>
      {sides.map(({ s, p, q }) => (
        <Appear key={s} on={on} position={p} quaternion={q} kind="pop" impact={0.15}>
          <mesh geometry={disc} material={white} />
          <mesh geometry={ring} material={mats.satinBlack} position={[0, 0, 0.0002]} />
          <mesh geometry={glyph} material={mats.caliper} position={[0, 0, 0.0004]} />
        </Appear>
      ))}
    </>
  );
}

// ---------------- 14. Old LED tuman chiroqlari ----------------

function FogLights({ on, probe }: { on: boolean; probe: Probe }) {
  const mats = useMats();
  const bezel = useDisposable(() => new THREE.TorusGeometry(0.0125, 0.0028, 12, 40), []);
  const lens = useDisposable(() => new THREE.LatheGeometry([new THREE.Vector2(0, 0.0035), new THREE.Vector2(0.006, 0.003), new THREE.Vector2(0.0105, 0.0008), new THREE.Vector2(0.011, 0)], 32), []);
  const ledRing = useDisposable(() => new THREE.TorusGeometry(0.0108, 0.0014, 10, 48), []);
  const lights = useMemo(
    () =>
      ([-1, 1] as const).map((s) => {
        const h = probe.hit([s * 0.13, 0.055, 1], [0, 0, -1]);
        const n = h?.n ?? new THREE.Vector3(0, 0, 1);
        const p = h ? h.p.clone().addScaledVector(n, 0.001) : new THREE.Vector3(s * 0.13, 0.055, 0.45);
        return { s, p, q: alignTo(n) };
      }),
    [probe],
  );
  return (
    <>
      {lights.map(({ s, p, q }) => (
        <Appear key={s} on={on} position={p} quaternion={q} kind="fly" from={[s * 0.05, -0.02, 0.35]} tumble={[0, 0, 3]} impact={0.2} delay={s > 0 ? 0.12 : 0}>
          <mesh geometry={bezel} material={mats.darkChrome} />
          <mesh geometry={lens} material={mats.lens} rotation={[Math.PI / 2, 0, 0]} />
          <mesh geometry={ledRing} material={mats.ledWhite} position={[0, 0, 0.0015]} />
          <mesh position={[0, 0, 0.001]}>
            <circleGeometry args={[0.0045, 20]} />
            <meshStandardMaterial color="#000000" emissive="#fff1c9" emissiveIntensity={2.2} toneMapped={false} />
          </mesh>
        </Appear>
      ))}
    </>
  );
}

// ---------------- 19. Aylanma shohsupa ----------------

/** Shohsupa balandligi — mashina shu qadar ko‘tariladi (SportCar.tsx). */
export const TURNTABLE_H = 0.012;

function Turntable({ on }: { on: boolean }) {
  const mats = useMats();
  const spin = useRef<THREE.Group>(null);
  const disc = useDisposable(
    () => new THREE.LatheGeometry([new THREE.Vector2(0, TURNTABLE_H), new THREE.Vector2(0.6, TURNTABLE_H), new THREE.Vector2(0.618, TURNTABLE_H - 0.003), new THREE.Vector2(0.622, 0.004), new THREE.Vector2(0.62, 0)], 96),
    [],
  );
  const groove = useDisposable(() => new THREE.RingGeometry(0.3, 0.304, 96), []);
  const led = useDisposable(() => new THREE.TorusGeometry(0.621, 0.0028, 10, 160), []);
  const top = useDisposable(() => new THREE.MeshPhysicalMaterial({ color: "#2a2f37", roughness: 0.35, metalness: 0.9, clearcoat: 1, clearcoatRoughness: 0.15 }), []);
  useFrame((_, dt) => {
    if (spin.current) spin.current.rotation.y += Math.min(dt, 1 / 30) * 0.25;
  });
  return (
    <Appear on={on} position={[0, -TURNTABLE_H, 0]} kind="rise" impact={0.5} sparks={false} flash={false}>
      <group ref={spin}>
        <mesh geometry={disc} material={top} receiveShadow />
        {[0.3, 0.45].map((r) => (
          <mesh key={r} geometry={groove} material={mats.chrome} rotation={[-Math.PI / 2, 0, 0]} position={[0, TURNTABLE_H + 0.0003, 0]} scale={r / 0.3} />
        ))}
      </group>
      <mesh geometry={led} material={mats.neon} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} />
    </Appear>
  );
}
