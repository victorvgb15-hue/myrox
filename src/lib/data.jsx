/* global window */
// Central data catalog for MyRox.
window.MX = window.MX || {};

(function (MX) {
  // Event type config: shape/color/label per HYROX event tier.
  MX.EVENT_TYPES = {
    world: {
      key: "world",
      label: "World Champ.",
      color: "#185FA5",
      pinClass: "world",
      letter: "W",
      badge: "WORLD CHAMP.",
    },
    major: {
      key: "major",
      label: "Major",
      color: "#BA7517",
      pinClass: "major",
      letter: "M",
      badge: "MAJOR",
    },
    regional: {
      key: "regional",
      label: "Regional",
      color: "#1D9E75",
      pinClass: "regional",
      letter: "R",
      badge: "REGIONAL",
    },
    open: {
      key: "open",
      label: "Open",
      color: "#8B5CF6",
      pinClass: "open",
      letter: "O",
      badge: "OPEN",
    },
  };

  // Region filters used by the horizontal pills.
  MX.REGIONS = [
    { key: "all", label: "Todos" },
    { key: "espana", label: "España" },
    { key: "europa", label: "Europa" },
    { key: "americas", label: "Américas" },
    { key: "asia", label: "Asia-Pacífico" },
  ];

  const img = (q) =>
    `https://loremflickr.com/640/360/${encodeURIComponent(q)}?lock=${Math.abs(
      q.split("").reduce((a, c) => a + c.charCodeAt(0), 0)
    )}`;

  // Official HYROX competitions (representative replica dataset).
  MX.EVENTS = [
    {
      id: "wc-nice-26",
      name: "HYROX World Championship",
      type: "world",
      city: "Nice",
      country: "Francia",
      region: "europa",
      date: "2026-06-18",
      venue: "Palais des Expositions",
      lat: 43.7009,
      lng: 7.268,
      image: img("nice,france"),
      url: "https://hyrox.com",
    },
    {
      id: "mj-hamburg-26",
      name: "HYROX Major Hamburg",
      type: "major",
      city: "Hamburgo",
      country: "Alemania",
      region: "europa",
      date: "2026-09-12",
      venue: "Messe Hamburg",
      lat: 53.5511,
      lng: 9.9937,
      image: img("hamburg,city"),
      url: "https://hyrox.com",
    },
    {
      id: "mj-milano-26",
      name: "HYROX Major Milano",
      type: "major",
      city: "Milán",
      country: "Italia",
      region: "europa",
      date: "2026-05-30",
      venue: "Allianz MiCo",
      lat: 45.4642,
      lng: 9.19,
      image: img("milan,city"),
      url: "https://hyrox.com",
    },
    {
      id: "rg-madrid-26",
      name: "HYROX Madrid",
      type: "regional",
      city: "Madrid",
      country: "España",
      region: "espana",
      date: "2026-04-18",
      venue: "IFEMA",
      lat: 40.4168,
      lng: -3.7038,
      image: img("madrid,city"),
      url: "https://hyrox.com",
    },
    {
      id: "rg-barcelona-26",
      name: "HYROX Barcelona",
      type: "regional",
      city: "Barcelona",
      country: "España",
      region: "espana",
      date: "2026-05-09",
      venue: "Fira Barcelona",
      lat: 41.3874,
      lng: 2.1686,
      image: img("barcelona,city"),
      url: "https://hyrox.com",
    },
    {
      id: "rg-valencia-26",
      name: "HYROX Valencia",
      type: "regional",
      city: "Valencia",
      country: "España",
      region: "espana",
      date: "2026-03-21",
      venue: "Feria Valencia",
      lat: 39.4699,
      lng: -0.3763,
      image: img("valencia,spain"),
      url: "https://hyrox.com",
    },
    {
      id: "rg-malaga-26",
      name: "HYROX Málaga",
      type: "regional",
      city: "Málaga",
      country: "España",
      region: "espana",
      date: "2026-02-28",
      venue: "Palacio de Ferias",
      lat: 36.7213,
      lng: -4.4214,
      image: img("malaga,spain"),
      url: "https://hyrox.com",
    },
    {
      id: "rg-bilbao-26",
      name: "HYROX Bilbao",
      type: "regional",
      city: "Bilbao",
      country: "España",
      region: "espana",
      date: "2026-10-03",
      venue: "BEC",
      lat: 43.263,
      lng: -2.935,
      image: img("bilbao,city"),
      url: "https://hyrox.com",
    },
    {
      id: "op-paris-26",
      name: "HYROX Paris Open",
      type: "open",
      city: "París",
      country: "Francia",
      region: "europa",
      date: "2026-06-13",
      venue: "Paris Expo",
      lat: 48.8566,
      lng: 2.3522,
      image: img("paris,city"),
      url: "https://hyrox.com",
    },
    {
      id: "op-lisboa-26",
      name: "HYROX Lisboa Open",
      type: "open",
      city: "Lisboa",
      country: "Portugal",
      region: "europa",
      date: "2026-11-07",
      venue: "FIL Lisboa",
      lat: 38.7223,
      lng: -9.1393,
      image: img("lisbon,city"),
      url: "https://hyrox.com",
    },
    {
      id: "mj-phoenix-26",
      name: "HYROX Major Phoenix",
      type: "major",
      city: "Phoenix",
      country: "EE. UU.",
      region: "americas",
      date: "2026-01-24",
      venue: "Phoenix Convention Center",
      lat: 33.4484,
      lng: -112.074,
      image: img("phoenix,arizona"),
      url: "https://hyrox.com",
    },
    {
      id: "rg-newyork-26",
      name: "HYROX New York",
      type: "regional",
      city: "Nueva York",
      country: "EE. UU.",
      region: "americas",
      date: "2026-03-14",
      venue: "Javits Center",
      lat: 40.7128,
      lng: -74.006,
      image: img("new+york,city"),
      url: "https://hyrox.com",
    },
    {
      id: "mj-melbourne-26",
      name: "HYROX Major Melbourne",
      type: "major",
      city: "Melbourne",
      country: "Australia",
      region: "asia",
      date: "2026-02-14",
      venue: "Melbourne Showgrounds",
      lat: -37.8136,
      lng: 144.9631,
      image: img("melbourne,city"),
      url: "https://hyrox.com",
    },
    {
      id: "op-singapore-26",
      name: "HYROX Singapore Open",
      type: "open",
      city: "Singapur",
      country: "Singapur",
      region: "asia",
      date: "2026-08-22",
      venue: "Singapore Expo",
      lat: 1.3521,
      lng: 103.8198,
      image: img("singapore,city"),
      url: "https://hyrox.com",
    },
  ];

  // Helpers
  MX.formatDate = function (iso) {
    const d = new Date(iso + "T00:00:00");
    const day = d.getDate();
    const month = d
      .toLocaleDateString("es-ES", { month: "short" })
      .replace(".", "")
      .toUpperCase();
    return { day, month };
  };

  MX.daysUntil = function (iso) {
    const d = new Date(iso + "T00:00:00");
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return Math.round((d - now) / 86400000);
  };
})(window.MX);


