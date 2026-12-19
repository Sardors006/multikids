"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Mascot, type MascotProps } from "./Mascot";
import { CHARACTER_BY_ID, isVehicle } from "@/lib/data";

export default function MascotScene(props: MascotProps & { compact?: boolean }) {
  // Mashinalar past va keng — kamera biroz pastroqqa va uzoqroqqa qaraydi.
  const c = CHARACTER_BY_ID[props.id];
  const vehicle = isVehicle(c);
  // Kod bilan yasalgan qahramonlar uchun studiya yoritishi: yumshoq panellar va orqa yorug‘lik (tashqi fayl yuklanmaydi).
  const studio = c.extra !== "minion";
  return (
    <Canvas
      key={vehicle ? "vehicle" : "figure"} // kamera faqat yaratilganda yo'naltiriladi — turi almashsa qayta yaratamiz
      shadows
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: [0, vehicle ? 1.6 : 1.35, (props.compact ? 5.6 : 5.0) + (vehicle ? 0.4 : 0)], fov: 34 }}
      onCreated={({ camera }) => camera.lookAt(0, vehicle ? 0.65 : 1.05, 0)}
    >
      <hemisphereLight args={["#ffffff", "#cdebd6", studio ? 0.7 : 1.15]} />
      <directionalLight position={[3, 5, 4]} intensity={studio ? 1.3 : 1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#a8dcbb" />
      {studio && (
        <>
          <directionalLight position={[-1.5, 3.5, -4]} intensity={0.9} color="#fff1dd" />
          <Environment resolution={128} environmentIntensity={0.7}>
            <Lightformer form="rect" intensity={2.4} position={[0, 5, 4]} scale={[8, 4, 1]} />
            <Lightformer form="rect" intensity={1.1} position={[-5, 2, 2]} scale={[3, 6, 1]} color="#cdebd6" />
            <Lightformer form="rect" intensity={1.3} position={[5, 1, -3]} scale={[3, 6, 1]} color="#fde7d0" />
          </Environment>
        </>
      )}
      <Mascot {...props} />
      <ContactShadows position={[0, -0.001, 0]} opacity={0.35} scale={5} blur={2.4} far={2} color="#14532d" />
    </Canvas>
  );
}
