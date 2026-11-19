import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Документы коллегии",
  description: "Устав и зарегистрированные изменения Коллегии адвокатов области Жетісу.",
};

export default function DocumentsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
