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

/* ---------- Timeline: eras ---------- */
EN.eras = {
  origins: { name: "Origins", range: "Undated", desc: "Kalandra, the Titans, the Precursors and the primeval civilisation. The order of these events is unknown, even to the game's sources: unless a ‘Directly follows’ banner says otherwise, each entry tells a story independent of the others." },
  winter: { name: "The Winter of the World", range: "Undated", desc: "A volcanic catastrophe plunges Wraeclast into darkness, and the Lightless seize the chance to invade the surface. Each people gives it a name: the Winter of the World (Maraketh), the Great Fire (Ezomytes), the Great Wasting (Karui)." },
  gods: { name: "The Age of the Gods", range: "Undated", desc: "Mortals become gods through the faith of their followers. This age ends when Sin creates the Beast, which puts all the gods to sleep. The order of the entries is largely uncertain: unless a ‘Directly follows’ banner says otherwise, they are independent." },
  vaal: { name: "The Vaal Empire", range: "≈ 1160 BIC → ≈ 400 BIC", desc: "The most powerful civilisation of the known world, master of gems and corruption. It collapses in the Vaal Cataclysm." },
  kalguur: { name: "The Kalguuran expedition", range: "After the Fall, before 1 IC", desc: "Coming from Middengard, the Kalguurans try to colonise a ravaged Wraeclast." },
  eternal: { name: "The Eternal Empire", range: "1 IC → 1330 IC", desc: "Founded on the Vaal ruins by the Azmeri, led by Tarcus Veruso. The IC calendar (Imperialis Conceptus) begins with its founding." },
  purity: { name: "The Purity Rebellion & the Cataclysm", range: "≈ 1331 → ≈ 1339 IC", desc: "Voll and Victario, allied with the Karui, the Maraketh and the Ezomytes, overthrow Chitus. Malachai then unleashes the Cataclysm." },
  twilight: { name: "The long twilight", range: "≈ 1340 → 1599 IC", desc: "Wraeclast becomes a cursed land. Oriath, which was spared, succeeds the Empire and exiles its criminals there." },
  poe1: { name: "Path of Exile 1 – The campaign", range: "1599 – 1600 IC", desc: "The Exile washes up on the Twilight Strand, kills the Beast, then Kitava." },
  atlas: { name: "Path of Exile 1 – The Atlas of Worlds", range: "After 1600 IC (the ‘Day Zero’ rule)", desc: "Each expansion starts from the same point. Several exiles, and therefore several timelines, follow one another in the Atlas." },
  leagues: { name: "Path of Exile 1 – The leagues", range: "The exile's present (≈ 1600 IC) · released 2013 → 2026", desc: "Each league adds characters and threats to the universe. The game gives no Imperial calendar date for the leagues: they take place in the exile's ‘present’, around 1600 IC. The year shown next is that of their real-world release, which is used to order them. When the lore of a league goes back in time, the entry is placed in the corresponding historical era." },
  poe2: { name: "Path of Exile 2 – Twenty years later", range: "≈ 1619 – 1620 IC", desc: "The Seed of Corruption is released. The Exile and the Hooded One (Sin) pursue it across Wraeclast." },
  poe2end: { name: "Path of Exile 2 – After the campaign", range: "≈ 1620 IC and after", desc: "The new Cataclysm, the Atlas of the Precursors and the announced sequel." }
};

/* ---------- Timeline: events (key = event id) ---------- */
EN.events = EN.events || {};

/* Origins */
Object.assign(EN.events, {
  kalandra: { date: "Dawn of the world", title: "Kalandra, prisoner of her lake",
    text: "When Wraeclast was still a world of molten magma, Kalandra, a very ancient being, discovers an endless lake bristling with basalt pillars. Each time she tries to leave, she finds herself back at the edge of the lake, with no memory of her attempt: she is its prisoner and watches the world from within. Over the centuries she receives visitors, often ambitious mortals: Ahkeli the Clayshaper, Krillson, Einhar… The Order of the Djinn swears to free her, then abandons her “once they understood the truth of this place”." },
  titans: { date: "Primordial era", title: "The Titans and the humans of the volcanoes",
    text: "At the same time, when Wraeclast is still a world of magma, a race of giant Titans walks the land. Humans eventually settle in their volcanoes, and the Titans mostly ignore them. One day, however, a Titan swallows the outpost of a certain El'Abin into the caldera of its volcano. The wiki links the Redblades, a warrior clan the Exile fights in PoE1, to these volcano humans: they worship the Molten One, the last Titan, and sacrifice humans to him. The end of the Titans is told further on, in the Winter of the World." },
  precursors: { date: "Before the Winter of the World", title: "The civilisation of the Precursors",
    text: "The Precursors are the only known civilisation to entirely predate the Winter of the World, and by far the most advanced. They are further from the Vaal in time than the Vaal are from the present. They built the network of Towers that the Exile reactivates in the PoE2 endgame: according to Doryani's research, these Towers were meant to terraform Wraeclast. They also made the Weapon of the Precursors (Act 4 of PoE2) and the Arbiter of Ash, guardian of the Flame Seed. After mastering corruption, they probe the secrets of the world and trigger “great fires”, “eruptions” and “impacts from the sky”. An unknown cataclysm wipes them out. On their ruins, one phrase recurs: “Death lies within”. Their ruins are the only ones that predate the layer of ash left by the Winter (according to Atalui, a Vaal priestess met in Act 3 of PoE2). To the Vaal, they were already “ancient history”: the archives of the Cuachic Vault only go back to “the time of worldwide fire and famine” (according to Zelina, high priestess of the Vaal of the Cuachic Vault). Their murals and inscriptions, the Edicts, depict the Beast: the Weapon of Act 4 of PoE2 bears the inscription “The instrument of the Third Edict”, and the endgame speaks of a “First Edict”." },
  primeval: { date: "Primordial era", title: "The primeval civilisation: Uzaza, Putembo, Aul",
    text: "Not to be confused with the Precursors: this civilisation is more recent. Its ruins are found beneath the Azurite Mine, under the Vaal and Lightless layers. Its ruins lie within the ash layer of the Winter (according to Atalui, a Vaal priestess). Its founder, probably the “First King” Uzaza, leads his people to their land during a harsh winter. Much later, a tyrant, Putembo, is overthrown by one of his slaves, Aul, the “Last King”, who becomes a tyrant in turn under the title of “Ahn”. A mysterious and greatly weakened being, Kulemak, then promises Aul “untold power and mastery, in exchange for a single golem.” Aul accepts. According to a divination card, “The strange voice showed Aul a future where his legacy was forgotten”. Icius Perandus describes Ahn's relics as “not Karui, Azmeri or even Vaal in origin”, but “very, very old”." },
  lightless_origin: { date: "Primordial era", title: "The price of the pact: the possessed golems and the first Lightless",
    text: "The golem given up by Aul begets others, which Kulemak possesses with the souls he controls. This army of possessed golems ravages Aul's kingdom. In a “final ritual”, Aul encases his palace in crystal: he becomes the Crystal King, whom the Exile fights in the Azurite Mine. According to the wiki, these possessed golems are the first Lightless, beings that are not born but made. One of them, Kurgal, becomes an Abyssal Lich, one of their lords. Kalandra remarks: “Often, it is our own creations that destroy us in the end.”" },
  lg_kalandra: { date: "Dawn of the world → present", title: "The Lake of Kalandra (Kalandra league)", leagueInfo: "Released: 19 August 2022",
    text: "The Exile enters the lake where Kalandra is imprisoned. There she appears with the body of an owl and a human head. The Mirror of Kalandra, the rarest currency in the game, bears her name, and the Path of Exile logo resembles her." },
  lg_delve: { date: "Present-day excavations", title: "Niko the Mad's Azurite Mine (Delve)", leagueInfo: "Released: 31 August 2018",
    text: "Niko the Mad guides the Exile into the endless depths of the Azurite Mine, beneath Highgate. His Crawler runs on Voltaxic Sulphite, which Chitus' slaves were already mining. Underground cities are discovered there, where Vaal, Lightless and primeval remains are layered on top of each other: this is where Aul, the Crystal King, and the traces of Kulemak lie." }
});

