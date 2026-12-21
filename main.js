import { getLang, initI18n, localized, setLang, t } from "./i18n.js";

const projects = {
  musgo: {
    index: {
      en: "LS-001 / GENERATIVE SYSTEM",
      es: "LS-001 / SISTEMA GENERATIVO",
    },
    code: "LS-001",
    title: "MUSGO",
    description: {
      en: "A playground for experimenting with generative, deformable, and modulable organic systems in 3D.",
      es: "Un espacio para experimentar con sistemas orgánicos generativos, deformables y modulables en 3D.",
    },
    detail: {
      en: [
        "MUSGO (Morfogénesis de Unidades y Sistemas Generativos Orgánicos) explores the procedural generation of organisms using methods such as Gielis superformulas and Lindenmayer systems (L-systems), combined with dynamic deformations, transformations, and modulations.",
      ],
      es: [
        "MUSGO (Morfogénesis de Unidades y Sistemas Generativos Orgánicos) explora la generación procedural de organismos mediante métodos como las superfórmulas de Gielis y los sistemas de Lindenmayer (L-systems), combinados con deformaciones, transformaciones y modulaciones dinámicas.",
      ],
    },
    url: "https://musgo.luminode.studio/",
    repo: "https://github.com/rafaelbecks/musgo",
    videos: [
      "/projects/musgo/videos/musgo-01.mp4",
      "/projects/musgo/videos/musgo-02.mp4",
      "/projects/musgo/videos/musgo-03.mp4",
      "/projects/musgo/videos/musgo-04.mp4",
      "/projects/musgo/videos/musgo-05.mp4",
      "/projects/musgo/videos/musgo-06.mp4",
    ],
  },
  glow: {
    index: {
      en: "LS-002 / VISUAL SYNTHESIZER",
      es: "LS-002 / SINTETIZADOR VISUAL",
    },
    code: "LS-002",
    title: "G.L.O.W.",
    description: {
      en: "GLOW (Geometric Light Oscillation Workstation) is an open-source visual synthesizer for composing geometries of light in real time.",
      es: "GLOW (Geometric Light Oscillation Workstation) es un sintetizador visual de código abierto para componer geometrías de luz en tiempo real.",
    },
    detail: {
      en: "Inspired by pioneers of computational art, it aims to make visual composition accessible through geometric light modules (Luminodes), modulators, and interconnected tools.",
      es: "Inspirado en pioneros del arte computacional, busca hacer accesible la composición visual a través de módulos geométricos de luz (Luminodes), moduladores y herramientas interconectadas.",
    },
    url: "https://glow.luminode.studio/",
    repo: "https://github.com/rafaelbecks/glow",
    videos: [
      "/projects/glow/videos/glow-01.mp4",
      "/projects/glow/videos/glow-02.mp4",
      "/projects/glow/videos/glow-03.mp4",
      "/projects/glow/videos/glow-04.mp4",
      "/projects/glow/videos/glow-05.mp4",
      "/projects/glow/videos/glow-06.mp4",
    ],
  },
  intemperie: {
    index: {
      en: "LS-003 / INTERACTIVE INSTALLATION",
      es: "LS-003 / INSTALACIÓN INTERACTIVA",
    },
    code: "LS-003",
    title: "Topografías de la intemperie",
    description: {
      en: "Topografías de la intemperie is an interactive installation that builds imaginary territories from distorted spatial memories.",
      es: "Topografías de la intemperie es una instalación interactiva que construye territorios imaginarios a partir de memorias espaciales distorsionadas.",
    },
    detail: {
      en: "Navigable virtual landscapes where geography, sound, language, and interaction converge to produce an unstable perceptual experience.",
      es: "Paisajes virtuales navegables donde geografía, sonido, lenguaje e interacción convergen para producir una experiencia perceptiva inestable.",
    },
    url: "https://intemperie.luminode.studio/",
    repo: "https://github.com/rafaelbecks/topografias-intemperie",
    document: {
      href: "/projects/intemperie/topografias-intemperie.pdf",
    },
    videos: [
      "/projects/intemperie/videos/exploracion-01.mp4",
      "/projects/intemperie/videos/exploracion-02.mp4",
      "/projects/intemperie/videos/exploracion-03.mp4",
    ],
  },
  espora: {
    index: {
      en: "LS-004 / PHOTOGRAMMETRY",
      es: "LS-004 / FOTOGRAMETRÍA",
    },
    code: "LS-004",
    title: "ESPORA",
    description: {
      en: "A photogrammetry app for macOS. Reconstruct objects based on images and videos.",
      es: "Una app de fotogrametría para macOS. Reconstruye objetos a partir de imágenes y videos.",
    },
    detail: {
      en: [
        [
          "It uses RealityKit. You can take a folder of photos or a video, extract frames, and create 3D models that can then be opened in ",
          { text: "MUSGO", project: "musgo" },
          ".",
        ],
      ],
      es: [
        [
          "Usa RealityKit. Puedes tomar una carpeta de fotos o un video, extraer fotogramas y crear modelos 3D que luego se pueden abrir en ",
          { text: "MUSGO", project: "musgo" },
          ".",
        ],
      ],
    },
    repo: "https://github.com/rafaelbecks/espora",
    download: "https://github.com/rafaelbecks/espora/releases",
    stills: [
      {
        src: "/projects/espora/screen.jpg",
        alt: {
          en: "ESPORA turning a folder of photos into a USDZ and previewing the vessel",
          es: "ESPORA convirtiendo una carpeta de fotos en un USDZ y previsualizando la vasija",
        },
      },
      {
        src: "/projects/espora/plow.jpg",
        alt: {
          en: "ESPORA reconstructing a plow from a folder of photos",
          es: "ESPORA reconstruyendo un arado a partir de una carpeta de fotos",
        },
      },
      {
        src: "/projects/espora/jaw-metal.jpg",
        alt: {
          en: "A jaw reconstructed from photos and opened in MUSGO",
          es: "Una mandíbula reconstruida a partir de fotos y abierta en MUSGO",
        },
        caption: { en: "objects rendered in MUSGO", es: "objetos renderizados en MUSGO" },
      },
      {
        src: "/projects/espora/jaw-blue.jpg",
        alt: {
          en: "The same jaw rendered in MUSGO",
          es: "La misma mandíbula renderizada en MUSGO",
        },
        caption: { en: "objects rendered in MUSGO", es: "objetos renderizados en MUSGO" },
      },
      {
        src: "/projects/espora/growth.jpg",
        alt: {
          en: "An organic form rendered in MUSGO",
          es: "Una forma orgánica renderizada en MUSGO",
        },
        caption: { en: "objects rendered in MUSGO", es: "objetos renderizados en MUSGO" },
      },
    ],
  },
  lente: {
    index: {
      en: "LS-005 / VIDEO MIXER",
      es: "LS-005 / MEZCLADOR DE VIDEO",
    },
    code: "LS-005",
    title: "LENTES",
    description: {
      en: "A real-time video mixer.\nMix up to 3 channels and compose with effects, all on the GPU.",
      es: "Un video mixer en tiempo real.\nMezcla hasta 3 canales y haz composiciones con efectos, todo en la GPU.",
    },
    detail: {
      en: "Each channel can be a camera, a video, a still image, a colour, a test pattern, or a shader. Show one, crossfade between them, or blend them, then stack effects in any order. LFOs can keep the picture moving.",
      es: "Cada canal puede ser una cámara, un video, una imagen fija, un color, un patrón de prueba o un shader. Muestra uno, haz un fundido entre ellos o mézclalos, y luego apila efectos en cualquier orden. Los LFO mantienen la imagen en movimiento.",
    },
    url: "https://lentes.luminode.studio/",
    repo: "https://github.com/rafaelbecks/lentes",
    stills: [
      {
        src: "/projects/lentes/chroma.jpg",
        alt: {
          en: "LENTES blending a shader and a photo through chromatic aberration",
          es: "LENTES mezclando un shader y una foto con aberración cromática",
        },
      },
      {
        src: "/projects/lentes/trail.jpg",
        alt: {
          en: "LENTES displacing a camera image into a moving trail",
          es: "LENTES desplazando la imagen de una cámara en una estela en movimiento",
        },
      },
      {
        src: "/projects/lentes/blur.jpg",
        alt: {
          en: "LENTES running a blue image through chroma, mask, and glass",
          es: "LENTES pasando una imagen azul por croma, máscara y vidrio",
        },
      },
    ],
  },
};

