"use client";

import { Award, BadgeCheck, FileUp, GraduationCap, ShieldCheck } from "lucide-react";
import { PortalFooter, PortalHeader } from "../components/portal-shell";
import { usePersistentLocale } from "../lib/use-persistent-locale";

const text = {
  ru: {
    eyebrow: "Повышение квалификации",
    title: "Сертификаты адвокатов",
    lead: "Публичный раздел для подтверждения обучения и повышения профессиональной квалификации членов коллегии.",
    status: "Раздел подготовлен к публикации документов",
    emptyTitle: "Официальные сканы пока не переданы",
    emptyText: "После получения сертификатов от коллегии здесь появятся карточки адвокатов, даты обучения и PDF-копии документов. Непроверенные сведения публиковаться не будут.",
    firstTitle: "Что будет опубликовано",
    firstText: "ФИО адвоката, наименование программы, организация обучения, дата и файл сертификата.",
    secondTitle: "Как проверяются материалы",
    secondText: "Перед размещением каждый документ сверяется с официальным файлом, переданным коллегией.",
    thirdTitle: "Удобный поиск",
    thirdText: "После наполнения архива сертификаты можно будет найти по фамилии адвоката и году обучения.",
  },
  kk: {
    eyebrow: "Біліктілікті арттыру",
    title: "Адвокаттардың сертификаттары",
    lead: "Алқа мүшелерінің оқуы мен кәсіби біліктілігін арттыруын растауға арналған ашық бөлім.",
    status: "Бөлім құжаттарды жариялауға дайын",
    emptyTitle: "Ресми скандар әлі берілген жоқ",
    emptyText: "Алқадан сертификаттар алынғаннан кейін мұнда адвокаттардың карточкалары, оқу күндері және құжаттардың PDF-көшірмелері пайда болады. Тексерілмеген мәліметтер жарияланбайды.",
    firstTitle: "Не жарияланады",
    firstText: "Адвокаттың аты-жөні, бағдарлама атауы, оқу ұйымы, күні және сертификат файлы.",
    secondTitle: "Материалдар қалай тексеріледі",
    secondText: "Жариялау алдында әрбір құжат алқа берген ресми файлмен салыстырылады.",
    thirdTitle: "Ыңғайлы іздеу",
    thirdText: "Мұрағат толтырылғаннан кейін сертификаттарды адвокаттың тегі және оқу жылы бойынша табуға болады.",
  },
};

export default function CertificatesPage() {
  const [locale, setLocale] = usePersistentLocale();
  const t = text[locale];
  const features = [
    [FileUp, t.firstTitle, t.firstText],
    [ShieldCheck, t.secondTitle, t.secondText],
    [GraduationCap, t.thirdTitle, t.thirdText],
  ] as const;

  return (
    <main id="main-content" className="resource-page">
      <PortalHeader locale={locale} onLocaleChange={setLocale} />
      <section className="page-hero resource-page-hero certificates-page-hero">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="shell page-hero-inner">
          <div className="eyebrow light"><span />{t.eyebrow}</div>
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
          <div className="resource-hero-proof"><BadgeCheck />{t.status}</div>
        </div>
      </section>

      <section className="section resource-content-section">
        <div className="shell">
          <div className="certificate-empty" data-reveal>
            <span className="certificate-empty-icon"><Award /></span>
            <div><small>KAOJ.KZ / CERTIFICATES</small><h2>{t.emptyTitle}</h2><p>{t.emptyText}</p></div>
          </div>
          <div className="certificate-feature-grid">
            {features.map(([Icon, title, description], index) => (
              <article data-reveal key={title} style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}>
                <span><Icon /></span><h2>{title}</h2><p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PortalFooter locale={locale} />
    </main>
  );
}
