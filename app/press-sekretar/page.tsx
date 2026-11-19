"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Building2, CalendarCheck2, ExternalLink, MapPin, Megaphone, Phone, Scale, ShieldCheck } from "lucide-react";
import { PortalFooter, PortalHeader } from "../components/portal-shell";
import { usePersistentLocale } from "../lib/use-persistent-locale";

const text = {
  ru: {
    eyebrow: "Пресс-служба коллегии",
    title: "Ержанов Маулен Ержанович",
    role: "Пресс-секретарь Коллегии адвокатов области Жетісу",
    lead: "Официальная коммуникация коллегии, взаимодействие со средствами массовой информации и разъяснение общественно значимой правовой информации.",
    verified: "Действующий адвокат · сведения сверены с ZakonExpert",
    aboutTitle: "Профессиональный профиль",
    about: "Маулен Ержанович ведёт адвокатскую практику в Талдыкоргане и представляет интересы доверителей по Казахстану. В качестве пресс-секретаря он отвечает за информационное сопровождение деятельности коллегии, взаимодействие с журналистами и подготовку официальных комментариев в пределах своей компетенции.",
    practiceTitle: "Направления практики",
    practice: ["Уголовные дела", "Гражданские и семейные споры", "Административные дела", "Представительство в суде", "Апелляция и кассация"],
    registry: "Номер в реестре",
    registered: "Регистрация",
    status: "Статус",
    statusValue: "Действующий адвокат",
    office: "Офис",
    contactTitle: "Связаться с пресс-секретарём",
    contactText: "Для запросов СМИ, официальных комментариев и вопросов, относящихся к публичной деятельности коллегии.",
    call: "Позвонить",
    source: "Открыть профиль ZakonExpert",
    news: "Новости коллегии",
    sourceNote: "Профессиональные сведения и контакты приведены по публичному профилю ZakonExpert. Должность пресс-секретаря указана коллегией.",
  },
  kk: {
    eyebrow: "Алқаның баспасөз қызметі",
    title: "Ержанов Мәулен Ержанұлы",
    role: "Жетісу облыстық адвокаттар алқасының баспасөз хатшысы",
    lead: "Алқаның ресми коммуникациясы, бұқаралық ақпарат құралдарымен өзара іс-қимыл және қоғам үшін маңызды құқықтық ақпаратты түсіндіру.",
    verified: "Қолданыстағы адвокат · мәліметтер ZakonExpert-пен салыстырылды",
    aboutTitle: "Кәсіби бейін",
    about: "Мәулен Ержанұлы Талдықорған қаласында адвокаттық практика жүргізеді және Қазақстан бойынша сенім білдірушілердің мүдделерін қорғайды. Баспасөз хатшысы ретінде ол алқа қызметін ақпараттық сүйемелдеуге, журналистермен өзара іс-қимылға және өз құзыреті шегінде ресми түсініктемелер дайындауға жауап береді.",
    practiceTitle: "Практика бағыттары",
    practice: ["Қылмыстық істер", "Азаматтық және отбасылық даулар", "Әкімшілік істер", "Сотта өкілдік ету", "Апелляция және кассация"],
    registry: "Тізілім нөмірі",
    registered: "Тіркелген күні",
    status: "Мәртебесі",
    statusValue: "Қолданыстағы адвокат",
    office: "Кеңсе",
    contactTitle: "Баспасөз хатшысымен байланысу",
    contactText: "БАҚ сұраулары, ресми түсініктемелер және алқаның жария қызметіне қатысты мәселелер бойынша.",
    call: "Қоңырау шалу",
    source: "ZakonExpert бейінін ашу",
    news: "Алқа жаңалықтары",
    sourceNote: "Кәсіби мәліметтер мен байланыстар ZakonExpert ашық бейіні бойынша берілген. Баспасөз хатшысы лауазымын алқа көрсеткен.",
  },
};

export default function PressSecretaryPage() {
  const [locale, setLocale] = usePersistentLocale();
  const t = text[locale];

  return (
    <main id="main-content" className="resource-page press-page">
      <PortalHeader locale={locale} onLocaleChange={setLocale} />
      <section className="page-hero press-page-hero">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="shell press-hero-grid">
          <div className="press-hero-copy" data-reveal>
            <div className="eyebrow light"><span />{t.eyebrow}</div>
            <h1>{t.title}</h1>
            <strong className="press-role"><Megaphone />{t.role}</strong>
            <p>{t.lead}</p>
            <div className="resource-hero-proof"><BadgeCheck />{t.verified}</div>
          </div>
          <figure className="press-portrait" data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
            {/* This verified portrait is already a compressed WebP and does not need Vinext's runtime image route. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/press-secretary-maulen.webp" alt={t.title} width="900" height="1197" />
            <figcaption><span>KAOJ.KZ</span><strong>{locale === "ru" ? "Пресс-служба" : "Баспасөз қызметі"}</strong></figcaption>
          </figure>
        </div>
      </section>

      <section className="section press-profile-section">
        <div className="shell press-profile-grid">
          <article className="press-about" data-reveal>
            <div className="eyebrow"><span />{locale === "ru" ? "О пресс-секретаре" : "Баспасөз хатшысы туралы"}</div>
            <h2>{t.aboutTitle}</h2>
            <p>{t.about}</p>
            <h3>{t.practiceTitle}</h3>
            <ul>{t.practice.map((item) => <li key={item}><Scale />{item}</li>)}</ul>
          </article>
          <aside className="press-facts" data-reveal style={{ "--reveal-delay": "90ms" } as React.CSSProperties}>
            <div><span><ShieldCheck /></span><small>{t.registry}</small><strong>№ 24018569</strong></div>
            <div><span><CalendarCheck2 /></span><small>{t.registered}</small><strong>16.05.2024</strong></div>
            <div><span><BriefcaseBusiness /></span><small>{t.status}</small><strong>{t.statusValue}</strong></div>
            <div><span><Building2 /></span><small>{t.office}</small><strong>{locale === "ru" ? "г. Талдыкорган, ул. Конаева, 20" : "Талдықорған қ., Қонаев көш., 20"}</strong></div>
          </aside>
        </div>
      </section>

      <section className="press-contact-band">
        <div className="shell press-contact-grid">
          <div><div className="eyebrow light"><span />{locale === "ru" ? "Официальная связь" : "Ресми байланыс"}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div>
          <div className="press-contact-actions">
            <a className="button press-primary-button" href="tel:+77777457577"><Phone />{t.call}: +7 (777) 745-75-77</a>
            <a className="button press-secondary-button" href="https://zakonexpert.kz/advocate" target="_blank" rel="noopener noreferrer">{t.source}<ExternalLink /></a>
            <Link className="button press-secondary-button" href="/novosti">{t.news}<ArrowRight /></Link>
          </div>
        </div>
        <div className="shell press-source-note"><MapPin />{t.sourceNote}</div>
      </section>
      <PortalFooter locale={locale} />
    </main>
  );
}