const releases = {
  "in-permanent-sequences": {
    index: "MD-001 / MINIDISC",
    title: "[in]permanent sequences",
    description: {
      en: "a compilation of improvisations, loops, and sequences driven by random sources.",
      es: "una recopilación de improvisaciones, loops y secuencias que nacen de la aleatoriedad.",
    },
    url: "https://dormidos.bandcamp.com/album/in-permanent-sequences",
    albumId: "2698472870",
    launchLabel: "bandcamp",
  },
  "na-ves-oscillations": {
    index: "MD-002 / MINIDISC",
    title: "naïves oscillations",
    description: {
      en: "a naive perspective of sound-shaping with synthesizers.",
      es: "una perspectiva ingenua del modelado del sonido con sintetizadores.",
    },
    url: "https://dormidos.bandcamp.com/album/na-ves-oscillations",
    albumId: "3400351678",
    launchLabel: "bandcamp",
  },
  "computer-perspective": {
    index: "MD-003 / MINIDISC",
    title: "computer perspective",
    description: {
      en: "“a compilation of compositions inspired by both technology and nature.",
      es: "“una recopilación de composiciones inspiradas entre la relación entre tecnología y naturaleza.",
    },
    url: "https://dormidos.bandcamp.com/album/computer-perspective",
    albumId: "920787767",
    launchLabel: "bandcamp",
  },
  "sonidos-incandescentes": {
    index: "MD-004 / MINIDISC",
    title: "sonidos incandescentes",
    description: {
      en: " a selection of compositions inspired by poems by Rafael Cadenas.",
      es: "una selección de composiciones inspiradas en poemas de Rafael Cadenas.",
    },
    url: "https://dormidos.bandcamp.com/album/sonidos-incandescentes",
    albumId: "3182473626",
    launchLabel: "bandcamp",
  },
};

const MOVE_MS = 520;
const MOVE_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const MD_ASPECT = 863 / 900;
const DISK_ASPECT = 616 / 592;
const MOBILE_MQ = window.matchMedia("(max-width: 760px)");

const body = document.body;
const archive = document.querySelector(".archive");
const music = document.querySelector(".music");
const engineering = document.querySelector(".engineering");
const bootScreen = document.querySelector(".boot-screen");
const aboutModal = document.querySelector("#about-modal");
const videoLightbox = document.querySelector("#video-lightbox");
const launchName = document.querySelector(".js-launch-name");
const drive = document.querySelector(".drive");
const driveCode = document.querySelector(".js-drive-code");
const driveTitle = document.querySelector(".js-drive-title");
const driveDescription = document.querySelector(".js-drive-description");
const driveLaunch = document.querySelector(".js-drive-launch");
const driveHint = document.querySelector(".js-drive-hint");
const driveDetail = document.querySelector(".js-drive-detail");
const driveLinks = document.querySelector(".js-drive-links");
const driveMedia = document.querySelector(".js-drive-media");
const driveSpacerEl = document.querySelector(".js-drive-spacer");
const lightboxVideo = videoLightbox?.querySelector(".js-video-lightbox-video");
const lightboxStill = videoLightbox?.querySelector(".js-video-lightbox-still");
const lightboxCaption = videoLightbox?.querySelector(".js-video-lightbox-caption");
const lightboxIndex = videoLightbox?.querySelector(".js-video-lightbox-index");
const lightboxPrev = videoLightbox?.querySelector(".js-video-lightbox-prev");
const lightboxNext = videoLightbox?.querySelector(".js-video-lightbox-next");

let hasEntered = false;
let isLaunching = false;
let isAnimatingDisk = false;
let activeItemKey = null;
let activeItemKind = null;
let activeDisk = null;
let diskSpacer = null;
let diskHomeParent = null;
let diskHoist = null;
let diskAnimation = null;
let dragState = null;
let currentView = "archive";
let bootAudio = null;
let interludeAudio = null;
let isDiscFlipped = false;

document.querySelectorAll(".js-year").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

function buildKeycap() {
  const keycap = document.createElement("span");
  keycap.className = "keycap";
  keycap.setAttribute("aria-hidden", "true");
  for (const layer of ["shadow", "inner", "highlights", "edge-right", "edge-left"]) {
    const node = document.createElement("span");
    node.className = `keycap__${layer}`;
    keycap.append(node);
  }
  return keycap;
}

document.querySelectorAll(".icon-button").forEach((button) => {
  button.prepend(buildKeycap());
});

function labelDisks() {
  document.querySelectorAll(".js-select").forEach((disk) => {
    const item = projects[disk.dataset.project];
    if (item) disk.setAttribute("aria-label", t("select", { title: item.title }));
  });
  document.querySelectorAll(".js-md-select").forEach((disk) => {
    const item = releases[disk.dataset.release];
    if (!item || disk.classList.contains("is-focused")) return;
    disk.setAttribute("aria-label", t("select", { title: item.title }));
  });
}

