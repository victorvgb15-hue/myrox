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
