"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Copy, Crown, Flame, Gem, Hash, History, Medal, Search, Shuffle, Swords, Timer, Trophy, UserRound, Users, X, Zap, type LucideIcon } from "lucide-react";
import { AppHeader, Alert, Card, Ico, PageLoader, btnClass } from "@/components/ui";
import { MascotAvatar } from "@/components/MascotAvatar";
import { SignupPrompt } from "@/components/AuthWall";
import { REST_CODES, RestScreen } from "@/components/ChildExtras";
import { api, ApiError, type User } from "@/lib/api";
import { useAuth, useRequireUser } from "@/lib/auth";
import { CHARACTER_BY_ID, SUBJECTS, SUBJECT_BY_ID, type MascotId, type Subject } from "@/lib/data";
import { confetti, playSound } from "@/lib/effects";
import { useT } from "@/lib/i18n";

type Rank = { id: "bronze" | "silver" | "gold" | "diamond"; title: string };
type Player = { seat: number; name: string; mascot: string | null; bot: boolean; rating: number; rank: Rank; score: number; correct: number; answered: number; combo: number; bestCombo: number; reaction: string | null; result: "win" | "loss" | "draw" | null; ratingDelta: number | null; points: number | null };
type DuelQuestion = { id: string; prompt: string; options: string[]; index: number; image?: { src: string; alt: string } | null };
type Duel = {
  id: string;
  status: "waiting" | "active" | "finished" | "cancelled";
  kind: "random" | "friend" | "bot";
  code: string | null;
  grade: number;
  subject: Subject | null;
  durationSec: number;
  serverNow: string;
  createdAt: string;
  startsAt: string | null;
  endsAt: string | null;
  me: Player;
  opponent: Player | null;
  question: DuelQuestion | null;
  total: number;
  last?: { correct: boolean; correctIndex: number; gained: number; combo: number };
};
type Lobby = {
  stats: { rating: number; rank: Rank; nextRank: { id: string; title: string; at: number } | null; wins: number; losses: number; draws: number; streak: number; bestStreak: number };
  leaderboard: { place: number; name: string; mascot: string | null; rating: number; wins: number; rank: Rank["id"]; me: boolean }[];
  history: { id: string; kind: Duel["kind"]; opponent: { name: string; mascot: string | null }; score: number; opponentScore: number; result: "win" | "loss" | "draw"; ratingDelta: number; points: number; at: string }[];
  live: { waiting: number; playing: number };
  rewardsLeft: number;
  reactions: string[];
  rules: { seconds: number; pointsCorrect: number; comboFrom: number; comboBonus: number; rewards: { human: Record<string, number>; bot: Record<string, number> } };
};

const DUEL_KEY = "multikids-duel";
const RANK_STYLE: Record<Rank["id"], { icon: LucideIcon; cls: string }> = {
  bronze: { icon: Medal, cls: "bg-orange-100 text-orange-800 ring-orange-200" },
  silver: { icon: Medal, cls: "bg-slate-100 text-slate-700 ring-slate-300" },
  gold: { icon: Crown, cls: "bg-amber-100 text-amber-800 ring-amber-300" },
  diamond: { icon: Gem, cls: "bg-cyan-100 text-cyan-800 ring-cyan-300" },
};
const REACTIONS = ["👍", "🔥", "😮", "😅", "🎉", "💪"];

/** Server vaqti bilan farq: hisoblagich hamma qurilmada bir xil ko‘rinsin. */
function useServerClock(serverNow: string | undefined) {
  const offset = useRef(0);
  useEffect(() => {
    if (serverNow) offset.current = new Date(serverNow).getTime() - Date.now();
  }, [serverNow]);
  const [, tick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => tick((n) => n + 1), 200);
    return () => clearInterval(id);
  }, []);
  return () => Date.now() + offset.current;
}

function Avatar({ p, size = 56 }: { p: { mascot: string | null; bot?: boolean } | null; size?: number }) {
  if (!p) return <span style={{ width: size, height: size }} className="grid place-items-center rounded-full bg-blue-50 text-blue-300"><UserRound aria-hidden className="size-1/2" /></span>;
  if (p.bot || p.mascot === "robot")
    return (
      <span style={{ width: size, height: size }} className="grid place-items-center rounded-full bg-slate-700 text-cyan-300">
        <Bot aria-hidden className="size-3/5" />
      </span>
    );
  const c = p.mascot ? CHARACTER_BY_ID[p.mascot as MascotId] : null;
  return c ? <MascotAvatar character={c} size={size} /> : <span style={{ width: size, height: size }} className="grid place-items-center rounded-full bg-blue-100" />;
}

