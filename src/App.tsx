import { Download04Icon } from "@hugeicons/core-free-icons";
import { Accordion, ButtonLink, SegmentedControl, ThemeProvider } from "./ui";
import { LANGUAGES, useI18n } from "./i18n";
import { LATEST_DOWNLOAD, RELEASES_URL, useLatestRelease } from "./release";
import { Backdrop } from "./Backdrop";
import { Typewriter } from "./Typewriter";

/** The app's icon, wherever the site is served from (GitHub Pages serves it in a folder). */
const ICON = `${import.meta.env.BASE_URL}icon.png`;

export function App() {
  const { language, t, setLanguage } = useI18n();
  const release = useLatestRelease();
  const date = release?.published.toLocaleDateString(language === "es" ? "es-CL" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <ThemeProvider appearance="system">
      <div className="site">
        <Backdrop />
        <header className="site-header">
          <a className="site-brand" href={import.meta.env.BASE_URL}>
            <img src={ICON} alt="" width={22} height={22} />
            PaperWrite
          </a>
          <SegmentedControl
            label={t.languageLabel}
            options={["ES", "EN"]}
            selected={LANGUAGES.indexOf(language)}
            onSelect={(index) => setLanguage(LANGUAGES[index])}
          />
        </header>

        <main className="site-main">
          <section className="hero">
            <div className="hero-mark">
              <span className="hero-glow" aria-hidden />
              <img className="hero-icon" src={ICON} alt="" width={128} height={128} />
            </div>
            <h1 className="hero-title">PaperWrite</h1>
            <p className="hero-tagline">
              {t.writePrefix} <Typewriter key={language} words={t.writes} />
            </p>
            <p className="hero-intro">{t.intro}</p>
          </section>

          <section className="download" aria-labelledby="download-title">
            <h2 id="download-title" className="download-title">
              {t.download}
            </h2>
            <p className="download-latest">
              {t.latest(release?.version ?? null, date ?? null)}
            </p>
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
          <span>
            {t.footer}
            {release && ` · ${release.version}`}
          </span>
        </footer>
      </div>
    </ThemeProvider>
  );
}