/* Winter of the World */
Object.assign(EN.events, {
  winter: { date: "Undated", title: "The Winter of the World (Great Fire / Great Wasting)",
    text: "A colossal volcanic eruption fills the sky with ash and hides the sun for a long time. In the present, Sonja, a farmer in Kingsmarch, finds its trace in the soil: a thick layer of ash. Each people kept the memory of this catastrophe under a different name: the Maraketh speak of the Winter of the World, the Ezomytes of the Great Fire, the Karui of the “Great Wasting”. PoE2 confirms that it is the same event. The Karui Ancestors and the Maraketh gods are said to have appeared at this time. In PoE2, the Maraketh tale-woman Zarka recites a tale that has “remained unchanged since the beginning”: the plains become “barren and lightless”, and “One thousand years of ice” follow. For the Ezomytes, the Great Fire was a punishment from the First Ones, whom their ancestors did not honour: fires coming out of a mountain fill the sky." },
  lightless_attack: { date: "During the Winter", title: "The assault of the Lightless",
    text: "The Lightless fear the light. Taking advantage of the darkened sky, they rise to the surface (through the Vastiri, according to an Abyss scarab). They wipe out what remains of the primeval civilisation, bring down the Titans and devastate the Maraketh and the Azmeri. According to Zarka, it is when “To the south, the foreign tyrant Ahn fell” that creatures “seemingly born of bone and blood and foul magic” flood forth under the darkness; to survive, the Maraketh adopt the strict traditions they still keep. To resist them, the Maraketh, Ahkeli and her golems, and many other races bound by the Third Pact unite: serpents, hyenas, humans and golems of the Vastiri. The Third Pact is carved in stone, and the Dreamer, whom the PoE2 wiki identifies as Chayula, gives them his knowledge in exchange for a drop of blood from each race. In PoE2, Sin says that he too “aided an alliance that fought these beings for centuries”: it “destroyed his body in battle countless times”, speaking of Kulemak, but never reached the Well of Souls. The war is long." },
  titans_fall: { date: "During the Winter? (the wiki's interpretation)", title: "The last Titans ally with the humans",
    text: "A “rising darkness” attacks Titans and humans. Faced with this threat, the last Titans ally with the humans. They forge powerful weapons for them; the text of the sword The Redblade recalls it: “Its forging marked the melding of man and Titan against the rising darkness.” They also unearth the first virtue gem and learn to master it. The humans largely survive, but the Titans are almost all wiped out: only the Molten One survives." },
  djinn: { date: "End of the Winter", title: "The Order of the Djinn and the return of the sun",
    text: "Ahkeli, the Clayshaper, a survivor of the primeval civilisation, allies with the last survivors of a Maraketh akhara to found the Order of the Djinn. With her golems and “relics of power”, the Order drives back the Lightless and saves the Vastiri. After Ahkeli's death, the twin sekhemas Solerai and Lundara unite the scattered Maraketh peoples for the first time. According to Zarka, they wield “the essence of gold and silver”, gleaming so fiercely that “the grey skies had no choice but to give way”. The creatures retreat under the sands, “never to be seen again”; yet they keep multiplying there, biding their time. In the items, the tale-woman Wranga (Wahida akhara) tells it this way: “Lundara held back the hordes, while Solerai rose to split the sky. With a single stroke, she ended the Winter of the World.” Another version specifies that Lundara held Kulemak impaled when Solerai struck, not at him, but upwards: “The Sun was real, and it was her.” With the cold banished, however, the sand began to spread across the Vastiri. The next entry tells the same end of the Winter as seen by the other peoples." },
  three_sisters: { date: "End of the Winter", title: "The Three Sisters strike down Kulemak and bring back the sun",
    text: "The wiki devotes a page to the Three Sisters: the Sun, the Moon and the Earth. They end the Winter of the World by destroying Kulemak's mortal form, whose soul returns to the Well of Souls, and by bringing back the sun. An Abyss scarab confirms it: “The Winter of the World has ended at the hands of the Three Sisters.” Each people gives them a name: Solaris and Lunaris among the Eternals, Solerai and Lundara among the Maraketh, Sione (Sun) and Lani Lua (Moon) among the Karui, Solari, Lunari and Viridi (the Earth) among the Azmeri, the Catha (Sun), the Mórrigan (Moon) and the Mhacha (Earth) among the followers of the Draíocht. The Azmerian creation myth, quoted by items, adds: “A raging Solaris seared and contorted the orb's surface”, Lunaris filled the scars with her tears, “Yet Viridi remained, trapped within, forever more”; while her sisters fought over the top of the sky, Viridi found her strength in humility. Among the Azmeri of the Viridian Wildwood, they also seal away the Bodach, incarnation of the “Unlight”. The sekhema Varashta, a witness of the Winter, says that the weapon that ended it, Skysunder, appeared as “a wave of gold fire from the distant horizon”. Later, the trickster god Tangmazu turns the sisters of the Sun and the Moon against each other: they remain enemies (Act 8 of PoE1)." },
  wildwood: { date: "During the Winter", title: "The creation of the Viridian Wildwood",
    text: "Meanwhile, among the Azmeri, the Draíocht creates the Viridian Wildwood, a refuge apart from the world, to shelter its people from the effects of the Winter. The Maji are sent ahead to prepare it. But an evil force slipped in during its creation: the Nameless, led by the King in the Mists. The Maji are still fighting them in the present (Affliction league). In this forest, days do not exist: only the seasons turn in a loop. According to Atalui and Zelina, two Vaal, the altars of the King in the Mists appear on the fringes of the Vaal Empire in its last days: an “opportunist” who came out of nothing, from a void peopled with things that do not exist. In the PoE2 endgame (Legacy of the Maji), this “King of the Nameless” killed Aoife, the Druid's wife; the quest ends with the defeat of the Bodach at Caer Tarth." },
  lg_crucible: { date: "Eons ago", title: "The Molten One seeks a champion (Crucible)", leagueInfo: "Released: 7 April 2023",
    text: "The last Titan addresses the Exile: “Eons ago, my kind walked the molten surface of this world. Now... we seek a champion.” The Forge of the Crucible makes it possible to forge weapons with “the power of the Titans”." },
  lg_abyss: { date: "The Lightless in the present", title: "The Abyss opens (Abyss, Allflame, Rise of the Abyssal)", leagueInfo: "Released: 8 Dec. 2017 · 24 Jul. 2026 · 29 Aug. 2025",
    text: "Cracks and chasms release the Lightless, ever more numerous underground since the Winter of the World. Curse of the Allflame (PoE1) has the Exile explore the seafloor in search of the source of the Allflame, against the “renewed surge of the Abyssals”. In PoE2, Rise of the Abyssal brings back the Abyssal Liches (Amanamu, Kurgal, Ulaman and Tecrod) in the service of Kulemak." },
  lg_affliction: { date: "Viridian Wildwood (outside time)", title: "Affliction: the Viridian Wildwood and the Warden of Eaves", leagueInfo: "Released: 8 December 2023",
    text: "The Exile enters the Viridian Wildwood, where the Warden of Eaves, an Azmeri wanderer, has the Maji fight the King in the Mists and gathers the “humours” (wisps). The expansion continues the narrative thread of Ritual and its link with the Azmeri." }
});

