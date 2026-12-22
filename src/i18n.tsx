import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { System } from "./release";

/** The public repositories the app's store reads its packages from. */
export const TEMPLATES_URL = "https://github.com/gioahumada/paperwrite-templates";
export const EXTENSIONS_URL = "https://github.com/gioahumada/paperwrite-extensions";

function Link({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

/** The site's languages: Spanish and English. */
export type Language = "es" | "en";
export const LANGUAGES: Language[] = ["es", "en"];

export interface Question {
  question: string;
  answer: ReactNode;
}

/** Every text the site shows, in one language. */
export interface Messages {
  title: string;
  description: string;
  languageLabel: string;
  tagline: string;
  /** The words the title's last line cycles through. */
  writes: string[];
  writePrefix: string;
  intro: string;
  download: string;
  latest: (version: string | null) => string;
  downloadButton: Record<System, string>;
  requirements: Record<System, string>;
  /** Over both downloads, when the visitor's system has none or isn't known. */
  chooseSystem: string;
  releases: string;
  faqTitle: string;
  faq: Question[];
  footerSource: string;
  footerReleases: string;
}

const es: Messages = {
  title: "PaperWrite: escribe artículos científicos",
  description:
    "PaperWrite es un espacio para escribir artículos científicos en Mac y Windows: secciones, citas, gráficos y exportación con la plantilla de cada revista.",
  languageLabel: "Idioma",
  tagline: "Un espacio para escribir artículos científicos.",
  writePrefix: "Escribe tu",
  writes: ["artículo", "tesis", "informe", "paper"],
  intro:
    "Escribe por secciones, cita tus fuentes, agrega gráficos y ecuaciones, y exporta con la plantilla de cada revista. Tus archivos siguen siendo Markdown que cualquier editor puede abrir.",
  download: "Descargar",
  latest: (version) => ["Última versión", version].filter(Boolean).join(" "),
  downloadButton: { mac: "Descargar para macOS", windows: "Descargar para Windows" },
  requirements: { mac: "macOS 13 o posterior, Apple silicon", windows: "Windows 11 de 64 bits" },
  chooseSystem: "PaperWrite es una app de escritorio. Elige el sistema de tu computador:",
  releases: "Revisar el repositorio de releases en GitHub",
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿Qué necesito para usarla?",
      answer:
        "Un Mac con Apple silicon (M1 o posterior) y macOS 13 o posterior, o un PC con Windows 11 de 64 bits. Las funciones con Apple Intelligence necesitan macOS 26 y un Mac compatible.",
    },
    {
      question: "macOS dice que no puede comprobar la app. ¿Qué hago?",
      answer:
        "PaperWrite todavía no está notarizada por Apple. La primera vez, haz clic derecho sobre la app y elige Abrir, o ve a Ajustes del Sistema → Privacidad y seguridad → Abrir igualmente. Solo hay que hacerlo una vez.",
    },
    {
      question: "Windows dice que protegió el equipo. ¿Qué hago?",
      answer:
        "El instalador todavía no lleva una firma que Windows reconozca. Si lo descargaste desde aquí, pulsa Más información y luego Ejecutar de todas formas. Se instala solo para tu usuario, sin pedir permisos de administrador.",
    },
    {
      question: "¿Cómo se actualiza?",
      answer:
        "Sola. Al abrirse y cada pocas horas busca una versión nueva, la descarga, comprueba su firma y la instala al reiniciar. Puedes desactivarlo en Ajustes → General.",
    },
    {
      question: "¿Dónde quedan mis archivos?",
      answer:
        "Cada proyecto es una carpeta en tu computador, con un archivo Markdown por sección. Puedes abrirlos, editarlos o versionarlos con cualquier otra herramienta; nada queda encerrado en la app.",
    },
    {
      question: "¿Puedo exportar con la plantilla de una revista?",
      answer:
        "Sí. Exporta a PDF o a una carpeta Typst con plantillas como IEEE, Elsevier, Springer Nature y MDPI, además de tesis e informes de universidades chilenas. La tienda de la app ofrece más.",
    },
    {
      question: "¿Se pueden instalar extensiones o descargar más plantillas?",
      answer: (
        <>
          Sí, desde la Tienda dentro de la app, que se actualiza sola. Las plantillas y las
          extensiones viven en repositorios públicos, donde también puedes proponer las tuyas:{" "}
          <Link href={TEMPLATES_URL}>plantillas</Link> y{" "}
          <Link href={EXTENSIONS_URL}>extensiones</Link>.
        </>
      ),
    },
    {
      question: "¿Usa inteligencia artificial?",
      answer:
        "Solo si la activas. El asistente usa los agentes que ya tienes instalados (Claude Code, Codex, Antigravity, Kimi y otros) con tu propia cuenta, o Apple Intelligence directamente en tu Mac. Siempre revisas cada cambio antes de aplicarlo.",
    },
    {
      question: "¿Funciona en Linux?",
      answer: "Por ahora no: solo en macOS y Windows.",
    },
  ],
  footerSource: "Código fuente",
  footerReleases: "Descargas",
};

