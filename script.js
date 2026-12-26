/* Benji (@benjix) motion primitives adapted from benjilx/cli-kit (MIT License, © 2026 Ben Gordon)
 * Single shared timer loop, document.hidden pause, prefers-reduced-motion fallback. */

const i18n = {
  en: {
    skip: "Skip to content",
    navHackathons: "Hackathons",
    navProjects: "Projects",
    navCredentials: "Credentials",
    navSkills: "Skills",
    navContact: "Contact",
    heroStatus: "Open to AI hackathons & internships · Punjab, India",
    heroTitleA: "AI & ML student building",
    heroTitleB: "practical software, prototypes & hackathon builds.",
    heroLead:
      "Pawel Assavedo — B.Tech in Computer Science & Engineering (AI & ML) at Lovely Professional University (Class of 2028), previously Epitech Benin. Combining systems fundamentals, machine learning, and rapid AI-assisted prototyping.",
    ctaCert: "View PromptWars Certificate",
    replayFx: "↻ Decode",
    heroMeta: "Pre-Final Year · Languages: French (Native / Bilingual), English (Professional) · Open to Gurugram / Remote",
    m1Label: "Languages",
    m1Val: "FR · EN",
    m2Label: "PSO-XGBoost Model",
    m3Label: "Epitech Benin Year 1",
    m3Unit: "projects",
    m4Label: "PromptWars × MacBease",
    m4Val: "Dec 2026",
    hackEyebrow: "Hackathons & Recognition",
    hackTitle: "Featured Event: PromptWars × MacBease",
    toggleReceipt: "Compact view",
    toggleReceiptOpen: "Expand receipt",
    zoomHint: "Click to enlarge",
    pwDate: "December 10, 2026",
    pwDesc:
      "Awarded a Certificate of Participation for actively engaging in the one-day vibe-coding hackathon and deploying a working AI prototype using Google Antigravity.",
    viewCert: "Inspect Certificate",
    driveBackup: "Drive Archive ↗",
    badgeActive: "Registered · Solo",
    oawDesc:
      "Global online hackathon (Devpost, Cognizant AI Lab / MIT NANDA / Mozilla / AWS) building open, interoperable web-native AI agents.",
    bhDesc:
      "100% online hackathon (Unstop) spanning AI, Agentic AI, Vibe Coding, and Web Development.",
    projEyebrow: "Selected Work",
    projTitle: "Projects",
    fAll: "All",
    fAi: "AI & ML",
    fSys: "Systems & CLI",
    fApps: "Web & Apps",
    treeHint: "repo map",
    t1: "EN/FR · Benji motion · GitHub Pages",
    t2: "AES-256-GCM steganography (Web + Android)",
    t3: "TypeScript CLI / TUI fork",
    t4: "Nexus Studio indie showcase",
    t5: "Image-to-audio PWA + Android APK",
    p1Desc:
      "Particle Swarm Optimization framework tuning XGBoost on 150,000 Kaggle Give Me Some Credit records (6.7% default rate). Reached 0.912 AUC-ROC (vs. 0.841 default, 0.876 grid, 0.880 random) and cut search time by 61% (Accuracy 0.9187, F1 0.7125).",
    p2Desc:
      "Offline PNG, WebP, and MP4 steganography utility using AES-256-GCM authenticated encryption, available on web and Android.",
    p3Desc:
      "Image-to-audio synthesis studio with modular sound cartridges, shipped as a Web/PWA interface and Android APK.",
    p4Desc:
      "Containerized computation backend executing 12+ sorting and graph algorithms (Quick/Merge/Heap Sort, Dijkstra, BFS, DFS, Prim, Kruskal) with step-by-step state output and 30+ educational data points per request.",
    p5Desc:
      "TypeScript CLI/TUI fork for terminal-based discovery and download management (personal fork on GitHub).",
    p6Desc:
      "Interactive developer showcase built in HTML, CSS, and vanilla ES6+ JavaScript presenting desktop tools, extensions, and experiments.",
    p7Desc:
      "POSIX-based Unix command-line shell built at Epitech Benin with parsing, built-ins, process execution, environment variables, and signal handling.",
    p8Desc:
      "Portable terminal Sokoban puzzle game written in C with Ncurses, featuring custom map parsing, collision handling, win/loss detection, and instant reset.",
    credEyebrow: "Background",
    credTitle: "Education, Experience & Certifications",
    eduHeading: "Education",
    edu1: "B.Tech in Computer Science & Engineering (AI & ML) · Punjab, India",
    edu2: "First Year in Computer Science (GPA 0.95 · 121-student cohort · 20+ projects) · Cotonou, Benin",
    edu3: "Scientific Baccalaureate (12.5/20) · Cotonou, Benin",
    expHeading: "Experience & Volunteering",
    volTitle: "MFA / Embassy of the Republic of Benin — Summer Intern (Volunteering)",
    vol1: "Supported cultural & artistic activities in New Delhi celebrating the 66th Anniversary of Benin's Independence (Arts & Culture). Awarded an official Certificate of Appreciation.",
    exp1: "Inspected solar panels and panel strings for defects and alignment, supporting manufacturing quality-control procedures.",
    pubHeading: "Featured LinkedIn Post",
    postTitle: "SWOT Analysis & Career Introduction (Benin → India)",
    postDesc: "Video presenting my skills tree and student journey from Benin to Lovely Professional University.",
    postLink: "View LinkedIn Post ↗",
    certHeading: "Certifications & Training",
    holdExpand: "Hold 0.6s (or press Enter) to show all 5",
    holdCollapse: "Hold 0.6s (or press Enter) to collapse",
    skillsEyebrow: "Capabilities",
    skillsTitle: "Technical Stack",
    stickerHint: "Click stickers to pin matching skills",
    skLang: "Languages",
    skCore: "AI / ML & Core",
    skFw: "Frameworks & Libraries",
    skTools: "Tools & Platforms",
    skCreative: "Creative & Languages",
    contactEyebrow: "Get in touch",
    contactTitle: "Let's build something useful.",
    contactText:
      "Available for AI & software hackathons, collaborative prototypes, and internship opportunities.",
    pingLabel: "Draft a quick note",
    pingPlaceholder: "Type a quick note to draft an email…",
    pullPing: "↓ Ping Pawel",
    pullSent: "✦ Ready to send!",
    printBtn: "Print / Save PDF",
    cpTitle: "Live Dual Clocks",
    cpInCity: "IN · India — Jalandhar (LPU)",
    cpBjCity: "BJ · Benin — Cotonou (Epitech)",
    cpPin: "Pin",
    cpPinned: "Pinned",
    cpDiff: "India is 4h 30m ahead of Benin",
    cpScrubLabel: "Preview offset",
    cpNow: "Now",
    cpReset: "Reset to now",
    phaseDawn: "Dawn",
    phaseDay: "Day",
    phaseDusk: "Dusk",
    phaseNight: "Night",
  },
  fr: {
    skip: "Aller au contenu",
    navHackathons: "Hackathons",
    navProjects: "Projets",
    navCredentials: "Parcours",
    navSkills: "Compétences",
    navContact: "Contact",
    heroStatus: "Disponible pour hackathons IA & stages · Pendjab, Inde",
    heroTitleA: "Étudiant IA & ML concevant",
    heroTitleB: "logiciels concrets, prototypes & projets hackathon.",
    heroLead:
      "Pawel Assavedo — B.Tech en informatique (IA & ML) à Lovely Professional University (promotion 2028), ancien étudiant d'Epitech Bénin. Alliance des fondamentaux systèmes, du machine learning et du prototypage rapide assisté par IA.",
    ctaCert: "Voir le certificat PromptWars",
    replayFx: "↻ Décoder",
    heroMeta: "Avant-dernière année · Langues : Français (natif / bilingue), Anglais (professionnel) · Gurugram / Remote",
    m1Label: "Langues",
    m1Val: "FR · EN",
    m2Label: "Modèle PSO-XGBoost",
    m3Label: "Epitech Bénin 1re année",
    m3Unit: "projets",
    m4Label: "PromptWars × MacBease",
    m4Val: "Déc. 2026",
    hackEyebrow: "Hackathons & Distinctions",
    hackTitle: "Événement phare : PromptWars × MacBease",
    toggleReceipt: "Vue compacte",
    toggleReceiptOpen: "Déplier la fiche",
    zoomHint: "Cliquer pour agrandir",
    pwDate: "10 décembre 2026",
    pwDesc:
      "Certificat de participation obtenu pour la journée de hackathon vibe-coding et le déploiement d'un prototype IA fonctionnel avec Google Antigravity.",
    viewCert: "Afficher le certificat",
    driveBackup: "Archive Drive ↗",
    badgeActive: "Inscrit · Solo",
    oawDesc:
      "Hackathon mondial en ligne (Devpost, Cognizant AI Lab / MIT NANDA / Mozilla / AWS) dédié aux agents IA web ouverts et interopérables.",
    bhDesc:
      "Hackathon 100 % en ligne (Unstop) couvrant l'IA, les agents IA, le vibe coding et le développement web.",
    projEyebrow: "Travaux sélectionnés",
    projTitle: "Projets",
    fAll: "Tous",
    fAi: "IA & ML",
    fSys: "Systèmes & CLI",
    fApps: "Web & Apps",
    treeHint: "carte des dépôts",
    t1: "EN/FR · Animations Benji · GitHub Pages",
    t2: "Stéganographie AES-256-GCM (Web + Android)",
    t3: "Fork TypeScript CLI / TUI",
    t4: "Vitrine Nexus Studio",
    t5: "Studio image→audio PWA + APK Android",
    p1Desc:
      "Framework d'optimisation par essaim particulaire (PSO) pour XGBoost sur 150 000 dossiers Kaggle Give Me Some Credit (6,7 % de défaut). 0,912 AUC-ROC (contre 0,841 par défaut, 0,876 grid, 0,880 random) et temps de recherche réduit de 61 % (exactitude 0,9187, F1 0,7125).",
    p2Desc:
      "Outil de stéganographie hors ligne PNG, WebP et MP4 avec chiffrement authentifié AES-256-GCM (web et Android).",
    p3Desc:
      "Studio de synthèse image-vers-audio à cartouches modulaires, livré en Web/PWA et APK Android.",
    p4Desc:
      "Backend conteneurisé exécutant 12+ algorithmes de tri et de graphes (Quick/Merge/Heap, Dijkstra, BFS, DFS, Prim, Kruskal) avec états pas à pas et 30+ indicateurs pédagogiques par requête.",
    p5Desc:
      "Fork TypeScript CLI/TUI pour la recherche et le suivi de téléchargements dans le terminal.",
    p6Desc:
      "Vitrine interactive en HTML, CSS et JavaScript ES6+ présentant outils desktop, extensions et expériences.",
    p7Desc:
      "Shell Unix POSIX développé à Epitech Bénin : parsing, commandes internes, exécution de processus, variables d'environnement et signaux.",
    p8Desc:
      "Jeu Sokoban portable en terminal (C et Ncurses) avec parsing de cartes, collisions, victoire/défaite et réinitialisation instantanée.",
    credEyebrow: "Parcours",
    credTitle: "Formation, Expérience & Certifications",
    eduHeading: "Formation",
    edu1: "B.Tech Informatique (IA & ML) · Pendjab, Inde",
    edu2: "1re année informatique (GPA 0,95 · promo de 121 étudiants · 20+ projets) · Cotonou, Bénin",
    edu3: "Baccalauréat Scientifique (12,5/20) · Cotonou, Bénin",
    expHeading: "Expérience & Bénévolat",
    volTitle: "MFA / Ambassade de la République du Bénin — Stagiaire été (bénévolat)",
    vol1: "Contribution aux activités culturelles et artistiques à New Delhi pour le 66e anniversaire de l'indépendance du Bénin (Arts & Culture). Certificat officiel d'appréciation décerné par l'Ambassade.",
    exp1: "Contrôle qualité de panneaux solaires (défauts, alignement et respect des procédures industrielles).",
    pubHeading: "Publication LinkedIn",
    postTitle: "Analyse SWOT & présentation de parcours (Bénin → Inde)",
    postDesc: "Vidéo présentant mon arbre de compétences et mon parcours étudiant du Bénin à Lovely Professional University.",
    postLink: "Voir le post LinkedIn ↗",
    certHeading: "Certifications & Formations",
    holdExpand: "Maintenir 0,6 s (ou Entrée) pour tout voir (5)",
    holdCollapse: "Maintenir 0,6 s (ou Entrée) pour replier",
    skillsEyebrow: "Savoir-faire",
    skillsTitle: "Stack technique",
    stickerHint: "Cliquez sur les stickers pour épingler",
    skLang: "Langages",
    skCore: "IA / ML & Fondamentaux",
    skFw: "Frameworks & Bibliothèques",
    skTools: "Outils & Plateformes",
    skCreative: "Créatif & Langues",
    contactEyebrow: "Contact",
    contactTitle: "Construisons quelque chose d'utile.",
    contactText:
      "Disponible pour les hackathons IA & logiciel, les prototypes collaboratifs et les stages.",
    pingLabel: "Rédiger une note rapide",
    pingPlaceholder: "Écrivez un message rapide…",
    pullPing: "↓ Appeler Pawel",
    pullSent: "✦ Prêt à envoyer !",
    printBtn: "Imprimer / Enregistrer PDF",
    cpTitle: "Horloges en direct",
    cpInCity: "IN · Inde — Jalandhar (LPU)",
    cpBjCity: "BJ · Bénin — Cotonou (Epitech)",
    cpPin: "Épingler",
    cpPinned: "Épinglée",
    cpDiff: "L'Inde a 4h30 d'avance sur le Bénin",
    cpScrubLabel: "Simuler un décalage",
    cpNow: "Maintenant",
    cpReset: "Revenir à l'heure",
    phaseDawn: "Aube",
    phaseDay: "Jour",
    phaseDusk: "Crépuscule",
    phaseNight: "Nuit",
  },
};