/* ===== Community data (Comunidad tab) ===== */
(function (MX) {
  const photo = (q, i = 1) =>
    `https://loremflickr.com/600/600/${encodeURIComponent(q)}?lock=${i}`;

  // Feed posts. Optional `result` (race + medal) and `diet` cards.
  MX.POSTS = [
    {
      id: "p1",
      author: { name: "Alex Ruiz", club: "HYROX London" },
      time: "hace 3 h",
      text:
        "Cerré London en 1h 12' — mi mejor pacing hasta ahora. La clave: no acelerar en el primer ski erg. La cabeza es el músculo más importante.",
      images: [photo("weightlifting,gym", 11), photo("running,athlete", 12), photo("gym,fitness", 13)],
      result: { metal: "oro", time: "1:12:04", race: "HYROX London" },
      diet: null,
      kudos: 128,
      comments: 14,
    },
    {
      id: "p2",
      author: { name: "Marta Gil", club: "HYROX Madrid" },
      time: "hace 6 h",
      text:
        "Dieta de la semana de carrera que mejor me ha funcionado: carga de carbohidratos progresiva los 3 días previos y nada nuevo el día D. ¿Vosotros qué tomáis?",
      images: [],
      result: null,
      diet: {
        title: "Dieta pre-carrera",
        items: ["Avena + plátano (D-1)", "Arroz + pollo (cena)", "Café + gel (90' antes)"],
      },
      kudos: 73,
      comments: 21,
    },
    {
      id: "p3",
      author: { name: "Dani Soler", club: "HYROX Valencia" },
      time: "hace 1 d",
      text: "Primer sub-90 conseguido en Valencia 💪 Gracias al grupo por los simulacros de los domingos.",
      images: [photo("fitness,competition", 21), photo("sport,gym", 22)],
      result: { metal: "plata", time: "1:28:40", race: "HYROX Valencia" },
      diet: null,
      kudos: 204,
      comments: 33,
    },
  ];

  // Partner matching stack (doubles).
  MX.PARTNERS = [
    {
      id: "pt1",
      name: "Laura Martín",
      age: 29,
      city: "Barcelona",
      distanceKm: 3,
      compat: 92,
      photo: photo("woman,fitness", 41),
      description: "Vengo del trail. Busco partner femenino para Doubles en Barcelona.",
      category: "Open F",
      best: "1h 24'",
      races: 4,
      nextRace: "HYROX Barcelona · Sep",
    },
    {
      id: "pt2",
      name: "Carlos Vidal",
      age: 31,
      city: "Madrid",
      distanceKm: 7,
      compat: 88,
      photo: photo("man,athlete", 42),
      description: "Corredor de fondo buscando compañero para apretar en las estaciones de fuerza.",
      category: "Pro M",
      best: "1h 05'",
      races: 7,
      nextRace: "HYROX Madrid · Oct",
    },
    {
      id: "pt3",
      name: "Núria Camps",
      age: 34,
      city: "Sabadell",
      distanceKm: 18,
      compat: 81,
      photo: photo("woman,athlete", 43),
      description: "Fuerte en sled y wall balls. Busco constancia y simulacros los domingos.",
      category: "Masters 40+",
      best: "1h 16'",
      races: 9,
      nextRace: "HYROX Valencia · Nov",
    },
  ];

  // City / gym groups (2-column grid).
  MX.GROUPS = [
    { id: "g1", name: "HYROX Tarragona", members: 124, image: photo("gym,workout", 51), you: false },
    { id: "g2", name: "Costa Brava Hybrid", members: 56, image: photo("fitness,training", 52), you: false },
    { id: "g3", name: "BCN Sub-80", members: 38, image: photo("gym,strength", 53), you: false },
    { id: "g4", name: "Madrid Pro Squad", members: 71, image: photo("weightlifting,man", 54), you: false },
  ];

  MX.COMMUNITY_TABS = [
    { key: "feed", label: "Feed" },
    { key: "partners", label: "Partners" },
    { key: "grupos", label: "Grupos" },
  ];
})(window.MX);