/* Age of the Gods */
Object.assign(EN.events, {
  keth_glory: { date: "After the Winter, for a ‘thousand years’", title: "The golden age of Keth, City of Seven Waters",
    text: "Once the Lightless have been driven out, the Maraketh enjoy an age of glory that “lasted for another thousand years”: this is the time when Kahuturoa lived, a Karui chieftain met today among the dead. The Vastiri is then a verdant plain, and seven rivers flow from Keth, capital of a trade empire described as the “glory of the world”. This era ends when the Beast puts the gods to sleep." },
  varashta: { date: "After the Winter, before Orbala", title: "Varashta, Zarokh and the first djinn",
    text: "Varashta is an ancient sekhema who survived the Winter of the World, when the Vastiri was nothing but snow and ice. After a journey to the southern islands, where she learns from the Karui hatungo, she lays the foundations of the djinn: her daughter Rashi, a volunteer, becomes the first djinn, founds the sel khari and is today the Great Djinn of Water. Varashta is also the first to sentence criminals to become djinn, which she regrets. With Zarokh, she builds the Trial of the Sekhemas. Zarokh betrays her and cages her in “a prison of Time”, but she binds him to a barya in the lowest level of the Trial. She is already a prisoner in Saresh's time. In the PoE2 interlude, a Faridun prince, Azmadi, invokes Zarokh to steal the Grand Barya guarded by the sel khari." },
  orbala: { date: "Undated", title: "Orbala becomes Garukhan, Queen of the Wind",
    text: "The Maraketh Orbala undertakes eight legendary adventures. The second takes her among the Vaal, disguised as a dignitary, and ends with Lira Vaal in flames. For the last, she assembles the Horn of the Vastiri, whose blast scatters the storms of the necromancer Saresh: “Rejected even by the Faridun outcasts”, “cursed to walk the white sands”, he had been recruited and then banished by Ahkeli's Order. Crowned for uniting the akharas and defeating Saresh, named “Sekhema of Sekhemas”, she ascends to become goddess of the wind and sky under the name of Garukhan, “ultimate sovereign”. Zarka calls her “our greatest heroine”. Items recount their last exchange: Orbala reproaches Saresh for not understanding that true command means fighting alongside one's own; Saresh's last words are: “Judge me, and you judge yourself.” A PoE2 item (Garukhan's Resolve) adds that when she threw her spear Tangletongue, “That was the day a god bled”; for this, the Great Roc granted a feather to a Maraketh warrior for the first time. Mounted on her Roc, Garukhan “descended upon her enemies and their armies of darkness” (Wings of Vastiri)." },
  sin_innocence: { date: "After the Winter", title: "Innocence ascends by vilifying Sin: the ‘Original Sin’",
    text: "Sin and Innocence are two Azmeri brothers, still mortal. In PoE2, Sin remembers that as a child he was “sent to live among the Azmeri with my brother and sister”; before that, he lived somewhere else, among “great works of stone and metal and glass”, and a woman read him a book adorned with symbols similar to Precursor writing. Innocence wants to become a god, but his followers are too few. So he turns their hatred against his brother Sin. This hatred raises them both to divinity: Innocence becomes “golden”, Sin “black as coal”. The stained-glass windows of the Chamber of Innocence tell another version, which Lycia's relics describe as propaganda. In PoE2, Sin confirms that he was “deified against my will by my brother”." },
  garukhan_sin: { date: "Undated", title: "Garukhan frees Sin; the birth of Shakari",
    text: "Made a god against his will, Sin is chained to a cliff by Innocence's followers. Garukhan (formerly Orbala) frees him with a single blow, then wounds Innocence in a sandstorm. Sin and Garukhan fall in love and marry. Their daughter Shakari becomes the goddess of sands and scorpions. In PoE2, Sin says he spent his early divine life in Keth: he was happy there with Garukhan “for a time longer than the lives of many mortal men”, until her humanity crumbled away, leaving only “a divine shell”: “Faith empowers, but faith also shapes.” He also admits: “I betrayed her, and had her killed”, believing it was “the only way to save humanity”. In PoE1 (Pantheon), Sin says that Shakari lusted after “the power possessed by her skyborn mother”, that she built an army in the desert and “would have conquered the very sky” had the Beast not soothed her into “peaceful oblivion”. A PoE2 item (Arakaali's Lust) also shows Sin trapped in Arakaali's silk, as she tells him: “Sin, my darling. Forget your Maraketh woes.”" },
  oriath_found: { date: "Before the Vaal fall", title: "The founding of Oriath by Innocence's followers",
    text: "Innocence takes existing Azmeri traditions and “gilded them” (embellished them in his own way). His followers are rejected and banished from the Azmerian mountains. Exiled, they found Oriath, a theocracy ruled by High Templars. The first, Maxarius, was none other than Innocence himself. According to Kahuturoa, the Vaal Empire still existed at that time. The Vaal priestess Atalui, brought back from the past, confirms that a small cult banished from the Azmeri already lived on this island. According to Zelina, the name Oriath derives from that of the island of the “Golden Cult”, which split off from the Azmeri during a time of “famine, fire, and despair”, from which the gods are said to have “rose from the ashes”." },
  tangmazu: { date: "Undated (before the Vaal Empire?)", title: "Tangmazu, the trickster god, imprisoned at Kedge Bay",
    text: "Tangmazu is the brother of the Vaal god Ralakesh, apparently of Azmeri origin. The Azmeri call him the Raven Trickster, the Karui Tekaru the Deceiver, the Ezomytes the Black Raven (who is not one of the First Ones). The lore suggests that this young Azmeri, deemed a bad omen, received the power of darkness from the Bodach and became a god without followers. According to Sin, he is the one who turned Solaris against Lunaris. Put to sleep by the Beast “long before even the Vaal empire”, he is imprisoned at Kedge Bay by Karui ancestral bindings: the Ramako tribe imprisons him there, then the Tukohama tribe inherits his guard. He wakes up at the Beast's death. In Act 4 of PoE2, disguised as Freya Hartlin, he escapes through a Mirror of Delirium. Elder Madox, of the Azmeri of Mount Kriar, warns: “His enemy returns. The Raven Trickster... He of many names and many faces.”" },
  kitava_punish: { date: "Undated", title: "Kitava's Hunger punished by the Karui gods",
    text: "A Karui myth: Kitava, one of the Ancestors, devours a feast of birds he was supposed to guard: Tukohama pulls out one of his teeth and scars his face. He then eats the fishing bait: Valako impales him with his jawbone. Finally, Hinekora whips him with her hair and chains him in the darkest corner of the underworld. Kitava swears to devour every soul in her domain." },
  vaal_gods: { date: "Before Atziri", title: "Vaal gods: Ralakesh, Yugul, Arakaali",
    text: "Several Vaal mortals become gods. Ralakesh, “Master of a Million Faces”, drives his city to the brink of extinction. Yugul, “Reflection of Terror”, ascends through the fear he inspires. Arakaali, a seductress turned spider, becomes goddess of fertility; she had first been worshipped by the Azmeri." },
  gruthkul: { date: "Undated", title: "Gruthkul against Arakaali",
    text: "Gruthkul, one of the Nameless ‘named’ by a traveller in the Viridian Wildwood, founds a kingdom on Wraeclast. Arakaali slaughters her children. Mad with grief, Gruthkul kills her own followers, becomes a goddess and crushes Arakaali's kingdom. Arakaali then lures her into a cavern and buries her under the rock." },
  ogham_found: { date: "Undated (before the Eternal Empire)", title: "Ogham, cradle of the Ezomytes",
    text: "According to the ghost of Lachlann, the Ezomytes did not always live in this part of Phaaryl: “too much Corruption” drove them there, long ago. The legend of the sword Agnar, inspired by the Greatwolf, says that it was forged and engraved with runes for the first clan chief, so that he could lead his people to a safer land: Phaaryl, where he founds Ogham. Agnar then passes to the chief of the strongest clan, and is later bound to the title of count. Ogham is “the oldest home of the Ezomytes as we know ourselves”: from there set out those who settled Ezomyr and the Isles of Skothe. The First Ones then roamed the Grelwood. Another legend, whose link with Ogham is not specified, tells of an exodus led by Lysanda of Myr: she kills a siren, then a hag who had cast a winter curse, with the help of the druids. A PoE2 item names this first chief “Varric, the First Thane”: “We unite under magicks older than man! Those of the First Ones, and those of the Stars.” With the Greatwolf's strength, “we will rend man's Corruption from the very earth!”" },
  lysanda: { date: "Undated", title: "Lysanda of Myr founds Ezomyr",
    text: "The Ezomyte talismans tell the founding of Ezomyr in order. As a child during the exodus, Lysanda of Myr tears off a siren's head with her bare hands; a scout, she becomes the guide and then the leader of the clans, and those who follow her are the first Knights. The druids come out of the forests to welcome the settlers. While the first city is being built, a terrible winter falls upon them: not a natural one, but a curse (the Winter Curse) cast by a Hag from a Tower “that was ancient beyond ancient”. Once the city is completed, the clans proclaim Lysanda queen: they are the ‘Ezomytes of Myr’. Lysanda cuts the Hag to pieces but spares her daughters, who, mastering the Tower, soften the climate: “There began an eternal summer” and an age of plenty, and Lysanda revives the hunting tradition of Phaaryl. She takes as consort Alasdair, the Hag's only son; he is poisoned during the month-long wedding by someone who had not forgotten the curse. In the twenty-second year of her reign, the Spiders swarm in; the Blue Knight, who never removes his helmet, drives them back. Decades later, “Ezo De Myr” becomes “Ezomyr”; those who cross the inner sea settle the Isles of Skothe. In the forty-sixth year of her reign, Lysanda kills the last deadly creature." },
  beast_created: { date: "End of the Age of the Gods", title: "Sin plants the Dark Ember: the birth of the Beast",
    text: "Sin plants the Dark Ember beneath Highgate, “for Garukhan”, and makes it grow until it becomes the Beast. It puts all the gods to sleep and from then on prevents any mortal from becoming a god. It is the source of all thaumaturgy and the only known source of virtue gems. Sin did not want it to have a will of its own, which will make it open to manipulation by Doryani, Atziri, Chitus, Malachai… The PoE2 wiki adds: following Kalandra's cryptic instructions, Sin found in a Precursor ruin the Seed of Corruption, “the essence used to create the Beast”, which the Precursors were already depicting in their Edicts. According to Zarka's Maraketh tale, the gods vanish “one fell winter”: Garukhan, the last, holds on for two moons against “a powerful enervation”, gives her last orders and then falls silent." },
  halls_dead: { date: "Just before the sleep of the gods", title: "Hinekora creates the Halls of the Dead",
    text: "Knowing that the Beast is going to put her to sleep, Hinekora, Mother of Death, creates the Halls of the Dead so that the Karui who die during her slumber will not be “lost forever”. The Trial of the Ancestors is set up there to keep the dead occupied." },
  lg_ancestor: { date: "Present (Hinekora awakened)", title: "The Trial of the Ancestors", leagueInfo: "Released: 18 August 2023",
    text: "Awakened by the Beast's death, Hinekora opens the Halls of the Dead to the Exile. There they face the champions of vanished Karui tribes, such as Rakiata (Tasalio) or the tribes defeated by Kaom, and meet the vendor Navali: “Your coming was foretold, but you are decades early.”" },
  lg_sanctum: { date: "Lycia's discoveries (present)", title: "The Forbidden Sanctum: Lycia and the truth about Innocence", leagueInfo: "Released: 9 December 2022",
    text: "Lycia, a former Templar versed in necromancy and lithomancy, obtained immortality through a demonic pact with Beidat. She discovered the true story of Sin and Innocence: the ‘Original Sin’, the symbol of the Cleansing Fire stolen from the ‘Newcomers’, and the real identity of the first High Templar, Maxarius, who was none other than Innocence. She is the antagonist of the Forbidden Sanctum." },
  lg_mirage_saresh: { date: "Orbala's time → present", title: "Saresh returns: the Afarud and the djinn (Mirage)", leagueInfo: "Released: 6 March 2026",
    text: "Saresh, the necromancer whose storms Orbala had scattered with the Horn of the Vastiri, reappears as “Saresh, of the Weeping Black”. The Afarud, a sect of Faridun outcasts, capture djinn so that he can siphon their power and free Zarokh from his prison of Time. The Exile helps Varashta, the Winter Sekhema, free the djinn in the real world and in the Astral Plane." }
});