function syncLangSwitches() {
  document.querySelectorAll(".lang-switch__option").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === getLang()));
  });
}

document.addEventListener("langchange", () => {
  labelDisks();
  syncInterludeButtons();
  syncLangSwitches();
});

document.querySelectorAll(".lang-switch__option").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    setLang(button.dataset.lang);
  });
});

initI18n();

/**
 * The website plays a GLOW scene behind the diskettes. The host does not:
 * that scene is a second WebGL app, and the shelf should stay a still page.
 */
function mountShelfBackground() {
  if (window.luminodeHost) {
    body.classList.add("is-plain");
    return;
  }

  const frame = document.createElement("iframe");
  frame.className = "glow-bg";
  frame.src = "/glow/index.html?embed=1";
  frame.title = "";
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;

  const veil = document.createElement("div");
  veil.className = "glow-bg__veil";
  veil.setAttribute("aria-hidden", "true");

  body.prepend(veil);
  body.prepend(frame);
}

mountShelfBackground();

function playBootSound() {
  if (!bootAudio) {
    bootAudio = new Audio("/audio/boot-sound.mp3");
    bootAudio.preload = "auto";
  }
  bootAudio.currentTime = 0;
  bootAudio.play().catch(() => {});
}

function toggleInterlude() {
  if (!interludeAudio) {
    interludeAudio = new Audio("/audio/interlude-1.mp3");
    interludeAudio.preload = "auto";
    interludeAudio.loop = false;
  }

  if (interludeAudio.paused) {
    interludeAudio.play().catch(() => {});
  } else {
    interludeAudio.pause();
  }
  syncInterludeButtons();
}

function syncInterludeButtons() {
  const playing = Boolean(interludeAudio && !interludeAudio.paused);
  document.querySelectorAll(".js-interlude").forEach((button) => {
    button.setAttribute("aria-pressed", playing ? "true" : "false");
    button.setAttribute(
      "aria-label",
      t(playing ? "interlude.pause" : "interlude.play"),
    );
  });
}

function currentPath() {
  return window.location.pathname.replace(/\/$/, "") || "/";
}

function resolveView(path = currentPath()) {
  if (path === "/music") return "music";
  if (path === "/engineering") return "engineering";
  return "archive";
}

function isAppRoute(path = currentPath()) {
  return path === "/software" || path === "/music" || path === "/engineering";
}

function setView(view) {
  currentView = view;
  body.dataset.view = view;
  archive?.toggleAttribute("inert", view !== "archive");
  music?.toggleAttribute("inert", view !== "music");
  engineering?.toggleAttribute("inert", view !== "engineering");
}

async function navigate(path) {
  const next = path.replace(/\/$/, "") || "/";
  if (currentPath() === next) {
    setView(resolveView(next));
    return;
  }

  if (activeDisk) await closeDrive();
  history.pushState({ view: resolveView(next) }, "", next);
  setView(resolveView(next));
}

function applyRoute() {
  setView(resolveView());
}

function isMobile() {
  return MOBILE_MQ.matches;
}

function enterStudio({ replacePath = true, playBoot = false } = {}) {
  if (hasEntered || isLaunching) return;

  hasEntered = true;
  body.classList.remove("is-booting");
  body.classList.add("has-entered");
  bootScreen?.setAttribute("aria-hidden", "true");

  if (playBoot) playBootSound();

  if (replacePath && !isAppRoute()) {
    history.replaceState({ view: "archive" }, "", "/software");
  }

  applyRoute();

  window.setTimeout(() => {
    const focusTarget =
      currentView === "music"
        ? document.querySelector(".music .js-nav-archive")
        : currentView === "engineering"
          ? document.querySelector(".engineering .js-nav-archive")
          : document.querySelector(".archive .js-about");
    focusTarget?.focus({ preventScroll: true, focusVisible: false });
  }, 80);
}

async function showFront({ push = true } = {}) {
  if (!hasEntered || isLaunching) return;

  if (activeDisk) await closeDrive();
  closeDialog(aboutModal);

  hasEntered = false;
  body.classList.add("is-booting");
  body.classList.remove("has-entered");
  delete body.dataset.view;
  bootScreen?.setAttribute("aria-hidden", "false");
  archive?.setAttribute("inert", "");
  music?.setAttribute("inert", "");
  engineering?.setAttribute("inert", "");

  if (push && currentPath() !== "/") {
    history.pushState({ view: "boot" }, "", "/");
  } else if (!push && currentPath() !== "/") {
    history.replaceState({ view: "boot" }, "", "/");
  }

  window.setTimeout(() => {
    document.querySelector(".js-enter")?.focus({ preventScroll: true });
  }, 80);
}

function openDialog(dialog) {
  if (!dialog || dialog.open || isLaunching || isAnimatingDisk) return;
  dialog.showModal();
}

function closeDialog(dialog) {
  if (dialog?.open) dialog.close();
}

function clearDiskInlineStyles(disk) {
  disk.style.left = "";
  disk.style.top = "";
  disk.style.width = "";
  disk.style.height = "";
  disk.style.transform = "";
  disk.style.transition = "";
}

function readTransform(node) {
  const value = getComputedStyle(node).transform;
  return !value || value === "none" ? "none" : value;
}

function getFocusTarget(disk) {
  const isMini = disk?.classList.contains("minidisc");
  const aside = !isMini;
  const narrow = window.innerWidth <= 760;
  const aspect = isMini ? MD_ASPECT : DISK_ASPECT;
  const fallbackWidth = aside
    ? Math.min(window.innerWidth * (narrow ? 0.42 : 0.24), narrow ? 170 : 240)
    : Math.min(window.innerWidth * (isMini ? 0.64 : 0.72), isMini ? 280 : 300);

  if (aside && driveSpacerEl && !driveSpacerEl.hidden) {
    const box = driveSpacerEl.getBoundingClientRect();
    if (box.width > 40 && box.height > 40) {
      return {
        left: box.left,
        top: box.top,
        width: box.width,
        height: box.height,
        transform: narrow ? "rotate(-3deg)" : "rotate(-4deg)",
      };
    }
  }

  const width = fallbackWidth;
  const height = width * aspect;
  const left = aside
    ? narrow
      ? Math.max(16, (window.innerWidth - width) / 2)
      : Math.max(48, window.innerWidth * 0.08)
    : (window.innerWidth - width) / 2;
  const top = aside
    ? narrow
      ? Math.max(48, window.innerHeight * 0.08)
      : Math.max(64, (window.innerHeight - height) / 2)
    : Math.max(32, window.innerHeight * 0.1);

  return {
    left,
    top,
    width,
    height,
    transform: aside ? (narrow ? "rotate(-3deg)" : "rotate(-4deg)") : "rotate(-2deg)",
  };
}