// Exact noise alphabet from benjilx/cli-kit/print.js (Copyright (c) 2026 Ben Gordon)
const NOISE = "#%&$?!/<>*+=";

const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeLabel = themeToggle.querySelector(".theme-label");
const langToggle = document.getElementById("langToggle");
const motionToggle = document.getElementById("motionToggle");

const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let paused = reduced;
let currentLang = "en";
let decodeT0 = performance.now();
let clockReady = false;

function currentDict() { return i18n[currentLang] || i18n.en; }

function esc(s) {
  return String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
}

function hash(a, b) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// Theme & Language
function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
  try { localStorage.setItem("pa-theme", theme); } catch (_) {}
}

function applyLang(lang) {
  currentLang = lang === "fr" ? "fr" : "en";
  const dict = currentDict();
  html.setAttribute("lang", currentLang);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });
  langToggle.textContent = currentLang === "en" ? "FR" : "EN";
  updateReceiptLabel();
  updateHoldLabel();
  updateStatusText();
  if (clockReady) updateClockDial(false);
  decodeT0 = performance.now();
  try { localStorage.setItem("pa-lang", currentLang); } catch (_) {}
}

// @benjix #1: Status Morph
const morphStates = [
  { key: "open", en: "Open to AI hackathons & internships · Punjab, India", fr: "Disponible hackathons IA & stages · Pendjab, Inde" },
  { key: "building", en: "Building solo AI & Vibe-Coding prototypes", fr: "Prototypage solo IA & Vibe Coding en cours" },
  { key: "shipping", en: "Shipping on GitHub · Open Agentic Web & Bengaluru Hacks", fr: "Actif sur GitHub · Open Agentic Web & Bengaluru Hacks" },
];
let morphIdx = 0;
const statusMorph = document.getElementById("statusMorph");
const statusMorphText = document.getElementById("statusMorphText");

