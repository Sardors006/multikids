"use client";

import { useT } from "@/lib/i18n";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Lock, Moon, Sun, TriangleAlert, WifiOff, type LucideIcon } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { api, childStore } from "@/lib/api";
import { readAppearance, saveAppearance } from "@/lib/appearance";
import { useOnline } from "@/lib/online";
import { LanguageSwitcher } from "./LanguageSwitcher";

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants; loading?: boolean };

const variants = {
  primary: "bg-blue-600 text-white shadow-[0_6px_0_var(--color-blue-800)] hover:bg-blue-500 active:translate-y-[4px] active:shadow-[0_2px_0_var(--color-blue-800)]",
  secondary: "bg-white text-blue-700 ring-2 ring-blue-200 shadow-[0_5px_0_var(--color-blue-200)] hover:ring-blue-300 active:translate-y-[3px] active:shadow-[0_2px_0_var(--color-blue-200)]",
  soft: "bg-blue-100 text-blue-900 shadow-[0_4px_0_var(--color-blue-200)] hover:bg-blue-200 active:translate-y-[3px] active:shadow-[0_1px_0_var(--color-blue-200)]",
  ghost: "text-blue-700 hover:bg-blue-50",
};

/** Matn ichidagi ikonka: shrift o‘lchamiga moslashadi. */
export function Ico({ icon: I, className = "" }: { icon: LucideIcon; className?: string }) {
  return <I aria-hidden strokeWidth={2.25} className={`inline-block size-[1.15em] shrink-0 align-[-0.2em] ${className}`} />;
}

export const btnClass =(variant: keyof typeof variants = "primary") =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 text-base font-extrabold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]}`;

export function Button({ variant = "primary", loading, className = "", children, disabled, ...rest }: BtnProps) {
  return (
    <button className={`${btnClass(variant)} ${className}`} disabled={disabled || loading} {...rest}>
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />}
      {children}
    </button>
  );
}

export function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-3xl bg-white p-5 shadow-[0_6px_0_var(--color-blue-100)] ring-2 ring-blue-100 sm:p-6 ${className}`}>{children}</div>;
}

export function Logo({ locked = false, compact = false }: { locked?: boolean; compact?: boolean }) {
  const t = useT();
  const content = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-blue-500 text-white shadow-[0_4px_0_var(--color-blue-700)]">{t("M")}</span>
      <span className={compact ? "max-[400px]:sr-only" : ""}>{t("MultiKids")}</span>
    </>
  );
  // Tugallanmagan testda logotip havola emas — sahifadan chiqib ketish yo‘li yo‘q.
  if (locked) return <div className="flex items-center gap-2 text-xl font-black text-blue-700">{content}</div>;
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-black text-blue-700">
      {content}
    </Link>
  );
}

export function Field({
  label,
  error,
  type = "text",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  const t = useT();
  const [show, setShow] = useState(false);
  const isPwd = type === "password";
  const id = rest.name;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-slate-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isPwd && show ? "text" : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`h-13 w-full rounded-2xl border-2 bg-blue-50/40 px-4 py-3 text-base outline-none transition focus:border-blue-500 focus:bg-white ${error ? "border-red-400" : "border-blue-100"}`}
          {...rest}
        />
        {isPwd && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl px-3 py-1.5 text-sm font-bold text-blue-700 hover:bg-blue-100"
            aria-label={show ? t("Parolni yashirish") : t("Parolni ko‘rsatish")}
          >
            {show ? t("Yashirish") : t("Ko‘rsatish")}
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-1 text-sm font-semibold text-red-600">
          <Ico icon={TriangleAlert} /> {error}
        </p>
      )}
    </div>
  );
}

export function Alert({ children, tone = "error" }: { children: React.ReactNode; tone?: "error" | "info" }) {
  return (
    <div role="alert" className={`rounded-2xl px-4 py-3 text-sm font-semibold ${tone === "error" ? "bg-red-50 text-red-700 ring-1 ring-red-200" : "bg-blue-50 text-blue-800 ring-1 ring-blue-200"}`}>
      {children}
    </div>
  );
}

export function PageLoader() {
  const t = useT();
  return (
    <div className="grid flex-1 place-items-center py-24" role="status">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
      <span className="sr-only">{t("Yuklanmoqda…")}</span>
    </div>
  );
}

const subscribeTheme = (cb: () => void) => {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => o.disconnect();
};

export function ThemeToggle() {
  const t = useT();
  const dark = useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme === "dark", () => false);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={t("Qorong‘i mavzu")}
      onClick={() => saveAppearance({ ...readAppearance(), theme: dark ? "light" : "dark" })}
      className="relative inline-flex h-10 w-19 shrink-0 items-center justify-between rounded-full bg-blue-950/75 px-1 text-lg ring-2 ring-white/70"
    >
      <span aria-hidden className={`absolute left-1 top-1 h-8 w-8 rounded-full bg-[#f7faf8] shadow-md transition-transform duration-300 ${dark ? "translate-x-9" : ""}`} />
      <span aria-hidden className={`relative grid h-8 w-8 place-items-center ${dark ? "text-amber-200" : "text-amber-500"}`}>
        <Sun className="size-5" strokeWidth={2.5} />
      </span>
      <span aria-hidden className={`relative grid h-8 w-8 place-items-center ${dark ? "text-indigo-500" : "text-indigo-200"}`}>
        <Moon className="size-5" strokeWidth={2.5} />
      </span>
    </button>
  );
}

