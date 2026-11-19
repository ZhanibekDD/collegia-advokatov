import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Сертификаты адвокатов",
  description: "Сертификаты повышения квалификации адвокатов Коллегии адвокатов области Жетісу.",
};

export default function CertificatesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
