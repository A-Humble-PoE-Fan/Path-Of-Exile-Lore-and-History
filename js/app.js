/* Chroniques de Wraeclast – logique de l'interface (vanilla JS, aucune dépendance) */
(function () {
  "use strict";
  const T = window.T || (x => x), Tf = window.Tf || ((x, v) => x.replace(/\{(\w+)\}/g, (m, k) => v[k]));

  /* ---------- Fusion des données ---------- */
  const LEAGUE_EVENTS = window.LEAGUE_EVENTS || [];
  const LEAGUE_PLACES = window.LEAGUE_PLACES || [];
  const PEOPLE = window.PEOPLE || [];
  const LEAGUE_NOTES = window.LEAGUE_NOTES || [];
  Object.assign(SOURCES, window.LEAGUE_SOURCES || {});

  const allEvents = EVENTS.slice();
  // insertion des événements de ligue : après l'événement « after », sinon en fin d'ère
  LEAGUE_EVENTS.forEach(ev => {
    ev.league = ev.league || true;
    let idx = -1;
    if (ev.after) idx = allEvents.findIndex(e => e.id === ev.after);
    if (idx === -1) { // fin de son ère (ou après la dernière ère antérieure)
      const rank = id => ERAS.findIndex(e => e.id === id);
      for (let i = allEvents.length - 1; i >= 0; i--) if (rank(allEvents[i].era) <= rank(ev.era)) { idx = i; break; }
    }
    allEvents.splice(idx + 1, 0, ev);
  });
  const allPlaces = PLACES.concat(LEAGUE_PLACES);
  const placeById = Object.fromEntries(allPlaces.map(p => [p.id, p]));
  const eventById = Object.fromEntries(allEvents.map(e => [e.id, e]));
  const eraById = Object.fromEntries(ERAS.map(e => [e.id, e]));

  /* ---------- « Suite directe » : index des suites ---------- */
  const asList = v => v == null ? [] : (Array.isArray(v) ? v : [v]);
  const followersOf = {};
  allEvents.forEach(e => asList(e.follows).forEach(p => (followersOf[p] = followersOf[p] || []).push(e.id)));
  const HISTORIC_ERAS = new Set(["origins", "winter", "gods", "vaal", "kalguur", "eternal", "purity", "twilight"]);

  /* ---------- Glossaire : entrées et repérage des termes ---------- */
  const GL = {};
  const termMap = new Map();
  const addTerm = (t, k) => { if (t && !termMap.has(t)) termMap.set(t, k); };
  (window.GLOSSARY || []).forEach(g => {
    GL["g:" + g.id] = { kind: g.kind, title: g.title, text: g.text, events: g.events || [] };
    g.terms.forEach(t => addTerm(t, "g:" + g.id));
  });
  PEOPLE.forEach((p, i) => {
    GL["p:" + i] = { kind: T("Personnage"), title: p.name, sub: p.role + (p.league ? T(" · ligue ") + p.league : ""), text: p.desc, events: p.events || [] };
    ((window.PERSON_TERMS || {})[p.name] || []).forEach(t => addTerm(t, "p:" + i));
  });
  allPlaces.forEach(p => {
    GL["l:" + p.id] = { kind: T("Lieu"), title: p.name, text: p.desc, place: p.id, events: allEvents.filter(e => (e.places || []).includes(p.id)).map(e => e.id) };
    ((window.PLACE_TERMS || {})[p.id] || []).forEach(t => addTerm(t, "l:" + p.id));
  });
  const reEsc = t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const termRe = termMap.size ? new RegExp("(?<![\\p{L}\\p{N}])(?:" + [...termMap.keys()].sort((a, b) => b.length - a.length).map(reEsc).join("|") + ")(?![\\p{L}\\p{N}])", "gu") : null;

  /* Transforme un texte en nœuds, avec la 1re occurrence de chaque terme cliquable. */
  /* Espaces insécables (typographie française) : « … », : ; ? ! ne se retrouvent plus seuls en début de ligne. */
  const nbsp = t => typeof t === "string" && window.LANG !== "en" ? t.replace(/« /g, "« ").replace(/ ([»:;?!])/g, " $1") : t;
  function linkify(text, self) {
    text = nbsp(text);
    if (!termRe || !text) return [text];
    const used = new Set(self ? [self] : []);
    const out = [];
    let last = 0;
    for (const m of text.matchAll(termRe)) {
      const key = termMap.get(m[0]);
      if (!key || used.has(key)) continue;
      used.add(key);
      if (m.index > last) out.push(text.slice(last, m.index));
      out.push(el("button", { class: "gl", type: "button", "data-key": key, "aria-haspopup": "dialog" }, m[0]));
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }

  /* ---------- État & filtres ---------- */
  const GAMES = { poe1: "PoE 1", poe2: "PoE 2", both: "PoE 1 & 2" };
  const state = {
    q: "",
    games: new Set(Object.keys(GAMES)),
    cats: new Set(Object.keys(CATEGORIES)),
    leagues: "all", // all | hide | only
    selPlace: null
  };

  const $ = s => document.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "style") n.setAttribute("style", v);
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    kids.flat(Infinity).forEach(c => c != null && n.append(c.nodeType ? c : document.createTextNode(c)));
    return n;
  };
  const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function matches(ev) {
    if (!state.games.has(ev.game)) return false;
    if (!state.cats.has(ev.cat)) return false;
    if (state.leagues === "only" && !ev.leagueName) return false;
    if (state.leagues === "hide" && ev.leagueName) return false;
    if (state.q) {
      const hay = norm([ev.title, ev.text, ev.date, ev.leagueName, (ev.places || []).map(p => placeById[p] && placeById[p].name).join(" ")].join(" "));
      return norm(state.q).split(/\s+/).every(w => hay.includes(w));
    }
    return true;
  }

  function buildFilters() {
    const g = $("#gameChips");
    Object.entries(GAMES).forEach(([k, label]) => {
      const c = el("button", { class: "chip on", style: `--c:var(--${k})` }, el("i"), label);
      c.onclick = () => { toggle(state.games, k, c); render(); };
      g.append(c);
    });
    const LG = { all: T("Ligues : incluses"), hide: T("Ligues : masquées"), only: T("Ligues seulement") };
    const lg = el("button", { class: "chip on", id: "leagueChip", style: "--c:#e0a04f", title: T("Cliquer pour passer de « incluses » à « masquées » puis « seulement »") }, el("i"), LG.all);
    lg.onclick = () => { state.leagues = { all: "hide", hide: "only", only: "all" }[state.leagues]; setLeagueChip(); render(); };
    g.append(lg);
    const fb = el("button", { class: "filters-toggle", type: "button", "aria-expanded": "false" }, T("Filtres") + " ▾");
    fb.onclick = () => { const o = $("#filters").classList.toggle("open"); fb.setAttribute("aria-expanded", o); updFilterBtn(); };
    $("#filters").insertBefore(fb, $("#gameChips"));
    const cc = $("#catChips");
    Object.entries(CATEGORIES).forEach(([k, c]) => {
      const b = el("button", { class: "chip on", style: `--c:${c.color}` }, el("i"), c.label);
      b.onclick = () => { toggle(state.cats, k, b); render(); };
      cc.append(b);
    });
    let t;
    $("#q").addEventListener("input", e => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value.trim(); render(); }, 150); });
  }
  // bouton « Filtres » : indique combien de filtres retirent quelque chose
  function updFilterBtn() {
    const fb = document.querySelector(".filters-toggle"); if (!fb) return;
    const n = (Object.keys(GAMES).length - state.games.size) + (Object.keys(CATEGORIES).length - state.cats.size) + (state.leagues !== "all" ? 1 : 0);
    const o = $("#filters").classList.contains("open");
    fb.textContent = T("Filtres") + (n ? " (" + Tf(n > 1 ? "{n} actifs" : "{n} actif", { n }) + ")" : "") + (o ? " ▴" : " ▾");
  }
  function setLeagueChip() {
    const lg = $("#leagueChip"); if (!lg) return;
    lg.lastChild.textContent = T({ all: "Ligues : incluses", hide: "Ligues : masquées", only: "Ligues seulement" }[state.leagues]);
    lg.classList.toggle("on", state.leagues !== "hide");
  }
  function toggle(set, k, btn) {
    if (set.has(k)) set.delete(k); else set.add(k);
    btn.classList.toggle("on", set.has(k));
  }

  /* ---------- Frise ---------- */
  /* ---------- Renvois discrets vers les notes (incohérences, déductions) ---------- */
  const noteSlug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const ALL_NOTES = (() => {
    const out = NOTES.concat(LEAGUE_NOTES).map(n => Object.assign({}, n));
    (window.CAMPAIGN || []).forEach(g => g.acts.forEach(a => (a.notes || []).forEach(n => out.push(Object.assign({}, n, { act: a, gameId: g.id })))));
    out.forEach(n => { n.id = "note-" + noteSlug((n.act ? n.act.id + "-" : "") + (n._slug || n.title || n.text.slice(0, 40))); });
    return out;
  })();
  const notesByEvent = {}, notesByStep = {};
  const pushTo = (o, k, v) => (o[k] = o[k] || []).push(v);
  ALL_NOTES.forEach(n => {
    (n.ev || []).forEach(id => pushTo(notesByEvent, id, n));
    if (n.act && n.step) pushTo(notesByStep, n.act.id + "|" + n.step, n);
    (n.steps || []).forEach(([act, w]) => pushTo(notesByStep, act + "|" + w, n));
  });
  const noteKind = n => T(n.type === "incoherence" ? "Incohérence" : "Déduction");
  function noteIcons(list) {
    if (!list || !list.length) return null;
    return el("span", { class: "note-icons" }, list.map(n => el("button", {
      class: "note-ico " + n.type, type: "button",
      title: noteKind(n) + T(" : ") + n.title + T(" (voir l'onglet Notes)"),
      "aria-label": noteKind(n) + T(" : ") + n.title,
      onclick: e => { e.stopPropagation(); gotoNote(n.id); }
    }, n.type === "incoherence" ? "!" : "?")));
  }
  const flashEl = n => { n.classList.remove("flash"); void n.offsetWidth; n.classList.add("flash"); };
  function gotoNote(id) {
    showView("notes");
    const n = document.getElementById(id);
    if (n) { n.scrollIntoView({ behavior: "smooth", block: "center" }); flashEl(n); }
    history.replaceState(null, "", "#note=" + id);
  }

  function evCard(ev, side, prevId, nextId) {
    const cat = CATEGORIES[ev.cat] || { color: "#888", label: ev.cat };
    const meta = el("div", { class: "meta" },
      el("span", { class: "tag g-" + ev.game }, GAMES[ev.game]),
      el("span", { class: "tag", style: `color:${cat.color}` }, cat.label),
      ev.leagueName ? el("span", { class: "tag league", title: ev.leagueInfo || "" }, T("Ligue : ") + ev.leagueName) : null,
      el("button", { class: "tag cert cert-" + ev.certainty, type: "button", "aria-haspopup": "dialog", onclick: e => openPop("cert:" + ev.certainty, e.currentTarget) }, certLabel(ev.certainty), " ⓘ"),
      (ev.places || []).filter(p => placeById[p]).map(p => el("button", { class: "place-link", onclick: () => gotoPlace(p) }, "⌖ " + placeById[p].name))
    );
    const src = el("div", { class: "src" }, T("Sources : "),
      (ev.src || []).map((s, i) => [i ? " · " : "", SOURCES[s] ? el("a", { href: SOURCES[s].url, target: "_blank", rel: "noopener" }, SOURCES[s].label) : s]));
    // bandeau « suite directe de… »
    const prevs = asList(ev.follows).filter(id => eventById[id]);
    const prevBox = prevs.length ? el("div", { class: "chain chain-prev" },
      el("span", { class: "chain-ico" }, "⤷"),
      el("span", {}, T(prevs.length === 1 && prevs[0] === prevId ? "Suite directe de la case précédente : " : "Suite directe de : "),
        prevs.map((id, i) => [i ? T(" et ") : "", el("button", { class: "chain-link", type: "button", onclick: () => gotoEvent(id) }, T("« ") + eventById[id].title + T(" »"))]))) : null;
    const nexts = (followersOf[ev.id] || []).filter(id => eventById[id]);
    const nextBox = nexts.length ? el("div", { class: "chain chain-next" },
      el("span", {}, T(nexts.length === 1 && nexts[0] === nextId ? "La suite dans la case suivante : " : "La suite : "),
        nexts.map((id, i) => [i ? " · " : "", el("button", { class: "chain-link", type: "button", onclick: () => gotoEvent(id) }, T("« ") + eventById[id].title + T(" »"))])),
      el("span", { class: "chain-ico" }, "⤵")) : null;
    const leagueNote = ev.leagueName && HISTORIC_ERAS.has(ev.era)
      ? el("div", { class: "league-note" }, T("Contenu de ligue : il se joue au présent de l'exilé, mais il est placé ici parce qu'il concerne cette époque.")) : null;
    return el("article", { class: `ev ${side}` + (prevs.includes(prevId) ? " chained" : "") + (ev.leagueName ? " is-league" : ""), id: "ev-" + ev.id, style: `--cat:${cat.color}` },
      prevBox,
      el("div", { class: "date" }, ev.date),
      el("h3", {}, ev.title, noteIcons(notesByEvent[ev.id])),
      leagueNote,
      longText(ev.text),
      nextBox,
      meta, src);
  }
  function longText(text) {
    const p = el("p", {}, linkify(text));
    if (text.length <= 650) return p;
    p.classList.add("clamp");
    const b = el("button", { class: "more", type: "button", "aria-expanded": "false" }, T("Lire la suite") + " ▾");
    b.onclick = () => { const o = p.classList.toggle("clamp"); b.setAttribute("aria-expanded", !o); b.textContent = o ? T("Lire la suite") + " ▾" : T("Réduire") + " ▴"; };
    return [p, b];
  }
  const certLabel = c => T({ date: "Date du jeu", approx: "Date approx.", relative: "Non daté" }[c] || c);
  const certTitle = c => T({ date: "Date explicitement donnée par une source du jeu", approx: "Date approximative ou déduite d'un intervalle donné par les sources", relative: "Non daté : seule la position relative est connue" }[c] || "");

  /* ---------- Saut d'époque en époque (dans la barre fixe) ---------- */
  let eraList = [];
  const ej = {};
  function buildEraJump() {
    ej.box = el("div", { class: "era-jump" });
    ej.prev = el("button", { class: "ej-arrow", type: "button", title: T("Époque précédente"), "aria-label": T("Époque précédente"), onclick: () => jumpEra(-1) }, "‹");
    ej.cur = el("button", { class: "ej-cur", type: "button", "aria-haspopup": "true", "aria-expanded": "false", title: T("Aller à une époque") }, T("Époques") + " ▾");
    ej.next = el("button", { class: "ej-arrow", type: "button", title: T("Époque suivante"), "aria-label": T("Époque suivante"), onclick: () => jumpEra(1) }, "›");
    ej.menu = el("div", { class: "ej-menu", hidden: "" });
    const closeMenu = () => { ej.menu.hidden = true; ej.cur.setAttribute("aria-expanded", "false"); };
    ej.cur.onclick = e => { e.stopPropagation(); ej.menu.hidden = !ej.menu.hidden; ej.cur.setAttribute("aria-expanded", String(!ej.menu.hidden)); };
    document.addEventListener("click", e => { if (!ej.box.contains(e.target)) closeMenu(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
    ej.close = closeMenu;
    ej.box.append(ej.prev, ej.cur, ej.next, ej.menu);
    const fb = document.querySelector(".filters-toggle");
    $("#filters").insertBefore(ej.box, fb ? fb.nextSibling : $("#gameChips"));
    let raf = 0;
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; updEraJump(); }); }, { passive: true });
  }
  function fillEraMenu() {
    if (!ej.menu) return;
    ej.menu.innerHTML = "";
    eraList.forEach((e, i) => ej.menu.append(el("button", { type: "button", "data-i": i, onclick: () => goEra(e.id) },
      el("b", {}, e.name), el("span", {}, e.range + " · " + e.n))));
    updEraJump();
  }
  function currentEraIndex() {
    const off = ($("#stickyTop") ? $("#stickyTop").offsetHeight : 0) + 130;
    let idx = -1;
    eraList.forEach((e, i) => { const s = document.getElementById("era-" + e.id); if (s && s.getBoundingClientRect().top <= off) idx = i; });
    return idx;
  }
  function goEra(id) {
    const s = document.getElementById("era-" + id);
    if (s) s.scrollIntoView({ behavior: "smooth", block: "start" });
    if (ej.close) ej.close();
  }
  function jumpEra(d) {
    if (!eraList.length) return;
    const j = Math.max(0, Math.min(eraList.length - 1, currentEraIndex() + d));
    goEra(eraList[j].id);
  }
  function updEraJump() {
    if (!ej.cur) return;
    const i = currentEraIndex();
    ej.cur.textContent = (i >= 0 ? eraList[i].name : T("Époques")) + " ▾";
    ej.prev.disabled = i <= 0;
    ej.next.disabled = i >= eraList.length - 1;
    ej.menu.querySelectorAll("button").forEach(b => b.classList.toggle("active", +b.dataset.i === i));
  }

  function renderTimeline(list) {
    const tl = $("#timeline"); tl.innerHTML = "";
    const nav = $("#eraNav"); nav.innerHTML = "";
    let side = 0;
    eraList = [];
    ERAS.forEach(era => {
      const evs = list.filter(e => e.era === era.id);
      if (!evs.length) return;
      eraList.push({ id: era.id, name: era.name, range: era.range, n: evs.length });
      nav.append(el("button", { onclick: () => document.getElementById("era-" + era.id).scrollIntoView({ behavior: "smooth", block: "start" }) },
        el("b", {}, era.name), era.range + " · " + evs.length));
      const body = el("div", { class: "era-body" });
      evs.forEach((ev, i) => body.append(evCard(ev, (side++ % 2) ? "right" : "left", evs[i - 1] && evs[i - 1].id, evs[i + 1] && evs[i + 1].id)));
      tl.append(el("section", { class: "era", id: "era-" + era.id, style: "scroll-margin-top:120px" },
        el("h2", {}, era.name), el("div", { class: "range" }, era.range), el("p", { class: "edesc" }, linkify(era.desc))), body);
    });
    if (!list.length) tl.append(el("p", { class: "empty" }, T("Aucun événement ne correspond aux filtres.")));
    fillEraMenu();
  }

  /* ---------- Carte ---------- */
  const SVGNS = "http://www.w3.org/2000/svg";
  const s = (tag, attrs = {}, ...kids) => {
    const n = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    kids.forEach(c => c != null && n.append(c.nodeType ? c : document.createTextNode(c)));
    return n;
  };
  function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function roughPath(pts, seed, amp = 14, depth = 3) {
    const r = rng(seed);
    let poly = pts.slice();
    for (let d = 0; d < depth; d++) {
      const out = [];
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i], b = poly[(i + 1) % poly.length];
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
        const off = (r() - 0.5) * amp * (len / 80) / (d + 1);
        out.push(a, [mx - dy / len * off, my + dx / len * off]);
      }
      poly = out;
    }
    // Catmull-Rom -> Bézier
    let d = `M${poly[0][0].toFixed(1)},${poly[0][1].toFixed(1)}`;
    for (let i = 0; i < poly.length; i++) {
      const p0 = poly[(i - 1 + poly.length) % poly.length], p1 = poly[i], p2 = poly[(i + 1) % poly.length], p3 = poly[(i + 2) % poly.length];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return d + "Z";
  }

  const LANDS = [
    { id: "main", seed: 7, amp: 26, pts: [[200,180],[300,118],[420,96],[540,86],[660,104],[780,136],[868,190],[892,262],[866,330],[880,400],[826,452],[742,474],[680,502],[600,522],[520,540],[420,552],[330,560],[270,512],[238,446],[206,380],[186,300],[176,232]] },
    { id: "ezomyr", seed: 11, amp: 18, cls: "isl", pts: [[52,262],[128,226],[168,282],[156,382],[104,428],[50,368]] },
    { id: "oriath", seed: 23, amp: 12, cls: "isl", pts: [[796,566],[858,548],[904,580],[876,628],[812,626],[782,596]] },
    { id: "k1", seed: 31, amp: 10, cls: "isl", pts: [[490,610],[540,604],[560,630],[520,652],[486,638]] },
    { id: "k2", seed: 37, amp: 8, cls: "isl", pts: [[410,640],[450,632],[462,660],[428,672]] },
    { id: "k3", seed: 41, amp: 9, cls: "isl", pts: [[590,628],[640,620],[656,652],[612,668],[588,652]] },
    { id: "k4", seed: 43, amp: 7, cls: "isl", pts: [[680,600],[704,596],[712,614],[690,624]] },
    { id: "trarthus", seed: 53, amp: 14, cls: "isl", pts: [[200,600],[262,586],[312,610],[300,656],[236,672],[196,642]] },
    { id: "k5", seed: 47, amp: 6, cls: "isl", pts: [[372,608],[392,602],[398,620],[378,626]] }
  ];

  let vb = { x: 0, y: 0, w: 1000, h: 700 };
  function buildMap() {
    const svg = $("#map");
    svg.innerHTML = "";
    const defs = s("defs");
    defs.innerHTML = `
      <pattern id="dunes" width="22" height="12" patternUnits="userSpaceOnUse"><path d="M0 8 Q5.5 2 11 8 T22 8" fill="none" stroke="#c9a45c" stroke-width=".8" opacity=".55"/></pattern>
      <pattern id="jungle" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="4" cy="5" r="2.4" fill="#4f7a3a"/><circle cx="11" cy="11" r="2" fill="#3f6630"/></pattern>
      <pattern id="trees" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M5 12 L8 5 L11 12Z" fill="#4c5e34"/></pattern>
      <radialGradient id="seaGrad" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#16282a"/><stop offset="1" stop-color="#0a1213"/></radialGradient>
      <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feColorMatrix in="n" type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .08"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter>`;
    svg.append(defs);
    svg.append(s("rect", { x: -2000, y: -2000, width: 5000, height: 5000, fill: "url(#seaGrad)" }));
    const g = s("g", { id: "mapRoot" });
    LANDS.forEach(L => {
      const d = roughPath(L.pts, L.seed, L.amp);
      g.append(s("path", { d, class: "coastglow" }));
      g.append(s("path", { d, class: "land " + (L.cls || "") }));
    });
    // textures régionales
    g.append(s("path", { d: roughPath([[700,250],[850,230],[870,330],[850,420],[760,440],[700,400],[690,320]], 3, 18, 2), class: "desert" }));
    g.append(s("path", { d: roughPath([[530,380],[640,380],[680,440],[630,500],[540,500],[510,450]], 5, 16, 2), class: "jungle" }));
    g.append(s("path", { d: roughPath([[330,380],[420,360],[440,430],[380,470],[320,450]], 9, 14, 2), class: "forest" }));
    g.append(s("path", { d: roughPath([[200,200],[300,180],[320,280],[250,320],[200,280]], 13, 14, 2), class: "forest" }));
    g.append(s("path", { d: roughPath([[70,280],[140,260],[150,360],[90,390]], 17, 12, 2), class: "forest" }));
    // montagnes (Azmerian / Highgate)
    const mt = [[520,190],[548,178],[575,190],[600,176],[628,198],[655,214],[540,226],[600,232],[668,240],[690,226],[512,240]];
    mt.forEach(([x, y]) => g.append(s("path", { d: `M${x - 11},${y + 8} L${x},${y - 9} L${x + 11},${y + 8} M${x - 3},${y - 3} L${x + 2},${y + 1}`, class: "mtn" })));
    // libellés de régions
    [["WRAECLAST", 460, 150, 22], ["EZOMYR", 108, 250, 13], [T("MONTS AZMERIENS"), 585, 160, 12], ["VASTIRI", 790, 300, 15],
     [T("JUNGLES VAAL"), 585, 492, 11], ["TRARTHUS", 255, 600, 11], ["ORIATH", 845, 620, 12], ["NGAMAKANUI", 535, 690, 13]]
      .forEach(([t, x, y, fs]) => g.append(s("text", { x, y, class: "region-label", "font-size": fs }, t)));
    // flèche Middengard
    g.append(s("path", { d: "M905 175 L985 175 M972 166 L985 175 L972 184", stroke: "#c9a45c", "stroke-width": 1.5, fill: "none", opacity: .7 }));
    // rose des vents
    const cp = s("g", { class: "compass", transform: "translate(70,600)" });
    cp.append(s("circle", { r: 26, "stroke-width": 1 }), s("path", { d: "M0 -30 L5 0 L0 30 L-5 0Z M-30 0 L0 5 L30 0 L0 -5Z", fill: "#8a7349", opacity: .6 }));
    cp.append(s("text", { x: -4, y: -34 }, "N"));
    g.append(cp);
    // marqueurs
    const markers = s("g", { id: "markers" });
    allPlaces.filter(p => !p.offmap).forEach(p => {
      const m = s("g", { class: "marker " + (p.pos || "approx"), "data-id": p.id, transform: `translate(${p.x},${p.y})` });
      m.append(s("circle", { r: 16, class: "halo" }), s("circle", { r: 6, class: "core" }));
      const lx = p.lx != null ? p.lx : 10, ly = p.ly != null ? p.ly : 4;
      m.append(s("text", { x: lx, y: ly, "text-anchor": lx < 0 ? "end" : "start" }, p.name));
      m.append(s("title", {}, p.name + T(p.pos === "texte" ? " — position appuyée par une source" : " — position estimée")));
      m.addEventListener("click", e => { e.stopPropagation(); selectPlace(p.id); });
      markers.append(m);
    });
    g.append(markers);
    svg.append(g);
    setVB();
    enablePanZoom(svg);
  }
  function setVB() { $("#map").setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`); }
  function zoomAt(f, cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2) {
    const nw = Math.min(1400, Math.max(160, vb.w * f)), k = nw / vb.w, nh = vb.h * k;
    vb = { x: cx - (cx - vb.x) * k, y: cy - (cy - vb.y) * k, w: nw, h: nh };
    setVB();
  }
  function enablePanZoom(svg) {
    let drag = null;
    const pt = e => { const r = svg.getBoundingClientRect(); const sc = Math.max(vb.w / r.width, vb.h / r.height); const ox = (r.width * sc - vb.w) / 2, oy = (r.height * sc - vb.h) / 2; return [vb.x - ox + (e.clientX - r.left) * sc, vb.y - oy + (e.clientY - r.top) * sc, sc]; };
    svg.addEventListener("wheel", e => { e.preventDefault(); const [x, y] = pt(e); zoomAt(e.deltaY > 0 ? 1.15 : 1 / 1.15, x, y); }, { passive: false });
    svg.addEventListener("pointerdown", e => { if (e.target.closest(".marker")) return; drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y, sc: pt(e)[2] }; svg.classList.add("dragging"); svg.setPointerCapture(e.pointerId); });
    svg.addEventListener("pointermove", e => { if (!drag) return; vb.x = drag.vx - (e.clientX - drag.x) * drag.sc; vb.y = drag.vy - (e.clientY - drag.y) * drag.sc; setVB(); });
    const end = () => { drag = null; svg.classList.remove("dragging"); };
    svg.addEventListener("pointerup", end); svg.addEventListener("pointercancel", end);
    $("#zoomIn").onclick = () => zoomAt(1 / 1.3);
    $("#zoomOut").onclick = () => zoomAt(1.3);
    $("#zoomReset").onclick = () => { vb = { x: 0, y: 0, w: 1000, h: 700 }; setVB(); };
  }

  function eventsAt(pid, list) { return list.filter(e => (e.places || []).includes(pid)); }

  function updateMarkers(list) {
    document.querySelectorAll(".marker").forEach(m => {
      const id = m.dataset.id, n = eventsAt(id, list).length;
      m.classList.toggle("dim", n === 0);
      m.classList.toggle("sel", id === state.selPlace);
      let b = m.querySelector(".cnt");
      if (b) b.remove();
      if (n) {
        const gg = s("g", { class: "cnt" });
        gg.append(s("circle", { cx: -8, cy: -8, r: 6.5, fill: "#b33a2c", stroke: "#120e09" }), s("text", { x: -8, y: -5, "text-anchor": "middle", class: "badge", style: "fill:#fff;stroke:none;font-size:9px;font-family:Georgia" }, String(n)));
        m.append(gg);
      }
    });
  }

  function renderPlacePanel(list) {
    const box = $("#placeDetail"); box.innerHTML = "";
    const off = $("#offmapList"); off.innerHTML = "";
    allPlaces.filter(p => p.offmap).forEach(p => {
      const n = eventsAt(p.id, list).length;
      off.append(el("li", {}, el("button", { onclick: () => selectPlace(p.id) }, p.name), " ", el("span", {}, `(${n})`)));
    });
    const p = placeById[state.selPlace];
    if (!p) return;
    const evs = eventsAt(p.id, list);
    const ul = el("ul");
    evs.forEach(ev => {
      const c = (CATEGORIES[ev.cat] || {}).color || "#888";
      ul.append(el("li", { style: `--cat:${c}`, onclick: () => gotoEvent(ev.id) }, el("small", {}, (eraById[ev.era] || {}).name + " — " + ev.date), ev.title));
    });
    box.append(el("div", { class: "pd" },
      el("h2", {}, p.name),
      el("div", { class: "pos" }, T(p.offmap ? "Lieu sans position géographique" : (p.pos === "texte" ? "Position appuyée par une source textuelle" : "Position estimée (aucune source précise)")), " · ", GAMES[p.game] || ""),
      el("p", {}, linkify(p.desc, "l:" + p.id)),
      el("h3", {}, Tf("Événements ({n})", { n: evs.length })),
      evs.length ? ul : el("p", { class: "muted" }, T("Aucun événement visible avec les filtres actuels."))));
  }

  function selectPlace(id) {
    state.selPlace = id;
    const list = allEvents.filter(matches);
    updateMarkers(list);
    renderPlacePanel(list);
    const p = placeById[id];
    if (p && !p.offmap) { vb = { x: p.x - 250, y: p.y - 175, w: 500, h: 350 }; setVB(); }
    history.replaceState(null, "", "#lieu=" + id);
  }

  /* ---------- Personnages ---------- */
  function renderPeople() {
    const box = $("#people"); box.innerHTML = "";
    const q = norm(state.q);
    PEOPLE.filter(p => !q || norm(p.name + " " + p.role + " " + p.desc).includes(q))
      .filter(p => state.games.has(p.game || "both"))
      .forEach(p => box.append(el("div", { class: "person" },
        el("h3", {}, p.name),
        el("div", { class: "role" }, p.role + (p.league ? T(" · ligue ") + p.league : "")),
        el("p", {}, linkify(p.desc, "p:" + PEOPLE.indexOf(p))),
        el("div", { class: "links" }, (p.events || []).filter(id => eventById[id]).map(id => el("button", { class: "ev-link", onclick: () => gotoEvent(id) }, "↳ " + eventById[id].title))))));
    if (!box.children.length) box.append(el("p", { class: "empty" }, T("Aucun personnage ne correspond.")));
  }

  /* ---------- Campagne (récit acte par acte) ---------- */
  const CAMPAIGN = window.CAMPAIGN || [];
  let campGame = CAMPAIGN.length ? CAMPAIGN[0].id : null;
  function renderCampaign() {
    const games = $("#campGames"), nav = $("#campNav"), box = $("#campaign");
    if (!games) return;
    games.innerHTML = ""; nav.innerHTML = ""; box.innerHTML = "";
    CAMPAIGN.forEach(g => games.append(el("button", {
      class: "camp-game g-" + g.game + (g.id === campGame ? " active" : ""), type: "button",
      onclick: () => { campGame = g.id; renderCampaign(); window.scrollTo({ top: 0 }); }
    }, g.title)));
    const g = CAMPAIGN.find(x => x.id === campGame); if (!g) return;
    box.append(el("p", { class: "camp-intro" }, linkify(g.intro)));
    if (!g.acts.length) { box.append(el("p", { class: "empty" }, T("Cette partie est en cours de rédaction."))); return; }
    g.acts.forEach(a => {
      nav.append(el("button", { type: "button", onclick: () => document.getElementById("act-" + a.id).scrollIntoView({ behavior: "smooth", block: "start" }) },
        el("b", {}, a.num), a.title));
      const used = new Set();   // un terme n'est lié qu'une fois par acte
      const lk = t => linkify(t).map(n => { if (n.nodeType) { if (used.has(n.dataset.key)) return n.textContent; used.add(n.dataset.key); } return n; });
      box.append(el("article", { class: "act", id: "act-" + a.id },
        el("header", {},
          el("div", { class: "act-num" }, a.num + (a.town ? T(" · ville : ") + a.town : "")),
          el("h2", {}, a.title),
          a.zones && !a.story.some(p => p.where) ? el("div", { class: "act-zones" }, a.zones) : null),
        el("h3", {}, T("L'histoire de l'exilé")),
        a.story.some(p => p.where)
          ? el("ol", { class: "itin" }, a.story.map((p, i) => el("li", { class: "itin-step", id: "step-" + a.id + "-" + i },
              p.where ? el("div", { class: "itin-where" }, p.where, noteIcons(notesByStep[a.id + "|" + p.where])) : null, String(p.text || p).split(/\n/).map(t => el("p", {}, lk(t))))))
          : a.story.map(p => el("p", {}, lk(p))),
        a.npcs && a.npcs.length ? [el("h3", {}, T("Personnages de l'acte")),
          el("ul", { class: "act-npcs" }, a.npcs.map(n => el("li", {}, el("b", {}, n.name), " — ", lk(n.role))))] : null,
        a.lore && a.lore.length ? [el("h3", {}, T("Textes trouvés en chemin")),
          el("div", { class: "act-lore" }, a.lore.map(l => el("div", { class: "lore-item" },
            el("div", { class: "lore-title" }, l.title), el("div", { class: "lore-where" }, T("Trouvé : ") + l.where), el("p", {}, lk(l.text)))))] : null,
        a.events && a.events.length ? el("div", { class: "links act-links" }, T("Sur la frise : "),
          a.events.filter(id => eventById[id]).map(id => el("button", { class: "ev-link", onclick: () => gotoEvent(id) }, "↳ " + eventById[id].title))) : null,
        el("div", { class: "src" }, T("Sources : "), (a.src || []).map((s, i) => [i ? " · " : "", el("a", { href: s[1], target: "_blank", rel: "noopener" }, s[0])]))
      ));
    });
  }

  function gotoStep(actId, where) {
    const g = CAMPAIGN.find(x => x.acts.some(a => a.id === actId)); if (!g) return;
    const a = g.acts.find(x => x.id === actId), i = a.story.findIndex(p => p.where === where);
    campGame = g.id; renderCampaign(); showView("campaign");
    const n = document.getElementById(i >= 0 ? "step-" + actId + "-" + i : "act-" + actId);
    if (n) { n.scrollIntoView({ behavior: "smooth", block: "center" }); flashEl(n); }
  }

  /* ---------- Notes & sources ---------- */
  function renderNotes() {
    const box = $("#notes"); box.innerHTML = "";
    box.append(el("p", { class: "muted" }, T("Cette page sépare clairement les faits sourcés (frise et carte) de mes propres déductions et des incohérences repérées en croisant les sources.")));
    box.append(el("p", { class: "muted" }, T("Dans la frise et la campagne, une pastille ! (incohérence) ou ? (déduction) à côté d'un titre renvoie ici, à la note concernée.")));
    const card = n => el("div", { class: "note " + n.type, id: n.id },
      el("div", { class: "kind" }, T(n.type === "incoherence" ? "INCOHÉRENCE / CONTRADICTION" : "DÉDUCTION")),
      el("h3", {}, n.title), el("p", {}, n.text),
      (n.ev || []).filter(id => eventById[id]).length ? el("div", { class: "links note-links" }, T("Sur la frise : "),
        n.ev.filter(id => eventById[id]).map(id => el("button", { class: "ev-link", type: "button", onclick: () => gotoEvent(id) }, "↳ " + eventById[id].title))) : null,
      (n.steps || []).length ? el("div", { class: "links note-links" }, T("Dans la campagne : "), n.steps.map(([id, w]) => {
        const g = CAMPAIGN.find(x => x.acts.some(a => a.id === id)); if (!g) return null;
        const a = g.acts.find(x => x.id === id);
        return el("button", { class: "ev-link", type: "button", onclick: () => gotoStep(id, w) }, "↳ " + GAMES[g.game] + " · " + a.num + " · " + w);
      })) : null,
      n.act ? el("div", { class: "links note-links" }, T("Dans la campagne : "),
        el("button", { class: "ev-link", type: "button", onclick: () => gotoStep(n.act.id, n.step) }, "↳ " + n.act.num + (n.step ? " · " + n.step : ""))) : null);
    box.append(el("h2", { class: "notes-group" }, T("Histoire du monde et ligues")));
    ALL_NOTES.filter(n => !n.act).forEach(n => box.append(card(n)));
    (window.CAMPAIGN || []).forEach(g => {
      const list = ALL_NOTES.filter(n => n.gameId === g.id); if (!list.length) return;
      box.append(el("h2", { class: "notes-group" }, T("Campagne – ") + g.title));
      list.forEach(n => box.append(card(n)));
    });
  }
  function renderSources() {
    const box = $("#sources"); box.innerHTML = "";
    box.append(el("h2", {}, T("Sources consultées")),
      el("p", { class: "muted" }, T("Le lore provient principalement du PoE Wiki communautaire (poewiki.net) et du PoE2 Wiki (poe2wiki.net), qui compilent eux-mêmes les dialogues, les textes d'ambiance et les objets du jeu. Les positions sur la carte sont schématiques : elles reposent sur les orientations données par les textes (« à l'ouest », « au sud-est »…), pas sur un relevé de la carte officielle.")),
      el("ul", {}, Object.values(SOURCES).map(s => el("li", {}, el("a", { href: s.url, target: "_blank", rel: "noopener" }, s.label)))),
      el("h2", { id: "mentions" }, T("Licence et mentions légales")),
      el("h3", {}, T("Site de fan non officiel")),
      el("p", {}, T("Site sans but commercial, sans lien avec Grinding Gear Games, qui ne l'a ni approuvé ni soutenu. Path of Exile, Path of Exile 2, leurs noms, personnages, textes et citations appartiennent à Grinding Gear Games. Les courtes citations du jeu sont reproduites à des fins d'information, avec leur source.")),
      el("h3", {}, T("Licence")),
      el("p", {}, T("Les informations proviennent des wikis communautaires poewiki.net et poe2wiki.net, publiés sous licence "),
        el("a", { href: "https://creativecommons.org/licenses/by-nc-sa/3.0/deed." + (window.LANG === "en" ? "en" : "fr"), target: "_blank", rel: "noopener" }, "CC BY-NC-SA 3.0"),
        T(" (attribution, pas d'utilisation commerciale, partage dans les mêmes conditions). Les textes, les données et le code de ce site, qui en sont adaptés, sont publiés sous la même licence. Polices Cinzel et EB Garamond : SIL Open Font License, via Google Fonts.")),
      el("h3", {}, T("Réalisé avec une intelligence artificielle")),
      el("p", {}, T("Ce site a été réalisé avec l'aide de l'IA Claude (Anthropic) : lecture des wikis, rédaction des textes en français et code. La direction du projet, les choix et la relecture sont humains. Les textes ont été vérifiés dans les pages des wikis, mais des erreurs restent possibles ; les déductions et les contradictions sont signalées dans l'onglet Notes. La démarche complète est décrite dans le fichier DEMARCHE.md du dépôt.")),
      el("h3", {}, T("Mentions légales")),
      el("ul", {},
        el("li", {}, T("Éditeur : un particulier, à titre non professionnel ; son identité a été communiquée à l'hébergeur (article 6-III-2 de la loi pour la confiance dans l'économie numérique).")),
        el("li", {}, T("Hébergeur : GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.")),
        el("li", {}, T("Contact : onglet « Issues » du dépôt GitHub du site."))),
      el("h3", {}, T("Données personnelles")),
      el("p", {}, T("Le site ne collecte aucune donnée personnelle : pas de compte, pas de formulaire, pas de cookie, pas de statistiques. Il garde seulement dans votre navigateur le fait que vous avez fermé le panneau d'accueil et la langue choisie. Comme pour tout site, l'hébergeur (GitHub) et Google Fonts reçoivent l'adresse IP des visiteurs pour servir les fichiers.")));
  }

  /* ---------- Fenêtre contextuelle (glossaire) ---------- */
  const pop = el("div", { class: "pop", id: "pop", role: "dialog", "aria-modal": "false", hidden: "" });
  let popStack = [], popAnchor = null;
  function popEntry(key) {
    if (key.startsWith("cert:")) {
      const c = (window.CERTAINTY_HELP || {})[key.slice(5)];
      return c ? { kind: T("Fiabilité de la date"), title: c.title, text: c.text, events: [] } : null;
    }
    return GL[key] || null;
  }
  function openPop(key, anchor, push) {
    const g = popEntry(key); if (!g) return;
    if (push) popStack.push(key); else popStack = [key];
    if (anchor) popAnchor = anchor;
    pop.innerHTML = "";
    const evs = (g.events || []).filter(id => eventById[id]);
    pop.append(...[
      el("div", { class: "pop-head" },
        popStack.length > 1 ? el("button", { class: "pop-back", type: "button", title: T("Retour"), onclick: () => { popStack.pop(); const k = popStack.pop(); openPop(k, null, true); } }, "←") : null,
        el("span", { class: "pop-kind" }, g.kind),
        el("button", { class: "pop-close", type: "button", title: T("Fermer (Échap)"), onclick: closePop }, "×")),
      el("h4", {}, g.title),
      g.sub ? el("div", { class: "pop-sub" }, g.sub) : null,
      el("p", {}, linkify(g.text, key)),
      g.place && placeById[g.place] && !placeById[g.place].offmap ? el("button", { class: "place-link", type: "button", onclick: () => { closePop(); gotoPlace(g.place); } }, "⌖ " + T("Voir sur la carte")) : null,
      evs.length ? el("div", { class: "pop-evs" }, el("small", {}, T("Dans la frise :")),
        evs.slice(0, 8).map(id => el("button", { class: "ev-link", type: "button", onclick: () => { closePop(); gotoEvent(id); } }, "↳ " + eventById[id].title))) : null
    ].filter(Boolean));
    pop.hidden = false;
    placePop();
  }
  function placePop() {
    if (!popAnchor || !document.body.contains(popAnchor)) return;
    const r = popAnchor.getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
    let left = Math.min(Math.max(8, r.left), vw - w - 8);
    let top = r.bottom + 6;
    if (top + h > vh - 8 && r.top - h - 6 > 8) top = r.top - h - 6;
    pop.style.left = (left + window.scrollX) + "px";
    pop.style.top = (top + window.scrollY) + "px";
  }
  function closePop() { pop.hidden = true; popStack = []; popAnchor = null; }
  document.addEventListener("click", e => {
    const b = e.target.closest(".gl");
    if (b) { e.preventDefault(); const inside = pop.contains(b); openPop(b.dataset.key, inside ? null : b, inside); return; }
    if (!document.contains(e.target)) return; // élément remplacé pendant le clic (bouton retour…)
    if (!pop.hidden && !pop.contains(e.target) && !e.target.closest(".cert")) closePop();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePop(); });
  window.addEventListener("resize", () => { if (!pop.hidden) placePop(); });

  /* ---------- Navigation ---------- */
  function showView(v) {
    document.querySelectorAll(".tabs button[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === v));
    document.querySelectorAll(".view").forEach(s => s.classList.toggle("active", s.id === "view-" + v));
    $("#filters").style.display = (v === "notes" || v === "sources" || v === "campaign") ? "none" : "";
    if (ej.box) ej.box.hidden = v !== "timeline";
  }
  function gotoEvent(id) {
    const ev = eventById[id]; if (!ev) return;
    if (!matches(ev)) { // élargir les filtres pour montrer l'événement
      state.q = ""; $("#q").value = ""; state.leagues = "all";
      state.games.add(ev.game); state.cats.add(ev.cat);
      document.querySelectorAll(".chip").forEach(c => c.classList.add("on"));
      setLeagueChip();
      Object.keys(GAMES).forEach(k => state.games.add(k)); Object.keys(CATEGORIES).forEach(k => state.cats.add(k));
      render();
    }
    showView("timeline");
    const n = document.getElementById("ev-" + id);
    if (n) { n.scrollIntoView({ behavior: "smooth", block: "center" }); n.classList.remove("flash"); void n.offsetWidth; n.classList.add("flash"); }
    history.replaceState(null, "", "#evenement=" + id);
  }
  function gotoPlace(id) { showView("map"); selectPlace(id); }

  function render() {
    const list = allEvents.filter(matches);
    $("#count").textContent = Tf("{n} / {t} événements", { n: list.length, t: allEvents.length });
    updFilterBtn();
    renderTimeline(list);
    updateMarkers(list);
    renderPlacePanel(list);
    renderPeople();
  }

  function buildWelcome() {
    const box = $("#welcome"); if (!box) return;
    const close = () => { box.hidden = true; try { localStorage.setItem("accueilVu", "1"); } catch (e) {} };
    box.append(
      el("button", { class: "welcome-close", type: "button", title: T("Fermer"), onclick: close }, "×"),
      el("h2", {}, T("Bienvenue à Wraeclast")),
      el("p", {}, T("Ce site rassemble l'histoire du monde de Path of Exile 1 et 2, des origines jusqu'aux campagnes, d'après les textes des wikis. Rien n'est inventé : les suppositions et les contradictions sont signalées à part.")),
      el("ul", {},
        el("li", {}, el("b", {}, T("Vous découvrez le jeu ? ")), T("Commencez par l'onglet "), el("button", { class: "inline-link", type: "button", onclick: () => { close(); showView("campaign"); window.scrollTo(0, 0); } }, T("Campagne")), T(", qui raconte l'aventure acte par acte.")),
        el("li", {}, el("b", {}, T("La Frise ")), T("range les événements par époque. La barre de couleur à gauche d'une carte indique son thème, et l'étiquette ⓘ dit si la date est certaine. Une carte marquée « Ligue » vient d'un contenu saisonnier : le filtre « Ligues » permet de les masquer.")),
        el("li", {}, el("b", {}, T("Les mots soulignés ")), T("ouvrent une courte définition. Les bandeaux ⤷ et ⤵ relient un événement à sa suite. Une pastille ! ou ? renvoie vers une incohérence ou une déduction expliquée dans l'onglet Notes.")),
        el("li", {}, el("b", {}, T("La Carte et les Personnages ")), T("montrent les mêmes événements par lieu et par personne. L'onglet "), el("i", {}, T("Notes & incohérences")), T(" explique les points où les sources se contredisent."))),
      el("button", { class: "welcome-ok", type: "button", onclick: close }, T("Compris")));
    let seen = false; try { seen = localStorage.getItem("accueilVu") === "1"; } catch (e) {}
    box.hidden = seen;
    const help = $("#helpBtn"); if (help) help.onclick = () => { box.hidden = false; showView("timeline"); window.scrollTo(0, 0); };
  }

  /* ---------- Langue : textes fixes de index.html et bouton FR/EN ---------- */
  function translateStatic() {
    document.querySelectorAll("[data-t]").forEach(n => { n.textContent = T(n.textContent); });
    document.querySelectorAll("[data-t-html]").forEach(n => { n.innerHTML = T(n.innerHTML.trim()); });
    ["title", "placeholder", "aria-label"].forEach(at => document.querySelectorAll("[" + at + "]").forEach(n => {
      if (n.closest("svg") && at !== "aria-label") return;
      n.setAttribute(at, T(n.getAttribute(at)));
    }));
    document.title = T(document.title);
    if (!window.I18N_BUTTON) return;
    // Un drapeau par langue ; celui de la langue affichée est mis en avant.
    const box = el("div", { class: "langs", role: "group", "aria-label": T("Langue") });
    (window.LANGS || []).forEach(l => {
      const cur = l.code === window.LANG;
      const b = el("button", { type: "button", class: "flag-btn" + (cur ? " on" : ""), lang: l.code,
        title: l.name, "aria-label": l.name, "aria-pressed": cur ? "true" : "false",
        onclick: () => { if (!cur) window.setLang(l.code); } });
      b.innerHTML = l.flag;
      box.appendChild(b);
    });
    // Coin supérieur droit de l'en-tête, hors du flux : les drapeaux ne bougent pas quand la langue change.
    const top = $("header.top");
    if (top) top.appendChild(box);
  }

  function init() {
    translateStatic();
    document.body.append(pop);
    buildWelcome();
    buildFilters();
    buildEraJump();
    buildMap();
    renderNotes();
    renderSources();
    renderCampaign();
    render();
    document.querySelectorAll(".tabs button[data-view]").forEach(b => b.onclick = () => showView(b.dataset.view));
    const foot = el("footer", { class: "site-foot" },
      T("Site de fan non officiel et non commercial · réalisé avec l'aide de l'IA Claude · "),
      el("button", { type: "button", class: "inline-link", onclick: () => { showView("sources"); requestAnimationFrame(() => { const m = document.getElementById("mentions"); if (m) m.scrollIntoView({ block: "start" }); }); } }, T("Licence et mentions légales")));
    document.querySelector("main").after(foot);
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("evenement=")) gotoEvent(h.split("=")[1]);
    else if (h.startsWith("lieu=")) gotoPlace(h.split("=")[1]);
    else if (h.startsWith("note=")) gotoNote(h.slice(5));
    else if (h === "campagne") showView("campaign");
    restoreReadingState();
  }

  /* ---------- Changement de langue : garder la place du lecteur ----------
     La page est rechargée ; on retient l'onglet, la recherche, le lieu, le jeu de la campagne
     et le premier élément visible (son identifiant ne dépend pas de la langue). */
  window.saveReadingState = function () {
    const act = document.querySelector(".tabs button[data-view].active");
    const top = (document.getElementById("stickyTop") || {}).offsetHeight || 0;
    let anchor = null, offset = 0;
    for (const n of document.querySelectorAll(".view.active [id]")) {
      const r = n.getBoundingClientRect();
      if (r.height && r.bottom > top) { anchor = n.id; offset = r.top; break; }
    }
    return { view: act ? act.dataset.view : "timeline", q: state.q, place: state.selPlace, camp: campGame,
             anchor, offset, y: window.scrollY };
  };
  function restoreReadingState() {
    let s = null;
    try { s = JSON.parse(sessionStorage.getItem("readingState") || "null"); sessionStorage.removeItem("readingState"); } catch (e) {}
    if (!s) return;
    if (s.q) { state.q = s.q; $("#q").value = s.q; render(); }
    if (s.camp && s.camp !== campGame && CAMPAIGN.some(g => g.id === s.camp)) { campGame = s.camp; renderCampaign(); }
    if (s.place && placeById[s.place]) selectPlace(s.place);
    showView(s.view || "timeline");
    const go = () => {
      const n = s.anchor && document.getElementById(s.anchor);
      if (n) window.scrollTo(0, window.scrollY + n.getBoundingClientRect().top - s.offset);
      else window.scrollTo(0, s.y || 0);
    };
    go(); requestAnimationFrame(go);   // second passage une fois la mise en page stabilisée
  }
  init();
})();

/* hauteur du menu fixe : sert de marge quand on saute à une ère */
(function () {
  const st = document.getElementById("stickyTop");
  if (!st) return;
  const upd = () => document.documentElement.style.setProperty("--sticky-h", st.offsetHeight + 8 + "px");
  upd();
  if (window.ResizeObserver) new ResizeObserver(upd).observe(st); else window.addEventListener("resize", upd);
  const onScroll = () => {
    const y = window.scrollY;
    if (y > 120) st.classList.add("compact");
    else if (y < 20) st.classList.remove("compact");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