function detailParagraphs(detail) {
  return Array.isArray(detail) ? detail : detail ? [detail] : [];
}

let lightboxPlaylist = [];
let lightboxStills = [];
let lightboxMode = "video";
let lightboxIndexPos = 0;

function setDrivePreviewsPaused(paused) {
  driveMedia?.querySelectorAll("video").forEach((video) => {
    if (paused) {
      video.pause();
      return;
    }
    video.play().catch(() => {});
  });
}

function lightboxCount() {
  return lightboxMode === "still" ? lightboxStills.length : lightboxPlaylist.length;
}

function updateLightboxNav() {
  const total = lightboxCount();
  if (lightboxIndex) {
    lightboxIndex.hidden = total < 2;
    lightboxIndex.textContent = total ? `${lightboxIndexPos + 1} / ${total}` : "";
  }
  const multi = total > 1;
  if (lightboxPrev) lightboxPrev.hidden = !multi;
  if (lightboxNext) lightboxNext.hidden = !multi;
}

function clearLightboxStill() {
  if (lightboxCaption) {
    lightboxCaption.hidden = true;
    lightboxCaption.textContent = "";
  }
  if (!lightboxStill) return;
  lightboxStill.hidden = true;
  lightboxStill.removeAttribute("src");
  lightboxStill.alt = "";
}

function clearLightboxVideo() {
  lightboxVideo?.pause();
  if (!lightboxVideo) return;
  lightboxVideo.hidden = false;
  lightboxVideo.removeAttribute("src");
  lightboxVideo.load();
}

function showLightboxVideo(index, { autoplay = true } = {}) {
  if (!lightboxVideo || !lightboxPlaylist.length) return;
  lightboxMode = "video";
  clearLightboxStill();
  lightboxVideo.hidden = false;
  lightboxIndexPos =
    ((index % lightboxPlaylist.length) + lightboxPlaylist.length) %
    lightboxPlaylist.length;
  const shouldPlay =
    autoplay || (videoLightbox?.open && !lightboxVideo.paused);
  lightboxVideo.src = lightboxPlaylist[lightboxIndexPos];
  lightboxVideo.load();
  updateLightboxNav();
  if (shouldPlay) {
    lightboxVideo.play().catch(() => {});
  }
}

function showLightboxStill(index) {
  if (!lightboxStill || !lightboxStills.length) return;
  lightboxMode = "still";
  lightboxVideo?.pause();
  if (lightboxVideo) lightboxVideo.hidden = true;
  lightboxIndexPos =
    ((index % lightboxStills.length) + lightboxStills.length) %
    lightboxStills.length;
  const still = lightboxStills[lightboxIndexPos];
  lightboxStill.hidden = false;
  lightboxStill.src = still.src;
  lightboxStill.alt = localized(still.alt) || "";
  if (lightboxCaption) {
    lightboxCaption.textContent = localized(still.caption) || "";
    lightboxCaption.hidden = !still.caption;
  }
  updateLightboxNav();
}

function stepLightbox(delta) {
  if (lightboxCount() < 2) return;
  if (lightboxMode === "still") showLightboxStill(lightboxIndexPos + delta);
  else showLightboxVideo(lightboxIndexPos + delta, { autoplay: true });
}

function openVideoLightbox(videos, index = 0) {
  lightboxPlaylist = Array.isArray(videos) ? videos.filter(Boolean) : [];
  lightboxStills = [];
  if (!videoLightbox || !lightboxPlaylist.length) return;

  setDrivePreviewsPaused(true);
  if (!videoLightbox.open) {
    videoLightbox.showModal();
  }
  showLightboxVideo(index, { autoplay: true });
}

function openStillLightbox(stills, index = 0) {
  lightboxStills = Array.isArray(stills) ? stills.filter((still) => still?.src) : [];
  lightboxPlaylist = [];
  if (!videoLightbox || !lightboxStills.length) return;

  setDrivePreviewsPaused(true);
  if (!videoLightbox.open) {
    videoLightbox.showModal();
  }
  showLightboxStill(index);
}

function closeVideoLightbox() {
  if (!videoLightbox?.open) return;
  clearLightboxVideo();
  clearLightboxStill();
  videoLightbox.close();
  lightboxPlaylist = [];
  lightboxStills = [];
  lightboxMode = "video";
  lightboxIndexPos = 0;
  setDrivePreviewsPaused(false);
}

function clearDriveProjectPanel() {
  closeVideoLightbox();
  drive?.classList.remove("is-project");
  if (driveSpacerEl) driveSpacerEl.hidden = true;
  if (driveDetail) {
    driveDetail.hidden = true;
    driveDetail.replaceChildren();
  }
  if (driveLinks) {
    driveLinks.hidden = true;
    driveLinks.replaceChildren();
  }
  if (driveMedia) {
    driveMedia.hidden = true;
    driveMedia.querySelectorAll("video").forEach((video) => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    });
    driveMedia.replaceChildren();
  }
}

