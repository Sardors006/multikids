import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { I18nProvider } from "@/lib/i18n";
import { APPEARANCE_BOOT_SCRIPT } from "@/lib/appearance";
import { PwaRegister } from "@/components/PwaRegister";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin", "latin-ext", "cyrillic"] });

export const metadata: Metadata = {
  title: "MultiKids — o‘yin orqali o‘rgan",
  description: "1–4-sinf o‘quvchilari uchun interaktiv o‘quv platformasi: testlar, natijalar va 3D qahramon do‘st",
  icons: { apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "MultiKids", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#23914f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${nunito.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPEARANCE_BOOT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <I18nProvider>
          <AuthProvider>{children}</AuthProvider>
        </I18nProvider>
        <PwaRegister />
      </body>
    </html>
  );
}
