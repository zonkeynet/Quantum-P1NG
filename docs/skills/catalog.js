"use strict";
const $ = id => document.getElementById(id);
const base = "/skills/";
const indexPath = base + "index-lite.json";
let index, bundles = {}, category = "", limit = 24, epoch = 0, kitsExpanded = false;
let lang = new URL(location.href).searchParams.get("lang") === "en" ? "en" : "it";
const shards = new Map();
const slug = /^q-[a-z]{2,16}(?:-[a-z]{2,12}){0,2}$/;
const kitName = /^kit-[a-z-]{3,32}$/;
const digest = /^[a-f0-9]{64}$/;

const LABELS = {
  it: {
    documents: "Documenti", writing: "Scrittura", planning: "Pianificazione", radio: "Radio", kit: "Kit",
    safety: "Sicurezza online", emergency: "Emergenze", health: "Salute", home: "Casa", money: "Soldi",
    consumer: "Consumatori", admin: "Pratiche", relationships: "Relazioni", study: "Studio",
    thinking: "Ragionamento", travel: "Viaggi", journalism: "Giornalismo"
  },
  en: {
    documents: "Documents", writing: "Writing", planning: "Planning", radio: "Radio", kit: "Kit",
    safety: "Online safety", emergency: "Emergencies", health: "Health", home: "Home", money: "Money",
    consumer: "Consumer rights", admin: "Paperwork", relationships: "Relationships", study: "Study",
    thinking: "Thinking", travel: "Travel", journalism: "Journalism"
  }
};

const DESCS = {
  it: {
    safety: "Truffe, account violati, app spia, telefono perso, molestie online, dati personali, confini e manifestazioni.",
    journalism: "Fonti protette, leak, verifica di foto e affermazioni, soldi da seguire, controllo prima di pubblicare.",
    emergency: "Chiamata al 112 e primo soccorso, terremoto e alluvione, caldo, blackout, zaino pronto e SITREP.",
    documents: "Riassunti con citazioni, confronto tra fonti, cronologie, persone/luoghi e burocratese chiaro.",
    radio: "Procedure radio in fonia, gestione reti, piani PACE, messaggi brevi LoRa/mesh e registri d’ascolto.",
    thinking: "Primi principi, trappole del pensiero, la tesi opposta al suo meglio, trattative, idee e pre-mortem.",
    consumer: "Contratti prima di firmare, voli e treni in ritardo, incidenti d’auto, garanzia, bollette e sinistri.",
    home: "Affitto e cauzione, trasloco, preventivi di lavori o officina e manutenzione di stagione.",
    money: "Solleciti di pagamento, risposta scritta al recupero crediti e cause dal Giudice di pace.",
    study: "Tutor socratico, flashcard con ripasso, «spiegalo tu» per capire davvero ed esercizio d’italiano.",
    admin: "SPID, CIE, pagoPA, PEC, ISEE, app IO, ricorsi per multe e l’incontro con l’avvocato preparato.",
    relationships: "Conversazioni difficili, scuse sincere, saper dire di no, feedback, condoglianze ed elogi funebri.",
    writing: "Riscrittura chiara, istruzioni passo passo, petizioni, domande di finanziamento e comunicati stampa.",
    health: "Una scheda per la visita medica e il passaggio di consegne a chi assiste un familiare.",
    planning: "Piani di lavoro, ordini del giorno, la regola 1-3-1, domande che sbloccano una scelta e campagne.",
    travel: "Programma di viaggio giorno per giorno con orari fissi, margini e lista di controllo."
  },
  en: {
    safety: "Scams, hacked accounts, spy apps, lost phones, online harassment, personal data, borders and protests.",
    journalism: "Source protection, leaks, photo and claim checks, following the money and pre-publication checks.",
    emergency: "Calling 112 and first aid, earthquakes and floods, heatwaves, power cuts, grab bags and SITREPs.",
    documents: "Cited summaries, source comparison, timelines, people/places extraction and plain language.",
    radio: "Voice radio procedure, net control, PACE plans, short LoRa/mesh messages and listening logs.",
    thinking: "First principles, thinking traps, the other side at its best, negotiation, ideas and pre-mortems.",
    consumer: "Contracts before signing, late flights and trains, car accidents, guarantees, bills and claims.",
    home: "Leases and deposits, moving house, repair quote reviews and seasonal home upkeep.",
    money: "Invoice payment reminders, written replies to debt collectors and small-claims preparation.",
    study: "Socratic tutoring, spaced-review flashcards, explaining it back and Italian practice.",
    admin: "Digital IDs, certified mail, public services step by step, fine appeals and meeting a lawyer.",
    relationships: "Hard conversations, sincere apologies, saying no, feedback, condolences and eulogies.",
    writing: "Plain rewriting, step-by-step instructions, petitions, grant proposals and press statements.",
    health: "One page for a doctor visit and a handover sheet for whoever cares for a relative.",
    planning: "Work plans, meeting agendas, the 1-3-1 rule, questions that unblock a decision and campaigns.",
    travel: "Day-by-day trip itinerary with fixed bookings, time buffers and a packing checklist."
  }
};