function RankBadge({ rank }: { rank: Rank }) {
  const s = RANK_STYLE[rank.id];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-extrabold ring-1 ${s.cls}`}>
      <s.icon aria-hidden className="size-3.5" /> {rank.title}
    </span>
  );
}

export default function DuelPage() {
  const user = useRequireUser();
  const { loading } = useAuth();
  const guest = !loading && !user;
  const [signup, setSignup] = useState(false);

  if (!user && !guest) return <PageLoader />;
  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        {user ? <DuelArena user={user} /> : <GuestIntro onTry={() => setSignup(true)} />}
      </main>
      <SignupPrompt open={signup} onClose={() => setSignup(false)} reason="Duelda boshqa bolalar bilan bellashish, reyting va unvon olish uchun hisob kerak. Bu bepul." />
    </>
  );
}

function Rules() {
  const t = useT();
  const items = [
    { icon: Timer, text: "60 soniya — ikkala o‘yinchiga bir xil savollar" },
    { icon: Zap, text: "To‘g‘ri javob — 10 ball, ketma-ket 3 tadan keyin har biriga +5 bonus" },
    { icon: Trophy, text: "Kim ko‘p ball to‘plasa — g‘olib; teng bo‘lsa, to‘g‘ri javoblar soni hal qiladi" },
    { icon: Medal, text: "G‘alaba reytingni oshiradi: Bronza → Kumush → Oltin → Olmos" },
  ];
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i.text} className="flex items-start gap-2 rounded-2xl bg-blue-50 p-3 text-sm font-bold text-slate-700">
          <i.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-blue-600" /> {t(i.text)}
        </li>
      ))}
    </ul>
  );
}

function GuestIntro({ onTry }: { onTry: () => void }) {
  const t = useT();
  return (
    <div className="space-y-6">
      <Header />
      <Card>
        <h2 className="text-xl font-black text-blue-950">{t("Qanday o‘ynaladi")}</h2>
        <div className="mt-4">
          <Rules />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={onTry} className={btnClass("primary")}>
            <Ico icon={Search} /> {t("Raqib topish")}
          </button>
          <button type="button" onClick={onTry} className={btnClass("secondary")}>
            <Ico icon={Bot} /> {t("Robot bilan mashq")}
          </button>
          <button type="button" onClick={onTry} className={btnClass("secondary")}>
            <Ico icon={Users} /> {t("Do‘st bilan")}
          </button>
        </div>
      </Card>
    </div>
  );
}

function Header() {
  const t = useT();
  return (
    <div>
      <h1 className="text-3xl font-black text-blue-950">
        <Ico icon={Swords} className="text-rose-600" /> {t("Duel")}
      </h1>
      <p className="mt-1 font-semibold text-slate-600">{t("Boshqa bola bilan bilim bellashuvi: 60 soniyada kim ko‘proq to‘g‘ri javob beradi?")}</p>
    </div>
  );
}

function DuelArena({ user }: { user: User }) {
  const t = useT();
  const [lobby, setLobby] = useState<Lobby | null>(null);
  const [duel, setDuel] = useState<Duel | null>(null);
  const [error, setError] = useState("");
  const [rest, setRest] = useState<{ code: string; message: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [lastMode, setLastMode] = useState<{ kind: "find" | "bot" | "room"; subject: Subject | null }>({ kind: "find", subject: null });

  const loadLobby = useCallback(() => {
    api<Lobby>("/api/duel")
      .then(setLobby)
      .catch((e) => setError(e instanceof Error ? e.message : t("Yuklab bo‘lmadi")));
  }, [t]);

  // Sahifa yangilansa — davom etayotgan duelga qaytamiz
  useEffect(() => {
    loadLobby();
    const saved = sessionStorage.getItem(DUEL_KEY);
    if (saved)
      api<Duel>(`/api/duel/${saved}`)
        .then((d) => (d.status === "waiting" || d.status === "active" ? setDuel(d) : sessionStorage.removeItem(DUEL_KEY)))
        .catch(() => sessionStorage.removeItem(DUEL_KEY));
  }, [loadLobby]);

  const fail = (e: unknown) => {
    if (e instanceof ApiError && e.code && REST_CODES.has(e.code)) setRest({ code: e.code, message: e.message });
    else setError(e instanceof Error ? e.message : t("Xatolik yuz berdi"));
  };

  const begin = async (kind: "find" | "bot" | "room", subj: Subject | null = subject) => {
    setBusy(true);
    setError("");
    setLastMode({ kind, subject: subj });
    try {
      const d = await api<Duel>(kind === "room" ? "/api/duel/room" : "/api/duel/find", { method: "POST", body: { subject: subj, bot: kind === "bot" } });
      sessionStorage.setItem(DUEL_KEY, d.id);
      setDuel(d);
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const join = async (code: string) => {
    setBusy(true);
    setError("");
    try {
      const d = await api<Duel>("/api/duel/join", { method: "POST", body: { code } });
      sessionStorage.setItem(DUEL_KEY, d.id);
      setDuel(d);
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const close = () => {
    sessionStorage.removeItem(DUEL_KEY);
    setDuel(null);
    loadLobby();
  };

  if (rest) return <RestScreen code={rest.code} message={rest.message} />;
  if (duel) return <DuelRun key={duel.id} user={user} initial={duel} onClose={close} onAgain={() => begin(lastMode.kind === "room" ? "find" : lastMode.kind, lastMode.subject)} onBot={() => begin("bot", lastMode.subject)} />;

  return (
    <div className="space-y-6">
      <Header />
      {error && <Alert>{error}</Alert>}
      {!lobby && !error && <PageLoader />}
      {lobby && (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <StatsCard lobby={lobby} />
            <Card>
              <h2 className="text-xl font-black text-blue-950">{t("Fan")}</h2>
              <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={t("Fan")}>
                {[null, ...SUBJECTS.filter((s) => !(user.profile.grade === 1 && s.id === "russian") && !(user.child?.hiddenSubjects ?? []).includes(s.id)).map((s) => s.id)].map((id) => (
                  <button
                    key={id ?? "mixed"}
                    type="button"
                    role="radio"
                    aria-checked={subject === id}
                    onClick={() => setSubject(id)}
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 font-extrabold transition ${subject === id ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-800 ring-1 ring-blue-200 hover:bg-blue-100"}`}
                  >
                    {id ? <Ico icon={SUBJECT_BY_ID[id].icon} /> : <Ico icon={Shuffle} />} {id ? t(SUBJECT_BY_ID[id].title) : t("Aralash")}
                  </button>
                ))}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <button type="button" disabled={busy} onClick={() => begin("find")} className={`${btnClass("primary")} w-full`}>
                  <Ico icon={Search} /> {t("Raqib topish")}
                </button>
                <button type="button" disabled={busy} onClick={() => begin("bot")} className={`${btnClass("secondary")} w-full`}>
                  <Ico icon={Bot} /> {t("Robot bilan")}
                </button>
                <button type="button" disabled={busy} onClick={() => begin("room")} className={`${btnClass("secondary")} w-full`}>
                  <Ico icon={Users} /> {t("Do‘st bilan")}
                </button>
              </div>
              <JoinByCode busy={busy} onJoin={join} />
              <p className="mt-4 text-sm font-semibold text-slate-500">
                {lobby.live.waiting > 0
                  ? t("Hozir {n} ta o‘quvchi raqib kutyapti — tez topiladi!", { n: lobby.live.waiting })
                  : t("Hozir navbatda hech kim yo‘q. Raqib topilmasa, robot bilan o‘ynashni taklif qilamiz.")}{" "}
                {lobby.rewardsLeft > 0 ? t("Bugun yana {n} ta duel uchun ball beriladi.", { n: lobby.rewardsLeft }) : t("Bugungi duel ballari tugadi — ertaga yana! Reyting esa o‘zgaraveradi.")}
              </p>
            </Card>
            <Card>
              <h2 className="text-xl font-black text-blue-950">{t("Qoidalar")}</h2>
              <div className="mt-3">
                <Rules />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-500">
                {t("Ball: g‘alaba {w}, durang {d}, mag‘lubiyat {l} (robot bilan — {bw}/{bd}/{bl}). Robot bilan o‘yin reytingni o‘zgartirmaydi.", {
                  w: lobby.rules.rewards.human.win,
                  d: lobby.rules.rewards.human.draw,
                  l: lobby.rules.rewards.human.loss,
                  bw: lobby.rules.rewards.bot.win,
                  bd: lobby.rules.rewards.bot.draw,
                  bl: lobby.rules.rewards.bot.loss,
                })}
              </p>
            </Card>
          </div>
          <div className="space-y-6">
            <Leaderboard lobby={lobby} grade={user.profile.grade ?? 1} />
            <HistoryCard lobby={lobby} />
          </div>
        </div>
      )}
    </div>
  );
}