function updateStatusText() {
  const st = morphStates[morphIdx];
  statusMorph.dataset.state = st.key;
  statusMorphText.textContent = st[currentLang];
}
statusMorph.addEventListener("click", () => {
  morphIdx = (morphIdx + 1) % morphStates.length;
  updateStatusText();
});

// @benjix #4: Receipt-to-Row toggle
const receiptCard = document.getElementById("receiptCard");
const toggleReceiptBtn = document.getElementById("toggleReceiptBtn");
function updateReceiptLabel() {
  const d = currentDict();
  toggleReceiptBtn.textContent = receiptCard.classList.contains("is-row") ? d.toggleReceiptOpen : d.toggleReceipt;
}
toggleReceiptBtn.addEventListener("click", () => {
  receiptCard.classList.toggle("is-row");
  updateReceiptLabel();
});

// @benjix #5: Adaptive Tabs (clicked tabs grow proportionally)
const tabCounts = { all: 1, ai: 1, systems: 1, apps: 1 };
function renderAdaptiveTabs() {
  document.querySelectorAll(".filter-btn").forEach((b) => {
    const c = tabCounts[b.dataset.filter] || 1;
    const grow = Math.min(6, c - 1);
    b.style.paddingInline = `${0.95 + grow * 0.16}rem`;
    b.style.fontSize = `${0.88 + grow * 0.03}rem`;
  });
}
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    tabCounts[filter] = (tabCounts[filter] || 1) + 1;
    renderAdaptiveTabs();
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".projects-grid .card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});
document.getElementById("resetTabsBtn").addEventListener("click", () => {
  Object.keys(tabCounts).forEach((k) => { tabCounts[k] = 1; });
  renderAdaptiveTabs();
});

// @benjix #8: Animated File Tree
const treeToggle = document.getElementById("treeToggle");
const treeKids = document.getElementById("treeKids");
const treeChevron = document.getElementById("treeChevron");
treeToggle.addEventListener("click", () => {
  const closed = treeKids.classList.toggle("closed");
  treeChevron.textContent = closed ? "▸" : "▾";
  treeToggle.setAttribute("aria-expanded", String(!closed));
});

// @benjix #3: Hold-to-Expand Certifications — Outlined Transparent Pixel Fill (Enter/Space accessible)
const certList = document.getElementById("certList");
const holdBtn = document.getElementById("holdCertBtn");
const holdFill = document.getElementById("holdFill");
const holdCtx = holdFill && holdFill.getContext ? holdFill.getContext("2d") : null;
const holdLabel = document.getElementById("holdLabel");
let holdRaf = 0, holdStart = 0, holdClearTimer = 0, certsExpanded = false;
let holdGrid = null;

function isPointInsideCapsule(px, py, w, h, inset) {
  const r = h / 2;
  const maxR = Math.max(0, r - inset);
  const clampedX = Math.max(r, Math.min(w - r, px));
  const dx = px - clampedX;
  const dy = py - r;
  return (dx * dx + dy * dy) <= (maxR * maxR);
}

function buildHoldGrid() {
  if (!holdFill || !holdCtx) return null;
  const w = Math.max(1, Math.round(holdFill.clientWidth || holdBtn.clientWidth));
  const h = Math.max(1, Math.round(holdFill.clientHeight || holdBtn.clientHeight));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  holdFill.width = Math.round(w * dpr);
  holdFill.height = Math.round(h * dpr);
  holdCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cell = 9;
  const gap = 2;
  const size = cell - gap;
  const inset = 5; // strict safety margin so no pixel touches/escapes the rounded pill contour
  const cols = Math.floor((w - inset * 2) / cell);
  const rows = Math.max(1, Math.floor((h - inset * 2) / cell));
  const offsetX = Math.round((w - (cols * cell - gap)) / 2);
  const offsetY = Math.round((h - (rows * cell - gap)) / 2);

  // Strictly Javi-inspired blue / gray / black outline palette
  const isLight = html.getAttribute("data-theme") === "light";
  const palette = isLight
    ? ["#0066cc", "#0a84ff", "#0066cc", "#58585f", "#8a8a92", "#0a0a0c"]
    : ["#0a84ff", "#3d9bff", "#0a84ff", "#8e8e96", "#58585f", "#050507"];

  const raw = [];
  let minX = Infinity, maxX = -Infinity;
  for (let c = 0; c < cols; c++) {
    for (let row = 0; row < rows; row++) {
      const x = offsetX + c * cell;
      const y = offsetY + row * cell;
      // Only include pixels whose all 4 corners lie strictly inside the capsule
      const fits =
        isPointInsideCapsule(x, y, w, h, inset) &&
        isPointInsideCapsule(x + size, y, w, h, inset) &&
        isPointInsideCapsule(x, y + size, w, h, inset) &&
        isPointInsideCapsule(x + size, y + size, w, h, inset);
      if (!fits) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      const n = hash(c, row);
      const tone = Math.floor(hash(c + 31, row + 17) * palette.length);
      raw.push({ x, y, size, color: palette[tone], n });
    }
  }
  const spanX = Math.max(1, maxX - minX);
  const cells = raw.map((px) => ({
    x: px.x,
    y: px.y,
    size: px.size,
    color: px.color,
    threshold: ((px.x - minX) / spanX) * 0.76 + px.n * 0.20,
  }));
  return { w, h, cells };
}

