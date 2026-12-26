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
    treeHint: "live repo map",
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
  },
};

// Exact MIT frames from benjilx/cli-kit/spinners.json (Copyright (c) 2026 Ben Gordon)
const SPINNERS = {
  planning: ["⠋","⠙","⠹","⠸","⠼","⠴","⠦","⠧","⠇","⠏"],
  connecting: ["●──○","○•─○","○─•○","○──●","○──●","○─•○","○•─○","●──○"],
  thinking: ["◌","○","◎","◉","◉","◎","○","◌"],
  streaming: ["▁▃▅▇","▃▅▇█","▅▇█▇","▇█▇▅","█▇▅▃","▇▅▃▁","▅▃▁▃","▃▁▃▅"],
  bar: ["▓░░░░░░░", "▓▓░░░░░░", "▓▓▓░░░░░", "▓▓▓▓░░░░", "▓▓▓▓▓░░░", "▓▓▓▓▓▓░░", "▓▓▓▓▓▓▓░", "▓▓▓▓▓▓▓▓"],
};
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

// @benjix #3: Hold-to-Expand Certifications (with Enter/Space keyboard toggle)
const certList = document.getElementById("certList");
const holdBtn = document.getElementById("holdCertBtn");
const holdFill = document.getElementById("holdFill");
const holdLabel = document.getElementById("holdLabel");
let holdRaf = 0, holdStart = 0, certsExpanded = false;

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
  holdStart = performance.now();
  const step = () => {
    const p = Math.min(1, (performance.now() - holdStart) / 600);
    holdFill.style.transform = `scaleX(${p})`;
    if (p < 1) holdRaf = requestAnimationFrame(step);
    else {
      toggleCerts();
      holdFill.style.transform = "scaleX(0)";
    }
  };
  holdRaf = requestAnimationFrame(step);
}
function endHold() {
  cancelAnimationFrame(holdRaf);
  holdFill.style.transform = "scaleX(0)";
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
const dotPalette = ["var(--red)", "var(--blue)", "var(--emerald)"];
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

// Decode replay button
const decodeHeadline = document.getElementById("decodeHeadline");
document.getElementById("replayDecodeBtn").addEventListener("click", () => {
  if (paused) {
    paused = false;
    motionToggle.textContent = "⏸";
  }
  decodeT0 = performance.now();
});

motionToggle.addEventListener("click", () => {
  paused = !paused;
  motionToggle.textContent = paused ? "▶" : "⏸";
  if (paused) decodeHeadline.textContent = currentDict().heroTitleB;
});
if (paused) motionToggle.textContent = "▶";

// Initialize saved prefs
const savedTheme = (() => { try { return localStorage.getItem("pa-theme"); } catch (_) { return null; } })();
const savedLang = (() => { try { return localStorage.getItem("pa-lang"); } catch (_) { return null; } })();
applyTheme(savedTheme === "light" ? "light" : "dark");
applyLang(savedLang === "fr" ? "fr" : "en");
themeToggle.addEventListener("click", () => applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark"));
langToggle.addEventListener("click", () => applyLang(currentLang === "en" ? "fr" : "en"));

// Single shared Benji animation loop (paused on document.hidden or prefers-reduced-motion)
const navSpinner = document.getElementById("navSpinner");
const heroSpinner = document.getElementById("heroSpinner");
const treeSpinner = document.getElementById("treeSpinner");
const cliWave = document.getElementById("cliWave");
const bars = [
  { el: document.getElementById("bar1"), phase: 0 },
  { el: document.getElementById("bar2"), phase: 2 },
  { el: document.getElementById("bar3"), phase: 4 },
  { el: document.getElementById("bar4"), phase: 6 },
];
let lastTick = 0;

function tick(now) {
  if (!paused && !document.hidden && now - lastTick >= 95) {
    lastTick = now;
    const f = Math.floor(now / 100);
    navSpinner.textContent = SPINNERS.planning[f % SPINNERS.planning.length];
    heroSpinner.textContent = SPINNERS.connecting[f % SPINNERS.connecting.length];
    treeSpinner.textContent = SPINNERS.thinking[Math.floor(f / 2) % SPINNERS.thinking.length];
    const wA = SPINNERS.streaming[f % SPINNERS.streaming.length];
    const wB = SPINNERS.streaming[(f + 3) % SPINNERS.streaming.length];
    cliWave.textContent = wA + wB;
    bars.forEach(({ el, phase }) => {
      el.textContent = SPINNERS.bar[(Math.floor(f / 2) + phase) % SPINNERS.bar.length];
    });

    // Benji print.js "decode" reveal for hero highlight text (runs 1.3s on load/lang/replay)
    const target = currentDict().heroTitleB;
    const elapsed = (now - decodeT0) / 1000;
    const duration = 0.25 + target.length * 0.024;
    if (elapsed < duration) {
      let out = "";
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (ch === " " || elapsed > 0.1 + i * 0.022) {
          out += esc(ch);
        } else {
          const n = NOISE[Math.floor(hash(i, f) * NOISE.length)];
          const cls = hash(i + 17, f) > 0.5 ? "fx-red" : "fx-blue";
          out += `<span class="${cls}">${esc(n)}</span>`;
        }
      }
      decodeHeadline.innerHTML = out;
    } else if (decodeHeadline.textContent !== target) {
      decodeHeadline.textContent = target;
    }
  }
  requestAnimationFrame(tick);
}

// Static representative frames when reduced-motion is active
bars.forEach(({ el }, idx) => { el.textContent = SPINNERS.bar[Math.min(7, idx + 4)]; });
requestAnimationFrame(tick);
