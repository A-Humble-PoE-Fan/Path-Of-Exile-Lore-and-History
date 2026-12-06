/* =====================================================================
   Langue du site (français / anglais).
   - Le français est la langue des données (data.js, leagues.js, glossary.js,
     campaign.js). L'anglais est une SURCOUCHE : les fichiers js/en/*.js
     remplacent les textes au chargement, identifiant par identifiant.
     Un texte sans traduction reste en français.
   - T("texte français") renvoie la traduction de l'interface (EN_UI).
   - Le bouton FR/EN n'est visible en ligne que si I18N_COMPLETE vaut true
     (traduction terminée) ; en local (localhost) il est toujours visible.
   - ?lang=en ou ?lang=fr dans l'adresse force la langue (et la mémorise).
   ===================================================================== */
(function () {
  "use strict";
  window.I18N_COMPLETE = true;

  /* Langues proposées (un drapeau par langue dans l'en-tête).
     Pour en ajouter une : une ligne ici, puis ses fichiers de traduction et leur application. */
  window.LANGS = [
    { code: "fr", name: "Français",
      flag: '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce1126"/></svg>' },
    { code: "en", name: "English",
      flag: '<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><clipPath id="flag-uk-t"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><path d="M0,0v30h60v-30z" fill="#012169"/><path d="M0,0 60,30M60,0 0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 60,30M60,0 0,30" clip-path="url(#flag-uk-t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>' }
  ];
  const known = c => window.LANGS.some(l => l.code === c);

  let lang = "fr";
  try { lang = localStorage.getItem("lang") || "fr"; } catch (e) {}
  const m = /[?&]lang=([a-z]{2})\b/.exec(location.search);
  if (m && known(m[1])) { lang = m[1]; try { localStorage.setItem("lang", lang); } catch (e) {} }
  if (!known(lang)) lang = "fr";
  window.LANG = lang;
  document.documentElement.lang = lang;

  window.I18N_LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === "file:";
  window.I18N_BUTTON = window.I18N_COMPLETE || window.I18N_LOCAL;

  const missing = new Set();
  window.T = function (s) {
    if (lang !== "en" || s == null) return s;
    const ui = window.EN_UI || {};
    if (Object.prototype.hasOwnProperty.call(ui, s)) return ui[s];
    if (window.I18N_LOCAL && !missing.has(s)) { missing.add(s); console.warn("[i18n] libellé sans traduction :", s); }
    return s;
  };
  /* T avec variables : Tf("{n} événements", {n: 3}) */
  window.Tf = (s, vars) => window.T(s).replace(/\{(\w+)\}/g, (x, k) => (vars && k in vars) ? vars[k] : x);
  window.setLang = function (l) {
    try { localStorage.setItem("lang", l); } catch (e) {}
    // Mémorise où en est la lecture (voir app.js), pour la retrouver après le rechargement.
    try { if (window.saveReadingState) sessionStorage.setItem("readingState", JSON.stringify(window.saveReadingState())); } catch (e) {}
    location.href = location.pathname + location.hash;
  };

  /* ---------- Application de la surcouche anglaise ---------- */
  window.I18N_APPLY = function () {
    const EN = window.EN || {};
    const put = (obj, tr, keys) => { if (!obj || !tr) return; keys.forEach(k => { if (tr[k] != null) obj[k] = tr[k]; }); };

    // Interface des données
    if (EN.categories) Object.entries(EN.categories).forEach(([k, v]) => { if (CATEGORIES[k]) CATEGORIES[k].label = v; });
    if (EN.certainty && window.CERTAINTY_HELP) Object.entries(EN.certainty).forEach(([k, v]) => put(window.CERTAINTY_HELP[k], v, ["title", "text"]));
    if (EN.sources) {
      Object.entries(EN.sources).forEach(([k, v]) => {
        if (SOURCES[k]) SOURCES[k].label = v;
        if (window.LEAGUE_SOURCES && window.LEAGUE_SOURCES[k]) window.LEAGUE_SOURCES[k].label = v;
      });
    }

    // Frise
    if (EN.eras) ERAS.forEach(e => put(e, EN.eras[e.id], ["name", "range", "desc"]));
    const evKeys = ["title", "text", "date", "leagueName", "leagueInfo"];
    if (EN.events) {
      EVENTS.forEach(e => put(e, EN.events[e.id], evKeys));
      (window.LEAGUE_EVENTS || []).forEach(e => put(e, EN.events[e.id], evKeys));
    }
    if (EN.places) PLACES.concat(window.LEAGUE_PLACES || []).forEach(p => put(p, EN.places[p.id], ["name", "desc"]));

    // Glossaire et termes cliquables
    if (EN.glossary) (window.GLOSSARY || []).forEach(g => put(g, EN.glossary[g.id], ["kind", "title", "terms", "text"]));
    if (EN.placeTerms) window.PLACE_TERMS = EN.placeTerms;
    // Personnages : les termes sont indexés par nom ; on les réindexe après traduction des noms.
    const pt = {};
    (window.PEOPLE || []).forEach(p => {
      const fr = p.name;
      put(p, (EN.people || {})[fr], ["name", "role", "desc"]);
      const terms = (EN.personTerms || {})[fr] || (window.PERSON_TERMS || {})[fr];
      if (terms) pt[p.name] = terms;
    });
    window.PERSON_TERMS = pt;

    // Notes (clé = titre français ; _slug garde l'ancre stable d'une langue à l'autre)
    const noteKeys = ["title", "text"];
    NOTES.concat(window.LEAGUE_NOTES || []).forEach(n => { n._slug = n.title; put(n, (EN.notes || {})[n.title], noteKeys); });

    // Campagne : textes par identifiant d'acte ; les étapes gardent leur position.
    const whereMap = {};   // "acte|étape FR" -> étape EN
    (window.CAMPAIGN || []).forEach(g => {
      const tg = (EN.campaign || {})[g.id] || {};
      put(g, tg, ["title", "intro"]);
      g.acts.forEach(a => {
        const ta = (EN.campaign || {})[a.id]; if (!ta) return;
        put(a, ta, ["num", "title", "town", "zones"]);
        if (ta.story) a.story = a.story.map((p, i) => {
          const t = ta.story[i]; if (t == null) return p;
          if (typeof p === "string") return typeof t === "string" ? t : t.text;
          if (p.where && t.where) whereMap[a.id + "|" + p.where] = t.where;
          return Object.assign({}, p, t);
        });
        if (ta.npcs && a.npcs) a.npcs = a.npcs.map((n, i) => Object.assign({}, n, ta.npcs[i] || {}));
        if (ta.lore && a.lore) a.lore = a.lore.map((l, i) => Object.assign({}, l, ta.lore[i] || {}));
        if (a.notes) a.notes = a.notes.map((n, i) => {
          const o = Object.assign({}, n, { _slug: n.title }, (ta.notes || [])[i] || {});
          if (n.step && whereMap[a.id + "|" + n.step]) o.step = whereMap[a.id + "|" + n.step];
          return o;
        });
      });
    });
    // renvois des notes de la frise vers des étapes de campagne
    NOTES.concat(window.LEAGUE_NOTES || []).forEach(n => {
      if (n.steps) n.steps = n.steps.map(([act, w]) => [act, whereMap[act + "|" + w] || w]);
    });
  };

  /* ---------- Chargement des fichiers anglais ---------- */
  if (lang === "en") {
    const v = (/[?&]v=(\d+)/.exec((document.currentScript || {}).src || "") || [])[1] || "0";
    const files = ["ui", "glossary", "data", "campaign"];
    document.write(files.map(f => '<script src="js/en/' + f + '.en.js?v=' + v + '"><\/script>').join("")
      + "<script>I18N_APPLY();<\/script>");
  }
})();