function clipCapsule(ctx, w, h) {
  const r = h / 2;
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(0.5, 0.5, w - 1, h - 1, r);
  } else {
    ctx.arc(r, r, r - 0.5, Math.PI / 2, Math.PI * 1.5);
    ctx.lineTo(w - r, 0.5);
    ctx.arc(w - r, r, r - 0.5, -Math.PI / 2, Math.PI / 2);
    ctx.closePath();
  }
  ctx.clip();
}

function drawHoldPixels(p) {
  if (!holdCtx || !holdGrid) return;
  const { w, h, cells } = holdGrid;
  holdCtx.clearRect(0, 0, w, h);
  if (p <= 0) return;

  holdCtx.save();
  clipCapsule(holdCtx, w, h);
  holdCtx.lineWidth = 1.25;
  for (let i = 0; i < cells.length; i++) {
    const px = cells[i];
    const diff = p - px.threshold;
    if (diff < 0) continue;
    const edge = Math.min(1, diff / 0.14);
    const scale = 0.58 + edge * 0.42;
    const s = px.size * scale;
    const ox = px.x + (px.size - s) / 2;
    const oy = px.y + (px.size - s) / 2;
    // Strictly transparent pixel interior — blue / gray / black outline only
    holdCtx.globalAlpha = edge < 1 ? 1 : 0.85;
    holdCtx.strokeStyle = px.color;
    holdCtx.strokeRect(Math.round(ox) + 0.5, Math.round(oy) + 0.5, Math.max(1, Math.round(s) - 1), Math.max(1, Math.round(s) - 1));
  }
  holdCtx.restore();
  holdCtx.globalAlpha = 1;
}

function clearHoldPixels() {
  if (holdCtx && holdGrid) holdCtx.clearRect(0, 0, holdGrid.w, holdGrid.h);
}

function updateHoldLabel() {
  const d = currentDict();
  holdLabel.textContent = certsExpanded ? d.holdCollapse : d.holdExpand;
}
function toggleCerts() {
  certsExpanded = !certsExpanded;
  certList.classList.toggle("collapsed", !certsExpanded);
  holdBtn.setAttribute("aria-expanded", String(certsExpanded));
  updateHoldLabel();
}
function startHold() {
  if (paused) { toggleCerts(); return; }
  clearTimeout(holdClearTimer);
  cancelAnimationFrame(holdRaf);
  holdGrid = buildHoldGrid();
  holdStart = performance.now();
  const step = () => {
    const p = Math.min(1, (performance.now() - holdStart) / 600);
    drawHoldPixels(p);
    if (p < 1) holdRaf = requestAnimationFrame(step);
    else {
      drawHoldPixels(1);
      toggleCerts();
      holdClearTimer = setTimeout(clearHoldPixels, 150);
    }
  };
  holdRaf = requestAnimationFrame(step);
}
function endHold() {
  cancelAnimationFrame(holdRaf);
  clearTimeout(holdClearTimer);
  clearHoldPixels();
}
holdBtn.addEventListener("pointerdown", startHold);
["pointerup", "pointerleave", "pointercancel"].forEach((ev) => holdBtn.addEventListener(ev, endHold));
holdBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleCerts(); }
});

// @benjix #6: Tactile Skill Stickers
document.querySelectorAll(".sticker").forEach((st) => {
  st.addEventListener("click", () => {
    st.classList.toggle("on");
    const base = st.textContent.replace(" ✓", "");
    st.textContent = st.classList.contains("on") ? `${base} ✓` : base;
  });
});

// @benjix #2: Typing dots per letter
const pingInput = document.getElementById("pingInput");
const dotsStrip = document.getElementById("dotsStrip");
const dotPalette = ["var(--text)", "var(--blue)", "var(--accent)"];
pingInput.addEventListener("input", () => {
  dotsStrip.innerHTML = "";
  const len = Math.min(64, pingInput.value.length);
  for (let i = 0; i < len; i++) {
    const dot = document.createElement("i");
    dot.style.background = dotPalette[i % dotPalette.length];
    dotsStrip.appendChild(dot);
  }
});

// @benjix #7: Pull-to-Ping CTA -> opens pre-filled mailto
const pullPingBtn = document.getElementById("pullPingBtn");
pullPingBtn.addEventListener("click", () => {
  const note = pingInput.value.trim();
  const d = currentDict();
  pullPingBtn.classList.add("pulled");
  pullPingBtn.textContent = d.pullSent;
  setTimeout(() => {
    const body = encodeURIComponent(note || (currentLang === "fr" ? "Bonjour Pawel," : "Hi Pawel,"));
    window.location.href = `mailto:assavedop@gmail.com?subject=${encodeURIComponent("Hackathon / Collaboration")}&body=${body}`;
    pullPingBtn.classList.remove("pulled");
    pullPingBtn.textContent = d.pullPing;
  }, 450);
});

// Lightbox modal
const certModal = document.getElementById("certModal");
function openModal() { certModal.hidden = false; document.body.style.overflow = "hidden"; }
function closeModal() { certModal.hidden = true; document.body.style.overflow = ""; }
[document.getElementById("openCertModal"), document.getElementById("openCertModalBtn")].forEach((b) => b && b.addEventListener("click", openModal));
certModal.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !certModal.hidden) closeModal(); });

// Print / PDF
document.getElementById("printBtn").addEventListener("click", () => window.print());

// One-shot Benji print.js "decode" reveal only (no idle looping spinners or bouncing bars)
let decodeRaf = 0;
let lastDecodeFrame = 0;
const decodeHeadline = document.getElementById("decodeHeadline");

function runDecodeOnce() {
  cancelAnimationFrame(decodeRaf);
  const target = currentDict().heroTitleB;
  if (paused || document.hidden) {
    decodeHeadline.textContent = target;
    return;
  }
  decodeT0 = performance.now();
  const duration = 0.25 + target.length * 0.022;
  const step = (now) => {
    if (paused || document.hidden) {
      decodeHeadline.textContent = target;
      return;
    }
    const elapsed = (now - decodeT0) / 1000;
    if (elapsed >= duration) {
      decodeHeadline.textContent = target;
      return;
    }
    if (now - lastDecodeFrame >= 45) {
      lastDecodeFrame = now;
      const f = Math.floor(now / 60);
      let out = "";
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (ch === " " || elapsed > 0.08 + i * 0.02) {
          out += esc(ch);
        } else {
          const n = NOISE[Math.floor(hash(i, f) * NOISE.length)];
          const cls = hash(i + 17, f) > 0.5 ? "fx-a" : "fx-b";
          out += `<span class="${cls}">${esc(n)}</span>`;
        }
      }
      decodeHeadline.innerHTML = out;
    }
    decodeRaf = requestAnimationFrame(step);
  };
  decodeRaf = requestAnimationFrame(step);
}

document.getElementById("replayDecodeBtn").addEventListener("click", () => {
  if (paused) {
    paused = false;
    motionToggle.textContent = "⏸";
  }
  runDecodeOnce();
});

motionToggle.addEventListener("click", () => {
  paused = !paused;
  motionToggle.textContent = paused ? "▶" : "⏸";
  if (paused) {
    cancelAnimationFrame(decodeRaf);
    decodeHeadline.textContent = currentDict().heroTitleB;
    document.documentElement.classList.remove("pointer-on");
  } else if (enableSpringPointer) {
    document.documentElement.classList.add("pointer-on");
  }
});
if (paused) motionToggle.textContent = "▶";

