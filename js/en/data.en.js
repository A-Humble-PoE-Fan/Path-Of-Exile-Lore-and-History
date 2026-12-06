/* English overlay of js/data.js and js/leagues.js.
   - categories, certainty: interface of the data
   - places: official English names (descriptions: phase 4)
   - people: names (roles and descriptions: phase 4)
   - eras, events, notes: phases 3 and 4 */
window.EN = window.EN || {};

EN.categories = {
  civ: "Civilisations",
  gods: "Gods & divinity",
  war: "Wars & politics",
  cata: "Catastrophes",
  thaum: "Thaumaturgy & corruption",
  people: "Characters",
  story: "Campaign (game)",
  atlas: "Atlas & beyond"
};

EN.certainty = {
  date: { title: "Game date", text: "This date is given explicitly by a game source: letter, journal, book, dialogue…" },
  approx: { title: "Approximate date", text: "The date is approximate or inferred from a range given by the sources (for example “twenty years after…”)." },
  relative: { title: "Undated", text: "No date exists for this event: its place on the timeline follows the most likely order according to the sources. For the Origins, the Winter of the World and the Age of the Gods, even this order is uncertain: two neighbouring entries do not necessarily follow one another. When an entry directly follows another, a “Directly follows” banner says so." }
};

EN.places = {
  twilight_strand: { name: "Twilight Strand" },
  lioneye: { name: "Lioneye's Watch" },
  axiom: { name: "Axiom Prison" },
  forest: { name: "Forest Encampment" },
  vaal_ruins: { name: "Vaal Ruins (Oversoul)" },
  phrecia: { name: "Fellshrine / Chamber of Sins" },
  sarn: { name: "Sarn (Azala Vaal)" },
  labyrinth: { name: "Lord's Labyrinth" },
  azmerian: { name: "Azmerian Mountains" },
  highgate: { name: "Highgate & the Mines" },
  azurite_mines: { name: "Azurite Mine" },
  dried_lake: { name: "The Dried Lake" },
  vastiri: { name: "Vastiri Desert" },
  keth: { name: "Keth, City of Seven Waters" },
  utzaal: { name: "Utzaal & the Vaal jungles" },
  ziggurat: { name: "Ziggurat Refuge" },
  ezomyr: { name: "Ezomyr" },
  ogham: { name: "Ogham" },
  clearfell: { name: "Clearfell" },
  oriath: { name: "Oriath (Theopolis)" },
  ngamakanui: { name: "Ngamakanui (Karui archipelago)" },
  kingsmarch: { name: "Kingsmarch" },
  arastas: { name: "Arastas" },
  ngakanu: { name: "Ngakanu" },
  trarthus: { name: "Trarthus (Korathin)" },
  middengard: { name: "Middengard →" },
  kalandra_lake: { name: "Lake of Kalandra" },
  wildwood: { name: "Viridian Wildwood" },
  halls_dead: { name: "Halls of the Dead" },
  atlas: { name: "Atlas of Worlds" },
  atzoatl: { name: "Temple of Atzoatl" },
  kalguur_colony: { name: "Kalguuran colony & the mirror shrine" },
  breach_realm: { name: "Breach Domain" },
  sacred_grove: { name: "Sacred Grove" },
  rogue_harbour: { name: "Rogue Harbour" },
  timeless: { name: "Domain of Timeless Conflict" },
  sanctum: { name: "Forbidden Sanctum" },
  astral: { name: "Astral Plane" }
};

/* Key = FRENCH name in PEOPLE. */
EN.people = {
  "Le Molten One": { name: "The Molten One" },
  "Aul, le Roi de cristal": { name: "Aul, the Crystal King" },
  "Ahkeli, la Façonneuse d'argile": { name: "Ahkeli, the Clayshaper" },
  "Sin (l'Homme encapuchonné)": { name: "Sin (the Hooded One)" },
  "Varashta, la Sekhema de l'Hiver": { name: "Varashta, the Winter Sekhema" },
  "Tangmazu (Tekaru, le Corbeau farceur)": { name: "Tangmazu (Tekaru, the Raven Trickster)" },
  "Ixchel / le Maître des épreuves": { name: "Ixchel / the Trialmaster" },
  "Le Trio impie : Maligaro, Shavronne, Doedre": { name: "The Unholy Trio: Maligaro, Shavronne, Doedre" },
  "Valdo Caeserius (le Façonneur)": { name: "Valdo Caeserius (the Shaper)" },
  "Sirus, Éveilleur des mondes": { name: "Sirus, Awakener of Worlds" },
  "La Maven & l'Envoyé": { name: "The Maven & the Envoy" },
  "Niko le Fou": { name: "Niko the Mad" },
  "Sœur Cassia": { name: "Sister Cassia" },
  "La Gardienne des Avant-toits & le Roi des Brumes": { name: "The Warden of Eaves & the King in the Mists" },
  "Ailith & le Rêveur (Chayula)": { name: "Ailith & the Dreamer (Chayula)" },
  "Comte Geonor": { name: "Count Geonor" },
  "La Comtesse Oriana": { name: "Countess Oriana" },
  "Tecrod, l'Esclave haï": { name: "Tecrod, the Hated Slave" }
};