function fillDriveProjectPanel(item) {
  if (!item) return;
  drive?.classList.add("is-project");
  if (driveSpacerEl) driveSpacerEl.hidden = false;

  const paragraphs = detailParagraphs(localized(item.detail));
  if (driveDetail) {
    driveDetail.hidden = paragraphs.length === 0;
    driveDetail.replaceChildren(
      ...paragraphs.map((paragraph) => {
        const p = document.createElement("p");
        const parts = Array.isArray(paragraph) ? paragraph : [paragraph];
        for (const part of parts) {
          if (part && typeof part === "object") {
            const link = document.createElement("a");
            link.textContent = part.text;
            if (part.project) {
              link.href = `#${part.project}`;
              link.addEventListener("click", (event) => {
                event.preventDefault();
                openProjectDisk(part.project);
              });
            } else if (part.href) {
              link.href = part.href;
              link.target = "_blank";
              link.rel = "noreferrer";
            }
            p.append(link);
          } else if (part) {
            p.append(document.createTextNode(String(part)));
          }
        }
        return p;
      }),
    );
  }

  if (driveLinks) {
    const links = [];
    if (item.repo) {
      links.push({ href: item.repo, label: t("drive.repository") });
    }
    if (item.document?.href) {
      links.push({
        href: item.document.href,
        label: localized(item.document.label) || t("drive.document"),
      });
    }
    const stills = Array.isArray(item.stills)
      ? item.stills.filter((still) => still?.src)
      : [];
    driveLinks.hidden = links.length === 0 && stills.length !== 1;
    driveLinks.replaceChildren(
      ...links.map((link) => {
        const a = document.createElement("a");
        a.href = link.href;
        a.target = "_blank";
        a.rel = "noreferrer";
        a.textContent = link.label;
        return a;
      }),
    );
    if (stills.length === 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "drive__screenshot";
      button.textContent = t("drive.screenshot");
      button.addEventListener("click", () => openStillLightbox(stills));
      driveLinks.append(button);
    }
  }

  if (driveMedia) {
    driveMedia.querySelectorAll("video").forEach((video) => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    });
    driveMedia.replaceChildren();

    const videos = Array.isArray(item.videos) ? item.videos.filter(Boolean) : [];
    const stills = Array.isArray(item.stills)
      ? item.stills.filter((still) => still?.src)
      : [];
    const galleryStills = stills.length > 1 ? stills : [];
    if (!videos.length && !galleryStills.length) {
      driveMedia.hidden = true;
      return;
    }

    driveMedia.hidden = false;
    const grid = document.createElement("div");
    grid.className = "drive__video-grid";

    if (videos.length) {
      videos.forEach((src, index) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "drive__video-cell";
        cell.setAttribute("aria-label", t("drive.expandVideo", { n: index + 1 }));
        const video = document.createElement("video");
        video.className = "drive__video";
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.setAttribute("playsinline", "");
        video.setAttribute("muted", "");
        video.setAttribute("aria-hidden", "true");
        cell.append(video);
        cell.addEventListener("click", () => {
          openVideoLightbox(videos, index);
        });
        grid.append(cell);
      });
    }

    galleryStills.forEach((still, index) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "drive__video-cell";
      cell.setAttribute(
        "aria-label",
        localized(still.alt) || t("drive.expandScreenshot", { n: index + 1 }),
      );
      const img = document.createElement("img");
      img.className = "drive__video";
      img.src = still.src;
      img.alt = "";
      cell.append(img);
      cell.addEventListener("click", () => openStillLightbox(galleryStills, index));

      if (!still.caption) {
        grid.append(cell);
        return;
      }

      const shot = document.createElement("figure");
      shot.className = "drive__shot";
      const caption = document.createElement("figcaption");
      caption.textContent = localized(still.caption);
      shot.append(cell, caption);
      grid.append(shot);
    });

    driveMedia.append(grid);

    if (videos.length) {
      window.requestAnimationFrame(() => {
        driveMedia.querySelectorAll("video").forEach((video) => {
          video.play().catch(() => {});
        });
      });
    }
  }
}

function geometryKeyframe(box, transform) {
  return {
    left: `${box.left}px`,
    top: `${box.top}px`,
    width: `${box.width}px`,
    height: `${box.height}px`,
    transform,
  };
}

function placeDiskAt(disk, box, transform) {
  disk.style.left = `${box.left}px`;
  disk.style.top = `${box.top}px`;
  disk.style.width = `${box.width}px`;
  disk.style.height = `${box.height}px`;
  disk.style.transform = transform;
}

async function animateDisk(disk, from, to) {
  diskAnimation?.cancel();
  diskAnimation = disk.animate([from, to], {
    duration: MOVE_MS,
    easing: MOVE_EASE,
    fill: "forwards",
  });

  await diskAnimation.finished.catch(() => {});
}

function finishDiskAnimation(disk, { settleFocused = false } = {}) {
  if (diskAnimation) {
    try {
      diskAnimation.commitStyles();
    } catch {
      /* ignore */
    }
    diskAnimation.cancel();
    diskAnimation = null;
  }

  if (!settleFocused) {
    disk.classList.remove("is-focused");
    clearDiskInlineStyles(disk);
  } else if (disk.classList.contains("is-aside")) {
    // Keep measured spacer geometry so the disk stays under the title column.
    disk.style.height = "";
    disk.style.transition = "";
  } else {
    clearDiskInlineStyles(disk);
  }

  disk.style.visibility = "";
}

function bandcampEmbedSrc(albumId) {
  return (
    "https://bandcamp.com/EmbeddedPlayer/album=" +
    encodeURIComponent(albumId) +
    "/size=large/bgcol=000000/linkcol=6dff5c/artwork=small/transparent=true/"
  );
}

function clearReleaseFlip(disk = activeDisk) {
  isDiscFlipped = false;
  body.classList.remove("is-disc-flipped");
  const flipper = disk?.querySelector(".minidisc__flipper");
  if (flipper) flipper.style.transition = "none";
  disk?.classList.remove("is-flipped", "is-embed-live");
  disk?.querySelector(".minidisc__embed-slot")?.remove();
  if (flipper) {
    void flipper.offsetWidth;
    flipper.style.transition = "";
  }
}

function unflipReleaseEmbed() {
  if (!isDiscFlipped || !activeDisk) return;
  clearReleaseFlip(activeDisk);
}

function ensureFlipClose(disk) {
  let button = disk.querySelector(".js-flip-close");
  if (button) return button;

  button = document.createElement("button");
  button.type = "button";
  button.className = "minidisc__flip-close js-flip-close";
  button.setAttribute("aria-label", t("player.close"));
  button.textContent = "×";
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    unflipReleaseEmbed();
  });
  disk.appendChild(button);
  return button;
}

function ensureEmbedSlot(disk, item) {
  let slot = disk.querySelector(".minidisc__embed-slot");
  if (!slot) {
    slot = document.createElement("div");
    slot.className = "minidisc__embed-slot";
    disk.appendChild(slot);
  }

  let iframe = slot.querySelector(".minidisc__embed");
  if (!iframe) {
    iframe = document.createElement("iframe");
    iframe.className = "minidisc__embed";
    iframe.title = `${item.title} — Bandcamp`;
    iframe.loading = "lazy";
    iframe.setAttribute("seamless", "");
    iframe.allow = "autoplay *; clipboard-write *; encrypted-media *";
    iframe.src = bandcampEmbedSrc(item.albumId);
    slot.appendChild(iframe);
  }

  return slot;
}

function flipReleaseEmbed() {
  if (
    !activeDisk ||
    activeItemKind !== "release" ||
    isAnimatingDisk ||
    isLaunching ||
    isDiscFlipped ||
    !activeDisk.classList.contains("is-focused")
  ) {
    return;
  }

  const item = releases[activeItemKey];
  if (!item?.albumId) return;

  // Keep the iframe outside the 3D flip tree — browsers block clicks on
  // iframes nested under preserve-3d / rotateY.
  ensureEmbedSlot(activeDisk, item);
  ensureFlipClose(activeDisk);
  isDiscFlipped = true;
  body.classList.add("is-disc-flipped");
  activeDisk.classList.add("is-flipped");

  const flipper = activeDisk.querySelector(".minidisc__flipper");
  const reveal = () => activeDisk?.classList.add("is-embed-live");
  if (flipper) {
    flipper.addEventListener("transitionend", reveal, { once: true });
    window.setTimeout(reveal, 720);
  } else {
    reveal();
  }
}