/* Vaal Empire */
Object.assign(EN.events, {
  vaal_origins: { date: "Undated", title: "Mythical origins of the Vaal; Lira Vaal and Azala Vaal",
    text: "According to Vaal myth, a conflict between Xibaqua and “the gods” makes a “droplet of pure light” fall: the first Vaal. Zelina, a Vaal of the Cuachic Vault, states that the Azmeri “were already in their mountains when the first Vaal was born from Xibaqua's remains”. The capital is most often Lira Vaal, the royal temple. When Lira Vaal burns, Azala Vaal (where Sarn will be built) becomes the capital. Later, the royal architect Xipocado and Doryani rebuild Lira Vaal, where Atziri moves the capital back and communes with the Beast. A Vaal mask draws from this the justification for sacrifice: “From the flesh of the gods, Xibaqua was born. From the carnage of Xibaqua, we were born. It is our duty to return to the gods what was once theirs.”" },
  vaal_azmeri: { date: "≈ 1160 BIC", title: "First contact between the Vaal and the Azmeri",
    text: "The Vaal meet the Azmeri tribes of the Azmerian mountains. They bring them agriculture and writing, but never reveal anything about the gems that adorn their skin. Around 1330 IC, the historian Trinian places this contact “some 2500 years ago”." },
  tetzlapokal: { date: "Before Atziri", title: "The reign of Queen Tetzlapokal",
    text: "Devoted to Arakaali and fascinated by death, she demands the bodies of the dead on the steps of her palace. It is under her reign that the Vaal City flourishes." },
  atziri_reign: { date: "Last Vaal reign", title: "Atziri, Queen of the Vaal, and the quest for immortality",
    text: "Vain, Atziri holds court naked in a throne room made of mirrors. The nobleman Zerphi, who lived to the age of 168 by murdering young gemlings, inspires in her a quest for eternal youth: her thaumaturge Doryani sacrifices countless Vaal aged 16 to 26, without success. Blood sacrifices become a daily occurrence." },
  atzoatl: { date: "Atziri's last years", title: "The Temple of Atzoatl",
    text: "Begun in the last years of Atziri's reign, the temple is completed shortly before the Cataclysm. Corruption, gems, immortality and the weather were studied there. The cult of the Crimson Flame, which worshipped the entities seen in dreams (the PoE1 wiki mentions Chayula), had often been banished to Trarthus or Phaaryl; it eventually obtained a chamber of the temple, led by Zilquapa, the Architect of the Breach, and studies Breach splinters there. Its location is now lost." },
  cuachic: { date: "Before the Fall", title: "Doryani seals the Cuachic Vault",
    text: "Foreseeing the worst, Doryani seals Vaal inside the Cuachic Vault, at the top of Mount Kriar, “the most isolated peak in the Azmeri Ranges”. They are his “contingency” in case the Vaal were wiped out. For generations they live there in discipline, with detailed archives on the fauna, flora and peoples of Wraeclast, waiting for the phrase “the time of the sparrow has come”. The first generation passes down stories about “The Demon of Atzoatl”: the Exile. According to Zelina, Alva's bloodline proves that some Vaal also survived outside." },
  vaal_fall: { date: "≈ 400 BIC (PoE2 wiki)", title: "The Vaal Cataclysm (the Fall)",
    text: "Doryani's last experiment manipulates the Beast, corruption and gems. According to Doryani's Catalyst, it was to bring “either immortality for all, or death for all”. The Vaal Empire is wiped out: only 3,126 Vaal survive and take refuge with the Azmeri, unable to say what happened. In the PoE2 expansion Fate of the Vaal, the Exile travels back in time to that very moment: Atziri offers herself to the Beast, which absorbs her and then begins to explode. Ixchel, the Trialmaster, offers another reading: Order and Chaos had allied against “a rather existential crisis”, and the fall of the Vaal was the sacrifice that bought the world “one stay of execution”, at the cost of “the lives of my entire people”." },
  utzaal_drown: { date: "During the Fall", title: "Utzaal drowns itself",
    text: "The nobles and priests of Utzaal open the waterways and drown with their treasures to keep them from looters. This is why Utzaal remains “the last intact Vaal city”, which the Exile will drain in Act 3 of PoE2." },
  lg_incursion: { date: "≈ 2000 years before the present", title: "Incursion: Alva travels back in time to the Temple of Atzoatl", leagueInfo: "Released: 1 June 2018",
    text: "Alva Valai, a specialist in Vaal heritage, opens “incursions” that send the Exile 2000 years back in time, into the Temple of Atzoatl under construction. Killing the architects changes the temple of the present. Alva reappears in PoE2 alongside the Exile (Acts 3–4). An alternative version of her, “The Last to Die”, is the heroine of Scourge." }
});

/* Kalguuran expedition */
Object.assign(EN.events, {
  aldur: { date: "Undated (long before the expedition)", title: "Aldur, first Runefather of Middengard",
    text: "Long before the expedition, Aldur, the first king of Kalguur, invents the art of runes. A Kalguuran tome found beneath the Tree of Souls in Ogham, “Volume One: The Runes of Aldur”, says that “the first Runefather, carved a future for Middengard, to liberate it from the biting frost”. After him, the Runefathers create the Triskelion Flame. The Ezomyte blacksmith Farrow concludes that runes may not be an Ezomyte invention after all." },
  kalguur_omen: { date: "Just after the Fall", title: "The Omen: Cadigan III sends an expedition",
    text: "From Middengard, the Kalguurans sense the Fall: the land shakes, a “crimson sun” appears, stars fall. A Kalguuran text dates the sending of the expedition to the moment “When red adorned the sky across the sea”. King Cadigan III sends an expedition carrying the Triskelion Flame, led by Olroth (Knights of the Sun), Uhtred (Order of the Chalice), Vorana (Black Scythes) and Medved (Druids of the Circle)." },
  kalguur_colony: { date: "Following years", title: "Colonisation and the ban on gems",
    text: "A barrier of starlight protects the settlers; a first village is founded, then “Ten more villages”. When the First Remembrancer draws a gem in front of the Azmeri, a “great panic” breaks out and the Kalguurans are driven out of the mountains. Cadigan III then bans gems." },
  kalguur_fall: { date: "Undated", title: "The fall of the Kalguurans: Olroth, Medved, Vorana, Uhtred",
    text: "Olroth adopts gems, and the Druids lose their vision of the “future-past”: their order becomes the Broken Circle. Medved disappears, then returns at the head of the horrors. Uhtred's priests stab Olroth 71 times. The Flame vanishes and the ships are burned. Vorana implants gems in herself and goes beyond the walls. The survivors flee to a shrine built around a mirror by the “oldest of men”." },
  kalguur_mirror: { date: "Undated", title: "The mirror leads the survivors north",
    text: "In the Lost Catacombs of Ogham (PoE2), the note ‘Legacy’ tells that the mirror took survivors “far beyond where our maps reached”: “we are farther north”. There they meet unknown locals and decide to offer them “our ultimate gift. If our people cannot survive this continent, our legacy will.” In these Catacombs, beneath the Tree of Souls, Farrow also finds the tome of the Runes of Aldur and liquid Verisium (“it's ancient”), in a place that seems neither Ezomyte nor Eternal." },
  lg_expedition: { date: "Present-day excavations", title: "Expedition: the descendants of the Kalguurans return", leagueInfo: "Released: 23 July 2021",
    text: "Four Kalguurans, Gwennen, Tujen, Rog and Dannig, come to excavate the lost colonies of their ancestors with explosives. There they awaken Vorana, Last to Fall, Medved, Feller of Heroes, Olroth, Origin of the Fall, and Uhtred, Covetous Traitor. It is through these excavations that the fall of the Kalguuran expedition is known." }
});

/* Eternal Empire */
Object.assign(EN.events, {
  ic1: { date: "1 IC", title: "Imperialis Conceptus: Tarcus Veruso founds Sarn",
    text: "Veruso leads “eighty thousand tribesmen and women” of the Azmeri across “the doomlands”. He plants his banner on Azala Vaal, the former Vaal capital, and founds Sarn and the Eternal Empire. Year 1 of the IC calendar begins. The Azmeri who stayed in the mountains are the ancestors of those of the Forest Encampment." },
  veruso: { date: "Veruso's reign", title: "Veruso seals away thaumaturgy and buries the gems beneath Highgate",
    text: "A ruthless despot, Veruso outlaws thaumaturgy and seals the old Vaal centres of learning. “The Tears of the Maji” (the gems) are buried beneath the mountains of Highgate, in caverns “sealed and forgotten”. He also creates the Legions. His wife Chiara dies in childbirth; he tries to bring her back with the Ankh of Eternity, and the result is disguised as a success in the archives." },
  caspiro: { date: "≈ 5 years after Veruso's death", title: "Caspiro dismembered, the Empire plunged into night",
    text: "Caspiro, a mere legionnaire, is the only survivor of the “Lord's Trial”; he succeeds Veruso. Five years later, “a dark being” dismembers him and a perpetual night spreads over the future heart of the Empire." },
  phrecia35: { date: "35 IC", title: "Alano Phrecia seals away the ‘dark being’",
    text: "General Alano Phrecia drives the dark being back into its lair and seals it there “for eternity”, returning “the gaze of Solaris” to the lands of the Empire. Crowned emperor, he founds the Phrecia line, which will reign until Izaro. The imperial lands, today's Fellshrine, take his name." },
  ribbons: { date: "≈ 334 IC", title: "The Night of a Thousand Ribbons",
    text: "Outraged by the incest and cannibalism of Emperor Romira (who made the empress eat her two sons), the people set Sarn on fire and depose the emperor. This night is then celebrated every year: it is during this festival that Chitus will be assassinated." },
  trarthus: { date: "870 – 892 IC", title: "Tyndarus Phrecius loses Trarthus",
    text: "The exiles sent to Trarthus rise up. The occupation by the Phrecian legions (870-872 IC) degenerates into open war. Tyndarus ends up cutting off all contact with the island, and the Empire starts building island prisons closer to the mainland. Two items detail these years: in 872 IC, Keita proclaims “Our new capital will be called Korathin. My slaves will build it”; in 892 IC, High Templar Andronicus declares that “The followers of Light recognize Tyndarus Phrecius as the Emperor” and casts out of the faith those who sided with the rebels." },
  ogham_eternals: { date: "Eternal era (undated)", title: "Ogham under the Eternals: Draven, Lachlann and the Red Vale",
    text: "The Eternals gain a foothold in Ogham and build their tombs on top of those of the Ezomytes. Praetor Draven, who rules the territory, holds Lachlann's family hostage as long as the Ezomytes resist. The Tree of Souls, which the ancestors used to attract fey spirits, is given “a darker purpose”: living Ezomytes are hanged on it. The clans unite and fight in the Red Vale “the final and bloodiest battle of countless conflicts”, for their freedom. According to Una, they won “in a sense”, at the cost of entire generations, and Ogham's clans “haven't been the same since, even centuries on”. Count Lachlann's ring was “buried three centuries ago”. Renly specifies that the clans of Ogham could not take part in the Bloody Flowers Rebellion. According to PoE2 items, on the night Draven attacked, the sentry Erian was asleep at his post; Artair, “last survivor of the Ogham rebellion”, swore to carry the memory of the dead “from this ghastly Vale”." },
  chitus_letters: { date: "1316 – 1318 IC", title: "The Perandus conspiracy",
    text: "In three letters to his uncle Cadiro (1316, 1317 and 1318 IC), Chitus Perandus recounts the failure of three assassination attempts against Emperor Izaro. He then explains how he bribed the overseers of the Labyrinth to learn its plans." },
  labyrinth: { date: "2nd Galvano of Azmeri, 1317 IC", title: "Izaro opens the Lord's Labyrinth",
    text: "Impotent after decades of inbreeding, Izaro draws inspiration from the ancient Azmeri Lord's Trial to choose his successor. Chitus and the Ezomyte slave Weylin go through the Labyrinth together; near the end, Chitus poisons Weylin." },
  chitus_crowned: { date: "1st Kaso of Verusi, 1319 IC", title: "Chitus crowned; Izaro walled in",
    text: "Emperor Chitus' first act is to lock Izaro inside his own labyrinth. He expands the Empire “at great human cost”, advised by Malachai, the “Father of Dreams”, who campaigns for a “Thaumatocracy”." },
  slavery: { date: "Chitus' reign", title: "Slavery and the gem mines of Highgate",
    text: "Karui, Ezomytes and Maraketh are enslaved. The slaves are sent to Gaius Sentari's “civilization camps” near Highgate to mine the gems buried by Veruso. Malachai warps their bodies so that they can see in the dark. The gemlings, soldiers infused with gems, ensure the Empire's military dominance, and Chitus' heart is bound to theirs by a master gem." },
  lg_mercenaries: { date: "Present (Trarthus revealed)", title: "Mercenaries: Trarthus steps out of the shadows", leagueInfo: "Released: 13 June 2025",
    text: "Very little was known about Trarthus before this league. It is “a land of cutthroats and killers”, southwest of the mainland and west of the Karui archipelago, whose capital is Korathin. Its mercenaries join the Exile, and they become part of the core game with Curse of the Allflame." }
});