// Initialize saved prefs
const savedTheme = (() => { try { return localStorage.getItem("pa-theme"); } catch (_) { return null; } })();
const savedLang = (() => { try { return localStorage.getItem("pa-lang"); } catch (_) { return null; } })();
applyTheme(savedTheme === "light" ? "light" : "dark");
applyLang(savedLang === "fr" ? "fr" : "en");
themeToggle.addEventListener("click", () => applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark"));
langToggle.addEventListener("click", () => { applyLang(currentLang === "en" ? "fr" : "en"); runDecodeOnce(); });

// Run decode reveal once on load, then stay completely still
runDecodeOnce();

/* ============================================================
   javii.es Tactile Primitives (zero-dependency, reduced-motion safe)
   1. 240Hz 7-channel damped spring cursor with magnetic pill/circle pull
   2. Custom vivid-blue line-merged selection bands & bar-dot handles
   3. OKLCH stepped block glitch text (aria-hidden char spans)
   4. Dual-timezone 24h Sky-Dial clock (IST Jalandhar / WAT Cotonou)
   5. Subtle bottom-arrival footer bounce
   ============================================================ */

const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
const enableSpringPointer = isFinePointer && !reduced;

// 1. 240Hz 7-Channel Spring Cursor
const cursorEl = document.getElementById("springCursor");
function makeSpring(val, stiffness, damping) {
  return { x: val, v: 0, target: val, k: stiffness, d: damping };
}
function stepSpring(s, dt) {
  const a = -s.k * (s.x - s.target) - s.d * s.v;
  s.v += a * dt;
  s.x += s.v * dt;
}

if (enableSpringPointer && cursorEl) {
  const sx = makeSpring(-100, 560, 38);
  const sy = makeSpring(-100, 560, 38);
  const sw = makeSpring(18, 480, 32);
  const sh = makeSpring(18, 480, 32);
  const sr = makeSpring(9, 480, 32);
  const so = makeSpring(0, 800, 40);
  const sc = makeSpring(1, 800, 40);

  let mx = -100, my = -100, isDown = false, hasMoved = false, inNative = false;
  let hoveredEl = null, lastPullEl = null;

  function clearPull() {
    if (lastPullEl) { lastPullEl.style.translate = ""; lastPullEl = null; }
  }

  function refreshPointerClass() {
    document.documentElement.classList.toggle("pointer-on", !paused && !document.hidden);
  }
  refreshPointerClass();

  document.addEventListener("pointermove", (e) => {
    if (paused) return;
    mx = e.clientX; my = e.clientY;
    if (!hasMoved) {
      hasMoved = true;
      sx.x = mx; sy.x = my;
    }
    const target = e.target;
    if (target && target.closest("input, textarea, [data-native-cursor]")) {
      inNative = true; hoveredEl = null; clearPull(); so.target = 0;
      cursorEl.classList.remove("is-hover", "is-media", "is-down");
      return;
    }
    inNative = false;
    // Check inner [data-pointer] first so clock dial stays circle while readout pill stays pill
    const specific = target ? target.closest("[data-pointer]") : null;
    hoveredEl = specific || (target ? target.closest("a[href], button:not(:disabled), [role='button']") : null);
    if (hoveredEl !== lastPullEl) clearPull();
  }, { passive: true });

  document.addEventListener("pointerdown", () => { isDown = true; }, { passive: true });
  document.addEventListener("pointerup", () => { isDown = false; }, { passive: true });
  document.addEventListener("pointerleave", () => {
    inNative = false; hoveredEl = null; clearPull(); so.target = 0;
    cursorEl.classList.remove("is-hover", "is-media", "is-down");
  });

  function getComputedRadiusPx(el, w, h) {
    const raw = getComputedStyle(el).borderTopLeftRadius || "0px";
    if (raw.includes("%")) return (parseFloat(raw) / 100) * Math.min(w, h);
    return Math.min(parseFloat(raw) || 0, Math.min(w, h) / 2);
  }

  let prev = performance.now();
  function cursorLoop(now) {
    const rawDt = Math.min(0.05, Math.max(0.001, (now - prev) / 1000));
    prev = now;
    if (!paused && !document.hidden && hasMoved) {
      if (hoveredEl && document.body.contains(hoveredEl)) {
        const r = hoveredEl.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const kind = hoveredEl.dataset.pointer;
        const elRadius = getComputedRadiusPx(hoveredEl, r.width, r.height);
        const isSquare = Math.abs(r.width - r.height) <= 6;
        const isCircle = kind === "circle" || (isSquare && elRadius >= Math.min(r.width, r.height) / 2 - 2);
        const isPill = !isCircle && elRadius >= r.height / 2 - 2;
        const isMedia = kind === "media";
        cursorEl.classList.toggle("is-media", isMedia);
        cursorEl.classList.toggle("is-hover", !isMedia);
        cursorEl.classList.toggle("is-down", isDown);

        if (isMedia) {
          // Clear outlined frame hugging media edges with zero zoom or blur
          sw.target = r.width + 4;
          sh.target = r.height + 4;
          sr.target = elRadius + 2;
          sx.target = cx;
          sy.target = cy;
          so.target = isDown ? 1 : 0.92;
        } else if (isCircle) {
          // Exact circular outlined halo hugging circular dials & icon buttons
          const size = Math.max(r.width, r.height) + 6;
          const dx = Math.max(-1.5, Math.min(1.5, (mx - cx) * 0.1));
          const dy = Math.max(-1.5, Math.min(1.5, (my - cy) * 0.1));
          sw.target = size;
          sh.target = size;
          sr.target = size / 2;
          sx.target = cx + dx;
          sy.target = cy + dy;
          hoveredEl.style.translate = `${(dx * 0.45).toFixed(2)}px ${(dy * 0.45).toFixed(2)}px`;
          lastPullEl = hoveredEl;
          so.target = 1;
        } else if (isPill) {
          // Exact capsule/pill contour matching buttons, tags, stickers & tz-readout
          const padX = 6, padY = 4;
          const dx = Math.max(-2, Math.min(2, (mx - cx) * 0.06));
          const dy = Math.max(-1.2, Math.min(1.2, (my - cy) * 0.08));
          sw.target = r.width + padX;
          sh.target = r.height + padY;
          sr.target = (r.height + padY) / 2;
          sx.target = cx + dx;
          sy.target = cy + dy;
          hoveredEl.style.translate = `${(dx * 0.4).toFixed(2)}px ${(dy * 0.4).toFixed(2)}px`;
          lastPullEl = hoveredEl;
          so.target = 1;
        } else {
          // Exact computed border-radius for text links & cards
          const padX = 8, padY = 4;
          const dx = Math.max(-1.5, Math.min(1.5, (mx - cx) * 0.05));
          const dy = Math.max(-1, Math.min(1, (my - cy) * 0.06));
          sw.target = r.width + padX;
          sh.target = r.height + padY;
          sr.target = Math.max(6, elRadius > 0 ? elRadius + 2 : 8);
          sx.target = cx + dx;
          sy.target = cy + dy;
          hoveredEl.style.translate = `${(dx * 0.35).toFixed(2)}px ${(dy * 0.35).toFixed(2)}px`;
          lastPullEl = hoveredEl;
          so.target = 1;
        }
      } else {
        cursorEl.classList.remove("is-media", "is-hover");
        cursorEl.classList.toggle("is-down", isDown && !inNative);
        sw.target = 16; sh.target = 16; sr.target = 8;
        sx.target = mx; sy.target = my;
        so.target = inNative ? 0 : (isDown ? 1 : 0.9);
      }
      if (isDown && hoveredEl && document.body.contains(hoveredEl)) {
        const wNow = hoveredEl.getBoundingClientRect().width;
        sc.target = wNow > 160 ? 0.992 : (hoveredEl.dataset.pointer ? 0.975 : 0.965);
      } else if (isDown) {
        sc.target = 0.96;
      } else {
        sc.target = 1;
      }

      const steps = Math.min(8, Math.max(1, Math.ceil(rawDt * 240)));
      const sdt = rawDt / steps;
      for (let i = 0; i < steps; i++) {
        stepSpring(sx, sdt); stepSpring(sy, sdt);
        stepSpring(sw, sdt); stepSpring(sh, sdt);
        stepSpring(sr, sdt); stepSpring(so, sdt); stepSpring(sc, sdt);
      }

      const w = Math.max(4, sw.x), h = Math.max(4, sh.x);
      cursorEl.style.width = `${w.toFixed(1)}px`;
      cursorEl.style.height = `${h.toFixed(1)}px`;
      cursorEl.style.borderRadius = `${Math.max(2, sr.x).toFixed(1)}px`;
      cursorEl.style.opacity = `${Math.max(0, Math.min(1, so.x)).toFixed(3)}`;
      cursorEl.style.transform = `translate3d(${(sx.x - w / 2).toFixed(1)}px, ${(sy.x - h / 2).toFixed(1)}px, 0) scale(${sc.x.toFixed(3)})`;
    } else if (paused) {
      cursorEl.style.opacity = "0";
      clearPull();
    }
    requestAnimationFrame(cursorLoop);
  }
  requestAnimationFrame(cursorLoop);
}

// 2. Custom Vivid-Blue Selection Bands & Handles
const selOverlay = document.getElementById("selOverlay");
function renderSelection() {
  if (!selOverlay || !enableSpringPointer || paused) return;
  const sel = window.getSelection();
  selOverlay.innerHTML = "";
  if (!sel || sel.isCollapsed || !sel.rangeCount) return;
  const range = sel.getRangeAt(0);
  const raw = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
  if (!raw.length) return;
  // Line-merge adjacent rects
  const merged = [];
  for (const r of raw) {
    const mid = r.top + r.height / 2;
    const prev = merged[merged.length - 1];
    if (prev && Math.abs((prev.top + prev.height / 2) - mid) < prev.height / 2 && (r.left - prev.right) < 14 && r.left >= prev.left - 4) {
      prev.right = Math.max(prev.right, r.right);
      prev.left = Math.min(prev.left, r.left);
      prev.top = Math.min(prev.top, r.top);
      prev.bottom = Math.max(prev.bottom, r.bottom);
      prev.width = prev.right - prev.left;
      prev.height = prev.bottom - prev.top;
    } else {
      merged.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height });
    }
  }
  for (const b of merged) {
    const div = document.createElement("div");
    div.className = "sel-band";
    div.style.cssText = `left:${b.left}px;top:${b.top - 2}px;width:${b.width}px;height:${b.height + 4}px;`;
    selOverlay.appendChild(div);
  }
  const first = merged[0], last = merged[merged.length - 1];
  const hStart = document.createElement("div");
  hStart.className = "sel-handle start";
  hStart.style.cssText = `left:${first.left}px;top:${first.top - 2}px;height:${first.height + 4}px;`;
  const hEnd = document.createElement("div");
  hEnd.className = "sel-handle end";
  hEnd.style.cssText = `left:${last.right}px;top:${last.top - 2}px;height:${last.height + 4}px;`;
  selOverlay.appendChild(hStart);
  selOverlay.appendChild(hEnd);
}
document.addEventListener("selectionchange", renderSelection);
window.addEventListener("scroll", renderSelection, { passive: true });
window.addEventListener("resize", renderSelection, { passive: true });