const KINDS = {
  it: { tool: "Strumento dell’app", chat: "Nella chat", writing: "Scrittura", document: "Dai tuoi documenti", list: "Elenchi" },
  en: { tool: "App tool", chat: "In the chat", writing: "Writing", document: "From your documents", list: "Lists" }
};

/** Each kit gets its own visual theme so multi-domain kits never collide with single-category kits. */
const KIT_THEME = {
  "kit-journalism": "journalism",
  "kit-investigation": "documents",
  "kit-civic-safety": "civic",
  "kit-privacy": "privacy",
  "kit-off-grid": "offgrid",
  "kit-radio": "radio",
  "kit-online-safety": "safety",
  "kit-emergency": "emergency",
  "kit-research": "research",
  "kit-thinking": "thinking",
  "kit-writing": "writing",
  "kit-paperwork": "admin",
  "kit-consumer": "consumer",
  "kit-everyday": "everyday",
  "kit-study": "study",
  "kit-work": "planning",
  "kit-hard-words": "relationships"
};

const KIT_ORDER = [
  "kit-journalism", "kit-investigation", "kit-civic-safety", "kit-privacy", "kit-off-grid", "kit-radio",
  "kit-online-safety", "kit-emergency", "kit-research", "kit-thinking", "kit-work", "kit-writing",
  "kit-hard-words", "kit-paperwork", "kit-consumer", "kit-everyday", "kit-study"
];

const CAT_KIT = {
  journalism: "kit-journalism",
  safety: "kit-online-safety",
  emergency: "kit-emergency",
  documents: "kit-research",
  radio: "kit-radio",
  thinking: "kit-thinking",
  consumer: "kit-consumer",
  admin: "kit-paperwork",
  study: "kit-study",
  writing: "kit-writing",
  home: "kit-everyday",
  planning: "kit-work",
  relationships: "kit-hard-words"
};

