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
      name: "Carlos M.",
      city: "Madrid",
      age: 31,
      photo: photo("athlete,man", 31),
      compat: 92,
      category: "Pro",
      time: "1:05:20",
      races: 7,
      reasons: ["Mismo ritmo de carrera", "Disponible fines de semana", "Objetivo similar"],
      feats: ["Sub-70", "Finisher Mundial"],
      goal: "Bajar de 1h05 en dobles",
    },
    {
      id: "pt2",
      name: "Laura V.",
      city: "Madrid",
      age: 28,
      photo: photo("athlete,woman", 32),
      compat: 86,
      category: "Open",
      time: "1:18:10",
      races: 4,
      reasons: ["Entrena en tu zona", "Mismo box", "Constancia alta"],
      feats: ["Primer HYROX", "Sub-90"],
      goal: "Primer podio por edad",
    },
    {
      id: "pt3",
      name: "Iván P.",
      city: "Getafe",
      age: 35,
      photo: photo("runner,man", 33),
      compat: 79,
      category: "Masters 40+",
      time: "1:11:45",
      races: 9,
      reasons: ["Mucha experiencia", "Fuerte en estaciones", "Flexible de horarios"],
      feats: ["Sub-70", "Clasificación Mundial"],
      goal: "Clasificar a Majors",
    },
  ];

  // City / gym groups.
  MX.GROUPS = [
    {
      id: "g1",
      name: "HYROX Madrid Crew",
      type: "Ciudad",
      city: "Madrid",
      members: 1240,
      you: true,
      challenge: "Reto: 500 km acumulados",
      progress: 0.68,
    },
    {
      id: "g2",
      name: "CrossBox Valencia",
      type: "Gimnasio",
      city: "Valencia",
      members: 312,
      you: false,
      challenge: "Reto: 1.000 wall balls",
      progress: 0.41,
    },
    {
      id: "g3",
      name: "Bilbao Hyroxers",
      type: "Ciudad",
      city: "Bilbao",
      members: 487,
      you: false,
      challenge: "Reto vs. Madrid Crew",
      progress: 0.55,
    },
  ];

  MX.COMMUNITY_TABS = [
    { key: "feed", label: "Feed" },
    { key: "partners", label: "Partners" },
    { key: "grupos", label: "Grupos" },
  ];
})(window.MX);