/* Purity Rebellion & Cataclysm */
Object.assign(EN.events, {
  kaom_unif: { date: "Before 1331 IC", title: "Kaom unites the Karui",
    text: "Kaom challenges and kills the tribal chiefs one by one: Kiloava (Valako), Akoya (Ngamahu), Rakiata (Tasalio)… until he unites all the Karui under his banner. Voll and Victario witness his victory over Akoya and promise him sovereignty over the southern coast in exchange for his help." },
  lioneye: { date: "≈ 1331 IC", title: "The Battle of Lioneye's Watch",
    text: "The Karui land at night on the southern coast. Lioneye and his gemlings, convinced that Karui tradition forbids the bow, discard their shields. They are then taken by surprise by female archers, among them Hyrri: Victario points out that the taboo only applies to men. Kaom kills Lioneye and hangs his head from his belt (Headhunter). It is the first Karui colony on the mainland." },
  axiom: { date: "After Lioneye's Watch", title: "Axiom Prison: Brutus and Shavronne",
    text: "To hold out against the Karui, the warden Brutus lets himself be transformed by Shavronne of Umbra. Driven mad, he kills her along with all the prison's residents. Shavronne had set up a thaumaturgical barrier at the Prisoner's Gate; Piety activates it against the Exile in Act 1." },
  geofri: { date: "1332 IC", title: "Victario at the Chamber of Sins; the death of Geofri",
    text: "Victario visits Maligaro's Chamber of Sins with Malachai and Dialla; there he sees Raulo turned into Fidelitas. He warns Archbishop Geofri, but the templars sent to destroy the laboratory are massacred and Geofri is killed at the foot of Corutino's shrine. Dialla helps Victario escape. He takes the Black Elixir with him." },
  bloody_flowers: { date: "3rd Fiero of Derevi, 1333 IC", title: "The Bloody Flowers Rebellion",
    text: "Convinced by Victario's letters, Rigwald kills King Skothe, who kept the clans “sitting safe on these islands” while their brethren remained slaves; he brings back his head and proclaims himself “Wolven King” (the PoE2 item Rigwald's Ferocity). He then raises the Ezomytes against Governor Gaius Sentari in the fields of Glarryn. Despite three Ezomyte deaths for every gemling fallen, the clans win and unite." },
  titucius: { date: "3rd Galvano of Vitali, 1333 IC", title: "Deshret wipes out Titucius' legion",
    text: "Voll promises the Vastiri to the Maraketh. In exchange, the sekhema Deshret demands the skin of General Hector Titucius to make a saddle of it. Thanks to false intelligence and a sandstorm foreseen in advance, the Vastiri legion is destroyed." },
  kaom_highgate: { date: "After Lioneye's Watch (date unclear)", title: "Kaom and his 500 warriors at Highgate",
    text: "Guided by a voice he believes to be Tukohama's (in reality Malachai's), Kaom marches on Highgate with his 500 best warriors. Deceived by the Beast, he massacres them all, believing them corrupted by Kitava, then is absorbed by it. Hyrri, his niece, brings 500 Karui families back to Ngamakanui and becomes queen. By Victario, she has a daughter, Ahuana, who will never know her father and will become chief of the Ramako tribe. Hyrri later disappears while leading an army against an unknown threat. An item says of the “last Queen of the Karui” that she “gave up power willingly”; it bears Ahuana's name." },
  siege_sarn: { date: "Last day of Divini, 1334 IC", title: "The siege of Sarn and the battle of the Grain Gate",
    text: "On the way, Voll has Maligaro and Doedre burned. Rigwald, Hyrri and Deshret besiege Sarn with him. In the city, Victario covers the walls with graffiti against the “Monkey King”. The assault on the Grain Gate fails against the gemlings; Marylene sacrifices herself to save Victario." },
  chitus_death: { date: "1334 IC (Night of a Thousand Ribbons)", title: "The assassination of Chitus",
    text: "During the festival, Victario cries out “Death to Sin”. Mayor Ondar stabs Chitus with a claw coated in Black Elixir. All the gemlings bound to the emperor's heart die with him. Malachai and Dialla are captured." },
  voll_crowned: { date: "2nd Sacrato of Phreci, 1334 IC", title: "The surrender of Sarn; Voll emperor",
    text: "On the 1st Sacrato of Phreci, Cadiro Perandus negotiates the unconditional surrender of Sarn; Voll is crowned “less than a week later”, on the 2nd Sacrato of Phreci according to the Purity Chronicles. Malachai hands over to the Purity tribunals the old Archbishop Lazhwar, who created miniature worlds through thaumaturgy (the origin of maps): he is burned. Meanwhile, Cadiro has emptied the imperial treasury and hidden it all in caches across the land, guarded by his dead debtors bound by Prospero." },
  rapture: { date: "1st Fiero of Eterni, 1336 IC", title: "Malachai completes the Rapture Device",
    text: "To save his life, Malachai promises Voll to put an end to thaumaturgy forever. In the Solaris Temple, he builds the Rapture Device, supposed to kill the Beast, and installs it the next day in the Crystal Veins of Highgate, powered by the Eyes of Fury and Desire. His real aim is to enter the Beast's Black Heart. Dialla refuses to sacrifice herself: only a small breach opens." },
  cataclysm: { date: "≈ 1339 IC (1336 according to other sources)", title: "The Cataclysm",
    text: "The sun of Sarn becomes “an orb of blood” and a storm descends from Highgate: the capital falls within an hour and Victario dies. In Ngamakanui, the moon turns crimson and the sea boils. The dead rise again, and the gemlings become the Undying. Oriath is spared. Voll, horrified, writes his Confession at the Dried Lake. The following year, a terrible winter finishes off many survivors." },
  deshret_seal: { date: "≈ 20 years after Kaom's coming", title: "Deshret's Seal",
    text: "Deshret and her akhara, the Kiyato, come to destroy the source of the corruption. She hesitates and instead seals the entrance to the Mines, trapping miners inside. Later, Voll kills her and takes the key to the seal, her banner. Her soul is captured by the Unholy Trio." },
  lg_perandus: { date: "After 1334 IC → present", title: "Perandus: Cadiro's caches", leagueInfo: "Released: 4 March 2016",
    text: "Cadiro Perandus, whose existence is prolonged by a pact with Prospero, appears to the Exile and trades items for Perandus Coins. His caches, which contain the imperial treasury stolen before the fall of Sarn, are guarded by the family's dead debtors." },
  lg_legion: { date: "Battles frozen in time", title: "Legion: the Domain of Timeless Conflict", leagueInfo: "Released: 7 June 2019",
    text: "Monoliths reveal battles between Legions, frozen in time. The Vaal were already studying these monoliths in the Temple of Atzoatl. Among the factions of the Domain of Timeless Conflict is the Eternal Empire, led by General Marceus Lioneye. A monolith near Lioneye's Watch freezes the clash between Karui and Eternals." }
});