// 3. OKLCH Stepped Block Glitch Hover Text (aria-hidden char spans)
document.querySelectorAll(".glitch-word").forEach((el) => {
  const txt = el.dataset.glitch || el.textContent;
  el.textContent = "";
  let hue = 12;
  [...txt].forEach((ch, idx) => {
    const span = document.createElement("span");
    span.className = "glitch-ch";
    span.setAttribute("aria-hidden", "true");
    span.textContent = ch === " " ? "\u00A0" : ch;
    span.style.setProperty("--h", String(hue % 360));
    span.style.setProperty("--r", String(idx % 9));
    hue += 11;
    el.appendChild(span);
  });
});

// 4. Interactive Dual-Timezone 24h Sky-Dial Clocks (India IST / Benin WAT)
const ZONES = [
  { code: "IST", cc: "IN", en: "India", fr: "Inde", tz: "Asia/Kolkata", city: "Jalandhar", faceId: "dialFaceIn", hId: "dialHourIn", mId: "dialMinIn", sId: "dialSecIn", timeId: "timeIn", dateId: "dateIn", phaseId: "phaseIn", cardId: "zoneIndia" },
  { code: "WAT", cc: "BJ", en: "Benin", fr: "Bénin", tz: "Africa/Porto-Novo", city: "Cotonou", faceId: "dialFaceBj", hId: "dialHourBj", mId: "dialMinBj", sId: "dialSecBj", timeId: "timeBj", dateId: "dateBj", phaseId: "phaseBj", cardId: "zoneBenin" },
];
let zoneIdx = 0;
let peekIdx = null; // non-null while hovering header clock to preview the other country with matrix motion
let offsetMinutes = 0;
let use12h = (() => { try { return localStorage.getItem("pa-12h") === "1"; } catch (_) { return false; } })();

const dialFace = document.getElementById("dialFace");
const dialBlur = document.getElementById("dialBlur");
const dialHour = document.getElementById("dialHour");
const dialMin = document.getElementById("dialMin");
const tzLabel = document.getElementById("tzLabel");
const clockPanel = document.getElementById("clockPanel");
const skyDialBtn = document.getElementById("skyDialBtn");
const tzToggle = document.getElementById("tzToggle");
const fmtToggle = document.getElementById("fmtToggle");
const timeOffsetSlider = document.getElementById("timeOffsetSlider");
const scrubReadout = document.getElementById("scrubReadout");
const SCRAMBLE = "0123456789ABCDEFX/#*+_-:=<>";
let scrambleTimer = 0;

// javii.es 24h Sky-Dial timewarp physics (up to 21,600 s/s + conic blur arc + 1.42x scale spring)
let dialHovered = false;
let dialTimeSec = 0;   // animated virtual seconds in day (continuous while spinning)
let dialTargetSec = 0; // real seconds for active (pinned or peeked) zone
let dialVel = 0;       // s/s
let dialScale = 1;
let dialScaleV = 0;
let dialRaf = 0;
let dialLastT = 0;