/* ===== Ranking / "Tu rendimiento" data ===== */
(function (MX) {
  MX.ATHLETE = {
    name: "Marc Roig",
    category: "Open M",
    city: "Barcelona",
    league: "Oro",
    overall: 76,
    // 0-99 per attribute (radar + bars)
    attrs: { run: 82, fue: 71, res: 88, tec: 64, pac: 79, pot: 73 },
    feats: ["Mejor pacing", "Sub 60"],
    featsTotal: 3,
    streak: 12,
    leagueProgress: 0.35,
    ovrToNext: 9,
    nextLeague: "Platino",
  };

  // Radar axis order (matches attrs keys).
  MX.RADAR_AXES = [
    { key: "run", label: "Running" },
    { key: "fue", label: "Fuerza" },
    { key: "res", label: "Resistencia" },
    { key: "tec", label: "Técnica" },
    { key: "pac", label: "Pacing" },
    { key: "pot", label: "Potencia" },
  ];

  // Ranking filter selectors.
  MX.RANK_FILTERS = {
    gender: {
      label: "Género",
      default: "all",
      options: [
        { key: "all", label: "Todos" },
        { key: "m", label: "Masculino" },
        { key: "f", label: "Femenino" },
      ],
    },
    category: {
      label: "Categoría",
      default: "all",
      options: [
        { key: "all", label: "Todos" },
        { key: "open", label: "Open" },
        { key: "pro", label: "Pro" },
      ],
    },
    scope: {
      label: "Ámbito",
      default: "es",
      options: [
        { key: "local", label: "Local" },
        { key: "es", label: "España" },
        { key: "global", label: "Global" },
      ],
    },
  };

  // Badge styles for ranking rows.
  MX.RANK_BADGES = {
    SUB60: { label: "SUB60", bg: "#E24B4A" },
    SUB70: { label: "SUB70", bg: "#DB2777" },
    SUB80: { label: "SUB80", bg: "#06B6D4" },
    SUB90: { label: "SUB90", bg: "#0EA5E9" },
    WC: { label: "WC", bg: "#185FA5" },
    MAJOR: { label: "MAJOR", bg: "#1D9E75" },
  };

  MX.RANKING = [
    { pos: 1, name: "Carla Vidal", city: "Madrid", time: "1h 02'", delta: 0, badges: ["SUB60", "WC"] },
    { pos: 2, name: "Pol Vega", city: "Barcelona", time: "1h 04'", delta: 2, badges: ["WC"] },
    { pos: 3, name: "Marc Soler", city: "Valencia", time: "1h 08'", delta: -1, badges: ["SUB80"] },
    { pos: 4, name: "Eva Ruiz", city: "Bilbao", time: "1h 10'", delta: 1, badges: ["WC"] },
    { pos: 5, name: "Andrés Lomas", city: "Sevilla", time: "1h 11'", delta: 0, badges: [] },
    { pos: 6, name: "Núria Camps", city: "Girona", time: "1h 13'", delta: 3, badges: ["SUB80"] },
  ];

  MX.RANKING_USER = {
    pos: 24,
    name: "Marc Roig",
    city: "Barcelona",
    time: "1h 08' 34\"",
    delta: 2,
    badges: ["SUB80", "MAJOR"],
    you: true,
  };

  MX.CHALLENGES = {
    daily: {
      title: "Reto diario",
      isNew: true,
      desc: "3 × 400 m a tu pace medio (sub 2'05\"/km)",
      done: 2,
      total: 3,
      label: "2 / 3 completado",
    },
    weekly: {
      title: "Reto semanal · 8 atletas",
      rank: "#3",
      desc: "Suma 40 km de rodaje a ritmo Z2 esta semana",
      current: 19.2,
      total: 40,
      label: "19,2 / 40 km",
    },
  };
})(window.MX);


