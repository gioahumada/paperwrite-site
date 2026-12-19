import type { CSSProperties } from "react";
import { Download04Icon } from "@hugeicons/core-free-icons";
import { Accordion, ButtonLink, SegmentedControl, ThemeProvider } from "./ui";
import { LANGUAGES, useI18n } from "./i18n";
import { LATEST_DOWNLOAD, RELEASES_URL, useLatestRelease } from "./release";
import { Backdrop } from "./Backdrop";
import { Typewriter } from "./Typewriter";

/** The brand's mark and drawn name, wherever the site is served from (GitHub Pages serves it in a folder). */
const LOGO = `url(${import.meta.env.BASE_URL}logo.svg)`;
const WORDMARK = `url(${import.meta.env.BASE_URL}wordmark.svg)`;

export function App() {
  const { language, t, setLanguage } = useI18n();
  const release = useLatestRelease();

  return (
    <ThemeProvider appearance="system">
      <div className="site">
        <Backdrop />
        <header className="site-header">
          <SegmentedControl
            label={t.languageLabel}
            options={["ES", "EN"]}
            selected={LANGUAGES.indexOf(language)}
            onSelect={(index) => setLanguage(LANGUAGES[index])}
          />
        </header>

        <main className="site-main">
          <section className="hero">
            <h1 className="hero-lockup">
              <span className="hero-glow" aria-hidden />
              <span className="hero-logo" aria-hidden style={{ "--shape": LOGO } as CSSProperties} />
              <span
                className="hero-wordmark"
                role="img"
                aria-label="PaperWrite"
                style={{ "--shape": WORDMARK } as CSSProperties}
              />
            </h1>
            <p className="hero-tagline">
              {t.writePrefix} <Typewriter key={language} words={t.writes} />
            </p>
            <p className="hero-intro">{t.intro}</p>
          </section>

          <section className="download" aria-labelledby="download-title">
            <h2 id="download-title" className="download-title">
              {t.download}
            </h2>
            <p className="download-latest">{t.latest(release?.version ?? null)}</p>
            <ButtonLink variant="primary" icon={Download04Icon} href={release?.download ?? LATEST_DOWNLOAD}>
              {t.downloadButton}
            </ButtonLink>
            <p className="download-requirements">{t.requirements}</p>
            <a className="download-releases" href={RELEASES_URL} target="_blank" rel="noreferrer">
              {t.releases}
            </a>
          </section>

          <section className="faq" aria-labelledby="faq-title">
            <h2 id="faq-title" className="faq-title">
              {t.faqTitle}
            </h2>
            <Accordion key={language} items={t.faq} />
          </section>
        </main>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} PaperWrite</span>
          <a href="https://github.com/gioahumada/paperwrite-site" target="_blank" rel="noreferrer">
            {t.footerSource}
          </a>
          <a href={RELEASES_URL} target="_blank" rel="noreferrer">
            {t.footerReleases}
          </a>
        </footer>
      </div>
    </ThemeProvider>
  );
}