function StatsCard({ lobby }: { lobby: Lobby }) {
  const t = useT();
  const s = lobby.stats;
  const played = s.wins + s.losses + s.draws;
  const floor = { bronze: 0, silver: 1100, gold: 1250, diamond: 1400 }[s.rank.id];
  const pct = s.nextRank ? Math.max(4, Math.min(100, Math.round(((s.rating - floor) / (s.nextRank.at - floor)) * 100))) : 100;
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-wide text-slate-500">{t("Duel reytingi")}</p>
          <p className="text-4xl font-black text-blue-950">{s.rating}</p>
        </div>
        <RankBadge rank={s.rank} />
      </div>
      <div className="mt-3">
        <div className="h-3 overflow-hidden rounded-full bg-blue-100">
          <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-1 text-xs font-bold text-slate-500">{s.nextRank ? t("{title} unvonigacha: {n} reyting", { title: s.nextRank.title, n: s.nextRank.at - s.rating }) : t("Eng yuqori unvon!")}</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
        {[
          { label: "G‘alaba", value: s.wins, cls: "text-emerald-700" },
          { label: "Durang", value: s.draws, cls: "text-slate-700" },
          { label: "Mag‘lubiyat", value: s.losses, cls: "text-rose-700" },
          { label: "G‘alaba seriyasi", value: s.streak, cls: "text-orange-600", icon: Flame },
        ].map((x) => (
          <div key={x.label} className="rounded-2xl bg-blue-50 p-3">
            <p className={`text-2xl font-black ${x.cls}`}>
              {x.icon && <Ico icon={x.icon} />} {x.value}
            </p>
            <p className="text-xs font-bold text-slate-500">{t(x.label)}</p>
          </div>
        ))}
      </div>
      {played > 0 && <p className="mt-3 text-sm font-semibold text-slate-500">{t("Jami {n} ta duel · eng uzun g‘alaba seriyasi: {b}", { n: played, b: s.bestStreak })}</p>}
    </Card>
  );
}

