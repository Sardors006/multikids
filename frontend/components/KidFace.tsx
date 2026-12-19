import type { Gender } from "@/lib/api";

/** Jins tanlash uchun oddiy bola yuzi: o‘g‘il bola — qisqa soch va kepka, qiz bola — ikki o‘rim soch va bant. */
export function KidFace({ gender, size = 120 }: { gender: Gender; size?: number }) {
  const girl = gender === "girl";
  const hair = girl ? "#7a3b1d" : "#3b2a1e";
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden>
      <circle cx="60" cy="60" r="56" fill="var(--color-blue-100)" />
      {girl && (
        <>
          <circle cx="22" cy="66" r="13" fill={hair} />
          <circle cx="98" cy="66" r="13" fill={hair} />
          <circle cx="24" cy="54" r="5" fill="#ec4d8f" />
          <circle cx="96" cy="54" r="5" fill="#ec4d8f" />
        </>
      )}
      <circle cx="60" cy="64" r="34" fill="#f6c9a4" />
      <circle cx="27" cy="66" r="6" fill="#f0b98f" />
      <circle cx="93" cy="66" r="6" fill="#f0b98f" />
      {girl ? (
        <>
          <path d="M26 60C26 36 42 26 60 26s34 10 34 34c-8-10-20-16-34-16S34 50 26 60Z" fill={hair} />
          <path d="M70 30l12-10 4 12-4 2 6 8-12-2Z" fill="#ec4d8f" />
          <circle cx="78" cy="30" r="4" fill="#ffc6df" />
        </>
      ) : (
        <>
          <path d="M28 56C28 36 42 28 60 28s32 8 32 28c-6-6-16-10-32-10S34 50 28 56Z" fill={hair} />
          <path d="M26 46C28 28 44 20 60 20s32 8 34 26H26Z" fill="#2a6fd6" />
          <path d="M84 46h22c2 0 2 4 0 5l-22 1Z" fill="#22498c" />
          <circle cx="60" cy="22" r="4" fill="#ffd93b" />
        </>
      )}
      <circle cx="47" cy="64" r="4.5" fill="#2b2b33" />
      <circle cx="73" cy="64" r="4.5" fill="#2b2b33" />
      <circle cx="48.5" cy="62.5" r="1.5" fill="#fff" />
      <circle cx="74.5" cy="62.5" r="1.5" fill="#fff" />
      <circle cx="40" cy="74" r="5" fill="#ff9db4" opacity=".6" />
      <circle cx="80" cy="74" r="5" fill="#ff9db4" opacity=".6" />
      <path d="M50 78c5 6 15 6 20 0" fill="none" stroke="#a0673f" strokeWidth="3" strokeLinecap="round" />
      {girl && <path d="M41 59l-3-3M44 57.5l-1.5-3.5M76 57.5l1.5-3.5M79 59l3-3" stroke="#2b2b33" strokeWidth="1.6" strokeLinecap="round" />}
    </svg>
  );
}
