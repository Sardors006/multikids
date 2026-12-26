import type { ReactNode } from "react";
import type { Character } from "@/lib/data";

// Qahramon kartalari uchun yengil 2D SVG ko‘rinish (har bir kartaga alohida WebGL ochmaslik uchun).
// Ranglar va detallar 3D modellarga (components/three/Heroes.tsx) mos.

/** Ko‘z: oq, rangli qorachiq, qora gavhar va yaltiroq nuqta. */
function Eye({ x, y, r = 5, iris = "#1e1b2e", lash = false, slit = false, glow = false }: { x: number; y: number; r?: number; iris?: string; lash?: boolean; slit?: boolean; glow?: boolean }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={r * 1.1} fill="#fff" />
      <circle cx={x} cy={y + 0.4} r={r * 0.68} fill={iris} opacity={glow ? 0.95 : 1} />
      <ellipse cx={x} cy={y + 0.4} rx={slit ? r * 0.16 : r * 0.36} ry={r * 0.4} fill="#111318" />
      <circle cx={x + r * 0.32} cy={y - r * 0.32} r={r * 0.22} fill="#fff" />
      {lash && <path d={`M${x + r * 0.5} ${y - r * 0.9} l${r * 0.45} ${-r * 0.5} M${x + r * 0.85} ${y - r * 0.5} l${r * 0.55} ${-r * 0.25}`} stroke="#1f1b2e" strokeWidth="1.3" strokeLinecap="round" />}
    </g>
  );
}

const smile = (y: number, w = 7, x = 50) => <path d={`M${x - w} ${y} Q${x} ${y + 6} ${x + w} ${y}`} stroke="#3b1d1d" strokeWidth="2.5" fill="none" strokeLinecap="round" />;
const blush = (y: number, dx = 16) => (
  <>
    <ellipse cx={50 - dx} cy={y} rx="4" ry="2.6" fill="#ff8fab" opacity="0.55" />
    <ellipse cx={50 + dx} cy={y} rx="4" ry="2.6" fill="#ff8fab" opacity="0.55" />
  </>
);
const star8 = (cx: number, cy: number, s: number, fill = "#f2b81f") => (
  <g>
    <rect x={cx - s} y={cy - s} width={s * 2} height={s * 2} fill={fill} />
    <rect x={cx - s} y={cy - s} width={s * 2} height={s * 2} fill={fill} transform={`rotate(45 ${cx} ${cy})`} />
    <circle cx={cx} cy={cy} r={s * 0.55} fill="#1e40af" />
  </g>
);

function Frame({ size, children }: { size: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <ellipse cx="50" cy="95" rx="27" ry="4" fill="#14532d" opacity="0.13" />
      {children}
    </svg>
  );
}

/** Oddiy figura: oyoqlar, tana, qo‘llar va bosh. Ustiga har qahramonning detali qo‘shiladi. */
function Figure({ c, back, front, head, face, legs = true, arm = c.limbs, hand, foot }: { c: Character; back?: ReactNode; front?: ReactNode; head?: ReactNode; face?: ReactNode; legs?: boolean; arm?: string; hand?: string; foot?: string }) {
  return (
    <>
      {back}
      {legs && [40, 60].map((x) => <ellipse key={x} cx={x} cy="90" rx="8" ry="4.5" fill={foot ?? c.feet ?? c.limbs} />)}
      <ellipse cx="50" cy="72" rx="21" ry="18" fill={c.body} />
      {[0, 1].map((i) => (
        <g key={i} transform={`rotate(${i ? -18 : 18} ${i ? 72 : 28} 66)`}>
          <rect x={i ? 68 : 24} y="62" width="8" height="18" rx="4" fill={arm} />
          <circle cx={i ? 72 : 28} cy="80" r="4.6" fill={hand ?? arm} />
        </g>
      ))}
      {front}
      {head ?? <circle cx="50" cy="40" r="24" fill={c.head} />}
      {face}
    </>
  );
}