/* ===== Planes data ===== */
(function (MX) {
  const photo = (q, i = 1) =>
    `https://loremflickr.com/600/400/${encodeURIComponent(q)}?lock=${i}`;

  MX.SESSION_TYPES = {
    running: { label: "Running", color: "#185FA5" },
    fuerza: { label: "Fuerza", color: "#1D9E75" },
    simulacro: { label: "Simulacro", color: "#BA7517" },
    descanso: { label: "Descanso", color: "#4B5563" },
  };

  MX.PLAN = {
    block: "Bajar de 80'",
    week: 5,
    totalWeeks: 12,
    daysToRace: 38,
    streak: 12,
    hrAvg: 148,
    volumeKm: 42,
    phases: [
      { name: "Base", from: 1, to: 4 },
      { name: "Construcción", from: 5, to: 8 },
      { name: "Específica", from: 9, to: 11 },
      { name: "Tapering", from: 12, to: 12 },
    ],
    days: [
      { d: "L", type: "running", title: "Rodaje Z2 8 km", done: true },
      { d: "M", type: "fuerza", title: "Fuerza tren inferior", done: true },
      { d: "X", type: "running", title: "Series 6×800 m", done: true },
      { d: "J", type: "descanso", title: "Descanso / movilidad", done: false },
      { d: "V", type: "fuerza", title: "Fuerza full body", done: false },
      { d: "S", type: "simulacro", title: "Simulacro 4 estaciones", done: false },
      { d: "D", type: "descanso", title: "Descanso activo", done: false },
    ],
  };

  MX.STATIONS = [
    { name: "Ski Erg", tip: "Tira con el core y la cadera, no solo brazos.", image: photo("rowing,gym", 61) },
    { name: "Sled Push", tip: "Brazos extendidos y pasos cortos y potentes.", image: photo("sled,gym", 62) },
    { name: "Sled Pull", tip: "Siéntate en la cadera y tira con todo el cuerpo.", image: photo("gym,strength", 63) },
    { name: "Burpee Broad Jumps", tip: "Salto largo y aterrizaje suave para ahorrar piernas.", image: photo("burpee,fitness", 64) },
    { name: "Row Erg", tip: "Ratio 1:2 — empuje de piernas rápido, recuperación lenta.", image: photo("rowing,machine", 65) },
    { name: "Farmer Carry", tip: "Hombros atrás y core firme, pasos rápidos.", image: photo("kettlebell,gym", 66) },
    { name: "Sandbag Lunges", tip: "Saco alto en la espalda y rodilla al suelo controlada.", image: photo("lunges,gym", 67) },
    { name: "Wall Balls", tip: "Usa las piernas para impulsar y respira en cada lanzamiento.", image: photo("wallball,crossfit", 68) },
  ];

  MX.PREMIUM = {
    price: "9,99€/mes",
    features: ["Series, cargas y tiempos exactos", "Plan adaptado por IA cada semana", "Freeze de racha semanal", "Simulacros guiados"],
  };
})(window.MX);

