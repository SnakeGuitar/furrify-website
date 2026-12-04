import type { Locale } from "../i18n";
import { translations } from "../i18n";

const languageOptions: { locale: Locale; short: string; name: string }[] = [
  { locale: "en", short: "EN", name: "English" },
  { locale: "es", short: "ES", name: "Español" },
  { locale: "pt", short: "PT", name: "Português" },
  { locale: "ja", short: "JA", name: "日本語" },
];

function localeHref(locale: Locale) {
  return locale === "en" ? "/" : `/${locale}`;
}

function BrandMark() {
  return (
    <svg aria-hidden="true" className="brand-mark" viewBox="0 0 32 32" fill="none">
      <path d="M7.5 6.5h17v5.25h-11.5v3.5h9v5h-9v7.25H7.5v-21Z" fill="currentColor" />
      <path d="M22.5 6.5h3v3h-3z" fill="#b9ff66" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h12M11.5 5.5 16 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function LanguageIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.25" />
      <path d="M2.9 10h14.2M10 2.75c2 2 3 4.42 3 7.25s-1 5.25-3 7.25C8 15.25 7 12.83 7 10s1-5.25 3-7.25Z" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  const current = languageOptions.find((option) => option.locale === locale)!;

  return (
    <details className="language-menu">
      <summary aria-label={label}>
        <LanguageIcon />
        <span>{current.short}</span>
      </summary>
      <div className="language-options">
        {languageOptions.map((option) => (
          <a
            href={localeHref(option.locale)}
            hrefLang={option.locale}
            lang={option.locale}
            aria-current={option.locale === locale ? "page" : undefined}
            key={option.locale}
          >
            <span>{option.name}</span>
            <span>{option.short}</span>
          </a>
        ))}
      </div>
    </details>
  );
}

export function LandingPage({ locale }: { locale: Locale }) {
  const t = translations[locale];

  return (
    <>
      <a className="skip-link" href="#content">{t.a11y.skipToContent}</a>
      <nav className="nav shell" aria-label={t.a11y.navigation}>
        <a className="brand" href="#top" aria-label={t.a11y.home}>
          <BrandMark />
          <span>Furrify</span>
        </a>

        <div className="nav-links">
          <a href="#creators">{t.nav.creators}</a>
          <a href="#clients">{t.nav.clients}</a>
          <a href="#research">{t.nav.research}</a>
          <a href="#value">{t.nav.value}</a>
        </div>

        <div className="nav-actions">
          <LanguageMenu locale={locale} label={t.languageLabel} />
          <span className="nav-status">{t.nav.status}</span>
        </div>
      </nav>

      <main id="content" tabIndex={-1}>
        <section className="hero shell" id="top">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> {t.hero.eyebrow}
            </p>
            <h1>
              {t.hero.beforeHighlight}<span>{t.hero.highlight}</span>{t.hero.afterHighlight}
            </h1>
            <p className="hero-description">{t.hero.description}</p>
            <div className="hero-actions">
              <a className="primary-cta" href="#community">{t.hero.cta}</a>
              <a href="#about" className="text-link">
                {t.hero.whyLink} <ArrowIcon />
              </a>
            </div>
          </div>

          <div className="workflow-card" role="group" aria-labelledby="workflow-label">
            <div className="card-topline">
              <span id="workflow-label">{t.workflow.label}</span>
            </div>
            <div className="orbit" aria-hidden="true">
              <div className="orbit-core"><BrandMark /></div>
              <span className="orbit-dot dot-one" />
              <span className="orbit-dot dot-two" />
              <span className="orbit-dot dot-three" />
            </div>
            <ol className="workflow-steps">
              {t.workflow.steps.map((step, index) => (
                <li key={step}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span> {step}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="markets shell" aria-labelledby="markets-heading">
          <h2 className="section-label" id="markets-heading">{t.markets.label}</h2>
          <div className="interview-grid market-grid">
            {t.markets.categories.map((category) => (
              <article className="interview-card market-card" key={category.title}>
                <h3>{category.title}</h3>
                <p>{category.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="audiences shell" aria-label={`${t.creators.label} / ${t.clients.label}`}>
          <article className="audience-card" id="creators">
            <div className="section-label"><span>01</span><p>{t.creators.label}</p></div>
            <h2>{t.creators.heading}</h2>
            <ul>
              {t.creators.benefits.map((benefit) => (
                <li key={benefit}><span aria-hidden="true">+</span> {benefit}</li>
              ))}
            </ul>
          </article>

          <article className="audience-card accent-card" id="clients">
            <div className="section-label"><span>02</span><p>{t.clients.label}</p></div>
            <h2>{t.clients.heading}</h2>
            <ul>
              {t.clients.benefits.map((benefit) => (
                <li key={benefit}><span aria-hidden="true">+</span> {benefit}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="why shell" id="about">
          <div className="section-label"><span>03</span><p>{t.why.label}</p></div>
          <div className="why-copy">
            <p>{t.why.problem}</p>
            <p className="muted">{t.why.proposal}</p>
          </div>
        </section>

        <section className="research shell" id="research">
          <div className="research-heading">
            <div>
              <div className="section-label"><p>{t.research.label}</p></div>
              <h2>{t.research.heading}</h2>
            </div>
            <p>{t.research.description}</p>
          </div>

          <div className="interview-grid">
            {t.research.findings.map((finding) => (
              <article className="interview-card" key={finding.title}>
                <h3 className="interview-context">{finding.title}</h3>
                <p className="interview-insight">{finding.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="empathy shell" id="empathy">
          <div className="empathy-intro">
            <div className="section-label"><p>{t.empathy.label}</p></div>
            <h2>{t.empathy.heading}</h2>
            <p>{t.empathy.description}</p>
          </div>

          <div className="persona-grid">
            {t.empathy.personas.map((persona, personaIndex) => (
              <article className={`persona-card persona-${personaIndex + 1}`} key={persona.name}>
                <header>
                  <div>
                    <h3>{persona.name}</h3>
                    <p>{persona.summary}</p>
                  </div>
                </header>
                <div className="empathy-map">
                  {persona.items.map((item) => (
                    <div className="empathy-cell" key={item.label}>
                      <h4>{item.label}</h4>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="value-section shell" id="value">
          <div className="value-heading">
            <div className="section-label"><span>06</span><p>{t.value.label}</p></div>
            <h2>{t.value.heading}</h2>
            <p>{t.value.description}</p>
          </div>

          <div className="value-pillars">
            {t.value.pillars.map((pillar) => (
              <article key={pillar.number}>
                <span>{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>

          <div className="value-promise">
            <p>{t.value.promiseLabel}</p>
            <h3>{t.value.promise}</h3>
          </div>
        </section>

        <section className="ai-section business-section shell" id="business" aria-labelledby="business-heading">
          <div className="ai-heading">
            <div className="section-label"><p>{t.business.label}</p></div>
            <h2 id="business-heading">{t.business.heading}</h2>
            <p>{t.business.description}</p>
            <p className="business-status">{t.business.status}</p>
          </div>
          <ul className="ai-list business-list">
            {t.business.terms.map((term) => (
              <li key={term}>
                <span aria-hidden="true">+</span>
                <p>{term}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="ai-section shell">
          <div className="ai-heading">
            <div className="section-label"><span>07</span><p>{t.ai.label}</p></div>
            <h2>{t.ai.headingFirst}<br />{t.ai.headingSecond}</h2>
            <p>{t.ai.description}</p>
          </div>

          <ul className="ai-list">
            {t.ai.features.map((feature, index) => (
              <li key={feature}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <p>{feature}</p>
                <span className="planned">{t.ai.planned}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="closing shell" id="community" aria-labelledby="community-heading">
          <div className="closing-glow" aria-hidden="true" />
          <p className="eyebrow">{t.closing.eyebrow}</p>
          <h2 id="community-heading">{t.closing.heading}</h2>
          <p>{t.closing.description}</p>
          <p>{t.closing.launch}</p>
          <p className="community-status">{t.closing.status}</p>
        </section>
      </main>

      <footer className="footer shell">
        <a className="brand" href="#top" aria-label={t.a11y.backToTop}>
          <BrandMark />
          <span>Furrify</span>
        </a>
        <p>Furrify © 2026</p>
        <p>{t.footerStatus}</p>
      </footer>
    </>
  );
}