function lerp(a, b, t) { return a + (b - a) * t; }
function lerpRgb(c1, c2, t) {
  return `rgb(${Math.round(lerp(c1[0], c2[0], t))}, ${Math.round(lerp(c1[1], c2[1], t))}, ${Math.round(lerp(c1[2], c2[2], t))})`;
}

// Continuous 24h sky color interpolation (dawn / day / dusk / night)
function smoothSkyGradient(hourFloat) {
  const h = ((hourFloat % 24) + 24) % 24;
  const stops = [
    { h: 0,  top: [20, 32, 58],   bot: [10, 10, 12] },
    { h: 5,  top: [44, 34, 68],   bot: [10, 10, 12] },
    { h: 6.5,top: [255, 149, 0],  bot: [59, 39, 77] },
    { h: 9,  top: [10, 132, 255], bot: [22, 54, 92] },
    { h: 15, top: [36, 148, 255], bot: [20, 48, 84] },
    { h: 17.5,top:[255, 107, 43], bot: [43, 35, 64] },
    { h: 19.5,top:[28, 44, 74],   bot: [10, 10, 12] },
    { h: 24, top: [20, 32, 58],   bot: [10, 10, 12] },
  ];
  let a = stops[0], b = stops[stops.length - 1];
  for (let i = 0; i < stops.length - 1; i++) {
    if (h >= stops[i].h && h <= stops[i + 1].h) { a = stops[i]; b = stops[i + 1]; break; }
  }
  const t = b.h === a.h ? 0 : (h - a.h) / (b.h - a.h);
  return `radial-gradient(circle at 35% 30%, ${lerpRgb(a.top, b.top, t)}, ${lerpRgb(a.bot, b.bot, t)} 72%)`;
}

function paintHeaderDial(sec, scaleVal, blurSpeed) {
  const daySec = ((sec % 86400) + 86400) % 86400;
  const hourFloat = daySec / 3600;
  const hDeg = (daySec / 43200) * 360;
  const mDeg = (daySec / 3600) * 360;
  if (dialHour) dialHour.style.transform = `rotate(${hDeg.toFixed(1)}deg)`;
  if (dialMin) dialMin.style.transform = `rotate(${mDeg.toFixed(1)}deg)`;
  if (dialFace) {
    dialFace.style.background = smoothSkyGradient(hourFloat);
    dialFace.style.transform = `scale(${scaleVal.toFixed(3)})`;
  }
  if (dialBlur) {
    const ratio = Math.min(1, Math.abs(blurSpeed) / 21600);
    const arc = Math.min(160, ratio * 160);
    if (arc > 1) {
      const head = ((mDeg % 360) + 360) % 360;
      const start = ((head - arc) % 360 + 360) % 360;
      dialBlur.style.background = `conic-gradient(from ${start.toFixed(1)}deg, transparent 0deg, rgba(250, 250, 250, ${(ratio * 0.42).toFixed(3)}) ${arc.toFixed(1)}deg, transparent ${(arc + 0.5).toFixed(1)}deg)`;
      dialBlur.style.opacity = ratio.toFixed(3);
    } else {
      dialBlur.style.opacity = "0";
    }
  }
}

function stepHeaderDial(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - dialLastT) / 1000));
  dialLastT = now;

  if (paused) {
    dialHovered = false;
    dialVel = 0;
    dialScale = 1;
    dialScaleV = 0;
    dialTimeSec = dialTargetSec;
    paintHeaderDial(dialTimeSec, 1, 0);
    dialRaf = 0;
    return;
  }

  // Scale spring: k=300, d=19 toward 1.42x on hover
  const scaleTarget = dialHovered ? 1.42 : 1;
  dialScaleV += (-300 * (dialScale - scaleTarget) - 19 * dialScaleV) * dt;
  dialScale += dialScaleV * dt;

  if (dialHovered) {
    // Accelerate hands rapidly forward up to 21,600 s/s (6h per second)
    dialVel += (21600 - dialVel) * Math.min(1, dt * 4.5);
    dialTimeSec += dialVel * dt;
    paintHeaderDial(dialTimeSec, dialScale, dialVel);
    dialRaf = requestAnimationFrame(stepHeaderDial);
  } else {
    // Spring back to nearest 12h (43200s) cycle matching real time: k=49, d=14
    const cycle = 43200;
    const diff = ((dialTargetSec - dialTimeSec) % cycle + cycle * 1.5) % cycle - cycle * 0.5;
    dialVel += (49 * diff - 14 * dialVel) * dt;
    dialTimeSec += dialVel * dt;
    paintHeaderDial(dialTimeSec, dialScale, dialVel);
    const settled = Math.abs(diff) < 8 && Math.abs(dialVel) < 16 && Math.abs(dialScale - 1) < 0.004 && Math.abs(dialScaleV) < 0.02;
    if (settled) {
      dialTimeSec = dialTargetSec;
      dialVel = 0;
      dialScale = 1;
      dialScaleV = 0;
      paintHeaderDial(dialTimeSec, 1, 0);
      dialRaf = 0;
    } else {
      dialRaf = requestAnimationFrame(stepHeaderDial);
    }
  }
}

function kickHeaderDial() {
  if (dialRaf || paused || reduced) return;
  dialLastT = performance.now();
  dialRaf = requestAnimationFrame(stepHeaderDial);
}

function skyGradientForHour(hh) {
  if (hh >= 5 && hh < 7) return "radial-gradient(circle at 35% 30%, #ff9500, #3b274d 68%, #0a0a0c)";
  if (hh >= 7 && hh < 17) return "radial-gradient(circle at 35% 30%, #0a84ff, #16365c 72%)";
  if (hh >= 17 && hh < 19) return "radial-gradient(circle at 35% 30%, #ff6b2b, #2b2340 68%, #0a0a0c)";
  return "radial-gradient(circle at 35% 30%, #1c2c4a, #0a0a0c 74%)";
}

function phaseLabelForHour(hh) {
  const d = currentDict();
  if (hh >= 5 && hh < 7) return d.phaseDawn;
  if (hh >= 7 && hh < 17) return d.phaseDay;
  if (hh >= 17 && hh < 19) return d.phaseDusk;
  return d.phaseNight;
}

function getZoneSnapshot(zone, refDate) {
  const locale = currentLang === "fr" ? "fr-FR" : "en-GB";
  const parts24 = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone.tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).formatToParts(refDate);
  const hh = parseInt(parts24.find((p) => p.type === "hour").value, 10) % 24;
  const mm = parseInt(parts24.find((p) => p.type === "minute").value, 10);
  const ss = parseInt(parts24.find((p) => p.type === "second").value, 10);
  const dateText = new Intl.DateTimeFormat(locale, {
    timeZone: zone.tz, weekday: "short", day: "numeric", month: "short", year: "numeric",
  }).format(refDate);
  const shortTime = new Intl.DateTimeFormat("en-US", {
    timeZone: zone.tz, hour: "2-digit", minute: "2-digit", hour12: use12h,
  }).format(refDate).replace(/^24:/, "00:");
  const fullTime = new Intl.DateTimeFormat("en-US", {
    timeZone: zone.tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: use12h,
  }).format(refDate).replace(/^24:/, "00:");
  const country = currentLang === "fr" ? zone.fr : zone.en;
  return { hh, mm, ss, dateText, shortText: `${zone.cc} · ${country} ${shortTime}`, fullTime };
}

