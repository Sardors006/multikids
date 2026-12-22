"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Clock, Gift, Heart, Moon, Play, Sparkles, Trophy } from "lucide-react";
import { Card, Ico, btnClass } from "@/components/ui";
import { api, type ChildExtras } from "@/lib/api";
import { SUBJECT_BY_ID, type Subject } from "@/lib/data";
import { useAuth } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { STICKER_ICONS } from "@/components/parent/stickers";

// Bola sahifalari uchun ota-ona vositalari: bugungi vaqt va maqsad, ota-ona tavsiyasi, mukofot maqsadi,
// maqtov xabarlari va "Bugun yetarli / Dam olish vaqti" ekrani.

export function useChildExtras() {
  const [data, setData] = useState<ChildExtras | null>(null);
  const load = useCallback(() => {
    api<ChildExtras>("/api/me/extras")
      .then(setData)
      .catch(() => {});
  }, []);
  useEffect(() => {
    queueMicrotask(load);
  }, [load]);
  return { data, reload: load };
}

/** Bosh sahifadagi "Ota-onam" bloki: vaqt, tavsiya, mukofot. */
export function ParentCorner({ data, currentSubject }: { data: ChildExtras; currentSubject: Subject | null }) {
  const t = useT();
  const router = useRouter();
  const { updateProfile } = useAuth();
  const [busy, setBusy] = useState(false);
  const a = data.access;
  const goal = a.goalMinutes;
  const focus = data.focusSubject && data.focusSubject !== currentSubject ? SUBJECT_BY_ID[data.focusSubject] : null;
  if (!goal && !focus && !data.goals.length && !a.blocked && !a.limitMinutes) return null;

  return (
    <div className="space-y-3">
      {a.blocked && <RestBanner code={a.blocked} access={a} />}
      {(goal || a.limitMinutes) && !a.blocked && (
        <Card className="p-4!">
          <p className="flex items-center gap-2 font-black text-blue-950">
            <Ico icon={Clock} className="text-blue-600" /> {t("Bugungi mashg‘ulot")}: {a.todayMinutes} {t("daq")}
            {goal ? ` / ${goal} ${t("daq")}` : ""}
          </p>
          {goal ? (
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-blue-100">
              <motion.div className={`h-full rounded-full ${a.todayMinutes >= goal ? "bg-emerald-500" : "bg-blue-500"}`} initial={{ width: 0 }} animate={{ width: `${Math.min(100, (a.todayMinutes / goal) * 100)}%` }} />
            </div>
          ) : null}
          <p className="mt-1 text-sm text-slate-600">
            {goal && a.todayMinutes >= goal ? t("Bugungi maqsad bajarildi! Barakalla!") : goal ? t("Maqsadgacha yana {n} daqiqa", { n: goal - a.todayMinutes }) : ""}
            {a.limitMinutes ? ` ${t("Bugungi limit: {n} daqiqa.", { n: a.limitMinutes })}` : ""}
          </p>
        </Card>
      )}
      {focus && (
        <Card className="flex flex-wrap items-center justify-between gap-3 p-4! ring-violet-200!">
          <p className="font-black text-violet-900">
            <Ico icon={Sparkles} className="text-violet-500" /> {t("Ota-onang tavsiyasi")}: {t(focus.title)}
          </p>
          <button
            type="button"
            disabled={busy}
            className={btnClass("primary")}
            onClick={async () => {
              setBusy(true);
              try {
                await updateProfile({ subject: focus.id });
                router.push("/tests");
              } finally {
                setBusy(false);
              }
            }}
          >
            <Ico icon={Play} /> {t("Boshlash")}
          </button>
        </Card>
      )}
      {data.goals.map((g) => (
        <Card key={g.id} className={`p-4! ${g.done ? "ring-emerald-300!" : "ring-rose-200!"}`}>
          <p className="font-black text-slate-800">
            <Ico icon={g.done ? Trophy : Gift} className={g.done ? "text-emerald-600" : "text-rose-500"} /> {t("Ota-onang va’dasi")}: {g.reward}
          </p>
          <p className="text-sm text-slate-600">
            {g.done ? t("Bajarding! Endi ota-onangga ayt!") : t("{n} ta test topshir", { n: g.targetTests })}
            {!g.done && g.minAccuracy ? ` (${t("kamida {n}%", { n: g.minAccuracy })})` : ""}
          </p>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-rose-100">
            <motion.div className={`h-full rounded-full ${g.done ? "bg-emerald-500" : "bg-rose-400"}`} initial={{ width: 0 }} animate={{ width: `${(g.progress / g.targetTests) * 100}%` }} />
          </div>
          <p className="mt-1 text-right text-xs font-black text-slate-600">
            {g.progress}/{g.targetTests}
          </p>
        </Card>
      ))}
    </div>
  );
}

