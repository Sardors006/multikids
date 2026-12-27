"use client";

import { useT } from "@/lib/i18n";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Lock, LogOut, MousePointerClick, PartyPopper } from "lucide-react";
import { Alert, Button, Ico, Logo, PageLoader, ThemeToggle } from "@/components/ui";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MascotAvatar } from "@/components/MascotAvatar";
import { MascotView } from "@/components/MascotView";
import { CHARACTER_BY_ID, GRADES, charactersFor, type Grade, type MascotId, type Subject } from "@/lib/data";
import { afterAuthPath, useAuth, useRequireUser } from "@/lib/auth";
import { api, type Gender, type HeroInfo } from "@/lib/api";
import { KidFace } from "@/components/KidFace";
import { useCurriculum } from "@/lib/curriculum";
import { useMissingGlbHeroes } from "@/lib/glbHeroes";

type Step = "gender" | "character" | "welcome" | "grade" | "subject";

export default function Onboarding() {
  const t = useT();
  const user = useRequireUser({ onboarded: false });
  const missingGlb = useMissingGlbHeroes();
  const { updateProfile, logout } = useAuth();
  const router = useRouter();
  const curriculum = useCurriculum();
  const [step, setStep] = useState<Step | null>(null);
  const [gender, setGender] = useState<Gender | null>(null);
  const [mascot, setMascot] = useState<MascotId | null>(null);
  const [heroes, setHeroes] = useState<Map<string, HeroInfo>>(new Map());
  const [grade, setGrade] = useState<Grade | null>(null);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ heroes: HeroInfo[] }>("/api/heroes")
      .then((r) => setHeroes(new Map(r.heroes.map((h) => [h.id, h]))))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!user || step) return;
    const p = user.profile;
    // Profil yuklangandan keyin bir martalik boshlang'ich qiymatlar.
    /* eslint-disable react-hooks/set-state-in-effect */
    setGender(p.gender);
    setMascot(p.mascot);
    setGrade(p.grade);
    setSubject(p.subject);
    const wanted = new URLSearchParams(window.location.search).get("step") as Step | null;
    const first: Step = !p.gender ? "gender" : !p.mascot ? "character" : !p.grade ? "grade" : "subject";
    setStep(wanted && ["gender", "character", "grade", "subject"].includes(wanted) && p.gender ? wanted : first);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [user, step]);

  if (!user || !step) return <PageLoader />;

  async function save(patch: Parameters<typeof updateProfile>[0], next: Step | "done") {
    setBusy(true);
    setError("");
    try {
      const fresh = await updateProfile(patch);
      if (next === "done") router.push(afterAuthPath(fresh));
      else setStep(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : t("Saqlab bo‘lmadi"));
    } finally {
      setBusy(false);
    }
  }

  const labels = ["Men", "Qahramon", "Sinf", "Fan"];
  const stepIndex = { gender: 0, character: 1, welcome: 1, grade: 2, subject: 3 }[step];
  const p = user.profile;
  const afterGender: Step | "done" = !p.mascot ? "character" : !p.grade ? "grade" : !p.subject ? "subject" : "done";
  const gradeIds = curriculum.grades();
  // Ota-ona yopgan fanlar tanlovda ko‘rinmaydi
  const subjectList = curriculum.subjects(grade).filter((x) => !(user?.child?.hiddenSubjects ?? []).includes(x.id));

  return (
    <>
      {/* Ro‘yxatdan to‘liq o‘tilmaguncha yon panel (menyu) ko‘rsatilmaydi — faqat logotip, til, mavzu va chiqish. */}
      <header className="sticky top-0 z-30 border-b border-blue-100 bg-white/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Logo locked compact />
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/login");
              }}
              aria-label={t("Chiqish")}
              title={t("Chiqish")}
              className="grid size-10 place-items-center rounded-xl text-slate-500 ring-1 ring-blue-100 transition hover:bg-blue-50 hover:text-blue-700"
            >
              <LogOut aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <ol className="mb-6 flex items-center justify-center gap-2" aria-label={t("Qadamlar")}>
          {labels.map((l, i) => (
            <li key={l} className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-extrabold ${i <= stepIndex ? "bg-blue-600 text-white" : "bg-white text-slate-400 ring-1 ring-blue-100"}`} aria-current={i === stepIndex ? "step" : undefined}>
              {i + 1}. {t(l)}
            </li>
          ))}
        </ol>
        {error && (
          <div className="mx-auto mb-4 max-w-xl">
            <Alert>{error}</Alert>
          </div>
        )}
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
            {step === "gender" && (
              <section className="mx-auto max-w-3xl">
                <h1 className="mb-6 text-center text-3xl font-black text-blue-950">{t("Sen o‘g‘il bolamisan yoki qiz bola?")}</h1>
                <div className="grid grid-cols-2 gap-4 sm:gap-6" role="radiogroup" aria-label={t("Jins")}>
                  {([["boy", "O‘g‘il bola"], ["girl", "Qiz bola"]] as const).map(([g, title]) => (
                    <motion.button
                      key={g}
                      type="button"
                      role="radio"
                      aria-checked={gender === g}
                      onClick={() => setGender(g)}
                      whileHover={{ y: -6 }}
                      whileTap={{ scale: 0.97 }}
                      className={`relative flex flex-col items-center gap-3 rounded-3xl bg-white p-5 ring-2 transition sm:p-8 ${gender === g ? "ring-blue-500 shadow-[0_8px_0_var(--color-blue-200)]" : "ring-blue-100 hover:ring-blue-300"}`}
                    >
                      {gender === g && <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-blue-600 text-white"><Check aria-hidden className="size-4" strokeWidth={3} /></span>}
                      <KidFace gender={g} size={140} />
                      <span className="text-2xl font-black text-blue-950">{t(title)}</span>
                    </motion.button>
                  ))}
                </div>
                <div className="mt-8 flex justify-center">
                  <Button disabled={!gender} loading={busy} onClick={() => gender && save({ gender }, afterGender)}>
                    {t("Davom etish →")}
                  </Button>
                </div>
              </section>
            )}
            {step === "character" && (
              <section>
                <h1 className="text-center text-3xl font-black text-blue-950">{t("Keling, do‘stingizni tanlaymiz!")}</h1>
                <p className="mb-6 text-center text-slate-500">{t("U senga darslarda hamroh bo‘ladi")}</p>
                <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4" role="radiogroup" aria-label={t("Qahramonlar")}>
                    {charactersFor(gender ?? user.profile.gender).filter((c) => !missingGlb.has(c.id)).map((c, i) => (
                      <motion.button
                        key={c.id}
                        role="radio"
                        aria-checked={mascot === c.id}
                        onClick={() => setMascot(c.id)}
                        disabled={heroes.size > 0 && !heroes.get(c.id)?.unlocked}
                        title={heroes.get(c.id)?.requirement ?? undefined}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0, transition: { delay: i * 0.03 } }}
                        whileHover={{ y: -6 }}
                        className={`relative flex flex-col items-center rounded-3xl bg-white p-3 text-center ring-2 transition disabled:cursor-not-allowed disabled:opacity-50 ${mascot === c.id ? "ring-blue-500 shadow-[0_8px_0_var(--color-blue-200)]" : "ring-blue-100 hover:ring-blue-300"}`}
                      >
                        {mascot === c.id && <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-blue-600 text-xs text-white"><Check aria-hidden className="size-4" strokeWidth={3} /></span>}
                        <MascotAvatar character={c} size={84} />
                        <span className="mt-1 font-extrabold text-blue-950">{t(c.name)}</span>
                        <span className="text-xs text-slate-500">{t(c.tagline)}</span>
                        {heroes.size > 0 && !heroes.get(c.id)?.unlocked && <span className="mt-1 text-xs font-bold text-amber-700"><Ico icon={Lock} /> {t(heroes.get(c.id)?.requirement ?? "")}</span>}
                      </motion.button>
                    ))}
                  </div>
                  <div className="flex flex-col rounded-3xl bg-linear-to-b from-blue-100 to-white p-3 ring-1 ring-blue-100">
                    {mascot ? (
                      <>
                        <MascotView id={mascot} mood="idle" equipped={[]} reaction={{ kind: "none", nonce: 0 }} className="h-72 lg:h-80" />
                        <p className="py-2 text-center text-lg font-black text-blue-900">{t(CHARACTER_BY_ID[mascot].name)}</p>
                        <Button loading={busy} onClick={() => save({ mascot }, "welcome")}>
                          {t("Shu qahramonni tanlayman")}
                        </Button>
                      </>
                    ) : (
                      <div className="grid h-72 place-items-center p-6 text-center font-bold text-slate-500 lg:h-96">
                        <span>
                          <MousePointerClick aria-hidden className="mx-auto mb-2 size-9 text-blue-500" />
                          {t("Qahramonni bosing — u shu yerda 3D ko‘rinishda paydo bo‘ladi")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}
            {step === "welcome" && mascot && (
              <section className="mx-auto max-w-lg text-center">
                <MascotView id={mascot} mood="celebrating" equipped={[]} reaction={{ kind: "celebrate", nonce: 1 }} className="h-80" />
                <h1 className="text-3xl font-black text-blue-950">
                  {t("Salom, {name}!", { name: user.name })} <Ico icon={PartyPopper} className="text-amber-500" />
                </h1>
                <p className="mb-6 mt-2 text-lg text-slate-600">{t("Men {name}man. Birga o‘rganamiz!", { name: t(CHARACTER_BY_ID[mascot].name) })}</p>
                <Button onClick={() => setStep(user.profile.grade ? "subject" : "grade")}>{t("Davom etish →")}</Button>
              </section>
            )}
            {step === "grade" && (
              <section>
                <h1 className="mb-6 text-center text-3xl font-black text-blue-950">{t("Qaysi sinfda o‘qiysiz?")}</h1>
                <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4" role="radiogroup">
                  {GRADES.filter((g) => gradeIds.includes(g.id)).map((g) => (
                    <motion.button
                      key={g.id}
                      role="radio"
                      aria-checked={grade === g.id}
                      whileHover={{ y: -6, rotate: -1 }}
                      onClick={() => setGrade(g.id)}
                      className={`flex flex-col items-center gap-2 rounded-3xl bg-white p-6 ring-2 transition ${grade === g.id ? "ring-blue-500 shadow-[0_8px_0_var(--color-blue-200)]" : "ring-blue-100 hover:ring-blue-300"}`}
                    >
                      <g.icon aria-hidden strokeWidth={2} className="size-12 text-blue-600" />
                      <span className="text-2xl font-black text-blue-700">{t(g.title)}</span>
                      <span className="text-center text-sm text-slate-500">{t(g.note)}</span>
                    </motion.button>
                  ))}
                </div>
                <div className="mt-8 flex justify-center gap-3">
                  <Button variant="secondary" onClick={() => setStep("character")}>
                    {t("← Orqaga")}
                  </Button>
                  <Button disabled={!grade} loading={busy} onClick={() => grade && save({ grade }, "subject")}>
                    {t("Tasdiqlash")}
                  </Button>
                </div>
              </section>
            )}
            {step === "subject" && (
              <section>
                <h1 className="mb-6 text-center text-3xl font-black text-blue-950">{t("Qaysi fanni o‘rganmoqchisiz?")}</h1>
                {curriculum.loading && <PageLoader />}
                <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3" role="radiogroup">
                  {subjectList.map(({ id, ready, meta }) => (
                    <motion.button
                      key={id}
                      role="radio"
                      aria-checked={subject === id}
                      aria-disabled={!ready}
                      disabled={!ready}
                      whileHover={{ y: ready ? -5 : 0 }}
                      onClick={() => setSubject(id)}
                      className={`flex items-center gap-4 rounded-3xl bg-white p-5 text-left ring-2 transition disabled:cursor-not-allowed disabled:opacity-55 ${subject === id ? "ring-blue-500 shadow-[0_8px_0_var(--color-blue-200)]" : "ring-blue-100 hover:ring-blue-300"}`}
                    >
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl" style={{ background: meta.tint, color: meta.ink }}>
                        <meta.icon aria-hidden strokeWidth={2.25} className="size-7" />
                      </span>
                      <span>
                        <span className="block text-lg font-black text-blue-950">{t(meta.title)}</span>
                        <span className="text-sm text-slate-500">{ready ? t(meta.description) : t("Tez orada")}</span>
                      </span>
                    </motion.button>
                  ))}
                </div>
                <div className="mt-8 flex justify-center gap-3">
                  <Button variant="secondary" onClick={() => setStep("grade")}>
                    {t("← Sinf")}
                  </Button>
                  <Button disabled={!subject || !subjectList.find((s) => s.id === subject)?.ready} loading={busy} onClick={() => subject && save({ subject }, "done")}>
                    {t("Darsni boshlash")}
                  </Button>
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </>
  );
}
