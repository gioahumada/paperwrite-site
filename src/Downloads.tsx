import { ButtonLink } from "./ui";
import { useI18n } from "./i18n";
import { latestDownload, type Release, type System, visitorSystem } from "./release";
import { SystemLogo } from "./SystemLogo";

const SYSTEMS: System[] = ["mac", "windows"];

/** The download for the visitor's system, and the other one as a quiet link under it; both
 * alike when theirs is neither. */
export function Downloads({ release }: { release: Release | null }) {
  const { t } = useI18n();
  const own = visitorSystem();
  const href = (system: System) => release?.downloads[system] ?? latestDownload(system);

  if (!own) {
    return (
      <>
        <p className="download-choose">{t.chooseSystem}</p>
        <div className="download-systems">
          {SYSTEMS.map((system) => (
            <a key={system} className="download-system" href={href(system)}>
              <SystemLogo system={system} />
              <span className="download-system-name">{t.downloadButton[system]}</span>
              <span className="download-requirements">{t.requirements[system]}</span>
            </a>
          ))}
        </div>
      </>
    );
  }

  const other = own === "mac" ? "windows" : "mac";
  return (
    <>
      <ButtonLink variant="primary" href={href(own)}>
        <SystemLogo system={own} />
        {t.downloadButton[own]}
      </ButtonLink>
      <p className="download-requirements">{t.requirements[own]}</p>
      <a className="download-other" href={href(other)} title={t.requirements[other]}>
        <SystemLogo system={other} />
        {t.downloadButton[other]}
      </a>
    </>
  );
}