function RestBanner({ code, access }: { code: "daily-limit" | "quiet-hours" | "paused"; access: ChildExtras["access"] }) {
  const t = useT();
  return (
    <Card className="flex items-center gap-3 p-4! ring-indigo-200!">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-indigo-100">
        <Ico icon={code === "quiet-hours" ? Moon : Heart} className="!size-7 text-indigo-600" />
      </span>
      <div>
        <p className="font-black text-indigo-950">{code === "quiet-hours" ? t("Hozir dam olish vaqti") : code === "paused" ? t("Ota-onang bugungi mashg‘ulotni to‘xtatdi") : t("Bugun yetarli o‘qiding!")}</p>
        <p className="text-sm text-slate-600">
          {code === "quiet-hours" && access.allowedFrom != null
            ? t("Mashg‘ulotlar soat {a}:00 dan {b}:00 gacha.", { a: access.allowedFrom, b: access.allowedTo ?? 24 })
            : t("Dam ol, o‘yna — ertaga yana davom etamiz!")}
        </p>
      </div>
    </Card>
  );
}

/** Test yoki darslik boshlanmaganda (limit, dam olish soati, yopilgan fan) — to‘liq ekran. */
export function RestScreen({ code, message, backHref = "/dashboard" }: { code: string; message: string; backHref?: string }) {
  const t = useT();
  const icon = code === "quiet-hours" ? Moon : code === "subject-hidden" ? Sparkles : Heart;
  const title = code === "quiet-hours" ? t("Dam olish vaqti") : code === "subject-hidden" ? t("Bu fan hozircha yopiq") : code === "paused" ? t("Bugunga yetarli") : t("Bugun yetarli, dam ol!");
  return (
    <div className="mx-auto max-w-md py-10 text-center">
      <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mx-auto grid size-28 place-items-center rounded-full bg-indigo-100">
        <Ico icon={icon} className="!size-14 text-indigo-600" />
      </motion.span>
      <h1 className="mt-5 text-3xl font-black text-indigo-950">{title}</h1>
      <p className="mt-2 text-lg text-slate-600">{message}</p>
      <Link href={backHref} className={`${btnClass("primary")} mt-6`}>
        <Ico icon={ArrowLeft} /> {t("Bosh sahifaga")}
      </Link>
    </div>
  );
}

export const REST_CODES = new Set(["daily-limit", "quiet-hours", "subject-hidden", "paused"]);

/** Ota-onadan kelgan maqtov xabari: kirganda qahramon "xat" olib keladi. */
export function ParentMessageModal({ data, onSeen }: { data: ChildExtras; onSeen: () => void }) {
  const t = useT();
  const [i, setI] = useState(0);
  const m = data.messages[i];
  const s = m?.sticker ? STICKER_ICONS[m.sticker] : null;
  async function thanks() {
    if (!m) return;
    await api(`/api/me/messages/${m.id}/seen`, { method: "POST" }).catch(() => {});
    if (i + 1 < data.messages.length) setI(i + 1);
    else onSeen();
  }
  return (
    <AnimatePresence>
      {m && (
        <motion.div key={m.id} className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={t("Ota-onangdan xabar")}>
          <motion.div initial={{ scale: 0.7, y: 30 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 320, damping: 20 }} className="w-full max-w-sm rounded-[2rem] bg-white p-6 text-center shadow-2xl">
            {s && (
              <motion.span initial={{ rotate: -20, scale: 0.5 }} animate={{ rotate: 0, scale: 1 }} transition={{ delay: 0.15, type: "spring" }} className={`mx-auto grid size-24 place-items-center rounded-full ${s.bg}`}>
                <s.icon aria-hidden className={`size-12 ${s.color}`} />
              </motion.span>
            )}
            <p className="mt-4 text-sm font-black uppercase tracking-wide text-pink-500">{t("Ota-onangdan xabar")}</p>
            <p className="mt-2 text-2xl font-black text-slate-800">{m.text}</p>
            <button type="button" onClick={thanks} className={`${btnClass("primary")} mt-6 w-full`}>
              <Ico icon={Heart} /> {t("Rahmat!")}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