const en: Messages = {
  title: "PaperWrite: write scientific articles",
  description:
    "PaperWrite is a place to write scientific articles on Mac and Windows: sections, citations, charts, and export with each journal's template.",
  languageLabel: "Language",
  tagline: "A place to write scientific articles.",
  writePrefix: "Write your",
  writes: ["article", "thesis", "report", "paper"],
  intro:
    "Write section by section, cite your sources, add charts and equations, and export with each journal's template. Your files stay Markdown that any editor can open.",
  download: "Download",
  latest: (version) => ["Latest version", version].filter(Boolean).join(" "),
  downloadButton: { mac: "Download for macOS", windows: "Download for Windows" },
  requirements: { mac: "macOS 13 or later, Apple silicon", windows: "Windows 11, 64-bit" },
  chooseSystem: "PaperWrite is a desktop app. Choose your computer's system:",
  releases: "Browse the releases repository on GitHub",
  faqTitle: "Common questions",
  faq: [
    {
      question: "What do I need to use it?",
      answer:
        "A Mac with Apple silicon (M1 or later) and macOS 13 or later, or a PC with 64-bit Windows 11. Features that use Apple Intelligence need macOS 26 and a supported Mac.",
    },
    {
      question: "macOS says it can't check the app. What do I do?",
      answer:
        "PaperWrite isn't notarized by Apple yet. The first time, right-click the app and choose Open, or go to System Settings → Privacy & Security → Open Anyway. You only have to do it once.",
    },
    {
      question: "Windows says it protected your PC. What do I do?",
      answer:
        "The installer doesn't carry a signature Windows recognizes yet. If you downloaded it from here, choose More info, then Run anyway. It installs for your user only, without asking for an administrator.",
    },
    {
      question: "How does it update?",
      answer:
        "On its own. When it opens and every few hours it looks for a new version, downloads it, checks its signature, and installs it when you restart. You can turn this off in Settings → General.",
    },
    {
      question: "Where are my files?",
      answer:
        "Each project is a folder on your computer, with a Markdown file for each section. You can open, edit, or version them with any other tool; nothing is locked inside the app.",
    },
    {
      question: "Can I export with a journal's template?",
      answer:
        "Yes. Export to PDF or to a Typst folder with templates such as IEEE, Elsevier, Springer Nature, and MDPI, plus theses and reports for Chilean universities. The app's store offers more.",
    },
    {
      question: "Can I install extensions or download more templates?",
      answer: (
        <>
          Yes, from the Store inside the app, which keeps itself up to date. Templates and
          extensions live in public repositories, where you can also propose your own:{" "}
          <Link href={TEMPLATES_URL}>templates</Link> and{" "}
          <Link href={EXTENSIONS_URL}>extensions</Link>.
        </>
      ),
    },
    {
      question: "Does it use AI?",
      answer:
        "Only if you turn it on. The assistant uses the agents you already have installed (Claude Code, Codex, Antigravity, Kimi, and others) with your own account, or Apple Intelligence right on your Mac. You always review each change before applying it.",
    },
    {
      question: "Does it work on Linux?",
      answer: "Not for now: only on macOS and Windows.",
    },
  ],
  footerSource: "Source code",
  footerReleases: "Downloads",
};

export const MESSAGES: Record<Language, Messages> = { es, en };

const STORAGE = "paperwrite-language";

/** The language the link asks for, the one chosen before, or the browser's: Spanish for
 * Spanish, English otherwise. */
function initialLanguage(): Language {
  // A link can ask for one: ?lang=en.
  const asked = new URLSearchParams(location.search).get("lang");
  if (asked === "es" || asked === "en") return asked;
  try {
    const saved = localStorage.getItem(STORAGE);
    if (saved === "es" || saved === "en") return saved;
  } catch {
    // Storage can be blocked; the browser's language still works.
  }
  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

interface I18n {
  language: Language;
  t: Messages;
  setLanguage: (language: Language) => void;
}

const Context = createContext<I18n | null>(null);

/** Keeps the chosen language, and the page's `lang`, title, and description in it. */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const t = MESSAGES[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
  }, [language, t]);

  const setLanguage = (next: Language) => {
    setLanguageState(next);
    try {
      localStorage.setItem(STORAGE, next);
    } catch {
      // Not remembered; it still changes now.
    }
  };

  return <Context.Provider value={{ language, t, setLanguage }}>{children}</Context.Provider>;
}

export function useI18n(): I18n {
  const i18n = useContext(Context);
  if (!i18n) throw new Error("useI18n needs an I18nProvider around it");
  return i18n;
}
