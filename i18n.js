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
  "eng.intro1":
    "Soy ingeniero de software con más de una década de experiencia construyendo software en educación, sistemas industriales, tecnología de audio, salud y aplicaciones interactivas.",
  "eng.intro2":
    "Esta selección reúne productos y equipos en los que he contribuido profesionalmente.",
  "eng.footer": "trabajo profesional seleccionado",

  "eng.beacon.domain": "Educación / IA",
  "eng.beacon.role": "Senior Software Engineer",
  "eng.beacon.summary":
    "Una plataforma de tutorías K–12 impulsada por LLM para estudiantes, docentes, familias y administradores de distrito.",
  "eng.beacon.p1":
    "Construí interfaces en React y TypeScript para tutorías en tiempo real, cierre de sesiones y escritura asistida por IA.",
  "eng.beacon.p2": "Sumé carga de imágenes y entrada matemática con OCR.",
  "eng.beacon.p3":
    "Implementé flujos de seguridad de contenido y moderación para texto e imágenes.",
  "eng.beacon.p4":
    "Contribuí a herramientas administrativas y servicios de backend.",
  "eng.beacon.shot": "Interfaz de chat de tutoría de Beacon",

  "eng.scanreco.domain": "Sistemas industriales / Dispositivos conectados",
  "eng.scanreco.summary":
    "Modulate, la herramienta de escritorio de Scanreco para el servicio técnico del sistema de control remoto industrial G6, junto con el configurador 3D para diseñar transmisores y receptores a medida.",
  "eng.scanreco.p1":
    "Desarrollé funcionalidades en la app de escritorio Modulate (Electron) para configurar parámetros, leer diagnósticos y actualizar hardware G6 por Bluetooth Low Energy.",
  "eng.scanreco.p2":
    "Trabajé en flujos de comunicación con dispositivos por BLE y UART, con compresión LZ4.",
  "eng.scanreco.p3":
    "Construí el configurador interactivo de modelos 3D para la familia de controles G6.",
  "eng.scanreco.p4":
    "Generé archivos de producción directamente a partir de cada configuración de hardware.",
  "eng.scanreco.shot":
    "App de escritorio Scanreco Modulate conectada a un transmisor y receptor G6",

  "eng.elk.domain": "Tecnología musical / Software de audio",
  "eng.elk.role": "Senior Frontend Developer",
  "eng.elk.summary":
    "Elk LIVE, una plataforma para que músicos ensayen y toquen juntos a distancia en tiempo real, junto con las herramientas alrededor del software de audio de Elk.",
  "eng.elk.p1":
    "Construí la plataforma web de streaming de audio con React, WebRTC y Socket.IO.",
  "eng.elk.p2":
    "Desarrollé un kit de UI modular para interfaces de plugins de audio.",
  "eng.elk.p3":
    "Construí y mantuve una aplicación de escritorio multiplataforma en Electron.",
  "eng.elk.p4":
    "Conecté interfaces, servicios locales y herramientas de procesamiento de audio mediante gRPC y WebSockets.",
  "eng.elk.shot": "Elk LIVE en un iPad junto al hardware de Elk",

  "eng.thoughtworks.domain": "Consultoría / Movilidad",
  "eng.thoughtworks.role":
    "Senior Consultant Developer · España, híbrido",
  "eng.thoughtworks.summary":
    "Trabajé como consultor para Thoughtworks en un proyecto de una plataforma de movilidad para personas con discapacidad, sobre una arquitectura de microservicios.",
  "eng.thoughtworks.p1":
    "Llevé una integración con una aseguradora externa desde el inicio hasta producción.",
  "eng.thoughtworks.p2":
    "Entregué funcionalidades tanto en la interfaz como en el backend.",
  "eng.thoughtworks.p3":
    "Trabajé en el camino a producción y en pipelines de eventos.",
  "eng.thoughtworks.p4":
    "Construí una interfaz pensada desde la accesibilidad.",
  "eng.thoughtworks.shot":
    "Una persona en silla de ruedas subiendo a un vehículo adaptado por una rampa",

  "eng.akili.domain": "Terapias digitales / Aplicaciones interactivas",
  "eng.akili.summary":
    "ADHD Insight, la app móvil complementaria que permite a las familias registrar conductas y seguir tendencias a lo largo del tiempo junto con los tratamientos digitales de Akili para el TDAH.",
  "eng.akili.p1":
    "Construí pantallas en React Native para la app Insight en iOS y Android.",
  "eng.akili.p2":
    "Conecté flujos con APIs para el seguimiento del progreso del tratamiento.",
  "eng.akili.p3": "Sumé animaciones dentro del producto.",
  "eng.akili.p4": "Construí funcionalidades en React para la app web.",
  "eng.akili.shot":
    "Pantallas de la app ADHD Insight con gráficos de tendencias, evaluaciones y calendario",

  "eng.scene.domain": "Salud",
  "eng.scene.role": "Software Engineer",
  "eng.scene.summary":
    "Una plataforma de acompañamiento de la medicación donde pacientes graban videos de seguimiento y equipos de atención acompañan su tratamiento. La empresa se llamaba entonces emocha.",
  "eng.scene.p1":
    "Construí interfaces en React y React Native para pacientes y equipos de atención.",
  "eng.scene.p2": "Construí flujos de datos con GraphQL.",
  "eng.scene.p3":
    "Desarrollé servicios serverless para el seguimiento de tratamientos y el acceso de centros.",
  "eng.scene.shot":
    "Pantallas de la app móvil de emocha para registros en video",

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