async function openDrive(disk) {
  if (isLaunching || !hasEntered || isAnimatingDisk || activeDisk) return;

  const projectKey = disk.dataset.project;
  const releaseKey = disk.dataset.release;
  const itemKey = projectKey || releaseKey;
  const kind = projectKey ? "project" : "release";
  const item = kind === "project" ? projects[projectKey] : releases[releaseKey];
  if (!item) return;

  isAnimatingDisk = true;
  activeItemKey = itemKey;
  activeItemKind = kind;
  activeDisk = disk;

  const card = disk.closest(kind === "project" ? ".project" : ".release");
  const first = disk.getBoundingClientRect();
  const startTransform = readTransform(disk);

  if (kind === "release") {
    const color = getComputedStyle(card).getPropertyValue("--md-color").trim();
    if (color) disk.style.setProperty("--md-color", color);
  }

  diskSpacer = document.createElement("span");
  diskSpacer.className = "disk-spacer";
  diskSpacer.style.width = `${disk.offsetWidth}px`;
  diskSpacer.style.height = `${disk.offsetHeight}px`;
  diskSpacer.setAttribute("aria-hidden", "true");
  diskHomeParent = disk.parentNode;
  diskHomeParent.insertBefore(diskSpacer, disk);

  const projectTone = [...card.classList].find((name) =>
    name.startsWith("project--"),
  );
  diskHoist = document.createElement("div");
  diskHoist.className = projectTone
    ? `disk-hoist ${projectTone}`
    : "disk-hoist";
  diskHoist.setAttribute("aria-hidden", "true");
  document.body.appendChild(diskHoist);
  diskHoist.appendChild(disk);

  document.querySelectorAll(".project, .release").forEach((node) => {
    node.classList.toggle("is-armed", node === card);
  });

  driveCode.textContent = kind === "release" ? "" : localized(item.index);
  driveCode.hidden = kind === "release";
  driveTitle.textContent = item.title;
  driveDescription.hidden = false;
  driveDescription.replaceChildren();
  String(localized(item.description))
    .split("\n")
    .forEach((line, index) => {
      if (index > 0) driveDescription.append(document.createElement("br"));
      driveDescription.append(document.createTextNode(line));
    });
  if (driveHint) driveHint.hidden = kind !== "release";
  driveLaunch.hidden = !item.url && !item.download;
  driveLaunch.dataset.url = item.url || "";
  driveLaunch.dataset.download = item.download || "";
  driveLaunch.dataset.project = kind === "project" ? itemKey : "";
  driveLaunch.dataset.release = kind === "release" ? itemKey : "";
  driveLaunch.textContent = item.download
    ? "download for macOS"
    : item.launchLabel || t("drive.launch");

  if (kind === "project") {
    fillDriveProjectPanel(item);
  } else {
    clearDriveProjectPanel();
  }

  drive.hidden = false;
  drive.classList.add("is-open");
  body.classList.add("is-armed");
  // Lay out the project stage before measuring the disk landing slot.
  if (kind === "project") {
    void drive.offsetWidth;
  }

  const target = getFocusTarget(disk);
  disk.classList.add("is-focused");
  disk.classList.toggle("is-aside", kind === "project");
  placeDiskAt(disk, first, startTransform);

  await animateDisk(
    disk,
    geometryKeyframe(first, startTransform),
    geometryKeyframe(target, target.transform),
  );

  finishDiskAnimation(disk, { settleFocused: true });

  isAnimatingDisk = false;
  if (kind === "release") {
    activeDisk?.setAttribute(
      "aria-label",
      t("release.play", { title: item.title }),
    );
  }
  if (driveLaunch.hidden) {
    document.querySelector(".js-drive-dismiss")?.focus({ preventScroll: true });
  } else {
    driveLaunch.focus({ preventScroll: true });
  }
}

async function closeDrive() {
  if (isLaunching || isAnimatingDisk || !activeDisk) return;

  closeVideoLightbox();
  isAnimatingDisk = true;
  const disk = activeDisk;
  clearReleaseFlip(disk);
  const first = disk.getBoundingClientRect();
  const startTransform = readTransform(disk);
  const homeParent = diskHomeParent || diskSpacer?.parentNode;

  drive.classList.remove("is-open");
  body.classList.remove("is-armed");
  document.querySelectorAll(".project.is-armed, .release.is-armed").forEach((card) => {
    card.classList.remove("is-armed");
  });

  // Park the disk in its archive slot to measure the return target
  if (diskSpacer?.parentNode) {
    diskSpacer.parentNode.insertBefore(disk, diskSpacer);
  } else if (homeParent) {
    homeParent.prepend(disk);
  }

  disk.style.transition = "none";
  disk.style.visibility = "hidden";
  disk.classList.remove("is-focused", "is-aside");
  clearDiskInlineStyles(disk);
  disk.style.transition = "none";

  if (diskSpacer) {
    diskSpacer.remove();
    diskSpacer = null;
  }

  const last = disk.getBoundingClientRect();
  const homeTransform = readTransform(disk);
  const homeNextSibling = disk.nextSibling;

  // Fly back above the overlay
  if (!diskHoist) {
    diskHoist = document.createElement("div");
    diskHoist.className = "disk-hoist";
    diskHoist.setAttribute("aria-hidden", "true");
    document.body.appendChild(diskHoist);
  }
  diskHoist.appendChild(disk);
  disk.classList.add("is-focused");
  placeDiskAt(disk, first, startTransform);
  disk.style.visibility = "";

  await animateDisk(
    disk,
    geometryKeyframe(first, startTransform),
    geometryKeyframe(last, homeTransform),
  );

  finishDiskAnimation(disk);

  if (homeParent) {
    if (homeNextSibling && homeNextSibling.parentNode === homeParent) {
      homeParent.insertBefore(disk, homeNextSibling);
    } else {
      homeParent.appendChild(disk);
    }
  }

  if (disk.dataset.release && releases[disk.dataset.release]) {
    disk.setAttribute(
      "aria-label",
      t("select", { title: releases[disk.dataset.release].title }),
    );
  }

  clearDriveProjectPanel();
  diskHoist?.remove();
  diskHoist = null;
  diskHomeParent = null;
  activeDisk = null;
  activeItemKey = null;
  activeItemKind = null;
  isAnimatingDisk = false;
  drive.hidden = true;
  driveCode.hidden = false;
  driveDescription.hidden = false;
  if (driveHint) driveHint.hidden = true;
  driveLaunch.textContent = t("drive.launch");
  delete driveLaunch.dataset.download;
  delete driveLaunch.dataset.url;
}

