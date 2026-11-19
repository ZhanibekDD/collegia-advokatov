"use client";

import { Download, ExternalLink, FileCheck2, FileText, ShieldCheck } from "lucide-react";
import { PortalFooter, PortalHeader } from "../components/portal-shell";
import { usePersistentLocale } from "../lib/use-persistent-locale";

const documents = [
  {
    href: "/documents/charter-2022.pdf",
    title: { ru: "Устав Коллегии адвокатов · 2022", kk: "Адвокаттар алқасының жарғысы · 2022" },
    description: {
      ru: "Зарегистрированный устав коллегии на казахском и русском языках. Утверждён 5 июня 2022 года.",
      kk: "Алқаның қазақ және орыс тілдеріндегі тіркелген жарғысы. 2022 жылғы 5 маусымда бекітілген.",
    },
    meta: { ru: "PDF · 25 страниц · 1,6 МБ", kk: "PDF · 25 бет · 1,6 МБ" },
  },
  {
    href: "/documents/charter-amendments-2024.pdf",
    title: { ru: "Изменения и дополнения · 2024", kk: "Өзгерістер мен толықтырулар · 2024" },
    description: {
      ru: "Зарегистрированные изменения к уставу, утверждённые 8 ноября 2024 года. В документе уточнён юридический адрес коллегии.",
      kk: "2024 жылғы 8 қарашада бекітілген жарғыға тіркелген өзгерістер. Құжатта алқаның заңды мекенжайы нақтыланған.",
    },
    meta: { ru: "PDF · 2 страницы · 55 КБ", kk: "PDF · 2 бет · 55 КБ" },
  },
];

const text = {
  ru: {
    eyebrow: "Официальные документы",
    title: "Устав и документы коллегии",
    lead: "Учредительные документы опубликованы в исходном виде. Их можно открыть в браузере или скачать на устройство.",
    verified: "Файлы переданы Коллегией адвокатов области Жетісу",
    open: "Открыть PDF",
    download: "Скачать",
    noteTitle: "О подлинности документов",
    note: "На сайте размещены цифровые копии. Для официального использования и получения заверенной копии обратитесь в приёмную коллегии.",
  },
  kk: {
    eyebrow: "Ресми құжаттар",
    title: "Алқа жарғысы мен құжаттары",
    lead: "Құрылтай құжаттары бастапқы күйінде жарияланды. Оларды браузерде ашуға немесе құрылғыға жүктеуге болады.",
    verified: "Файлдарды Жетісу облыстық адвокаттар алқасы берген",
    open: "PDF ашу",
    download: "Жүктеу",
    noteTitle: "Құжаттардың түпнұсқалығы туралы",
    note: "Сайтта цифрлық көшірмелер жарияланған. Ресми пайдалану және куәландырылған көшірме алу үшін алқа қабылдауына хабарласыңыз.",
  },
};

export default function DocumentsPage() {
  const [locale, setLocale] = usePersistentLocale();
  const t = text[locale];

  return (
    <main id="main-content" className="resource-page">
      <PortalHeader locale={locale} onLocaleChange={setLocale} />
      <section className="page-hero resource-page-hero documents-page-hero">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="shell page-hero-inner">
          <div className="eyebrow light"><span />{t.eyebrow}</div>
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
          <div className="resource-hero-proof"><FileCheck2 />{t.verified}</div>
        </div>
      </section>

      <section className="section resource-content-section">
        <div className="shell">
          <div className="document-library-grid">
            {documents.map((document, index) => (
              <article className="document-library-card" data-reveal key={document.href} style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}>
                <div className="document-library-top">
                  <span><FileText /></span>
                  <small>{document.meta[locale]}</small>
                </div>
                <h2>{document.title[locale]}</h2>
                <p>{document.description[locale]}</p>
                <div className="document-library-actions">
                  <a className="button button-dark" href={document.href} target="_blank" rel="noopener noreferrer">{t.open}<ExternalLink /></a>
                  <a className="button button-outline-dark" href={document.href} download>{t.download}<Download /></a>
                </div>
              </article>
            ))}
          </div>

          <aside className="resource-note" data-reveal>
            <span><ShieldCheck /></span>
            <div><h2>{t.noteTitle}</h2><p>{t.note}</p></div>
          </aside>
        </div>
      </section>
      <PortalFooter locale={locale} />
    </main>
  );
}