const UI = {
  it: {
    pageTitle: "Abilità per Q-Brain — Catalogo firmato | Q-P1NG",
    navKits: "Kit", navSections: "Sezioni", navBrain: "Q-Brain",
    statusPreview: "Anteprima", statusCatalog: "Catalogo · v",
    langSwitch: "EN", langAria: "Passa all’inglese",
    heroEyebrow: "Q-BRAIN · CATALOGO UFFICIALE",
    heroTitle: "Insegna a Q-Brain", heroGrad: "nuovi mestieri.",
    heroLead: "Abilità e kit tematici firmati da Q-P1NG per lavorare sui tuoi testi, documenti e piani operativi. Li aggiungi con un tocco e girano sul telefono, anche senza rete.",
    pillSigned: "Firmate Ed25519", pillTor: "Scaricate via Tor", pillText: "Solo testo, zero codice",
    statSkills: "abilità", statKits: "kit", statCats: "sezioni",
    showcaseHead: " SEZIONI · ED25519", showcaseHint: "Tocca un’icona per filtrare",
    stepATitle: "Scegli", stepABody: "Esplora le sezioni o i kit tematici e premi «Aggiungi», oppure genera il QR offline.",
    stepBTitle: "Controlla", stepBBody: "Q-P1NG verifica firma Ed25519 e impronta SHA-256 sul telefono e ti mostra le istruzioni.",
    stepCTitle: "Usala", stepCBody: "Richiamala in chat con /nome o chiedi con parole tue sul modello locale.",
    kitEyebrow: "PACCHETTI PRONTI", kitTitle: "Kit tematici",
    kitSub: "Più abilità coordinate per un intero flusso di lavoro, installate insieme in una sola verifica.",
    kitShowAll: n => "Mostra tutti i " + n + " kit", kitShowLess: "Mostra meno kit",
    kitSee: "Vedi il kit →", kitSeeAria: "Vedi il kit ",
    searchPlaceholder: "Cerca per tema, comando o parola chiave: riassunto, FOIA, radio, blackout…",
    searchAria: "Cerca un’abilità", clearAria: "Cancella ricerca",
    optSections: "Per sezione", optFeatured: "In evidenza", optAz: "Dalla A alla Z",
    allChip: "Tutte", allTitle: "Tutte le abilità",
    skillCountWord: n => n === 1 ? "1 abilità" : n + " abilità",
    openKitShort: "Apri kit →", filterSection: "Filtra", backAllSections: "← Tutte le sezioni",
    add: "Aggiungi", more: "Mostra altre abilità",
    emptySearch: q => "Nessuna abilità per «" + q + "». Prova con un’altra parola.",
    archEyebrow: "ARCHITETTURA & AUTONOMIA", archTitle: "Progettate per lavorare senza fidarsi della rete",
    archATitle: "Firma Ed25519 e rete Tor",
    archABody: "L’app scarica indice e pacchetti solo via Tor, verifica la firma crittografica e confronta l’impronta SHA-256 del file SKILL.md prima di attivarlo.",
    archBTitle: "QR Air-Gap e file .qskill",
    archBBody: "Le abilità compatte generano un codice QR senza rete (QSK1) col pacchetto firmato; tutte si scaricano come file .qskill per telefoni offline.",
    archCTitle: "Crea le tue con /impara",
    archCBody: "Insegna nuove procedure in chat con /impara (/learn), allega un manuale o importa file SKILL.md con filtro locale contro istruzioni ostili.",
    footerText: "Ogni abilità ufficiale è firmata da Q-P1NG e verificata sul telefono prima dell’uso. Nessun codice eseguibile, nessun link esterno. Richiede un modello di testo locale installato in Q-Brain (Q-P1NG Pro).",
    sourceSummary: "Leggi le istruzioni firmate (SKILL.md)",
    closeAria: "Chiudi",
    permission: "Firmata da Q-P1NG e controllata sul telefono prima di aggiungerla. Solo testo: niente codice, niente link.",
    loading: "Caricamento…",
    installHint: "Hai Q-P1NG su questo telefono? Premi «Apri nell’app». Da computer, inquadra il QR con Q-P1NG (Abilità › Scansiona un QR) o scarica il file .qskill.",
    howTitle: "Come si usa", howBody: "Nella chat scrivi il nome e la tua richiesta.",
    copy: "Copia", copied: "Copiato",
    addApp: "Aggiungi a Q-P1NG", openApp: "Apri nell’app", downloadPkg: "Scarica .qskill", qrBtn: "QR senza rete",
    qrAlt: "Pacchetto senza rete di ",
    qrFail: "QR non disponibile: scarica il file .qskill e importalo nell’app.",
    previewNote: "Anteprima con chiavi di prova: l’app rifiuterà questi pacchetti.",
    readyNote: "Si apre Q-P1NG: controlli l’abilità e la aggiungi con un tocco.",
    detailFail: "Dettagli non disponibili. Ricarica il catalogo.",
    catalogFail: "Catalogo non disponibile. Riprova più tardi.",
    sourceFail: "Testo non disponibile: ricarica la pagina.",
    kitKind: n => "KIT · " + n + " ABILITÀ"
  },
  en: {
    pageTitle: "Q-Brain Skills — Signed Catalog | Q-P1NG",
    navKits: "Kits", navSections: "Sections", navBrain: "Q-Brain",
    statusPreview: "Preview", statusCatalog: "Catalog · v",
    langSwitch: "IT", langAria: "Passa all’italiano",
    heroEyebrow: "Q-BRAIN · OFFICIAL CATALOG",
    heroTitle: "Teach Q-Brain", heroGrad: "new trades.",
    heroLead: "Ready-made skills and thematic kits signed by Q-P1NG for your texts, documents and field plans. Add them in one tap and run them on your phone, offline too.",
    pillSigned: "Ed25519 signed", pillTor: "Fetched over Tor", pillText: "Plain text, no code",
    statSkills: "skills", statKits: "kits", statCats: "sections",
    showcaseHead: " SECTIONS · ED25519", showcaseHint: "Tap an icon to filter",
    stepATitle: "Pick", stepABody: "Browse the sections or thematic kits and tap “Add”, or generate an offline QR.",
    stepBTitle: "Verify", stepBBody: "Q-P1NG checks the Ed25519 signature and SHA-256 digest on your phone and previews the rules.",
    stepCTitle: "Run", stepCBody: "Call it in chat with /name or ask in your own words on your local model.",
    kitEyebrow: "READY-MADE BUNDLES", kitTitle: "Thematic kits",
    kitSub: "Coordinated skills for a complete workflow, verified and installed together in one tap.",
    kitShowAll: n => "Show all " + n + " kits", kitShowLess: "Show fewer kits",
    kitSee: "View kit →", kitSeeAria: "View kit ",
    searchPlaceholder: "Search by topic, command or keyword: summary, FOIA, radio, blackout…",
    searchAria: "Search skills", clearAria: "Clear search",
    optSections: "By section", optFeatured: "Featured", optAz: "A to Z",
    allChip: "All", allTitle: "All skills",
    skillCountWord: n => n === 1 ? "1 skill" : n + " skills",
    openKitShort: "Open kit →", filterSection: "Filter", backAllSections: "← All sections",
    add: "Add", more: "Show more skills",
    emptySearch: q => "No skill matches “" + q + "”. Try another word.",
    archEyebrow: "ARCHITECTURE & AUTONOMY", archTitle: "Built to work without trusting the network",
    archATitle: "Ed25519 signatures over Tor",
    archABody: "The app fetches the index and packages over Tor only, verifies the signature and checks the SKILL.md SHA-256 digest before enabling it.",
    archBTitle: "Air-Gap QR & .qskill files",
    archBBody: "Compact skills generate an offline QR code (QSK1) holding the signed package; every skill downloads as a .qskill file for offline phones.",
    archCTitle: "Create your own with /learn",
    archCBody: "Teach Q-Brain new procedures in chat with /learn, attach a manual or import SKILL.md files checked locally against hostile instructions.",
    footerText: "Every official skill is signed by Q-P1NG and verified on your phone before use. No executable code, no external links. Needs a local text model in Q-Brain (Q-P1NG Pro).",
    sourceSummary: "Read signed instructions (SKILL.md)",
    closeAria: "Close",
    permission: "Signed by Q-P1NG and checked on your phone before it is added. Plain text only: no code, no links.",
    loading: "Loading…",
    installHint: "Have Q-P1NG on this phone? Tap “Open in app”. On a computer, scan the QR below from Q-P1NG (Skills › Scan a QR code) or download the .qskill file.",
    howTitle: "How to use it", howBody: "In the chat write its command and your request.",
    copy: "Copy", copied: "Copied",
    addApp: "Add to Q-P1NG", openApp: "Open in app", downloadPkg: "Download .qskill", qrBtn: "Offline QR",
    qrAlt: "Offline package for ",
    qrFail: "QR unavailable: download the .qskill file and import it in the app.",
    previewNote: "Preview signed with test keys: the app will refuse these packages.",
    readyNote: "Opens Q-P1NG so you can inspect the skill and add it in one tap.",
    detailFail: "Details unavailable. Reload the catalog.",
    catalogFail: "Catalog unavailable. Try again later.",
    sourceFail: "Text unavailable: reload the page.",
    kitKind: n => "KIT · " + n + " SKILLS"
  }
};

