const STORAGE_KEY = "luminode-lang";
export const LANGS = ["en", "es"];

/* Strings built in JavaScript. Text written in index.html is the English
   source and only needs a Spanish entry below. */
const en = {
  "select": "Select {title}",
  "release.play": "Play {title} on Bandcamp",
  "interlude.play": "Play interlude",
  "interlude.pause": "Pause interlude",
  "drive.launch": "launch",
  "drive.download": "download for macOS",
  "drive.repository": "repository ↗",
  "drive.document": "document ↗",
  "drive.screenshot": "screenshot",
  "drive.expandVideo": "Expand video {n}",
  "drive.expandScreenshot": "Expand screenshot {n}",
  "player.close": "Close player",
};

const es = {
  "select": "Seleccionar {title}",
  "release.play": "Escuchar {title} en Bandcamp",
  "interlude.play": "Reproducir interludio",
  "interlude.pause": "Pausar interludio",
  "drive.launch": "abrir",
  "drive.download": "descargar para macOS",
  "drive.repository": "repositorio ↗",
  "drive.document": "documento ↗",
  "drive.screenshot": "captura",
  "drive.expandVideo": "Ampliar video {n}",
  "drive.expandScreenshot": "Ampliar captura {n}",
  "player.close": "Cerrar reproductor",

  "lang.label": "Idioma",
  "boot.prompt": "(presiona cualquier tecla para continuar)",
  "nav.home": "Volver a la pantalla de inicio",
  "nav.music": "Música",
  "nav.engineering": "Ingeniería",
  "nav.projects": "Proyectos creativos",
  "nav.about": "¿Qué es Luminode Studio?",
  "interlude.title": "interludio #1",
  "close": "Cerrar",

  "archive.index": "LNS / ARCHIVO / LS-001—005",
  "archive.tagline": "computación como medio sensible",
  "carousel.prev": "Proyectos anteriores",
  "carousel.next": "Siguientes proyectos",

  "music.index": "LNS / MÚSICA / MD-001—004",
  "music.tagline": "improvisaciones y secuencias",

  "eng.index": "LNS / INGENIERÍA / EN-001—006",
  "eng.title": "Trabajo de ingeniería seleccionado",
  "eng.intro1":
    "Soy ingeniero de software con más de una década de experiencia construyendo software en educación, sistemas industriales, tecnología de audio, salud y aplicaciones interactivas.",
  "eng.intro2":
    "Esta selección reúne productos y equipos en los que he contribuido profesionalmente.",
  "eng.footer": "trabajo profesional seleccionado",

  "eng.beacon.domain": "Educación / IA",
  "eng.beacon.role": "Senior Software Engineer · abril de 2026–actualidad",
  "eng.beacon.text":
    "Contribuí a una plataforma de tutorías K–12 impulsada por LLM para estudiantes, docentes, familias y administradores de distrito. Construí interfaces en React y TypeScript para tutorías en tiempo real, carga de imágenes, entrada matemática con OCR, cierre de sesiones y escritura asistida por IA. Implementé flujos de seguridad de contenido y moderación para texto e imágenes, junto con herramientas administrativas y servicios de backend.",
  "eng.scanreco.domain": "Sistemas industriales / Dispositivos conectados",
  "eng.scanreco.text":
    "Contribuí a herramientas para configurar controles remotos industriales, entre ellas un configurador de modelos 3D, la generación de archivos de producción y una aplicación de escritorio que se comunica con hardware externo por Bluetooth Low Energy. También trabajé en flujos de comunicación con dispositivos mediante BLE, UART y compresión LZ4.",
  "eng.elk.domain": "Tecnología musical / Software de audio",
  "eng.elk.role": "Senior Frontend Developer · junio de 2022–agosto de 2024",
  "eng.elk.text":
    "Trabajé en una plataforma web de streaming de audio con React, WebRTC y Socket.IO, y desarrollé un kit de UI modular para interfaces de plugins de audio. Construí y mantuve una aplicación de escritorio multiplataforma en Electron que integraba interfaces, servicios locales y herramientas de procesamiento de audio mediante gRPC y WebSockets.",
  "eng.thoughtworks.domain": "Consultoría / Movilidad",
  "eng.thoughtworks.role":
    "Senior Consultant Developer · España, híbrido · marzo de 2021–mayo de 2022",
  "eng.thoughtworks.text":
    "Contribuí a una plataforma de movilidad para personas con discapacidad, desde el inicio de una integración con una aseguradora externa hasta funcionalidades de interfaz y de backend. El trabajo se enmarcaba en una arquitectura de microservicios e incluía el camino a producción, pipelines de eventos y una interfaz pensada desde la accesibilidad.",
  "eng.akili.domain": "Terapias digitales / Aplicaciones interactivas",
  "eng.akili.text":
    "Contribuí a la interfaz de los tratamientos digitales basados en videojuegos de Akili. Construí pantallas en React Native para las apps de iOS y Android y funcionalidades en React para la app web, incluidos flujos conectados a APIs y animaciones dentro del producto.",
  "eng.scene.domain": "Salud",
  "eng.scene.role": "Software Engineer · marzo de 2020–marzo de 2021",
  "eng.scene.text":
    "Contribuí a una plataforma de acompañamiento de la medicación para pacientes y equipos de atención, de la empresa entonces llamada emocha y hoy Scene Health. Construí interfaces en React y React Native, flujos de datos con GraphQL y servicios serverless para el seguimiento de tratamientos y el acceso de centros.",

  "drive.hint": "toca el disco para escuchar",
  "launch.status": "montando disco",

  "about.title": "¿Qué es Luminode Studio?",
  "about.p1":
    "Luminode Studio es la práctica creativa de Rafael Becerra, que explora modos computacionales de percepción.",
  "about.p2":
    "A través de software, sonido, imagen y electrónica, la práctica investigo otras formas de escuchar, ver, recordar, navegar, componer y habitar el mundo.",
  "about.p3":
    "Los proyectos se desarrollan como ejercicios sensibles de exploración: dispositivos, obras, herramientas, experimentos y sistemas que permiten pensar haciendo.",
  "about.p4":
    "Se mueven entre el arte, la investigación, la tecnología y el diseño, sin necesidad de pertenecer del todo a ninguno de estos campos.",
  "about.socials": "Redes",

  "lightbox.label": "Reproductor de video",
  "lightbox.prev": "Video anterior",
  "lightbox.next": "Video siguiente",
};