function updateClockDial(scramble = false) {
  const refDate = new Date(Date.now() + offsetMinutes * 60000);
  const displayIdx = peekIdx !== null ? peekIdx : zoneIdx;
  const shown = ZONES[displayIdx];
  const pSnap = getZoneSnapshot(shown, refDate);

  dialTargetSec = pSnap.hh * 3600 + pSnap.mm * 60 + pSnap.ss;
  if (!dialRaf && !dialHovered) {
    dialTimeSec = dialTargetSec;
    paintHeaderDial(dialTimeSec, 1, 0);
  }

  // Update both full clocks inside the interactive popover
  ZONES.forEach((z, idx) => {
    const snap = getZoneSnapshot(z, refDate);
    const face = document.getElementById(z.faceId);
    const hEl = document.getElementById(z.hId);
    const mEl = document.getElementById(z.mId);
    const sEl = document.getElementById(z.sId);
    const tEl = document.getElementById(z.timeId);
    const dEl = document.getElementById(z.dateId);
    const phEl = document.getElementById(z.phaseId);
    const card = document.getElementById(z.cardId);
    if (face) face.style.background = skyGradientForHour(snap.hh);
    if (hEl) hEl.style.transform = `rotate(${(((snap.hh % 12) + snap.mm / 60) * 30).toFixed(1)}deg)`;
    if (mEl) mEl.style.transform = `rotate(${((snap.mm + snap.ss / 60) * 6).toFixed(1)}deg)`;
    if (sEl) sEl.style.transform = `rotate(${(snap.ss * 6).toFixed(1)}deg)`;
    if (tEl) tEl.textContent = snap.fullTime;
    if (dEl) dEl.textContent = snap.dateText;
    if (phEl) phEl.textContent = phaseLabelForHour(snap.hh);
    if (card) card.classList.toggle("is-pinned", idx === zoneIdx);
  });

  document.querySelectorAll(".cp-pin").forEach((btn) => {
    const idx = parseInt(btn.dataset.pin, 10);
    const active = idx === zoneIdx;
    btn.classList.toggle("active", active);
    btn.textContent = active ? currentDict().cpPinned : currentDict().cpPin;
  });

  if (fmtToggle) fmtToggle.textContent = use12h ? "12h" : "24h";
  if (scrubReadout) {
    if (offsetMinutes === 0) scrubReadout.textContent = currentDict().cpNow;
    else {
      const sign = offsetMinutes > 0 ? "+" : "-";
      const abs = Math.abs(offsetMinutes);
      scrubReadout.textContent = `${sign}${Math.floor(abs / 60)}h${String(abs % 60).padStart(2, "0")}`;
    }
  }

  if (!tzLabel) return;
  if (!scramble || paused || reduced) {
    tzLabel.textContent = pSnap.shortText;
    return;
  }
  clearInterval(scrambleTimer);
  let frame = 0;
  scrambleTimer = setInterval(() => {
    frame++;
    let out = "";
    for (let i = 0; i < pSnap.shortText.length; i++) {
      const ch = pSnap.shortText[i];
      out += (i < frame || ch === " " || ch === ":" || ch === "·") ? ch : SCRAMBLE[(i * 7 + frame * 3) % SCRAMBLE.length];
    }
    tzLabel.textContent = out;
    if (frame >= pSnap.shortText.length) { clearInterval(scrambleTimer); tzLabel.textContent = pSnap.shortText; }
  }, 30);
}

function setClockPanel(open) {
  if (!clockPanel) return;
  clockPanel.hidden = !open;
  skyDialBtn.setAttribute("aria-expanded", String(open));
  tzToggle.setAttribute("aria-expanded", String(open));
  if (open) {
    peekIdx = null;
    dialHovered = false;
    updateClockDial(false);
    kickHeaderDial();
  }
}

const clockPair = document.querySelector(".clock-pair");
if (clockPair) {
  const triggerHoverPeek = () => {
    if (clockPanel && !clockPanel.hidden) return;
    if (peekIdx !== null) return;
    peekIdx = (zoneIdx + 1) % ZONES.length;
    dialHovered = !paused && !reduced;
    updateClockDial(true);
    kickHeaderDial();
  };
  const endHoverPeek = () => {
    if (peekIdx === null && !dialHovered) return;
    peekIdx = null;
    dialHovered = false;
    updateClockDial(true);
    kickHeaderDial();
  };
  [skyDialBtn, tzToggle].forEach((b) => {
    if (!b) return;
    b.addEventListener("pointerenter", triggerHoverPeek);
    b.addEventListener("focus", triggerHoverPeek);
  });
  clockPair.addEventListener("pointerleave", endHoverPeek);
  clockPair.addEventListener("focusout", (e) => {
    if (!clockPair.contains(e.relatedTarget)) endHoverPeek();
  });
}

[skyDialBtn, tzToggle].forEach((b) => {
  if (b) b.addEventListener("click", (e) => {
    e.stopPropagation();
    setClockPanel(clockPanel.hidden);
  });
});
document.getElementById("closeClockPanel")?.addEventListener("click", () => setClockPanel(false));
document.addEventListener("click", (e) => {
  if (clockPanel && !clockPanel.hidden && !e.target.closest(".clock-pair")) setClockPanel(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && clockPanel && !clockPanel.hidden) setClockPanel(false);
});
document.querySelectorAll(".cp-pin").forEach((btn) => {
  btn.addEventListener("click", () => {
    zoneIdx = parseInt(btn.dataset.pin, 10) || 0;
    updateClockDial(true);
  });
});
fmtToggle?.addEventListener("click", () => {
  use12h = !use12h;
  try { localStorage.setItem("pa-12h", use12h ? "1" : "0"); } catch (_) {}
  updateClockDial(false);
});
timeOffsetSlider?.addEventListener("input", () => {
  offsetMinutes = parseInt(timeOffsetSlider.value, 10) || 0;
  updateClockDial(false);
});
document.getElementById("resetClockBtn")?.addEventListener("click", () => {
  offsetMinutes = 0;
  if (timeOffsetSlider) timeOffsetSlider.value = "0";
  updateClockDial(true);
});

clockReady = true;
updateClockDial(false);
setInterval(() => { if (!document.hidden) updateClockDial(false); }, 1000);

// 5. Subtle Bottom-Arrival Footer Bounce (triggers once on arrival)
const footer = document.getElementById("siteFooter");
let bouncedBottom = false;
window.addEventListener("scroll", () => {
  if (paused || !footer) return;
  const atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 10);
  if (atBottom && !bouncedBottom) {
    bouncedBottom = true;
    footer.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }],
      { duration: 360, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
    );
  } else if (!atBottom) {
    bouncedBottom = false;
  }
}, { passive: true });