function ui(key) { return UI[lang][key]; }
function check(ok) { if (!ok) throw Error("Catalogo non valido"); }
function element(tag, text, cls = "") {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  node.textContent = text;
  return node;
}
function tile(cat, cls = "tile") {
  const node = element("span", "", cls);
  node.dataset.cat = cat;
  node.setAttribute("aria-hidden", "true");
  return node;
}
function label(cat) {
  return LABELS[lang][cat] || cat[0].toUpperCase() + cat.slice(1);
}
function catDesc(cat) {
  return (DESCS[lang][cat] || "").trim();
}
function kindText(kind) {
  return KINDS[lang][kind] || KINDS[lang].chat;
}
function kitTheme(id, members) {
  return KIT_THEME[id] || (members && members[0] && members[0].category) || "kit";
}
/** The title and short line in the active language (Italian when requested and present, English otherwise). */
function shown(item) {
  if (lang === "it") {
    const it = item.locales && item.locales.it;
    if (it) return { title: it.title, line: it.short_desc, lang: "it" };
  }
  return { title: item.name || item.title, line: item.short_desc, lang: "en" };
}
/** The name to write in the chat: its English name, the skills' language («/q-summarize»); an alias calls it too. */
function call(s) { return s.id; }

async function bytes(url, max, hash) {
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 30000);
  let reader;
  try {
    const result = await fetch(url, { credentials: "omit", redirect: "error", referrerPolicy: "no-referrer", signal: controller.signal });
    const declared = result.headers.get("content-length");
    check(result.ok && (declared === null || (/^\d+$/.test(declared) && Number.isSafeInteger(Number(declared)) && Number(declared) <= max)));
    check(result.body && typeof result.body.getReader === "function");
    reader = result.body.getReader();
    const chunks = [];
    let length = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      check(value.length <= max - length);
      length += value.length;
      chunks.push(value);
    }
    const raw = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { raw.set(chunk, offset); offset += chunk.length; }
    if (hash) {
      const actual = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", raw)),
        n => n.toString(16).padStart(2, "0")).join("");
      check(actual === hash);
    }
    return raw;
  } finally {
    controller.abort();
    clearTimeout(deadline);
    if (reader) {
      try { reader.cancel().catch(() => {}); } catch { /* It may already be released. */ }
      reader.releaseLock();
    }
  }
}

async function data(url, max, hash) {
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(await bytes(url, max, hash)));
}

function formatDate(iso) {
  return new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
}

function audit(rows) {
  $("audit").replaceChildren();
  for (const [term, value, cls] of rows) $("audit").append(element("dt", term), element("dd", value, cls || ""));
}

function action(text, href, primary = false) {
  const node = element("a", text, primary ? "action primary" : "action");
  node.href = href;
  $("actions").append(node);
  return node;
}

function orderedCategories() {
  const counts = new Map();
  for (const s of index.skills) counts.set(s.category, (counts.get(s.category) || 0) + 1);
  const cats = [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a) || label(a).localeCompare(label(b), lang));
  return { counts, cats };
}