export function MascotAvatar({ character: c, size = 96 }: { character: Character; size?: number }) {
  const eyes = (y = 40, r = 5, opts: { lash?: boolean; slit?: boolean; glow?: boolean; dx?: number } = {}) => (
    <>
      <Eye x={50 - (opts.dx ?? 9)} y={y} r={r} iris={c.iris} {...opts} />
      <Eye x={50 + (opts.dx ?? 9)} y={y} r={r} iris={c.iris} {...opts} />
    </>
  );
  if (c.id === "muzmalika")
    return (
      <Frame size={size}>
        <path d="M28 72 L72 72 L82 93 L18 93 Z" fill="#ffd84d" />
        <path d="M36 60 L64 60 L66 76 L34 76 Z" fill={c.body} />
        {[0, 1].map((i) => (
          <ellipse key={i} cx={i ? 68 : 32} cy="63" rx="7" ry="6" fill="#4a7fd6" />
        ))}
        <path d="M24 46 Q22 16 50 16 Q78 16 76 46 Q74 56 66 56 L66 40 L34 40 L34 56 Q26 56 24 46 Z" fill="#1f1a24" />
        <circle cx="50" cy="42" r="19" fill={c.head} />
        <path d="M31 38 Q34 22 50 23 Q66 22 69 38 Q60 30 50 31 Q40 30 31 38 Z" fill="#1f1a24" />
        <path d="M50 19 L38 12 L38 26 Z M50 19 L62 12 L62 26 Z" fill="#d7263d" />
        <circle cx="50" cy="19" r="3.4" fill="#b81d30" />
        {eyes(44, 4.2, { lash: true, dx: 8 })}
        {blush(51, 13)}
        <path d="M45 52 Q50 56 55 52" stroke="#d7263d" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </Frame>
    );
  if (c.id === "malikacha")
    return (
      <Frame size={size}>
        <path d="M30 70 L70 70 L80 92 L20 92 Z" fill={c.body} />
        <rect x="20" y="89" width="60" height="4" rx="2" fill="#fff" />
        <ellipse cx="50" cy="66" rx="14" ry="10" fill={c.body} />
        {[0, 1].map((i) => (
          <g key={i} transform={`rotate(${i ? -18 : 18} ${i ? 70 : 30} 64)`}>
            <rect x={i ? 66 : 26} y="60" width="8" height="16" rx="4" fill={c.head} />
          </g>
        ))}
        <path d="M24 44 Q22 14 50 14 Q78 14 76 44 L76 60 Q70 50 70 40 L30 40 Q30 50 24 60 Z" fill="#8a5a2b" />
        <circle cx="50" cy="40" r="20" fill={c.head} />
        <path d="M30 34 Q36 20 50 22 Q64 20 70 34 Q60 28 50 30 Q40 28 30 34 Z" fill="#8a5a2b" />
        <path d="M38 18 L42 8 L46 16 L50 6 L54 16 L58 8 L62 18 Z" fill="#f2b81f" />
        {eyes(42, 4.2, { lash: true, dx: 8 })}
        {blush(49, 13)}
        {smile(50, 4.5)}
      </Frame>
    );
  switch (c.extra) {
    case "astronaut":
      return (
        <Frame size={size}>
          <Figure
            c={c}
            hand="#dfe4ec"
            front={
              <>
                <rect x="40" y="66" width="20" height="11" rx="3" fill="#cfd6e2" />
                <circle cx="45" cy="71.5" r="1.8" fill="#ef4444" />
                <circle cx="50" cy="71.5" r="1.8" fill="#22c55e" />
                <circle cx="55" cy="71.5" r="1.8" fill="#3b82f6" />
                <rect x="29" y="81" width="42" height="3.5" rx="1.7" fill={c.accent} />
              </>
            }
            head={
              <>
                <circle cx="50" cy="40" r="27" fill="#e3f4ff" opacity="0.55" stroke="#cfe3f2" strokeWidth="1.5" />
                <circle cx="50" cy="42" r="19" fill={c.head} />
                <path d="M31 40 Q33 20 50 21 Q67 20 69 40 Q62 30 50 31 Q40 30 31 40 Z" fill={c.hair} />
                <ellipse cx="50" cy="66" rx="19" ry="3.5" fill="#e6eaf1" />
                <path d="M33 26 Q38 19 45 18" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
              </>
            }
            face={
              <>
                {eyes(42, 4.4, { dx: 8 })}
                {blush(50, 13)}
                {smile(52, 5)}
              </>
            }
          />
        </Frame>
      );
    case "robodino":
      return (
        <Frame size={size}>
          <path d="M30 78 Q12 84 8 70 Q18 76 30 72 Z" fill={c.limbs} />
          {[34, 26, 20].map((y, i) => (
            <path key={y} d={`M${30 + i * 2} ${y + 30} l-5 -6 l6 1 Z`} fill={c.accent} />
          ))}
          <Figure
            c={c}
            front={
              <>
                <ellipse cx="50" cy="74" rx="13" ry="13" fill={c.belly} />
                {[69, 74, 79].map((y) => (
                  <rect key={y} x="41" y={y} width="18" height="1.6" rx="0.8" fill="#8b97a8" />
                ))}
              </>
            }
            head={
              <>
                {[30, 22, 16].map((y, i) => (
                  <path key={y} d={`M${44 + i * 6} ${y - 2} l4 -8 l4 8 Z`} fill={c.accent} />
                ))}
                <circle cx="50" cy="38" r="23" fill={c.head} />
                <ellipse cx="50" cy="50" rx="16" ry="10" fill={c.belly} />
                <circle cx="27" cy="38" r="4.5" fill="#8b97a8" />
                <circle cx="73" cy="38" r="4.5" fill="#8b97a8" />
                <circle cx="27" cy="38" r="2" fill="#22d3ee" />
                <circle cx="73" cy="38" r="2" fill="#22d3ee" />
              </>
            }
            face={
              <>
                {eyes(34, 5, { glow: true })}
                {[44, 48, 52, 56].map((x) => (
                  <path key={x} d={`M${x - 1.5} 55 l1.5 3 l1.5 -3 Z`} fill="#fff" />
                ))}
                {smile(52, 6)}
              </>
            }
          />
        </Frame>
      );
    case "bear":
      return (
        <Frame size={size}>
          <Figure
            c={c}
            arm={c.limbs}
            front={
              <>
                <path d="M29 76 Q50 88 71 76 L71 84 Q50 94 29 84 Z" fill="#fff" />
                <text x="50" y="76" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff" fontFamily="system-ui">
                  10
                </text>
                <path d="M42 56 Q50 62 58 56" stroke="#fff" strokeWidth="2.5" fill="none" />
              </>
            }
            head={
              <>
                {[29, 71].map((x) => (
                  <g key={x}>
                    <circle cx={x} cy="22" r="8" fill={c.head} />
                    <circle cx={x} cy="22" r="4.5" fill={c.belly} />
                  </g>
                ))}
                <circle cx="50" cy="40" r="23" fill={c.head} />
                <ellipse cx="50" cy="50" rx="11" ry="8" fill={c.belly} />
                <ellipse cx="50" cy="46.5" rx="4" ry="3" fill="#1f1b18" />
              </>
            }
            face={
              <>
                {eyes(37, 4.6)}
                {smile(52, 5)}
              </>
            }
          />
        </Frame>
      );
    case "ninjacat":
    case "princessfox": {
      const fox = c.extra === "princessfox";
      return (
        <Frame size={size}>
          <path d={fox ? "M68 80 Q90 76 88 56 Q84 66 70 70 Z" : "M68 82 Q88 82 84 60"} stroke={fox ? "none" : c.head} strokeWidth="5" fill={fox ? c.head : "none"} strokeLinecap="round" />
          {fox && <circle cx="87" cy="57" r="4" fill="#fff" />}
          <Figure
            c={c}
            arm={fox ? c.limbs : c.body}
            hand={c.head}
            front={
              fox ? (
                <>
                  <path d="M33 70 L67 70 L76 90 L24 90 Z" fill={c.body} />
                  <rect x="24" y="88" width="52" height="3.5" rx="1.7" fill="#fff" />
                  <rect x="33" y="67" width="34" height="3" rx="1.5" fill={c.accent} />
                </>
              ) : (
                <>
                  <path d="M44 58 L56 74 M56 58 L44 74" stroke="#5b6475" strokeWidth="3" />
                  <rect x="30" y="76" width="40" height="3.5" rx="1.7" fill={c.accent} />
                </>
              )
            }
            head={
              <>
                {[0, 1].map((i) => (
                  <g key={i}>
                    <path d={i ? "M60 24 L74 6 L76 32 Z" : "M40 24 L26 6 L24 32 Z"} fill={c.head} />
                    <path d={i ? "M63 24 L72 12 L73 28 Z" : "M37 24 L28 12 L27 28 Z"} fill={fox ? c.belly : "#f4a6b8"} />
                  </g>
                ))}
                <circle cx="50" cy="40" r="23" fill={c.head} />
                <ellipse cx="50" cy="51" rx={fox ? 13 : 11} ry="8" fill={c.belly} />
                <ellipse cx="50" cy="47" rx="3.2" ry="2.4" fill={fox ? "#2b2b33" : "#f4a6b8"} />
                {fox ? (
                  [32, 39, 46, 54, 61, 68].map((x, i) => <circle key={x} cx={x} cy={22 + Math.abs(x - 50) * 0.18} r="3.3" fill={["#f472b6", "#fde047", "#c084fc"][i % 3]} />)
                ) : (
                  <>
                    <path d="M27 33 Q50 26 73 33 L73 38 Q50 31 27 38 Z" fill={c.accent} />
                    <path d="M26 36 l-8 6 M26 36 l-6 10" stroke={c.accent} strokeWidth="3" strokeLinecap="round" />
                  </>
                )}
              </>
            }
            face={
              <>
                {eyes(41, 4.6, { lash: fox, slit: !fox })}
                {!fox && (
                  <path d="M30 50 h10 M30 54 h10 M60 50 h10 M60 54 h10" stroke="#e5e7eb" strokeWidth="1" />
                )}
                {smile(53, 4.5)}
              </>
            }
          />
        </Frame>
      );
    }
    case "cloud":
      return (
        <Frame size={size}>
          {["#93c5fd", "#c4b5fd", "#f9a8d4"].map((col, i) => (
            <ellipse key={col} cx={38 + i * 12} cy={88 + (i % 2) * 3} rx="2.2" ry="3" fill={col} />
          ))}
          {(
            [
              [28, 66, 14],
              [72, 66, 14],
              [40, 74, 13],
              [60, 74, 13],
              [50, 62, 20],
            ] as const
          ).map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={c.body} />
          ))}
          {["#f87171", "#fbbf24", "#4ade80"].map((col, i) => (
            <path key={col} d={`M${42 + i * 2} 74 A${8 - i * 2} ${8 - i * 2} 0 0 1 ${58 - i * 2} 74`} stroke={col} strokeWidth="1.6" fill="none" />
          ))}
          {(
            [
              [34, 26, 10],
              [50, 20, 12],
              [66, 26, 10],
              [24, 40, 9],
              [76, 40, 9],
            ] as const
          ).map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={c.head} />
          ))}
          <circle cx="50" cy="40" r="24" fill={c.head} />
          {eyes(40, 5, { lash: true })}
          {blush(49, 15)}
          {smile(50, 5)}
        </Frame>
      );
    case "mushroom":
      return (
        <Frame size={size}>
          {[34, 66].map((x) => (
            <ellipse key={x} cx={x} cy="91" rx="7" ry="4" fill={c.feet} />
          ))}
          <rect x="30" y="56" width="40" height="34" rx="16" fill={c.body} />
          <path d="M44 88 L44 76 Q50 68 56 76 L56 88 Z" fill="#8a5a33" />
          <circle cx="62" cy="66" r="4.5" fill="#fde68a" stroke="#8a5a33" strokeWidth="1.2" />
          {[25, 75].map((x) => (
            <circle key={x} cx={x} cy="72" r="4.5" fill={c.limbs} />
          ))}
          <circle cx="50" cy="46" r="18" fill={c.head} />
          <path d="M14 38 Q16 6 50 6 Q84 6 86 38 Q50 30 14 38 Z" fill={c.accent} />
          {(
            [
              [36, 16, 5],
              [58, 13, 6],
              [74, 26, 4],
              [24, 28, 4],
              [48, 27, 3.5],
            ] as const
          ).map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#fff" />
          ))}
          {eyes(46, 4.2, { dx: 7 })}
          {blush(53, 12)}
          {smile(54, 4)}
        </Frame>
      );
    case "pony":
      return (
        <Frame size={size}>
          {[0, 1].map((i) => (
            <path key={i} d={i ? "M66 64 Q90 52 92 34 Q84 46 70 52 Q88 44 86 30 Q76 46 64 58 Z" : "M34 64 Q10 52 8 34 Q16 46 30 52 Q12 44 14 30 Q24 46 36 58 Z"} fill="#fff" stroke="#e9ddff" strokeWidth="1" />
          ))}
          <Figure
            c={c}
            hand={c.feet}
            front={<path d="M62 78 l2 4 l4 0 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 0 Z" fill="#fbbf24" />}
            head={
              <>
                {[0, 1].map((i) => (
                  <path key={i} d={i ? "M58 20 L64 6 L68 22 Z" : "M42 20 L36 6 L32 22 Z"} fill={c.head} />
                ))}
                <circle cx="50" cy="40" r="23" fill={c.head} />
                <ellipse cx="50" cy="52" rx="13" ry="9" fill={c.belly} />
                <circle cx="46" cy="51" r="1.4" fill="#9d7fd6" />
                <circle cx="54" cy="51" r="1.4" fill="#9d7fd6" />
                {(
                  [
                    [46, 18, 7],
                    [36, 22, 6],
                    [72, 30, 7],
                    [74, 44, 6],
                    [56, 17, 6],
                  ] as const
                ).map(([x, y, r], i) => (
                  <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#f9a8d4" : c.accent} />
                ))}
              </>
            }
            face={
              <>
                {eyes(37, 5, { lash: true })}
                {smile(55, 4)}
              </>
            }
          />
        </Frame>
      );
    case "bee":
      return (
        <Frame size={size}>
          {[0, 1].map((i) => (
            <ellipse key={i} cx={i ? 70 : 30} cy="58" rx="14" ry="8" transform={`rotate(${i ? -30 : 30} ${i ? 70 : 30} 58)`} fill={c.wing} opacity="0.75" />
          ))}
          <Figure
            c={c}
            hand="#ffd23f"
            foot="#2b2b33"
            front={
              <>
                <path d="M30 66 Q50 70 70 66 L71 72 Q50 76 29 72 Z" fill="#2b2b33" />
                <path d="M31 80 Q50 84 69 80 L66 86 Q50 89 34 86 Z" fill="#2b2b33" />
                <path d="M22 84 L14 92" stroke="#b7793e" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="13" cy="93" r="2.4" fill="#ec4899" />
              </>
            }
            head={
              <>
                <path d="M42 20 Q38 8 32 6 M58 20 Q62 8 68 6" stroke="#2b2b33" strokeWidth="2" fill="none" />
                <circle cx="32" cy="6" r="3" fill="#2b2b33" />
                <circle cx="68" cy="6" r="3" fill="#2b2b33" />
                <circle cx="50" cy="40" r="23" fill={c.head} />
                <ellipse cx="54" cy="20" rx="17" ry="6" fill="#e23b3b" transform="rotate(-10 54 20)" />
              </>
            }
            face={
              <>
                {eyes(40, 5, { lash: true })}
                {blush(50, 15)}
                {smile(51, 5)}
              </>
            }
          />
        </Frame>
      );
    case "book":
      return (
        <Frame size={size}>
          {[42, 58].map((x) => (
            <g key={x}>
              <rect x={x - 2} y="74" width="4" height="15" rx="2" fill={c.limbs} />
              <ellipse cx={x} cy="90" rx="7" ry="4" fill={c.feet} />
            </g>
          ))}
          {[0, 1].map((i) => (
            <g key={i}>
              <path d={i ? "M76 48 Q86 54 84 66" : "M24 48 Q14 54 16 66"} stroke={c.limbs} strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <circle cx={i ? 84 : 16} cy="67" r="4.5" fill="#fff" />
            </g>
          ))}
          <rect x="26" y="14" width="50" height="62" rx="4" fill={c.belly} />
          <rect x="22" y="12" width="52" height="64" rx="4" fill={c.head} />
          <rect x="22" y="12" width="6" height="64" rx="3" fill="#1d4fb0" />
          <rect x="31" y="16" width="39" height="56" rx="2" fill="none" stroke="#f2b81f" strokeWidth="1.5" />
          <path d="M60 12 L60 26 L63 23 L66 26 L66 12" fill="#e23b3b" />
          {star8(50, 63, 3.2)}
          <Eye x={41} y={38} r={5} iris={c.iris} />
          <Eye x={59} y={38} r={5} iris={c.iris} />
          {smile(48, 6)}
        </Frame>
      );
    case "owl":
      return (
        <Frame size={size}>
          {[40, 60].map((x) => (
            <path key={x} d={`M${x - 5} 90 l2 -4 l3 4 l3 -4 l2 4`} stroke={c.accent} strokeWidth="2.2" fill="none" strokeLinecap="round" />
          ))}
          <ellipse cx="50" cy="70" rx="23" ry="20" fill={c.body} />
          <ellipse cx="50" cy="72" rx="15" ry="15" fill={c.belly} />
          {(
            [
              [45, 66],
              [55, 66],
              [50, 73],
              [44, 79],
              [56, 79],
            ] as const
          ).map(([x, y], i) => (
            <path key={i} d={`M${x - 3} ${y} Q${x} ${y + 3} ${x + 3} ${y}`} stroke="#a8784f" strokeWidth="1.3" fill="none" />
          ))}
          {[0, 1].map((i) => (
            <ellipse key={i} cx={i ? 74 : 26} cy="70" rx="7" ry="15" transform={`rotate(${i ? -12 : 12} ${i ? 74 : 26} 70)`} fill={c.limbs} />
          ))}
          {[0, 1].map((i) => (
            <path key={i} d={i ? "M64 24 L76 8 L72 28 Z" : "M36 24 L24 8 L28 28 Z"} fill="#7a5133" />
          ))}
          <ellipse cx="50" cy="40" rx="26" ry="23" fill={c.head} />
          <circle cx="40" cy="40" r="10" fill={c.belly} />
          <circle cx="60" cy="40" r="10" fill={c.belly} />
          <Eye x={40} y={40} r={6.5} iris={c.iris} />
          <Eye x={60} y={40} r={6.5} iris={c.iris} />
          <path d="M46 48 L54 48 L50 56 Z" fill={c.accent} />
        </Frame>
      );
    case "silkdragon":
      return (
        <Frame size={size}>
          {[0, 1].map((i) => (
            <g key={i}>
              <path d={i ? "M66 62 Q92 50 90 30 Q80 46 68 50 Z" : "M34 62 Q8 50 10 30 Q20 46 32 50 Z"} fill={c.wing} />
              <path d={i ? "M68 56 L88 34" : "M32 56 L12 34"} stroke="#f2b81f" strokeWidth="1.5" />
            </g>
          ))}
          <path d="M30 80 Q14 86 10 74 Q18 78 30 74 Z" fill={c.limbs} />
          <path d="M10 74 l-4 -4 l6 0 Z" fill="#f2b81f" />
          <Figure
            c={c}
            front={
              <>
                <ellipse cx="50" cy="74" rx="12" ry="13" fill={c.belly} />
                {star8(50, 78, 3.6)}
              </>
            }
            head={
              <>
                {[0, 1].map((i) => (
                  <path key={i} d={i ? "M58 20 Q66 8 70 4 Q66 14 63 24 Z" : "M42 20 Q34 8 30 4 Q34 14 37 24 Z"} fill="#f2b81f" />
                ))}
                <circle cx="50" cy="40" r="23" fill={c.head} />
                <ellipse cx="50" cy="51" rx="13" ry="8.5" fill="#5eead4" />
                <circle cx="46" cy="50" r="1.4" fill="#0f766e" />
                <circle cx="54" cy="50" r="1.4" fill="#0f766e" />
                {star8(50, 24, 2.8)}
              </>
            }
            face={
              <>
                {eyes(38, 5)}
                {smile(55, 4)}
              </>
            }
          />
        </Frame>
      );
    case "minion":
      return (
        <Frame size={size}>
          <Figure
            c={c}
            hand="#1f2937"
            foot="#1f2937"
            front={<path d="M29 74 L71 74 L70 86 Q50 94 30 86 Z" fill="#2f6fd6" />}
            head={
              <>
                <circle cx="50" cy="40" r="24" fill={c.head} />
                <rect x="26" y="36" width="48" height="5" fill="#1f2937" />
              </>
            }
            face={
              <>
                {[41, 59].map((x) => (
                  <g key={x}>
                    <circle cx={x} cy="39" r="8" fill="#cbd5e1" />
                    <Eye x={x} y={39} r={5.5} iris="#7a5133" />
                  </g>
                ))}
                {smile(52, 6)}
              </>
            }
          />
        </Frame>
      );
    case "excavator":
      return (
        <Frame size={size}>
          <path d="M60 56 L78 30 L92 52" stroke={c.body} strokeWidth="6" fill="none" strokeLinejoin="round" />
          <path d="M86 52 L98 52 L94 64 L84 62 Z" fill="#4b5563" />
          <rect x="10" y="78" width="74" height="13" rx="6.5" fill="#30353d" />
          {[20, 34, 48, 62, 76].map((x) => (
            <circle key={x} cx={x} cy="84.5" r="4" fill="#9aa3b0" />
          ))}
          <rect x="14" y="58" width="66" height="20" rx="6" fill={c.body} />
          <rect x="16" y="26" width="38" height="36" rx="7" fill={c.head} />
          <rect x="20" y="30" width="30" height="20" rx="3" fill="#eef8ff" />
          <Eye x={29} y={40} r={5.5} iris={c.iris} />
          <Eye x={42} y={40} r={5.5} iris={c.iris} />
          {smile(54, 6, 35)}
          <rect x="66" y="48" width="4" height="12" fill="#6b7280" />
        </Frame>
      );
    case "racecar":
    case "towtruck": {
      const truck = c.extra === "towtruck";
      return (
        <Frame size={size}>
          {truck ? (
            <>
              <path d="M12 54 L22 22" stroke="#59606b" strokeWidth="5" strokeLinecap="round" />
              <path d="M18 34 Q22 40 26 34" stroke="#c9ced6" strokeWidth="2.5" fill="none" />
            </>
          ) : (
            <>
              <rect x="6" y="40" width="20" height="4" rx="2" fill={c.accent} />
              <rect x="14" y="44" width="3" height="10" fill="#1f2329" />
            </>
          )}
          <rect x="8" y={truck ? 52 : 50} width="84" height={truck ? 26 : 24} rx="11" fill={c.body} />
          <rect x={truck ? 40 : 28} y={truck ? 24 : 34} width="46" height={truck ? 32 : 20} rx="9" fill={c.head} />
          <rect x={truck ? 44 : 32} y={truck ? 28 : 37} width="38" height={truck ? 18 : 12} rx="4" fill="#f8fbff" />
          <Eye x={truck ? 55 : 42} y={truck ? 37 : 43} r={truck ? 6 : 5} iris={c.iris} />
          <Eye x={truck ? 71 : 58} y={truck ? 37 : 43} r={truck ? 6 : 5} iris={c.iris} />
          {!truck && [0, 1].map((i) => <rect key={i} x={i ? 62 : 54} y="51" width="4" height="10" fill={c.accent} />)}
          <path d={`M66 ${truck ? 66 : 63} Q76 ${truck ? 73 : 70} 86 ${truck ? 66 : 63}`} stroke="#3b1d1d" strokeWidth="3" fill="none" strokeLinecap="round" />
          {[24, 74].map((x) => (
            <g key={x}>
              <circle cx={x} cy="80" r="11" fill="#1f2329" />
              <circle cx={x} cy="80" r="5" fill={truck ? "#c9ced6" : c.accent} />
            </g>
          ))}
        </Frame>
      );
    }
  }
}