function confirmLaunch() {
  if (isLaunching || !activeItemKey || isAnimatingDisk) return;

  const download = driveLaunch.dataset.download;
  if (download) {
    window.open(download, "_blank", "noopener,noreferrer");
    return;
  }

  const item =
    activeItemKind === "release"
      ? releases[activeItemKey]
      : projects[activeItemKey];
  const url = driveLaunch.dataset.url || item?.url || "";
  const host = window.luminodeHost;
  if (!url && !host?.launch) return;

  isLaunching = true;
  closeDialog(aboutModal);
  launchName.textContent = item?.title ?? activeItemKey;
  body.classList.add("is-launching");
  drive.classList.add("is-launching");
  activeDisk?.classList.add("is-launching");

  window.setTimeout(() => {
    if (host?.launch) {
      host.launch({
        kind: activeItemKind,
        id: activeItemKey,
        url,
      });
      isLaunching = false;
      body.classList.remove("is-launching");
      drive.classList.remove("is-launching");
      activeDisk?.classList.remove("is-launching");
      return;
    }
    window.location.assign(url);
  }, 1200);
}

function onPointerDown(event) {
  if (
    !hasEntered ||
    isLaunching ||
    isAnimatingDisk ||
    drive.classList.contains("is-open") ||
    activeDisk ||
    isMobile()
  ) {
    return;
  }
  if (event.button !== undefined && event.button !== 0) return;

  const disk = event.target.closest(".js-select, .js-md-select");
  if (!disk || disk.classList.contains("is-focused")) return;

  const card = disk.closest(".project, .release");
  if (!card) return;

  const point = getPoint(event);
  const startX = Number(card.dataset.dragX || 0);
  const startY = Number(card.dataset.dragY || 0);

  dragState = {
    disk,
    project: card,
    pointerId: event.pointerId,
    originX: point.x,
    originY: point.y,
    startX,
    startY,
    moved: false,
  };

  card.classList.add("is-dragging");
  disk.setPointerCapture?.(event.pointerId);
  event.preventDefault();
}

function onDiskClick(event) {
  const disk = event.currentTarget;

  if (
    disk.classList.contains("is-focused") &&
    activeDisk === disk &&
    activeItemKind === "release"
  ) {
    // Embed / close control handle their own interaction.
    if (
      isDiscFlipped ||
      event.target.closest(
        "iframe, .minidisc__embed, .minidisc__embed-slot, .minidisc__face--back, .js-flip-close",
      )
    ) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    flipReleaseEmbed();
    return;
  }

  if (!isMobile()) return;
  if (
    !hasEntered ||
    isLaunching ||
    isAnimatingDisk ||
    drive.classList.contains("is-open") ||
    activeDisk
  ) {
    return;
  }

  if (!disk || disk.classList.contains("is-focused")) return;
  openDrive(disk);
}

function onPointerMove(event) {
  if (!dragState || event.pointerId !== dragState.pointerId) return;

  const point = getPoint(event);
  const dx = point.x - dragState.originX;
  const dy = point.y - dragState.originY;

  if (Math.hypot(dx, dy) > 6) {
    dragState.moved = true;
  }

  const nextX = dragState.startX + dx;
  const nextY = dragState.startY + dy;
  dragState.project.dataset.dragX = String(nextX);
  dragState.project.dataset.dragY = String(nextY);
  dragState.project.style.setProperty("--drag-x", `${nextX}px`);
  dragState.project.style.setProperty("--drag-y", `${nextY}px`);
}

function onPointerUp(event) {
  if (!dragState || event.pointerId !== dragState.pointerId) return;

  const { disk, project, moved } = dragState;
  project.classList.remove("is-dragging");
  disk.releasePointerCapture?.(event.pointerId);
  dragState = null;

  if (!moved) {
    openDrive(disk);
  }
}

function getPoint(event) {
  if ("clientX" in event) {
    return { x: event.clientX, y: event.clientY };
  }

  const touch = event.touches?.[0] || event.changedTouches?.[0];
  return { x: touch?.clientX ?? 0, y: touch?.clientY ?? 0 };
}

const DISKS_PER_PAGE = 3;
const diskCarousel = document.querySelector(".disk-carousel");
const diskGrid = document.querySelector(".disk-grid");
const diskPrev = document.querySelector(".js-disk-prev");
const diskNext = document.querySelector(".js-disk-next");
let diskPage = 0;

function diskProjects() {
  return [...(diskGrid?.querySelectorAll(".project") ?? [])];
}

function unwrapDiskPages() {
  if (!diskGrid) return;
  diskGrid.querySelectorAll(".disk-page").forEach((page) => {
    page.replaceWith(...page.childNodes);
  });
}

function buildDiskPages() {
  if (!diskGrid || isMobile() || diskGrid.querySelector(".disk-page")) return;
  const projects = diskProjects();
  for (let index = 0; index < projects.length; index += DISKS_PER_PAGE) {
    const page = document.createElement("div");
    page.className = "disk-page";
    page.setAttribute("role", "presentation");
    projects.slice(index, index + DISKS_PER_PAGE).forEach((project) => {
      page.append(project);
    });
    diskGrid.append(page);
  }
}

function syncDiskLayout() {
  if (!diskGrid || !diskCarousel) return;
  if (isMobile()) {
    unwrapDiskPages();
    diskCarousel.classList.remove("is-paged");
    diskGrid.style.removeProperty("--page");
    return;
  }
  buildDiskPages();
  renderDiskCarousel();
}

function diskPageCount() {
  return Math.max(1, Math.ceil(diskProjects().length / DISKS_PER_PAGE));
}

function renderDiskCarousel() {
  if (!diskGrid || !diskCarousel) return;
  const pages = diskPageCount();
  diskPage = Math.min(diskPage, pages - 1);
  diskGrid.style.setProperty("--page", String(diskPage));
  diskCarousel.classList.toggle("is-paged", pages > 1);
  if (diskPrev) diskPrev.disabled = diskPage <= 0;
  if (diskNext) diskNext.disabled = diskPage >= pages - 1;
}

function setDiskPage(next) {
  const pages = diskPageCount();
  diskPage = Math.max(0, Math.min(pages - 1, next));
  renderDiskCarousel();
}

async function openProjectDisk(projectId) {
  const disk = document.querySelector(
    `.js-select[data-project="${CSS.escape(projectId)}"]`,
  );
  if (!disk || isLaunching) return;
  if (activeDisk) await closeDrive();
  if (isAnimatingDisk || activeDisk) return;

  const index = diskProjects().findIndex((card) => card.contains(disk));
  if (!isMobile() && index >= 0 && diskGrid) {
    diskGrid.style.transition = "none";
    setDiskPage(Math.floor(index / DISKS_PER_PAGE));
    void diskGrid.offsetWidth;
    diskGrid.style.transition = "";
  }

  openDrive(disk);
}