function orderedKitIds() {
  const keys = Object.keys(bundles);
  const rank = id => {
    const idx = KIT_ORDER.indexOf(id);
    return idx === -1 ? 999 : idx;
  };
  return keys.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

function selectCategory(next, scroll = false) {
  category = category === next ? "" : next;
  syncPressed();
  limit = 24;
  render();
  if (scroll && $("catalog") && $("catalog").scrollIntoView) {
    $("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function syncPressed() {
  if ($("chips")) {
    for (const chip of $("chips").children) {
      const id = chip.dataset.cat === "all" ? "" : chip.dataset.cat;
      chip.setAttribute("aria-pressed", String(id === category));
    }
  }
  if ($("constellation")) {
    for (const item of $("constellation").children) {
      item.setAttribute("aria-pressed", String(item.dataset.cat === category));
    }
  }
}

function chips() {
  const { counts, cats } = orderedCategories();
  const all = [["", ui("allChip"), index.skills.length], ...cats.map(c => [c, label(c), counts.get(c)])];
  $("chips").replaceChildren();
  for (const [id, text, n] of all) {
    const chip = element("button", text, "chip");
    chip.type = "button";
    chip.append(element("span", String(n), "n"));
    chip.setAttribute("aria-label", text + ", " + ui("skillCountWord")(n));
    chip.dataset.cat = id || "all";
    chip.setAttribute("aria-pressed", String(id === category));
    chip.onclick = () => selectCategory(id, false);
    $("chips").append(chip);
  }
}

function renderConstellation() {
  if (!$("constellation")) return;
  const { counts, cats } = orderedCategories();
  $("constellation").replaceChildren(...cats.slice(0, 16).map(cat => {
    const btn = element("button", "", "matrix-tile");
    btn.type = "button";
    btn.dataset.cat = cat;
    btn.setAttribute("aria-label", label(cat) + " (" + ui("skillCountWord")(counts.get(cat)) + ")");
    btn.setAttribute("aria-pressed", String(cat === category));
    btn.append(element("span", label(cat), "matrix-label"));
    btn.onclick = () => selectCategory(cat, true);
    return btn;
  }));
  if ($("showcasehead")) $("showcasehead").textContent = cats.length + ui("showcaseHead");
}

function renderStats() {
  if (!$("stats")) return;
  const figures = [
    [index.skills.length, ui("statSkills")],
    [Object.keys(bundles).length, ui("statKits")],
    [new Set(index.skills.map(s => s.category)).size, ui("statCats")]
  ].filter(([n]) => n > 0);
  $("stats").replaceChildren(...figures.map(([n, text]) => {
    const item = element("li", "");
    item.append(element("b", String(n)), element("span", text));
    return item;
  }));
  $("stats").hidden = false;
}

function kitCard(id, kit) {
  const members = kit.skills.map(k => index.skills.find(s => s.id === k)).filter(Boolean);
  const theme = kitTheme(id, members);
  const text = shown(kit);
  const card = element("article", "", "kit");
  card.dataset.cat = theme;
  card.dataset.kit = id;
  const top = element("div", "", "kit-top");
  top.append(tile(theme), element("span", ui("skillCountWord")(members.length), "count"));
  const dots = element("span", "", "dots");
  for (const m of members.slice(0, 5)) dots.append(tile(m.category));
  top.append(dots);
  const title = element("h3", text.title);
  const line = element("p", text.line);
  title.lang = line.lang = text.lang;
  const go = element("button", ui("kitSee"), "go");
  go.type = "button";
  go.setAttribute("aria-label", ui("kitSeeAria") + text.title);
  card.append(top, title, line, go);
  card.onclick = () => details({ id, kit, members });
  return card;
}

function skillCard(s) {
  const text = shown(s);
  const card = element("article", "", "card");
  card.dataset.cat = s.category;
  const head = element("div", "", "head");
  head.append(tile(s.category), element("span", label(s.category) + " · " + kindText(s.kind), "cat"));
  const title = element("h3", text.title);
  const description = element("p", text.line);
  title.lang = description.lang = text.lang;
  const row = element("div", "", "row");
  const open = element("button", ui("add"));
  open.type = "button";
  open.setAttribute("aria-label", ui("add") + " " + text.title);
  open.onclick = e => {
    if (e && e.stopPropagation) e.stopPropagation();
    return details(s);
  };
  row.append(element("code", "/" + call(s)), open);
  card.append(head, title, description, row);
  card.onclick = () => details(s);
  return card;
}

function categorySection(cat, items) {
  const sec = element("section", "", "cat-section");
  sec.dataset.cat = cat;
  sec.dataset.layout = items.length === 1 ? "solo" : items.length === 2 ? "pair" : "wide";

  const head = element("div", "", "cat-section-head");
  const info = element("div", "", "cat-section-info");
  const titles = element("div", "", "cat-section-titles");
  const titleRow = element("div", "", "cat-section-title-row");
  titleRow.append(element("h3", label(cat)), element("span", ui("skillCountWord")(items.length), "cat-count"));
  titles.append(titleRow);
  const desc = catDesc(cat);
  if (desc) titles.append(element("p", desc, "cat-desc"));
  info.append(tile(cat), titles);

  const tools = element("div", "", "cat-section-tools");
  const linkedKitId = CAT_KIT[cat];
  if (linkedKitId && bundles[linkedKitId]) {
    const kit = bundles[linkedKitId];
    const kitBtn = element("button", ui("openKitShort"), "mini-btn accent");
    kitBtn.type = "button";
    kitBtn.onclick = () => details({
      id: linkedKitId,
      kit,
      members: kit.skills.map(k => index.skills.find(s => s.id === k)).filter(Boolean)
    });
    tools.append(kitBtn);
  }
  const focusBtn = element("button", ui("filterSection"), "mini-btn");
  focusBtn.type = "button";
  focusBtn.onclick = () => selectCategory(cat, false);
  tools.append(focusBtn);

  head.append(info, tools);

  const cards = element("div", "", "cat-cards");
  for (const s of items) cards.append(skillCard(s));

  sec.append(head, cards);
  return sec;
}

function renderCatBanner() {
  const box = $("catbanner");
  if (!box) return;
  if (!category) {
    box.hidden = true;
    box.replaceChildren();
    return;
  }
  box.hidden = false;
  box.dataset.cat = category;
  const main = element("div", "", "cat-banner-main");
  const txt = element("div", "", "cat-banner-text");
  txt.append(element("h3", label(category)));
  const desc = catDesc(category);
  if (desc) txt.append(element("p", desc));
  main.append(tile(category, "tile big"), txt);

  const actions = element("div", "", "cat-banner-actions");
  const linkedKitId = CAT_KIT[category];
  if (linkedKitId && bundles[linkedKitId]) {
    const kit = bundles[linkedKitId];
    const kitBtn = element("button", shown(kit).title + " →", "mini-btn accent");
    kitBtn.type = "button";
    kitBtn.onclick = () => details({
      id: linkedKitId,
      kit,
      members: kit.skills.map(k => index.skills.find(s => s.id === k)).filter(Boolean)
    });
    actions.append(kitBtn);
  }
  const back = element("button", ui("backAllSections"), "mini-btn");
  back.type = "button";
  back.onclick = () => selectCategory("", false);
  actions.append(back);

  box.replaceChildren(main, actions);
}

function renderKits(show) {
  const kitIds = orderedKitIds();
  $("kitbox").hidden = !(kitIds.length && show);
  if ($("kitcount")) $("kitcount").textContent = String(kitIds.length);
  if ($("kitmore")) {
    $("kitmore").hidden = kitIds.length <= 6;
    $("kitmore").textContent = kitsExpanded ? ui("kitShowLess") : ui("kitShowAll")(kitIds.length);
  }
  $("kits").dataset.collapsed = String(!kitsExpanded);
  $("kits").replaceChildren(...($("kitbox").hidden ? [] : kitIds.map(id => kitCard(id, bundles[id]))));
}

function render() {
  const rawQuery = $("search").value.trim();
  const query = rawQuery.toLowerCase();
  if ($("clearbtn")) $("clearbtn").hidden = !rawQuery;
  const words = query.split(/\s+/).filter(Boolean);
  const selected = index.skills.filter(s => (!category || s.category === category) && words.every(w => {
    const text = shown(s);
    return [text.title, text.line, s.name, s.short_desc, s.id, ...s.aliases, ...s.tags,
      LABELS.it[s.category] || "", LABELS.en[s.category] || ""].join(" ").toLowerCase().includes(w);
  }));

  renderKits(!query && !category);
  renderCatBanner();
  $("listtitle").textContent = category ? label(category) : ui("allTitle");
  $("count").textContent = String(selected.length);

  const sortMode = $("sort").value;
  const sectioned = !category && !query && !sortMode;

  if (sectioned) {
    $("list").className = "sections-grid";
    $("more").hidden = true;
    $("notice").textContent = "";
    const { cats } = orderedCategories();
    const byCat = new Map();
    for (const s of selected) {
      if (!byCat.has(s.category)) byCat.set(s.category, []);
      byCat.get(s.category).push(s);
    }
    $("list").replaceChildren(...cats.filter(c => byCat.has(c)).map(c => categorySection(c, byCat.get(c))));
    return;
  }

  $("list").className = "grid";
  if (sortMode === "az") {
    selected.sort((a, b) => shown(a).title.localeCompare(shown(b).title, lang));
  } else if (!category && sortMode === "featured") {
    const groups = new Map();
    for (const s of selected) {
      if (!groups.has(s.category)) groups.set(s.category, []);
      groups.get(s.category).push(s);
    }
    const order = [...groups.values()].sort((a, b) => b.length - a.length);
    selected.length = 0;
    for (let i = 0; order.some(g => i < g.length); i++) {
      for (const g of order) if (i < g.length) selected.push(g[i]);
    }
  }

  $("more").hidden = selected.length <= limit;
  $("notice").textContent = selected.length ? "" : ui("emptySearch")(rawQuery);
  $("list").replaceChildren(...selected.slice(0, limit).map(skillCard));
}

async function loadKits() {
  const result = await data(base + "bundles.json", 16384, index.bundles);
  for (const [id, kit] of Object.entries(result)) {
    check(kitName.test(id) && Array.isArray(kit.skills) && kit.skills.length >= 2 && kit.skills.length <= 8
      && kit.skills.every(k => index.skills.some(s => s.id === k)) && typeof kit.title === "string" && kit.title.length <= 64
      && typeof kit.short_desc === "string" && kit.short_desc.length <= 120);
  }
  bundles = result;
}

function install(id) {
  if (index.preview) return;
  action(ui("addApp"), "https://www.qp1ng.com/skills/install/?id=" + id, true);
  action(ui("openApp"), "qp1ng://skill/install?id=" + id);
}

function auditRows(s, meta, refs) {
  if (lang === "en") {
    return [
      ["Version", meta.version],
      ...(meta.aliases.length ? [["Also", meta.aliases.map(a => "/" + a).join(", ")]] : []),
      ["Triggers", meta.activation === "auto"
        ? "Automatically, when you ask " + meta.triggers.slice(0, 6).map(t => "“" + t + "”").join(", ")
        : "Only when you call it: /" + call(s)],
      ["Runs on", meta.kind === "tool" ? "A built-in Q-P1NG tool on your phone" : "Your phone’s local text model"],
      ["Network", "Not needed: works offline"],
      ["App", "Q-P1NG build " + meta.min_app + " or newer"],
      ["Valid until", formatDate(meta.expires)],
      ["References", refs ? (refs === 1 ? "1 text file" : refs + " text files") : "None"],
      ["SHA-256 digest", s.sha256, "hash"]
    ];
  }
  return [
    ["Versione", meta.version],
    ...(meta.aliases.length ? [["Anche", meta.aliases.map(a => "/" + a).join(", ")]] : []),
    ["Si attiva", meta.activation === "auto"
      ? "Da sola, quando chiedi " + meta.triggers.slice(0, 6).map(t => "«" + t + "»").join(", ")
      : "Solo quando la chiami: /" + call(s)],
    ["Cosa usa", meta.kind === "tool" ? "Uno strumento di Q-P1NG, sul telefono" : "Il modello di testo del telefono"],
    ["Rete", "Non serve: lavora anche offline"],
    ["App", "Q-P1NG build " + meta.min_app + " o successiva"],
    ["Valida fino al", formatDate(meta.expires)],
    ["Riferimenti", refs ? refs + " file di testo" : "Nessuno"],
    ["Impronta SHA-256", s.sha256, "hash"]
  ];
}

async function renderQrIntoModal(path, sha256, title, ticket) {
  const raw = await bytes(path, 16384, sha256);
  const { svg } = await skillQr(raw);
  const image = document.createElement("img");
  image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  image.alt = ui("qrAlt") + title;
  if (epoch === ticket) $("qr").replaceChildren(image);
}

async function details(s) {
  const ticket = ++epoch;
  const kit = s.kit;
  const text = shown(kit || s);
  const theme = kit ? kitTheme(s.id, s.members) : s.category;
  const isInstallRoute = new URL(location.href).pathname.includes("/install");

  for (const id of ["actions", "qr", "members", "how", "audit"]) $(id).replaceChildren();
  if ($("tags")) $("tags").replaceChildren();
  if ($("installhint")) {
    $("installhint").hidden = !isInstallRoute;
    $("installhint").textContent = isInstallRoute ? ui("installHint") : "";
  }
  $("source").hidden = true;
  $("source").open = false;
  $("skillmd").textContent = "";
  $("tile").dataset.cat = theme;
  $("detail").dataset.cat = theme;
  $("name").lang = $("description").lang = text.lang;
  $("name").textContent = text.title;
  $("kind").textContent = kit ? ui("kitKind")(s.members.length) : label(s.category).toUpperCase() + " · " + kindText(s.kind).toUpperCase();
  $("description").textContent = text.line;
  $("permission").textContent = ui("permission");
  $("feedback").textContent = ui("loading");
  $("detail").showModal();

  try {
    let path;
    if (kit) {
      for (const m of s.members) {
        const mt = shown(m);
        const row = element("div", "", "member");
        const words = element("div", "");
        const b = element("b", mt.title);
        b.lang = mt.lang;
        words.append(b, element("span", mt.line));
        row.append(tile(m.category), words);
        $("members").append(row);
      }
    } else {
      if ($("tags") && Array.isArray(s.tags)) {
        for (const tag of s.tags) $("tags").append(element("span", "#" + tag, "tag-pill"));
      }
      const hash = index.shards[s.category];
      check(digest.test(hash));
      if (!shards.has(hash)) {
        const part = await data(base + "categories/cat-" + s.category + "-" + hash + ".json", 2097152, hash);
        if (shards.size >= 4) shards.delete(shards.keys().next().value);
        shards.set(hash, part);
      }
      if (ticket !== epoch) return;
      const meta = shards.get(hash).find(m => m.id === s.id && m.version === s.version);
      check(meta?.language === index.default_language && meta.offline_ready === true && meta.required_tools.length === 0);
      $("kind").textContent += " · V" + meta.version;

      const how = $("how");
      const howTop = element("div", "", "how-top");
      howTop.append(element("b", ui("howTitle")));
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        const copyBtn = element("button", ui("copy"), "copy-cmd");
        copyBtn.type = "button";
        copyBtn.onclick = async () => {
          try {
            await navigator.clipboard.writeText("/" + call(s));
            copyBtn.textContent = ui("copied");
            setTimeout(() => { copyBtn.textContent = ui("copy"); }, 1600);
          } catch { /* Clipboard denied */ }
        };
        howTop.append(copyBtn);
      }
      how.append(howTop, element("span", ui("howBody")), element("code", "/" + call(s) + " …"));

      const refs = Object.keys(meta.refs || {}).length;
      audit(auditRows(s, meta, refs));

      $("source").hidden = false;
      $("source").ontoggle = async () => {
        if (!$("source").open || $("skillmd").textContent) return;
        try {
          const raw = await bytes(base + s.id + "/" + s.version + "/SKILL.md", 65536, meta.skill_md_sha256);
          if (ticket === epoch) $("skillmd").textContent = new TextDecoder("utf-8", { fatal: true }).decode(raw);
        } catch {
          if (ticket === epoch) $("skillmd").textContent = ui("sourceFail");
        }
      };
      path = base + s.id + "/" + s.version + "/" + s.sha256 + ".qskill";
    }

    $("feedback").textContent = index.preview ? ui("previewNote") : ui("readyNote");
    install(s.id);
    if (path) {
      action(ui("downloadPkg"), path).download = s.id + ".qskill";
      const qr = element("button", ui("qrBtn"), "action");
      qr.type = "button";
      $("actions").append(qr);
      qr.onclick = async () => {
        qr.disabled = true;
        try {
          await renderQrIntoModal(path, s.sha256, text.title, ticket);
        } catch {
          if (epoch === ticket) $("feedback").textContent = ui("qrFail");
        } finally { qr.disabled = false; }
      };
      if (isInstallRoute && typeof skillQr === "function") {
        renderQrIntoModal(path, s.sha256, text.title, ticket).catch(() => {});
      }
    }
  } catch {
    if (ticket === epoch) $("feedback").textContent = ui("detailFail");
  }
}

function applyStaticText() {
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.lang = lang;
    document.title = ui("pageTitle");
  }
  const map = [
    ["navkits", "navKits"], ["navsections", "navSections"], ["navbrain", "navBrain"],
    ["heroeyebrow", "heroEyebrow"], ["herotitle", "heroTitle"], ["herograd", "heroGrad"], ["herolead", "heroLead"],
    ["pillsigned", "pillSigned"], ["pilltor", "pillTor"], ["pilltext", "pillText"],
    ["showcasehint", "showcaseHint"],
    ["stepatitle", "stepATitle"], ["stepabody", "stepABody"],
    ["stepbtitle", "stepBTitle"], ["stepbbody", "stepBBody"],
    ["stepctitle", "stepCTitle"], ["stepcbody", "stepCBody"],
    ["kiteyebrow", "kitEyebrow"], ["kittitle", "kitTitle"], ["kitsub", "kitSub"],
    ["optsections", "optSections"], ["optfeatured", "optFeatured"], ["optaz", "optAz"],
    ["more", "more"],
    ["archeyebrow", "archEyebrow"], ["archtitle", "archTitle"],
    ["archatitle", "archATitle"], ["archabody", "archABody"],
    ["archbtitle", "archBTitle"], ["archbbody", "archBBody"],
    ["archctitle", "archCTitle"], ["archcbody", "archCBody"],
    ["footertext", "footerText"], ["sourcesummary", "sourceSummary"]
  ];
  for (const [id, key] of map) if ($(id)) $(id).textContent = ui(key);
  if ($("langbtn")) {
    $("langbtn").textContent = ui("langSwitch");
    $("langbtn").setAttribute("aria-label", ui("langAria"));
  }
  if ($("search")) {
    $("search").placeholder = ui("searchPlaceholder");
    $("search").setAttribute("aria-label", ui("searchAria"));
  }
  if ($("clearbtn")) $("clearbtn").setAttribute("aria-label", ui("clearAria"));
  if ($("close")) $("close").setAttribute("aria-label", ui("closeAria"));
  if (index && $("status")) {
    $("status").textContent = index.preview ? ui("statusPreview") : ui("statusCatalog") + index.version;
  }
}

$("close").onclick = () => $("detail").close();
$("detail").onclick = e => { if (e && e.target === $("detail")) $("detail").close(); };
$("detail").onclose = () => { epoch++; $("qr").replaceChildren(); };

if ($("clearbtn")) {
  $("clearbtn").onclick = () => {
    $("search").value = "";
    limit = 24;
    render();
    if ($("search").focus) $("search").focus();
  };
}

if ($("kitmore")) {
  $("kitmore").onclick = () => {
    kitsExpanded = !kitsExpanded;
    renderKits(!($("search").value.trim()) && !category);
  };
}

if ($("langbtn")) {
  $("langbtn").onclick = () => {
    lang = lang === "it" ? "en" : "it";
    if (typeof history !== "undefined" && history.replaceState) {
      const next = new URL(location.href);
      if (lang === "en") next.searchParams.set("lang", "en");
      else next.searchParams.delete("lang");
      history.replaceState(null, "", next.pathname + next.search + next.hash);
    }
    applyStaticText();
    if (index) {
      chips();
      renderStats();
      renderConstellation();
      render();
    }
  };
}

async function init() {
  applyStaticText();
  index = await data(indexPath, 524288);
  check(index.spec === 2 && index.default_language === "en" && typeof index.preview === "boolean" && digest.test(index.bundles)
    && Array.isArray(index.skills) && index.skills.length <= 1500);
  for (const s of index.skills) check(slug.test(s.id) && digest.test(s.sha256) && /^[a-z]{2,18}$/.test(s.category)
    && /^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(s.version) && s.offline_ready === true && Array.isArray(s.tags)
    && Array.isArray(s.aliases) && s.aliases.every(a => slug.test(a)) && s.kind in KINDS.it && typeof s.locales === "object");
  $("status").textContent = index.preview ? ui("statusPreview") : ui("statusCatalog") + index.version;
  try { await loadKits(); } catch { bundles = {}; }
  chips();
  renderStats();
  renderConstellation();
  $("search").oninput = () => { limit = 24; render(); };
  $("sort").onchange = () => { limit = 24; render(); };
  $("more").onclick = () => { limit += 24; render(); };
  render();
  const id = new URL(location.href).searchParams.get("id");
  if (id && bundles[id]) {
    await details({ id, kit: bundles[id], members: bundles[id].skills.map(k => index.skills.find(s => s.id === k)).filter(Boolean) });
  } else if (id) {
    const found = index.skills.find(s => s.id === id || s.aliases.includes(id));
    if (found) await details(found);
  }
}

init().catch(() => { $("notice").textContent = ui("catalogFail"); });
