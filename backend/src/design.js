// Sayt dizayni: "asosiy rang - bezak rangi - fon - naqsh". Ro‘yxatlar frontend/lib/design.ts bilan bir xil bo‘lishi kerak.
export const DESIGN_COLORS = ["red", "orange", "yellow", "green", "teal", "blue", "purple", "pink"];
export const DESIGN_MODES = ["light", "dark"];
export const DESIGN_PATTERNS = ["leaves", "stars", "bubbles", "hearts", "honeycomb", "clouds"];

export function isDesign(v) {
  const p = String(v).split("-");
  return p.length === 4 && DESIGN_COLORS.includes(p[0]) && DESIGN_COLORS.includes(p[1]) && DESIGN_MODES.includes(p[2]) && DESIGN_PATTERNS.includes(p[3]);
}