const diskViewport = diskCarousel?.querySelector(".disk-carousel__viewport");
let swipeState = null;

function onSwipeStart(event) {
  if (
    isMobile() ||
    diskPageCount() < 2 ||
    !hasEntered ||
    activeDisk ||
    isAnimatingDisk ||
    isLaunching ||
    (event.button !== undefined && event.button !== 0) ||
    event.target.closest(".js-select")
  ) {
    return;
  }

  swipeState = {
    pointerId: event.pointerId,
    originX: event.clientX,
    width: diskViewport.clientWidth,
    dx: 0,
  };
  diskViewport.setPointerCapture?.(event.pointerId);
  diskCarousel.classList.add("is-swiping");
  event.preventDefault();
}

function onSwipeMove(event) {
  if (!swipeState || event.pointerId !== swipeState.pointerId) return;

  let dx = event.clientX - swipeState.originX;
  const atStart = diskPage <= 0 && dx > 0;
  const atEnd = diskPage >= diskPageCount() - 1 && dx < 0;
  if (atStart || atEnd) dx *= 0.3;

  swipeState.dx = dx;
  diskGrid.style.setProperty("--drag-offset", `${dx}px`);
}

function onSwipeEnd(event) {
  if (!swipeState || event.pointerId !== swipeState.pointerId) return;

  const { dx, width } = swipeState;
  swipeState = null;
  diskViewport.releasePointerCapture?.(event.pointerId);
  diskCarousel.classList.remove("is-swiping");
  diskGrid.style.removeProperty("--drag-offset");

  const threshold = Math.min(120, width * 0.12);
  if (dx <= -threshold) setDiskPage(diskPage + 1);
  else if (dx >= threshold) setDiskPage(diskPage - 1);
}

diskViewport?.addEventListener("pointerdown", onSwipeStart);
diskViewport?.addEventListener("pointermove", onSwipeMove);
diskViewport?.addEventListener("pointerup", onSwipeEnd);
diskViewport?.addEventListener("pointercancel", onSwipeEnd);

diskPrev?.addEventListener("click", () => setDiskPage(diskPage - 1));
diskNext?.addEventListener("click", () => setDiskPage(diskPage + 1));
syncDiskLayout();
MOBILE_MQ.addEventListener("change", syncDiskLayout);

document.addEventListener("keydown", (event) => {
  if (!hasEntered) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    event.preventDefault();
    enterStudio({ playBoot: true });
    return;
  }

  if (
    (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
    !isMobile() &&
    currentView === "archive" &&
    !isLaunching &&
    !isAnimatingDisk &&
    !activeDisk &&
    !drive.classList.contains("is-open") &&
    !document.querySelector(".modal[open]")
  ) {
    event.preventDefault();
    setDiskPage(diskPage + (event.key === "ArrowRight" ? 1 : -1));
    return;
  }

  if (event.key !== "Escape") return;
  if (isLaunching || isAnimatingDisk) {
    event.preventDefault();
    return;
  }

  if (drive.classList.contains("is-open") || activeDisk) {
    event.preventDefault();
    closeDrive();
  }
});

document.querySelector(".js-enter")?.addEventListener("click", (event) => {
  event.stopPropagation();
  enterStudio({ playBoot: true });
});

bootScreen?.addEventListener("click", () => {
  enterStudio({ playBoot: true });
});

document.querySelectorAll(".js-interlude").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleInterlude();
  });
});

document.querySelectorAll(".js-about").forEach((button) => {
  button.addEventListener("click", () => {
    openDialog(aboutModal);
  });
});

document.querySelectorAll(".js-nav-music").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (!hasEntered) enterStudio();
    navigate("/music");
  });
});

document.querySelectorAll(".js-nav-archive").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (!hasEntered) enterStudio({ replacePath: false });
    navigate("/software");
  });
});

document.querySelectorAll(".js-nav-engineering").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (!hasEntered) enterStudio({ replacePath: false });
    navigate("/engineering");
  });
});

document.querySelectorAll(".js-home").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    showFront();
  });
});

window.addEventListener("popstate", () => {
  if (currentPath() === "/") {
    if (hasEntered) showFront({ push: false });
    return;
  }

  if (!hasEntered && isAppRoute()) {
    enterStudio({ replacePath: false });
    return;
  }

  applyRoute();
});

document.querySelectorAll(".js-select, .js-md-select").forEach((disk) => {
  disk.addEventListener("pointerdown", onPointerDown);
  disk.addEventListener("pointermove", onPointerMove);
  disk.addEventListener("pointerup", onPointerUp);
  disk.addEventListener("pointercancel", onPointerUp);
  disk.addEventListener("click", onDiskClick);

  if (disk.classList.contains("js-md-select")) {
    disk.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (
        disk.classList.contains("is-focused") &&
        activeDisk === disk &&
        activeItemKind === "release"
      ) {
        if (!isDiscFlipped) flipReleaseEmbed();
        return;
      }
      if (!activeDisk) openDrive(disk);
    });
  }
});

document.querySelector(".js-drive-dismiss").addEventListener("click", closeDrive);
document.querySelector(".js-drive-launch").addEventListener("click", confirmLaunch);
drive.addEventListener("click", (event) => {
  if (event.target === drive) closeDrive();
});

document.querySelectorAll(".modal").forEach((dialog) => {
  dialog.querySelector(".modal__close").addEventListener("click", () => {
    closeDialog(dialog);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
});

videoLightbox?.querySelector(".js-video-lightbox-close")?.addEventListener("click", () => {
  closeVideoLightbox();
});

videoLightbox?.addEventListener("click", (event) => {
  if (event.target === videoLightbox) closeVideoLightbox();
});

videoLightbox?.addEventListener("close", () => {
  clearLightboxVideo();
  clearLightboxStill();
  lightboxPlaylist = [];
  lightboxStills = [];
  lightboxMode = "video";
  lightboxIndexPos = 0;
  setDrivePreviewsPaused(false);
});

lightboxPrev?.addEventListener("click", () => {
  stepLightbox(-1);
});

lightboxNext?.addEventListener("click", () => {
  stepLightbox(1);
});

lightboxVideo?.addEventListener("ended", () => {
  if (lightboxMode !== "video" || lightboxPlaylist.length < 2) return;
  showLightboxVideo(lightboxIndexPos + 1, { autoplay: true });
});

videoLightbox?.addEventListener("keydown", (event) => {
  if (!videoLightbox.open || lightboxCount() < 2) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    stepLightbox(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    stepLightbox(1);
  }
});

applyRoute();

if (isAppRoute()) {
  enterStudio({ replacePath: false });
}