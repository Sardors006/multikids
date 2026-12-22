import { Flower2, Heart, Rocket, Star, ThumbsUp, Trophy, type LucideIcon } from "lucide-react";

/** Ota-ona maqtov xabari stikerlari (backend STICKERS bilan bir xil). */
export const STICKER_ICONS: Record<string, { icon: LucideIcon; color: string; bg: string }> = {
  star: { icon: Star, color: "text-amber-500", bg: "bg-amber-100" },
  heart: { icon: Heart, color: "text-rose-500", bg: "bg-rose-100" },
  trophy: { icon: Trophy, color: "text-yellow-600", bg: "bg-yellow-100" },
  thumbs: { icon: ThumbsUp, color: "text-blue-600", bg: "bg-blue-100" },
  rocket: { icon: Rocket, color: "text-violet-600", bg: "bg-violet-100" },
  flower: { icon: Flower2, color: "text-pink-500", bg: "bg-pink-100" },
};