/* The long twilight */
Object.assign(EN.events, {
  oriath_successor: { date: "After the Cataclysm", title: "Oriath, heir to the Empire",
    text: "Spared by the Cataclysm, the island of Oriath becomes the de facto heir to the Eternal Empire. Governed from Theopolis by the Templar Order, it builds its wealth on its Karui slaves and its fleet, and exiles its criminals to Wraeclast." },
  daresso: { date: "≈ 1450 IC according to the wiki (disputed)", title: "Daresso leaves to seek a cure for Merveil",
    text: "Champion of the Grand Arena of Theopolis, Daresso marries Merveil and gives her the Star of Wraeclast, a gem taken from the throat of the singer Kalisa Maas. The amulet slowly turns her into a siren. Around 1450 IC, Daresso leaves to seek a cure. Merveil settles on the Siren's Coast and spawns a monstrous brood there; the pirate Weylam Roth will be shipwrecked there." },
  valdo: { date: "≈ 20 years before the PoE1 epilogue", title: "Valdo Caeserius, the Shade and the Elder",
    text: "Tasked by High Templar Venarius with repairing a mapping device found in the ruins, the Arkhon Valdo Caeserius is guided in dreams by “the Shade”. He discovers that it is the Elder, an entity of Decay once imprisoned by the Watchers of Decay. Venarius kidnaps Zana, Valdo's daughter, and frees the Elder, which kills him. Valdo remains trapped in the Atlas and becomes the Shaper. According to Helena, in the PoE1 epilogue (one year after Act 10), this happened “Twenty years ago”, that is around 1580 IC. In a memory (Atlas league), Valdo says that Venarius suspects him of involvement with “the secret heretics”: the “truth” about Innocence was the cause of his wife, Zana's mother, and “she paid for her courage with her life”." },
  zana_young: { date: "Before 1599 IC", title: "Zana orphaned; Dominus High Templar",
    text: "With Venarius dead, Dominus succeeds him as High Templar. Zana grows up in foster families, investigates her father and the Templars, then leaves Oriath before being exiled." }
});

/* Path of Exile 1 – the campaign */
Object.assign(EN.events, {
  a1: { date: "1599 IC – Act 1", title: "Act 1 – The Exile on the Twilight Strand",
    text: "Condemned by High Templar Dominus, the Exile is shipwrecked on the Twilight Strand and reaches Lioneye's Watch. They face Brutus in Axiom Prison, then Merveil the siren." },
  a2: { date: "1599 IC – Act 2", title: "Act 2 – The Forest and the Vaal Oversoul",
    text: "The Exile crosses the forest to the Forest Encampment and breaks the seal of the Vaal ruins. The darkness that Alano Phrecia had sealed away is drawn into the mechanical body of the Vaal Oversoul, where it is destroyed." },
  a3: { date: "1599 IC – Act 3", title: "Act 3 – The City of Sarn; Piety and Dominus",
    text: "In the ruins of Sarn, the Exile faces Piety and discovers Victario's graffiti. They then climb the Sceptre of God, where Dominus, who came to Wraeclast of his own accord, has taken possession of the place, and strike him down." },
  a4: { date: "1599 IC – Act 4", title: "Act 4 – Highgate: the Beast and Malachai",
    text: "Highgate is guarded by the Maraketh, and the Beast is contained by Deshret's Seal. The Exile breaks these barriers, enters the Beast and kills Malachai. The death of the Beast wakes the gods and frees the Unholy Trio." },
  a5: { date: "1599 IC – Act 5", title: "Act 5 – Oriath: Innocence awakens, Kitava freed",
    text: "Utula's Karui slaves revolt in Oriath. Innocence awakens and takes possession of the new High Templar, Avarius. The Exile eliminates Avarius, which allows Kitava to rule over Oriath. After a first failed attempt against Kitava, the Exile flees back to Wraeclast." },
  a6: { date: "1599-1600 IC – Act 6", title: "Act 6 – Back to the beginning: Shavronne, Tukohama, the Brine King",
    text: "Sin has a plan against Kitava: he needs the souls of the Unholy Trio. The Exile hunts down Shavronne in Axiom Prison, faces the awakened gods (including Tukohama) and the Brine King, who had bewitched Nessa." },
  a7: { date: "1600 IC – Act 7", title: "Act 7 – Maligaro and Arakaali",
    text: "Greust is possessed by Ralakesh. Maligaro hides in another dimension, reachable through a map made of viscera kept in the Fellshrine crypt. Silk falls under Arakaali's sway." },
  a8: { date: "1600 IC – Act 8", title: "Act 8 – Doedre; the sisters Solaris and Lunaris",
    text: "Doedre has settled in the sewers of Sarn. The goddesses Solaris and Lunaris clash in the streets of the city." },
  a9: { date: "1600 IC – Act 9", title: "Act 9 – Highgate and the Dark Ember",
    text: "The waters of Highgate are red with the Beast's blood and Dialla is dead. Kira, bewitched by a goddess, has kidnapped Oyun. The Exile recovers the Dark Ember from the Beast's carcass." },
  a10: { date: "1600 IC – Act 10", title: "Act 10 – The end of the Hunger: the death of Kitava",
    text: "Theopolis is overrun by Kitava's followers. Innocence and Sin join forces; Bannon agrees to die to awaken his god. Kitava is killed and his head put on display. Innocence leaves for the south to do penance, and the Exile becomes the “Godslayer”." }
});

/* Path of Exile 1 – the Atlas of Worlds */
Object.assign(EN.events, {
  day_zero: { date: "Narrative rule", title: "The ‘Day Zero’ rule",
    text: "Each league starts again from the Exile lying face down on the Twilight Strand. The feats of previous expansions are therefore attributed to other exiles, and the current Exile only relives their ‘memories’." },
  shaper_elder: { date: "Atlas of Worlds / War for the Atlas", title: "The Shaper and the Elder",
    text: "Zana draws the Exile into the Atlas of Worlds. There the Shaper (Valdo) fights the Elder, which devours his memory. After the Shaper's defeat, Zana uses her father's Cosmic Arcana to expel the Elder from the Atlas." },
  elderslayers: { date: "Conquerors of the Atlas", title: "The Elderslayers become the Conquerors",
    text: "In this timeline, the Elder was defeated by Zana and her exiles: Baran, Veritania, Drox, Al-Hezmin and Sirus. Sirus sacrifices himself and remains trapped with the Elder's madness. The others sink into madness, and Zana seals the mapping device to keep them inside the Atlas." },
  sirus: { date: "Conquerors of the Atlas", title: "Sirus, Awakener of Worlds, ravages Oriath",
    text: "Returned mad, Sirus builds his own mapping device and strikes Oriath. Kirac, Baran's brother, takes a blow meant for Zana. Sirus is defeated, but Oriath burns and the survivors are evacuated to the Karui Shores." },
  maven: { date: "Echoes of the Atlas", title: "The Maven and the Envoy",
    text: "The Envoy warns the Exile: the Maven has come to watch their battles. Defeated, she finally recognises them as a living being. The Envoy warns that she is only the first, and that her ancestors, far more powerful, are approaching." },
  siege: { date: "Siege of the Atlas (3.17)", title: "The Searing Exarch and the Eater of Worlds",
    text: "In this version, the Exile left Oriath for a year after Kitava; according to Kirac, a powerful exile gave her life to deal Sirus a near-lethal wound, then “eight hundred of the Vanguard died finishing the bloody job”. Kirac recruits the Exile to defend the Atlas. The Cleansing Fire (with the Black Star and the Searing Exarch) and the Tangle (with the Infinite Hunger and the Eater of Worlds) want to seize it. The Exile fights for the Maven, whose claim is judged preferable for humanity." },
  secrets: { date: "Secrets of the Atlas", title: "Eagon Caeserius and Zana the Originator",
    text: "Tears in reality shaped like rose petals appear. Eagon, who claims to be Valdo's illegitimate son, discovers that Zana, in despair at the loss of her father and of Sirus, has merged with the Atlas: having become the Originator, she seeks to destroy it. She claims not to be his sister." },
  lg_synthesis: { date: "Memories of the Atlas", title: "Synthesis: Cavas was Venarius", leagueInfo: "Released: 8 March 2019",
    text: "Cavas, a ‘Forgotten Spirit’, first helps the Exile explore fragments of memories scattered across the world. When he recovers his memories in the Atlas, he realises that he is High Templar Venarius, the one who had freed the Elder, and becomes an antagonist. Zana then resumes her role." }
});

