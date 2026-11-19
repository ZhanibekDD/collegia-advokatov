import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kaoj.kz";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Коллегия адвокатов области Жетісу",
    template: "%s · KAOJ.KZ",
  },
  description:
    "Официальный портал Коллегии адвокатов области Жетісу: список адвокатов, юридические консультации и контакты коллегии.",
  keywords: [
    "KAOJ.KZ",
    "Коллегия адвокатов области Жетісу",
    "адвокат Талдыкорган",
    "адвокат область Жетісу",
    "Жетісу облыстық адвокаттар алқасы",
  ],
  openGraph: {
    title: "Коллегия адвокатов области Жетісу",
    description: "Актуальный список адвокатов и юридических консультаций области Жетісу.",
    images: [{ url: "/images/jetisu-justice-hero.webp", width: 1672, height: 941, alt: "Коллегия адвокатов области Жетісу" }],
    locale: "ru_KZ",
    alternateLocale: "kk_KZ",
    type: "website",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/images/kaoj-emblem-192.png", shortcut: "/images/kaoj-emblem-192.png", apple: "/images/kaoj-emblem-192.png" },
  other: { "codex-preview": "development" },
};

export const viewport: Viewport = {
  themeColor: "#0b2028",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
