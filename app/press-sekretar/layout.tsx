import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Пресс-секретарь — Маулен Ержанов",
  description: "Пресс-секретарь Коллегии адвокатов области Жетісу: профессиональный профиль и официальная связь.",
};

export default function PressSecretaryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