/* Path of Exile 1 – the leagues */
Object.assign(EN.events, {
  lg_anarchy: { date: "≈ 1600 IC · released 2013", title: "Anarchy & Onslaught: the rogue exiles", leagueInfo: "Released: 7 June 2013",
    text: "Other exiles roam Wraeclast and attack the player (Rogue Exiles). Onslaught speeds up all monsters. These are the first challenge leagues." },
  lg_domination: { date: "≈ 1600 IC · released 2013", title: "Domination & Nemesis: shrines and ‘nemesis’ monsters", leagueInfo: "Released: 23 October 2013",
    text: "These two leagues come out with version 1.0 of the game. Domination adds shrines that empower monsters and players; Nemesis gives every rare monster a ‘nemesis’ modifier. They bring no notable narrative thread." },
  lg_invasion: { date: "≈ 1600 IC · released 2014", title: "Ambush & Invasion: trapped strongboxes and invaders", leagueInfo: "Released: 5 March 2014",
    text: "These leagues come out with the Sacrifice of the Vaal expansion. In Ambush, strongboxes are guarded by monsters lying in wait; in Invasion, monsters from all over Wraeclast invade each area, each with its own boss." },
  lg_beyond: { date: "≈ 1600 IC · released 2014", title: "Beyond: demons from another dimension", leagueInfo: "Released: 20 August 2014",
    text: "A race of extradimensional demons invades Wraeclast through portals that open when monsters are killed close to one another. The Forsaken Masters expansion introduces the eight Masters, including Catarina, Master of the Dead. The Scourge monsters later replace the Beyond demons." },
  lg_torment: { date: "≈ 1600 IC · released 2014", title: "Torment: the spirits of criminals", leagueInfo: "Released: 13 December 2014",
    text: "The tormented spirits of criminals haunt the areas, possess monsters and drop their “ill-gotten gains” when slain. Bloodlines, the twin league, adds bloodlines to packs of magic monsters." },
  lg_warbands: { date: "≈ 1600 IC · released 2015", title: "Warbands: the warring clans", leagueInfo: "Released: 10 July 2015",
    text: "With The Awakening, clans of elemental raiders fight over control of the areas. Among them, the Redblades worship the Molten One and offer him human sacrifices. Tempest, the twin league, adds storms that modify the areas." },
  lg_talisman: { date: "≈ 1600 IC · released 2015", title: "Talisman: the Ezomyte talismans", leagueInfo: "Released: 11 December 2015",
    text: "Monsters are possessed by ancient Ezomyte Talismans, which the Exile can recover. The talismans are later folded into the Bestiary (Curse of the Allflame)." },
  lg_prophecy: { date: "≈ 1600 IC · released 2016", title: "Prophecy: Navali the prophetess", leagueInfo: "Released: 3 June 2016",
    text: "Navali trades silver coins for prophecies that change the Exile's future. She reappears in the Trial of the Ancestors, in the Halls of the Dead." },
  lg_essence: { date: "≈ 1600 IC · released 2016", title: "Essence: the frozen monsters", leagueInfo: "Released: 2 September 2016",
    text: "A league released with Atlas of Worlds. In each area, monsters are frozen around an Essence; taking it frees them, imbued with its power." },
  lg_breach: { date: "≈ 1600 IC · released 2016 → 2025", title: "Breach & Keepers: the Breachlords and the Dreamer", leagueInfo: "Released: 2 Dec. 2016 · 31 Oct. 2025",
    text: "Breaches open onto a parallel realm ruled by five Breachlords: Xoph, Tul, Esh, Uul-Netol and Chayula. In Keepers of the Flame (a direct sequel), the Breachlords stabilise their link with Wraeclast and merge their forces into the “Hiveborn”. The Exile allies with Ailith, first of the Keepers of the Flame, and wields the flames of the Dreamer, Chayula himself, now an allied NPC." },
  lg_harbinger: { date: "≈ 1600 IC · released 2017", title: "Harbinger: the Harbingers", leagueInfo: "Released: 4 August 2017",
    text: "A league released with The Fall of Oriath (3.0). The Harbingers are invulnerable otherworldly entities that can only be defeated by killing their minions, and that leave shards of unknown currencies on Wraeclast. They were removed from the game in 3.28.0." },
  lg_bestiary: { date: "≈ 1600 IC · released 2018", title: "Bestiary: Einhar and the First Ones", leagueInfo: "Released: 2 March 2018",
    text: "The hunter Einhar Frey teaches the Exile to capture beasts with nets for his Menagerie. Their blood makes it possible to face the First Ones, the divine beings of the Ezomytes: Saqawal, First of the Sky, Farrul, First of the Plains, Craiceann, First of the Deep, and Fenumus, First of the Night." },
  lg_betrayal: { date: "≈ 1600 IC · released 2018 → 2025", title: "Betrayal: Jun against the Immortal Syndicate", leagueInfo: "Released: 7 December 2018",
    text: "Jun Ortoi hunts a secret organisation, the Immortal Syndicate, whose leader is Catarina, Master of Undeath. Catarina was already one of the eight Masters of Forsaken Masters. The Exile interrogates, turns or eliminates its members up to the Mastermind's lair. Betrayal was reworked with Secrets of the Atlas (3.26)." },
  lg_blight: { date: "≈ 1600 IC · released 2019", title: "Blight: Sister Cassia and the purification pump", leagueInfo: "Released: 6 September 2019",
    text: "A fungal infestation, the Blight, invades Wraeclast. Sister Cassia, met in the sewers and the Imperial Gardens of Sarn, defends her purification pump. She can also anoint amulets with oils." },
  lg_metamorph: { date: "≈ 1600 IC · released 2019", title: "Metamorph: Tane Octavius", leagueInfo: "Released: 13 December 2019",
    text: "A league released with Conquerors of the Atlas. The scholar Tane Octavius, found again on the Karui Shores, assembles monster organs to create Metamorphs, creatures that constantly change shape." },
  lg_delirium: { date: "≈ 1600 IC · released 2020", title: "Delirium: the Mirror and the Simulacrum", leagueInfo: "Released: 13 March 2020",
    text: "Walking through a Mirror of Delirium plunges the area into a fog that spawns and empowers monsters. The Simulacrum asks: “How do you defeat that which dwells within you?” The ‘strange voice’ of the mirrors is said to be Tangmazu, according to Sin. In PoE2, Tangmazu escapes through a Mirror of Delirium (Act 4), and Elder Madox, a prisoner of a mirror, announces the return of the Raven Trickster. No other lore about the Delirium entity could be found." },
  lg_harvest: { date: "≈ 1600 IC · released 2020", title: "Harvest: Oshabi and the Sacred Grove", leagueInfo: "Released: 19 June 2020",
    text: "Oshabi teaches the Exile to tend the Sacred Grove and harvest the lifeforce of the monster-plants. She then becomes the Heart of the Grove, and is later fought as Oshabi, Avatar of the Grove." },
  lg_heist: { date: "≈ 1600 IC · released 2020", title: "Heist: the Rogue Harbour and the Ring", leagueInfo: "Released: 18 September 2020",
    text: "From the Rogue Harbour, the Ring guild organises heists with hired thieves. Faustus the Fence trades historical relics there (the Golden Ibis, the Staff of the first Sin Eater…). Isla and Faustus will later join Kingsmarch. An unreleased contract about the Book of Jamanra proved that he had been poisoned by the Maraketh. The ‘replica’ items tell another story: a research centre led by Qotra, funded by the Templars, from whom its true purpose is hidden, makes copies of legendary items. The researchers (Arn, Graven, Olesya, Ksaret) find that their “unforeseen consequences” are already changing the past; after the “Incident”, their outposts fall and they must take up arms to survive." },
  lg_ritual: { date: "≈ 1600 IC · released 2021", title: "Ritual & Echoes of the Atlas", leagueInfo: "Released: 15 January 2021",
    text: "Ritual altars trap the Exile in a combat circle against waves of enemies, in exchange for “Tribute”. The same expansion introduces the Maven and her Envoy. Affliction (3.23) later continues the narrative thread of Ritual and its link with the Azmeri." },
  lg_ultimatum: { date: "≈ 1600 IC · released 2021", title: "Ultimatum: the Trialmaster and Chaos", leagueInfo: "Released: 16 April 2021",
    text: "The Trialmaster, once Ixchel, a human in the service of the Order of the Djinn, offers the Trials of Chaos in the name of his master, Chaos. He mentions Kalandra and the Titans as knowing about the beginning of time, and describes Atziri's realm of “crimson madness and nightmare” as beyond the reach of Chaos." },
  lg_scourge: { date: "≈ 1600 IC · released 2021", title: "Scourge: the Last to Die and the Blood Crucible", leagueInfo: "Released: 22 October 2021",
    text: "“The Last to Die”, an alternative version of Alva, gives the Exile the Blood Crucible, which opens onto a land “very familiar but very different”. The Scourge monsters then replace the Beyond demons." },
  lg_archnemesis: { date: "≈ 1600 IC · released 2022", title: "Archnemesis & Siege of the Atlas", leagueInfo: "Released: February 2022",
    text: "A league released with Siege of the Atlas (3.17), the expansion of the Searing Exarch and the Eater of Worlds. Archnemesis adds stackable monster modifiers, without a narrative thread of its own." },
  lg_sentinel: { date: "≈ 1600 IC · released 2022", title: "Sentinel", leagueInfo: "Released: 13 May 2022",
    text: "The Exile activates Sentinels whose beams empower monsters and improve their loot." },
  lg_necropolis: { date: "≈ 1600 IC · released 2024", title: "Necropolis: the Undertaker Arimor", leagueInfo: "Released: 29 March 2024",
    text: "The Undertaker Albus Arimor entrusts the Exile with Arimor's Lantern and collects haunted corpses to send them to the Necropolis. The expansion teaser shows Catarina, Lycia and three Abyssal Liches." },
  lg_settlers: { date: "≈ 1600 IC · released 2024", title: "Settlers of Kalguur: the founding of Kingsmarch", leagueInfo: "Released: 26 July 2024",
    text: "“Wraeclast is a cursed land. You'd have to be mad to settle here. And yet... Welcome to Kingsmarch!” (Dannig). The Exile helps the Kalguurans develop the colony with Dannig, Rog, Tujen, Captain Faustus and Isla. It is reached by talking to Johan, the King's Hand. Kingsmarch reappears in Act 4 of PoE2." },
  lg_phrecia: { date: "≈ 1600 IC · released 2025", title: "The Legacy of Phrecia event", leagueName: "Legacy of Phrecia (event) (3.25)", leagueInfo: "Released: 20 February 2025",
    text: "This 2025 event replaces the ascendancies with “whacky ideas that never quite made it off the brainstorm board” and the Atlas tree with idols. Its name recalls Emperor Alano Phrecia, but it brings no narrative lore." },
  lg_mirage_atlas: { date: "≈ 1600 IC · released 2026", title: "Mirage: the fractured Atlas", leagueInfo: "Released: 6 March 2026",
    text: "Zana's actions have destabilised the Atlas and fractured it into four regions. There the Exile continues Eagon's search and discovers Memory Vaults containing “scraps of lost knowledge”." },
  lg_allflame: { date: "≈ 1600 IC · released 2026", title: "Curse of the Allflame: Atlas anomalies", leagueInfo: "Released: 24 July 2026",
    text: "“Beneath the deep, an ancient curse awaits.” Zana's actions in the threads of the Atlas make “anomalies” appear, familiar but temporary encounters. The Mercenaries of Trarthus join the core game." },
  lg_covens: { date: "≈ 1600 IC · released November 2026", title: "Covens of Umbra: the Coven Queen", leagueInfo: "Released: 13 November 2026",
    text: "“The Coven Queen of Umbra once again seeks to plunge the world into darkness.” The Exile faces the covenites trying to summon their queen, invokes Fates and builds their own Wickerman. The Threads of Creation change the reality of the Atlas. It is the league in progress at the time of this compilation." }
});