let lang = "en";
const originals = new WeakMap();

export function getLang() {
  return lang;
}

export function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* storage can be blocked */
  }

  const preferred = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || "en"];
  for (const tag of preferred) {
    const base = String(tag).toLowerCase().split("-")[0];
    if (LANGS.includes(base)) return base;
  }
  return "en";
}

export function t(key, vars = {}) {
  const table = lang === "es" ? es : en;
  const template = table[key] ?? en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ""));
}

/** Data fields may be a plain value or an `{ en, es }` pair. */
export function localized(value) {
  if (value && typeof value === "object" && !Array.isArray(value) && "en" in value) {
    return value[lang] ?? value.en;
  }
  return value;
}

function remember(node, slot, value) {
  let saved = originals.get(node);
  if (!saved) {
    saved = {};
    originals.set(node, saved);
  }
  if (!(slot in saved)) saved[slot] = value;
  return saved[slot];
}

function translated(key, fallback) {
  return lang === "es" && key in es ? es[key] : fallback;
}

function applyTranslations(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((node) => {
    const source = remember(node, "text", node.textContent);
    node.textContent = translated(node.dataset.i18n, source);
  });

  root.querySelectorAll("[data-i18n-attr]").forEach((node) => {
    for (const pair of node.dataset.i18nAttr.split(",")) {
      const [attr, key] = pair.split(":").map((part) => part.trim());
      if (!attr || !key) continue;
      const source = remember(node, `@${attr}`, node.getAttribute(attr) ?? "");
      node.setAttribute(attr, translated(key, source));
    }
  });
}

export function setLang(next, { persist = true } = {}) {
  lang = LANGS.includes(next) ? next : "en";
  document.documentElement.lang = lang;

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage can be blocked */
    }
  }

  applyTranslations();
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

export function initI18n() {
  setLang(detectLang(), { persist: false });
}