/* ===== Logros data (medallero + hazañas) ===== */
(function (MX) {
  // Medal categories (most → least exclusive). `m` = metal for Open races.
  MX.MEDAL_CATEGORIES = [
    {
      key: "wc",
      title: "World Championships",
      color: "#BA7517",
      shape: "star",
      medals: [
        { id: "wc-world", name: "World", unlocked: false },
        { id: "wc-emea", name: "EMEA", unlocked: true },
        { id: "wc-americas", name: "Americas", unlocked: false },
        { id: "wc-apac", name: "APAC", unlocked: false },
        { id: "wc-elite15", name: "Elite 15", unlocked: false },
      ],
    },
    {
      key: "majors",
      title: "HYROX Majors",
      color: "#BA7517",
      shape: "shield",
      medals: [
        { id: "mj-hamburg", name: "Hamburg", unlocked: true },
        { id: "mj-melbourne", name: "Melbourne", unlocked: false },
        { id: "mj-phoenix", name: "Phoenix", unlocked: false },
        { id: "mj-warsaw", name: "Warsaw", unlocked: false },
        { id: "mj-nice", name: "Nice", unlocked: false },
      ],
    },
    {
      key: "es",
      title: "Regionales España",
      color: "#1D9E75",
      shape: "circle",
      medals: [
        { id: "es-valencia", name: "Valencia", unlocked: true },
        { id: "es-madrid", name: "Madrid", unlocked: true },
        { id: "es-bilbao", name: "Bilbao", unlocked: true },
        { id: "es-malaga", name: "Málaga", unlocked: false },
        { id: "es-barcelona", name: "Barcelona", unlocked: true },
        { id: "es-tenerife", name: "Tenerife", unlocked: false },
      ],
    },
    {
      key: "eu",
      title: "Regionales Europa",
      color: "#185FA5",
      shape: "circle",
      medals: [
        { id: "eu-lisboa", name: "Lisboa", unlocked: true },
        { id: "eu-nice", name: "Nice", unlocked: false },
        { id: "eu-bordeaux", name: "Bordeaux", unlocked: false },
        { id: "eu-paris", name: "Paris", unlocked: false },
        { id: "eu-milan", name: "Milan", unlocked: false },
        { id: "eu-rimini", name: "Rimini", unlocked: false },
        { id: "eu-turin", name: "Turin", unlocked: false },
      ],
    },
    {
      key: "open",
      title: "Open Races",
      color: "#8B5CF6",
      shape: "circle",
      medals: [
        { id: "op-1", name: "Tarragona", unlocked: true, m: "oro" },
        { id: "op-2", name: "Zaragoza", unlocked: true, m: "plata" },
        { id: "op-3", name: "Sevilla", unlocked: true, m: "bronce" },
        { id: "op-4", name: "Vigo", unlocked: false, m: "bronce" },
        { id: "op-5", name: "Oporto", unlocked: false, m: "bronce" },
        { id: "op-6", name: "Lyon", unlocked: false, m: "bronce" },
      ],
    },
  ];

  MX.METAL_COLORS = { oro: "#BA7517", plata: "#9CA3AF", bronce: "#A65A2E" };

  MX.FEATS = [
    { id: "f1", name: "Primer HYROX", unlocked: true },
    { id: "f2", name: "Sub-90", unlocked: true },
    { id: "f3", name: "Sub-70", unlocked: false, progress: { current: "1h 08'", target: "1h 00'" } },
    { id: "f4", name: "Sub-60", unlocked: false, progress: { current: "1h 08'", target: "1h 00'" } },
    { id: "f5", name: "Clasificación Mundial", unlocked: false },
    { id: "f6", name: "Finisher Mundial", unlocked: false },
    { id: "f7", name: "Podio Mundial AG", unlocked: false },
    { id: "f8", name: "Elite 15", unlocked: false },
    { id: "f9", name: "Ganador Major", unlocked: false },
    { id: "f10", name: "Podio Mundial Elite", unlocked: false },
    { id: "f11", name: "Campeón Mundial Elite", unlocked: false },
  ];

  MX.SHARE_TAGLINE = "Un mismo camino · Distintos destinos · Un solo objetivo";

  // Aggregate counters
  MX.medalStats = function () {
    const all = MX.MEDAL_CATEGORIES.flatMap((c) => c.medals);
    const obtained = all.filter((m) => m.unlocked).length;
    return { obtained, total: all.length };
  };
})(window.MX);