/** `locked` — aralash test yoki imtihon davomida: menyu, havolalar va chiqish tugmasi olib tashlanadi. */
export function AppHeader({ locked = false }: { locked?: boolean }) {
  const t = useT();
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const online = useOnline();
  const [kids, setKids] = useState<{ id: string; name: string }[]>([]);
  const [activeKid, setActiveKid] = useState("");
  useEffect(() => {
    if (!user) return;
    api<{ children: { id: string; name: string }[]; activeId: string }>("/api/children")
      .then((r) => {
        setKids(r.children);
        setActiveKid(r.activeId);
      })
      .catch(() => {});
  }, [user]);
  const switchKid = (id: string) => {
    childStore.set(id);
    // Sahifani to‘liq yangilaymiz: oldingi bola ma’lumoti xotirada qolib, aralashib ketmasin.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = "/dashboard";
  };
  const links = [
    { href: "/dashboard", label: "Bosh sahifa" },
    { href: "/tests", label: "Testlar" },
    { href: "/tasks", label: "Vazifalar" },
    { href: "/progress", label: "Natijalar" },
    { href: "/profile", label: "Profil" },
    { href: "/parent", label: "Ota-onalar" },
  ];
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  return (
    <header className="sticky top-0 z-30 px-2 pt-2 sm:px-4 sm:pt-3">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-blue-100 shadow-[0_10px_28px_-14px_rgb(19_41_29/0.35)] ring-1 ring-blue-200/70">
        {!online && (
          <div role="status" className="bg-amber-100 px-4 py-1.5 text-center text-sm font-bold text-amber-900">
            <Ico icon={WifiOff} /> {t("Internet yo‘q. Test va natijalar uchun aloqa kerak — tiklangach davom etasiz.")}
          </div>
        )}
        <div className="flex items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-4">
          <Logo locked={locked} compact />
          {locked && (
            <span className="ml-auto rounded-full bg-amber-100 px-3 py-1 text-sm font-extrabold text-amber-900">
              <Ico icon={Lock} /> {t("Test tugamaguncha chiqib bo‘lmaydi")}
            </span>
          )}
          <LanguageSwitcher className={locked ? "" : "ml-auto"} />
          {user && !locked && (
            <>
              {kids.length > 1 && (
                <select
                  aria-label={t("Bola profili")}
                  value={activeKid}
                  onChange={(e) => switchKid(e.target.value)}
                  className="max-w-36 rounded-xl border-2 border-blue-200 bg-white px-2 py-1.5 text-sm font-bold text-blue-800"
                >
                  {kids.map((k) => (
                    <option key={k.id} value={k.id}>
                      {k.name}
                    </option>
                  ))}
                </select>
              )}
              <nav className="hidden items-center gap-0.5 lg:flex">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`rounded-full px-3.5 py-2 font-bold transition ${isActive(l.href) ? "bg-blue-200/80 text-blue-950" : "text-slate-700 hover:bg-blue-50/80 hover:text-blue-900"}`}
                  >
                    {t(l.label)}
                  </Link>
                ))}
              </nav>
            </>
          )}
          <div className={user && !locked ? "hidden lg:block" : locked ? "hidden sm:block" : ""}>
            <ThemeToggle />
          </div>
          {user && !locked && (
            <>
              <button
                onClick={() => {
                  logout();
                  router.push("/login");
                }}
                className="hidden rounded-full px-3 py-2 font-bold text-slate-700 hover:bg-red-50 hover:text-red-600 lg:block"
              >
                {t("Chiqish")}
              </button>
              <button className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 font-bold text-blue-800 ring-1 ring-blue-200 lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={t("Menyu")}>
                ☰
              </button>
            </>
          )}
        </div>
      </div>
      {user && !locked && open && (
        <nav className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl bg-white p-2 shadow-lg ring-1 ring-blue-100 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`rounded-2xl px-3 py-3 font-bold ${isActive(l.href) ? "bg-blue-100 text-blue-950" : "text-slate-700 hover:bg-blue-50"}`}
            >
              {t(l.label)}
            </Link>
          ))}
          <div className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2 font-bold text-slate-700">
            {t("Qorong‘i mavzu")}
            <ThemeToggle />
          </div>
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="rounded-2xl px-3 py-3 text-left font-bold text-red-600 hover:bg-red-50"
          >
            {t("Chiqish")}
          </button>
        </nav>
      )}
    </header>
  );
}
