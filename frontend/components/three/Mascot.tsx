"use client";

import { Suspense } from "react";
import { CHARACTER_BY_ID, isVehicle, type MascotId, type RewardId } from "@/lib/data";
import { GlbBoundary, GlbModel, useGlbAvailable } from "./GlbMascot";
import { VehicleMascot } from "./Vehicle";
import { SportCar } from "./sportcar/SportCar";
import { HeroMascot } from "./Heroes";
import { ExcavatorMascot } from "./Excavator";

export type Mood = "idle" | "thinking" | "happy" | "sad" | "celebrating" | "wearing_rewards";
export type Reaction = { kind: "equip" | "remove" | "celebrate" | "none"; item?: RewardId | null; nonce: number };

export type MascotProps = { id: MascotId; mood: Mood; equipped: RewardId[]; reaction: Reaction; reducedMotion?: boolean };

/** Tayyor model (public/models/<id>.glb) bo‘lsa — shuni, bo‘lmasa yoki buzuq bo‘lsa kod bilan yasalgan qahramonni ko‘rsatadi. */
export function Mascot(props: MascotProps) {
  const glb = useGlbAvailable(props.id);
  const c = CHARACTER_BY_ID[props.id];
  if (c.extra === "excavator") return <ExcavatorMascot {...props} />;
  if (isVehicle(c)) {
    if (!glb) return <VehicleMascot {...props} />;
    return (
      <GlbBoundary key={props.id} fallback={<VehicleMascot {...props} />}>
        <Suspense fallback={null}>
          <SportCar {...props} />
        </Suspense>
      </GlbBoundary>
    );
  }
  if (glb === null) return null;
  if (!glb) return <HeroMascot {...props} />;
  return (
    <GlbBoundary key={props.id} fallback={<HeroMascot {...props} />}>
      <Suspense fallback={null}>
        <GlbModel {...props} />
      </Suspense>
    </GlbBoundary>
  );
}