/* Path of Exile 2 – twenty years later */
Object.assign(EN.events, {
  oswald: { date: "1619 IC", title: "The treasure hunter Oswald explores Utzaal",
    text: "Oswald records the monsters he comes across in the region of Utzaal. His journal, found near his corpse, gives one of the few explicit dates of the PoE2 era." },
  geonor_seed: { date: "20 years after Kitava's death", title: "Prologue: Geonor releases the Seed of Corruption",
    text: "Count Geonor of Ogham and his soldiers capture the Hooded One in a forest and pin him down with a runic sword. They take from him a metal sphere which, as it opens, reveals the Seed of Corruption; it immediately devours a soldier. Corruption spreads across Wraeclast and the Atlas." },
  p2a1: { date: "Act 1", title: "Act 1 – Ogham: the Mad Wolf",
    text: "Condemned by Geonor, the Exile escapes the hanging by jumping into the sea and reaches Clearfell Encampment. They cross Ogham (the Grelwood, the Cemetery of the Eternals, Freythorn, where the King in the Mists lurks). The Hooded One, bound to the Tree of Souls by the count's runic sword, is freed thanks to the ring of the former Count Lachlann. The Exile finally kills the count, turned into a monstrous wolf, in his manor, but Oriana escapes with the nascent Beast. Geonor's journal shows Countess Oriana pulling the strings, and the count's fear that his own bloodline was “tainted” by Eternal blood." },
  p2a2: { date: "Act 2", title: "Act 2 – The Vastiri: Jamanra and the truth about Sin",
    text: "The trail of corruption leads east. With the Ardura Maraketh caravan, the Exile pursues Jamanra's Faridun, who hold a Seed, and retraces Orbala's path. In the ruins of Keth, they meet Halani, a water goddess forgotten even by the Maraketh tale-women: as a mortal, she had abandoned her son Azarian, who became “the Forsaken Son” in Jamanra's service; she asks to be burned. On the Dreadnought, Asala beheads Jamanra, and the Countess escapes with the Beast. At Garukhan's shrine, the Hooded One reveals that he is Sin, the “Thief of Virtue”, creator of the Beast." },
  p2a3: { date: "Act 3", title: "Act 3 – Utzaal: a journey into the past and Doryani",
    text: "The Beast has become too powerful to be contained “through mortal means”. Sin leads the Exile to Utzaal, the only Vaal city “left intact after two thousand years”, which must be drained. A portal makes it possible to travel into the Vaal past. The Exile brings Doryani back to the present. Sin specifies that he only knows the living Beast from afar: “I was asleep while it was actually alive”. According to Doryani, the ‘Doryani, Royal Thaumaturge’ fought as a boss is an evil double that appeared during his visit to the Lake of Kalandra." },
  p2a4: { date: "Act 4", title: "Act 4 – Ngamakanui: the Weapon of the Precursors",
    text: "From Kingsmarch, a Kalguuran port, the Exile travels the Karui archipelago in search of the three pieces of the Weapon of the Precursors. At Arastas, Kanu, the ship's first mate, betrays them for the Twilight Order (Torvian, Benedictus, “First Herald of Utopia”) and is then executed. Reforged in a Precursor forge, the Weapon bears the inscription “The instrument of the Third Edict”: it is meant to cleanse corruption and destroy the Beast. Chief Tavakai seizes it and takes his daughter Makoru with him; struck by blood fever, he is rejected by his Ancestor Tukohama (“This... is not the Way”), then healed by Sin, and the Karui join the alliance. The inscriptions on the pieces awaken in Sin memories linked to the Precursors." },
  interludes: { date: "Interludes (early access)", title: "Interludes – The alliance of Wraeclast",
    text: "The Exile recruits three peoples. The Ezomytes of Ogham are being decimated by their neighbours in Holten, Thane Wulfric and Lady Elswyth, in the service of a ‘Voice’ they call the Wendigo; there Sin senses something “far older” than corruption, a “Nameless threat”. Among the Maraketh, the Faridun prince Azmadi, allied with the Serpent Clan, invokes Zarokh and steals the “First Barya”; Jado reveals that Jun has been secretly rebuilding the Order of the Djinn since Catarina's fall, twenty years ago. Finally, the Vaal sealed by Doryani in the Cuachic Vault, led by Zolin and Zelina, join the cause. “It has been thousands of years since I've seen an alliance such as this”, says Sin." },
  lg_p2_hunt: { date: "≈ 1620 IC · early access, 2025", title: "PoE2 – Dawn of the Hunt", leagueInfo: "Released: 4 April 2025",
    text: "The first expansion of the PoE2 early access, released on 4 April 2025 with version 0.2.0." },
  lg_p2_third: { date: "≈ 1620 IC · early access, 2025", title: "PoE2 – The Third Edict & Rise of the Abyssal", leagueInfo: "Released: 29 August 2025",
    text: "Expansion 0.3.0: it adds Act 4 (Ngamakanui), three temporary interludes in place of the ‘cruel’ difficulty, and the Rise of the Abyssal league (Abyssal Liches, Kulemak)." }
});

/* Path of Exile 2 – after the campaign */
Object.assign(EN.events, {
  new_cataclysm: { date: "Siege of Oriath", title: "Too late: the Beast awakens, a new Cataclysm",
    text: "The alliance sets sail for Oriath to face the Twilight Order, but arrives too late: the Beast awakens and unleashes the Cataclysm. Wraeclast is ravaged by corruption, Sin falls into a coma, and the Exile takes shelter in Doryani's Ziggurat Refuge." },
  twilight_order: { date: "Background", title: "The Twilight Order and Countess Oriana",
    text: "The world believes Oriath abandoned for twenty years. The Twilight Order, however, emerging from “countless centuries of secrecy”, has rebuilt the island. It wants to free humanity from “the tyranny of the gods” and build a “Utopia”; behind the scenes, it is said to be creating a new Beast. Countess Oriana, who manipulated Geonor and Jamanra, wants to make use of her son Lumerius; she dreams of “A world without gods... without suffering... without the disease of Divinity”. Known members: the Saviour, the Countess, Benedictus, Torvian, the priests Vel Anxa, Herius and Cnaeus, Servitor Marius, the missionary Lorandis, and Kanu. Items specify that it survived in secret “Through every great purge, and every fiery inquisition”, praying in public as the Templars demanded; among the Templars, “a secret few ate the sins of others” to empower their “hidden Order”. The Order rejects the gods and places its faith in its members." },
  precursor_atlas: { date: "Endgame", title: "The Precursor Towers and the Arbiter of Ash",
    text: "Using the mapping device, the Exile travels across Wraeclast to repair the damage. They activate the Precursor Towers and defeat the Arbiter of Ash at the Burning Monolith. An entity riding a wyrm, Tecrod (‘the Hated Slave’, an Abyssal figure), then steals the Flame Seed. At the Tower of Origin, his body is destroyed by the Arbiter of Divinity: “Your kind shall never ordain the First Edict!” The quest Legacy of the Precursors ends with these words: Wraeclast is now “safe from the threat of the First Edict”." },
  p2_1_0: { date: "1.0 release announced: 11 December 2026", title: "Coming soon – Acts 5 and 6",
    text: "Act 5 takes place in Oriath, abandoned for twenty years: the slums of Theopolis, the Temple of Innocence, the High Templar's estate, and the Twilight Order finalising its ‘utopia’ plan with the help of the Beast. Act 6 will be the last act of the campaign. Their content had not yet been released at the time of this compilation." },
  lg_p2_vaal: { date: "≈ 1620 IC · early access, 2025", title: "PoE2 – Fate of the Vaal: the Temple of Atziri", leagueInfo: "Released: 12 December 2025",
    text: "The league of the expansion The Last of the Druids (0.4.0). Vaal structures make it possible to reach Lira Vaal, Atziri's labyrinthine temple, to reshape its rooms (as with Incursion in PoE1) and to face the Royal Architect Xipocado, then Atziri, the Red Queen." },
  lg_p2_runes: { date: "≈ 1620 IC · early access, 2026", title: "PoE2 – Runes of Aldur", leagueInfo: "Released: 29 May 2026",
    text: "The league of the expansion Return of the Ancients (0.5.0). Farrow, the ‘Runeseeker’, a blacksmith from Ezomyr, studies the runes engraved on Remnants that contain Verisium. Beneath the Tree of Souls in Ogham, he finds a Kalguuran tome, “The Runes of Aldur”, and suspects that runes are not an Ezomyte invention. In the endgame, the quest The Grand Expedition has the Exile reassemble the Triskelion Flame in the ruins of Kingsmarch." }
});