function JoinByCode({ busy, onJoin }: { busy: boolean; onJoin: (code: string) => void }) {
  const t = useT();
  const [code, setCode] = useState("");
  return (
    <form
      className="mt-4 flex flex-wrap items-end gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (code.length === 5) onJoin(code);
      }}
    >
      <label className="flex-1">
        <span className="mb-1 block text-sm font-bold text-slate-600">{t("Do‘stingiz kodi bormi?")}</span>
        <input
          inputMode="numeric"
          autoComplete="off"
          maxLength={5}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 5))}
          placeholder="12345"
          className="min-h-12 w-full rounded-2xl border-2 border-blue-200 bg-white px-4 text-lg font-black tracking-[0.3em] text-blue-950 outline-none focus:border-blue-500"
        />
      </label>
      <button type="submit" disabled={busy || code.length !== 5} className={btnClass("soft")}>
        <Ico icon={Hash} /> {t("Qo‘shilish")}
      </button>
    </form>
  );
}

function Leaderboard({ lobby, grade }: { lobby: Lobby; grade: number }) {
  const t = useT();
  return (
    <Card>
      <h2 className="text-xl font-black text-blue-950">
        <Ico icon={Trophy} className="text-amber-500" /> {t("{n}-sinf reytingi", { n: grade })}
      </h2>
      {lobby.leaderboard.length === 0 ? (
        <p className="mt-3 font-semibold text-slate-500">{t("Hali hech kim duel o‘ynamagan. Birinchi bo‘ling!")}</p>
      ) : (
        <ol className="mt-3 space-y-1.5">
          {lobby.leaderboard.map((r) => (
            <li key={r.place} className={`flex items-center gap-2 rounded-xl px-2 py-1.5 ${r.me ? "bg-blue-100 ring-1 ring-blue-300" : ""}`}>
              <span className={`w-6 text-center font-black ${r.place <= 3 ? "text-amber-600" : "text-slate-400"}`}>{r.place}</span>
              <Avatar p={{ mascot: r.mascot }} size={32} />
              <span className="min-w-0 flex-1 truncate font-bold text-blue-950">
                {r.name} {r.me && <span className="text-xs text-blue-700">({t("siz")})</span>}
              </span>
              <span className="font-black text-blue-900">{r.rating}</span>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}

function HistoryCard({ lobby }: { lobby: Lobby }) {
  const t = useT();
  if (!lobby.history.length) return null;
  return (
    <Card>
      <h2 className="text-xl font-black text-blue-950">
        <Ico icon={History} className="text-blue-600" /> {t("Oxirgi duellar")}
      </h2>
      <ul className="mt-3 space-y-2">
        {lobby.history.map((h) => (
          <li key={h.id} className="flex items-center gap-2">
            <Avatar p={{ mascot: h.opponent.mascot, bot: h.kind === "bot" }} size={32} />
            <span className="min-w-0 flex-1 truncate text-sm font-bold text-slate-700">{h.opponent.name}</span>
            <span className="text-sm font-black text-blue-950">
              {h.score}:{h.opponentScore}
            </span>
            <span
              className={`w-20 rounded-full px-2 py-0.5 text-center text-xs font-extrabold ${h.result === "win" ? "bg-emerald-100 text-emerald-800" : h.result === "loss" ? "bg-rose-100 text-rose-800" : "bg-slate-100 text-slate-700"}`}
            >
              {h.result === "win" ? t("G‘alaba") : h.result === "loss" ? t("Mag‘lubiyat") : t("Durang")}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// ---------- O‘yin ----------

function DuelRun({ user, initial, onClose, onAgain, onBot }: { user: User; initial: Duel; onClose: () => void; onAgain: () => void; onBot: () => void }) {
  const t = useT();
  const [d, setD] = useState<Duel>(initial);
  const [feedback, setFeedback] = useState<{ picked: number; correctIndex: number; correct: boolean; gained: number } | null>(null);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");
  const now = useServerClock(d.serverNow);
  const sound = user.child?.soundEnabled ?? true;
  const celebrated = useRef(false);

  // Server ikki kutayotgan o‘yinchini birlashtirsa, duel id si o‘zgaradi — keyingi so‘rovlar yangisiga
  const idRef = useRef(initial.id);
  const refresh = useCallback(async () => {
    try {
      const r = await api<Duel>(`/api/duel/${idRef.current}`);
      if (r.id !== idRef.current) {
        idRef.current = r.id;
        sessionStorage.setItem(DUEL_KEY, r.id);
      }
      setD(r);
      setErr("");
    } catch (e) {
      setErr(e instanceof Error ? e.message : t("Aloqa uzildi"));
    }
  }, [t]);

  // Holatni so‘rab turish: kutishda va o‘yinda ~1 soniyada
  useEffect(() => {
    if (d.status === "finished" || d.status === "cancelled") return;
    const id = setInterval(refresh, d.status === "waiting" ? 1500 : 1000);
    return () => clearInterval(id);
  }, [d.status, refresh]);

  // Vaqt tugaganda natijani darhol so‘raymiz
  const endsAt = d.endsAt ? new Date(d.endsAt).getTime() : 0;
  const startsAt = d.startsAt ? new Date(d.startsAt).getTime() : 0;
  const n = now();
  const phase = d.status === "waiting" ? "waiting" : d.status === "active" ? (n < startsAt ? "countdown" : n < endsAt ? "play" : "ending") : d.status;
  // 3-2-1 tugashi bilan birinchi savolni darhol olamiz (so‘rov oralig‘ini kutmasdan)
  useEffect(() => {
    if (!startsAt) return;
    const wait = startsAt - Date.now();
    if (wait < -2000) return;
    const id = setTimeout(refresh, Math.max(0, wait) + 60);
    return () => clearTimeout(id);
  }, [startsAt, refresh]);

  useEffect(() => {
    if (d.status === "finished" && !celebrated.current) {
      celebrated.current = true;
      sessionStorage.removeItem(DUEL_KEY);
      if (d.me.result === "win") {
        confetti(1.2);
        playSound("win", sound);
      }
    }
  }, [d.status, d.me.result, sound]);

  const answer = useCallback(
    async (k: number) => {
      if (!d.question || sending || feedback) return;
      setSending(true);
      try {
        const r = await api<Duel>(`/api/duel/${d.id}/answer`, { method: "POST", body: { index: d.question.index, answer: k } });
        if (r.last) {
          setFeedback({ picked: k, correctIndex: r.last.correctIndex, correct: r.last.correct, gained: r.last.gained });
          playSound(r.last.correct ? "correct" : "wrong", sound);
          setTimeout(() => {
            setFeedback(null);
            setD(r);
          }, r.last.correct ? 350 : 800);
        } else setD(r);
      } catch (e) {
        if (e instanceof ApiError && (e.code === "stale" || e.code === "duel-over")) refresh();
        else setErr(e instanceof Error ? e.message : t("Xatolik yuz berdi"));
      } finally {
        setSending(false);
      }
    },
    [d.id, d.question, sending, feedback, sound, refresh, t],
  );

  // Klaviatura: 1/2/3 yoki A/B/C
  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, number> = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      const k = map[e.key.toLowerCase()];
      if (k !== undefined && d.question && k < d.question.options.length) answer(k);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, d.question, answer]);

  const react = (emoji: string) => api(`/api/duel/${d.id}/react`, { method: "POST", body: { emoji } }).catch(() => {});
  const leave = async () => {
    await api(`/api/duel/${d.id}/leave`, { method: "POST" }).catch(() => {});
    onClose();
  };

  if (phase === "waiting") return <Waiting d={d} now={n} onCancel={leave} onBot={onBot} />;
  if (phase === "cancelled")
    return (
      <Card className="text-center">
        <p className="text-xl font-black text-blue-950">{t("Raqib topilmadi")}</p>
        <p className="mt-1 font-semibold text-slate-600">{t("Hozir navbatda hech kim yo‘q. Robot bilan mashq qilib turing yoki birozdan keyin urinib ko‘ring.")}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onBot} className={btnClass("primary")}>
            <Ico icon={Bot} /> {t("Robot bilan o‘ynash")}
          </button>
          <button type="button" onClick={onClose} className={btnClass("secondary")}>
            {t("Orqaga")}
          </button>
        </div>
      </Card>
    );
  if (phase === "finished") return <Result d={d} onAgain={onAgain} onClose={onClose} />;

  const left = Math.max(0, Math.ceil((endsAt - n) / 1000));
  const pct = d.endsAt ? Math.max(0, Math.min(100, ((endsAt - n) / (d.durationSec * 1000)) * 100)) : 100;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Scoreboard d={d} />
      {phase === "countdown" ? (
        <Countdown seconds={Math.max(1, Math.ceil((startsAt - n) / 1000))} d={d} />
      ) : (
        <>
          <div className="flex items-center gap-3">
            <Timer aria-hidden className={`size-6 shrink-0 ${left <= 10 ? "text-rose-600" : "text-blue-600"}`} />
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-blue-100" role="progressbar" aria-valuenow={left} aria-valuemin={0} aria-valuemax={d.durationSec} aria-label={t("Qolgan vaqt")}>
              <div className={`h-full rounded-full transition-[width] duration-200 ${left <= 10 ? "bg-rose-500" : "bg-blue-600"}`} style={{ width: `${pct}%` }} />
            </div>
            <span className={`w-12 text-right text-xl font-black tabular-nums ${left <= 10 ? "text-rose-600" : "text-blue-950"}`}>{left}s</span>
          </div>
          {err && <Alert>{err}</Alert>}
          {phase === "ending" || !d.question ? (
            <Card className="text-center">
              <p className="text-xl font-black text-blue-950">{phase === "ending" ? t("Vaqt tugadi! Natija hisoblanmoqda…") : t("Savollar tugadi! Raqibni kutyapmiz…")}</p>
              <div className="mt-4">
                <PageLoader />
              </div>
            </Card>
          ) : (
            <Card>
              <div className="flex items-center justify-between gap-2 text-sm font-bold text-slate-500">
                <span>{t("Savol {n}", { n: d.question.index + 1 })}</span>
                {d.me.combo >= 2 && (
                  <motion.span key={d.me.combo} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="rounded-full bg-orange-100 px-2.5 py-0.5 font-extrabold text-orange-700">
                    <Ico icon={Flame} /> {t("{n} ketma-ket", { n: d.me.combo })}
                    {d.me.combo + 1 >= 3 && " · +5"}
                  </motion.span>
                )}
              </div>
              <h2 className="mt-2 text-2xl font-black text-blue-950">{d.question.prompt}</h2>
              {d.question.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={d.question.image.src} alt={d.question.image.alt} className="mx-auto mt-3 max-h-40 rounded-2xl" />
              )}
              <div className="mt-4 grid gap-2">
                {d.question.options.map((o, k) => {
                  const st = !feedback ? "idle" : k === feedback.correctIndex ? "right" : k === feedback.picked ? "wrong" : "dim";
                  return (
                    <button
                      key={`${d.question!.id}-${k}`}
                      type="button"
                      disabled={!!feedback || sending}
                      onClick={() => answer(k)}
                      className={`flex min-h-14 items-center gap-3 rounded-2xl px-4 py-2 text-left text-lg font-bold ring-2 transition ${
                        st === "right" ? "bg-emerald-50 text-emerald-900 ring-emerald-400" : st === "wrong" ? "bg-red-50 text-red-800 ring-red-300" : st === "dim" ? "bg-white text-slate-400 ring-slate-100" : "bg-white text-blue-950 ring-blue-100 hover:ring-blue-400 active:scale-[0.99]"
                      }`}
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-black text-blue-600">{"ABCD"[k]}</span>
                      {o}
                    </button>
                  );
                })}
              </div>
              <AnimatePresence>
                {feedback?.correct && (
                  <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 text-center text-lg font-black text-emerald-700">
                    +{feedback.gained}
                  </motion.p>
                )}
              </AnimatePresence>
            </Card>
          )}
        </>
      )}
      <div className="flex flex-wrap items-center justify-center gap-2" aria-label={t("Reaksiya yuborish")}>
        {REACTIONS.map((e) => (
          <button key={e} type="button" onClick={() => react(e)} className="grid size-11 place-items-center rounded-full bg-white text-2xl ring-1 ring-blue-100 transition hover:scale-110 active:scale-95" aria-label={t("Reaksiya: {e}", { e })}>
            {e}
          </button>
        ))}
      </div>
    </div>
  );
}

function Scoreboard({ d }: { d: Duel }) {
  const t = useT();
  const max = Math.max(50, d.me.score, d.opponent?.score ?? 0);
  const side = (p: Player | null, mine: boolean) => (
    <div className={`flex min-w-0 flex-1 items-center gap-3 ${mine ? "" : "flex-row-reverse text-right"}`}>
      <div className="relative">
        <span className="hidden sm:block">
          <Avatar p={p} size={56} />
        </span>
        <span className="sm:hidden">
          <Avatar p={p} size={40} />
        </span>
        <AnimatePresence>
          {p?.reaction && (
            <motion.span key={p.reaction} initial={{ scale: 0, y: 6 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0 }} className={`absolute -top-3 ${mine ? "-right-3" : "-left-3"} text-3xl`}>
              {p.reaction}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-extrabold text-blue-950">
          {p?.name ?? "…"} {mine && <span className="hidden text-xs text-blue-700 sm:inline">({t("siz")})</span>}
        </p>
        <p className="text-3xl font-black tabular-nums text-blue-950">{p?.score ?? 0}</p>
        <div className={`mt-1 h-2 overflow-hidden rounded-full bg-blue-100 ${mine ? "" : "rotate-180"}`}>
          <div className={`h-full rounded-full transition-all ${mine ? "bg-blue-600" : "bg-rose-500"}`} style={{ width: `${((p?.score ?? 0) / max) * 100}%` }} />
        </div>
        <p className="mt-0.5 whitespace-nowrap text-xs font-bold text-slate-500">
          <span className="sm:hidden">{t("{c} to‘g‘ri", { c: p?.correct ?? 0 })}</span>
          <span className="hidden sm:inline">{t("{c} to‘g‘ri / {a} javob", { c: p?.correct ?? 0, a: p?.answered ?? 0 })}</span>
        </p>
      </div>
    </div>
  );
  return (
    <div className="flex items-center gap-2 rounded-3xl bg-white p-3 ring-2 ring-blue-100 sm:gap-3 sm:p-4">
      {side(d.me, true)}
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600 sm:size-10">
        <Swords aria-hidden className="size-4 sm:size-5" />
      </span>
      {side(d.opponent, false)}
    </div>
  );
}

function Countdown({ seconds, d }: { seconds: number; d: Duel }) {
  const t = useT();
  return (
    <Card className="text-center">
      <p className="font-bold text-slate-500">
        {d.opponent?.bot ? t("Raqib: robot") : t("Raqib topildi!")} · {d.subject ? t(SUBJECT_BY_ID[d.subject].title) : t("Aralash")} · {t("{n}-sinf", { n: d.grade })}
      </p>
      <motion.p key={seconds} initial={{ scale: 1.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="my-4 text-8xl font-black text-blue-600">
        {seconds}
      </motion.p>
      <p className="font-extrabold text-blue-950">{t("Tayyorlan! 60 soniyada iloji boricha ko‘p to‘g‘ri javob ber.")}</p>
    </Card>
  );
}

function Waiting({ d, now, onCancel, onBot }: { d: Duel; now: number; onCancel: () => void; onBot: () => void }) {
  const t = useT();
  const waited = Math.max(0, Math.floor((now - new Date(d.createdAt).getTime()) / 1000));
  const [copied, setCopied] = useState(false);
  if (d.kind === "friend" || d.code)
    return (
      <Card className="mx-auto max-w-lg text-center">
        <Users aria-hidden className="mx-auto size-12 text-blue-600" />
        <h2 className="mt-2 text-2xl font-black text-blue-950">{t("Do‘stingizga shu kodni ayting")}</h2>
        <p className="my-4 text-5xl font-black tracking-[0.3em] text-blue-700">{d.code}</p>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(d.code ?? "").then(() => setCopied(true));
          }}
          className={btnClass("soft")}
        >
          <Ico icon={Copy} /> {copied ? t("Nusxa olindi") : t("Nusxa olish")}
        </button>
        <p className="mt-4 font-semibold text-slate-600">{t("Do‘stingiz Duel bo‘limida “Do‘stingiz kodi bormi?” maydoniga kodni yozadi. Xona 10 daqiqa kutadi.")}</p>
        <button type="button" onClick={onCancel} className={`${btnClass("ghost")} mt-3`}>
          <Ico icon={X} /> {t("Bekor qilish")}
        </button>
      </Card>
    );
  return (
    <Card className="mx-auto max-w-lg text-center">
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }} className="mx-auto grid size-20 place-items-center rounded-full bg-blue-100 text-blue-600">
        <Search aria-hidden className="size-9" />
      </motion.div>
      <h2 className="mt-4 text-2xl font-black text-blue-950">{t("Raqib qidirilmoqda…")}</h2>
      <p className="mt-1 font-semibold text-slate-600">
        {t("{n}-sinf", { n: d.grade })} · {d.subject ? t(SUBJECT_BY_ID[d.subject].title) : t("Aralash")} · {t("{s} soniya", { s: waited })}
      </p>
      {waited >= 10 && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200">
          <p className="font-bold text-amber-900">{t("Hozircha raqib yo‘q. Kutishni davom ettirasizmi yoki robot bilan o‘ynaysizmi?")}</p>
          <button type="button" onClick={onBot} className={`${btnClass("primary")} mt-3`}>
            <Ico icon={Bot} /> {t("Robot bilan o‘ynash")}
          </button>
        </motion.div>
      )}
      <button type="button" onClick={onCancel} className={`${btnClass("ghost")} mt-4`}>
        <Ico icon={X} /> {t("Bekor qilish")}
      </button>
    </Card>
  );
}

function Result({ d, onAgain, onClose }: { d: Duel; onAgain: () => void; onClose: () => void }) {
  const t = useT();
  const r = d.me.result;
  const title = r === "win" ? t("G‘alaba!") : r === "loss" ? t("Bu safar raqib kuchliroq chiqdi") : t("Durang!");
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Card className="text-center">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`mx-auto grid size-20 place-items-center rounded-full ${r === "win" ? "bg-amber-100 text-amber-600" : r === "loss" ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-600"}`}>
          {r === "win" ? <Trophy aria-hidden className="size-10" /> : <Swords aria-hidden className="size-10" />}
        </motion.div>
        <h2 className="mt-3 text-3xl font-black text-blue-950">{title}</h2>
        <p className="mt-1 text-4xl font-black tabular-nums text-blue-950">
          {d.me.score} <span className="text-slate-400">:</span> {d.opponent?.score ?? 0}
        </p>
        {r === "loss" && <p className="mt-1 font-semibold text-slate-600">{t("Hech qisi yo‘q — har bir duel bilan tezroq va aniqroq bo‘lasan!")}</p>}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { label: "To‘g‘ri javoblar", value: `${d.me.correct}/${d.me.answered}` },
            { label: "Eng uzun seriya", value: d.me.bestCombo },
            { label: "Ball", value: `+${d.me.points ?? 0}` },
            { label: "Reyting", value: d.kind === "bot" ? "—" : `${(d.me.ratingDelta ?? 0) >= 0 ? "+" : ""}${d.me.ratingDelta ?? 0}` },
          ].map((x) => (
            <div key={x.label} className="rounded-2xl bg-blue-50 p-3">
              <p className="text-2xl font-black text-blue-950">{x.value}</p>
              <p className="text-xs font-bold text-slate-500">{t(x.label)}</p>
            </div>
          ))}
        </div>
        {d.me.points === 0 && d.me.answered > 0 && <p className="mt-3 text-sm font-semibold text-slate-500">{t("Bugungi duel ballari tugagan — ertaga yana ball beriladi.")}</p>}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onAgain} className={btnClass("primary")}>
            <Ico icon={Swords} /> {t("Yana o‘ynash")}
          </button>
          <button type="button" onClick={onClose} className={btnClass("secondary")}>
            {t("Duel bo‘limiga qaytish")}
          </button>
        </div>
      </Card>
      <Scoreboard d={d} />
    </div>
  );
}
