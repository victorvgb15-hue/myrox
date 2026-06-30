/* global window */
// EVENTOS tab: world map of HYROX competitions + filters + upcoming race list.
window.MX = window.MX || {};

(function (MX) {
  const React = window.React;
  const { useState, useEffect, useRef, useMemo } = React;
  const L = window.L;

  const TILE_URL = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
  const TILE_ATTR =
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';

  function pinIcon(type) {
    const t = MX.EVENT_TYPES[type];
    return L.divIcon({
      className: "",
      html: `<div class="evt-pin ${t.pinClass}"><span>${t.letter}</span></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });
  }

  // ---- Legend row under the map ----
  function Legend() {
    return (
      <div className="flex items-center justify-between px-4 py-3 text-[11px] font-sans">
        {Object.values(MX.EVENT_TYPES).map((t) => (
          <div key={t.key} className="flex items-center gap-1.5">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ background: t.color }}
            />
            <span className="text-gray-300">{t.label}</span>
          </div>
        ))}
      </div>
    );
  }

  // ---- Horizontal region filters ----
  function Filters({ active, onChange }) {
    return (
      <div className="flex gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
        {MX.REGIONS.map((r) => {
          const on = active === r.key;
          return (
            <MX.ui.Ripple
              key={r.key}
              onClick={() => onChange(r.key)}
              className={
                "shrink-0 px-4 py-1.5 rounded-full font-condensed font-semibold text-sm tracking-wide border " +
                (on
                  ? "bg-primary border-primary text-white"
                  : "bg-card border-card-border text-gray-300")
              }
            >
              {r.label}
            </MX.ui.Ripple>
          );
        })}
      </div>
    );
  }

  // ---- eDreams-style race card ----
  function EventCard({ event, agenda }) {
    const d = MX.formatDate(event.date);
    const days = MX.daysUntil(event.date);
    const t = MX.EVENT_TYPES[event.type];
    const saved = agenda.has(event.id);
    const [imgOk, setImgOk] = useState(true);

    return (
      <div className="relative h-[120px] rounded-2xl overflow-hidden border border-card-border fade-up">
        {imgOk ? (
          <img
            src={event.image}
            alt={event.city}
            loading="lazy"
            onError={() => setImgOk(false)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${t.color}55, #0D0D0D)`,
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <MX.ui.TypeBadge type={event.type} />
        </div>

        {/* Date block */}
        <div className="absolute top-2.5 right-3 text-right leading-none">
          <div className="font-condensed font-extrabold text-3xl">{d.day}</div>
          <div className="font-condensed font-semibold text-xs tracking-widest text-gray-300">
            {d.month}
          </div>
        </div>

        {/* Info */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-condensed font-bold text-lg leading-tight tracking-wide uppercase">
            {event.name}
          </h3>
          <p className="text-xs text-gray-300 font-sans">
            {event.city} · {event.country}
          </p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[11px] text-gray-400 font-sans">
              {days > 0 ? `Faltan ${days} días` : days === 0 ? "¡Hoy!" : "Finalizada"}
            </span>
            <MX.ui.Ripple
              onClick={() => agenda.toggle(event.id)}
              className={
                "px-3 py-1.5 rounded-full font-condensed font-bold text-xs tracking-wide uppercase flex items-center gap-1 " +
                (saved
                  ? "bg-success text-white"
                  : "bg-white/90 text-black")
              }
            >
              {saved ? (
                <>
                  <MX.ui.icons.check size={14} /> Agendado
                </>
              ) : (
                <>
                  <MX.ui.icons.plus size={14} /> Agenda
                </>
              )}
            </MX.ui.Ripple>
          </div>
        </div>
      </div>
    );
  }

  // ---- Bottom sheet with event detail ----
  function EventSheet({ event, agenda, onClose }) {
    if (!event) return null;
    const d = MX.formatDate(event.date);
    const days = MX.daysUntil(event.date);
    const saved = agenda.has(event.id);
    return (
      <div className="fixed inset-0 z-[1200] flex items-end" onClick={onClose}>
        <div className="absolute inset-0 bg-black/60" />
        <div
          className="relative w-full max-w-[430px] mx-auto bg-card border-t border-card-border rounded-t-3xl p-5 pb-8 fade-up"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-10 h-1 rounded-full bg-card-border mx-auto mb-4" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <MX.ui.TypeBadge type={event.type} />
              <h2 className="mt-2 font-condensed font-extrabold text-2xl tracking-wide uppercase leading-tight">
                {event.name}
              </h2>
              <p className="text-sm text-gray-400 font-sans">
                {event.venue} · {event.city}, {event.country}
              </p>
            </div>
            <MX.ui.Ripple
              onClick={onClose}
              className="shrink-0 w-9 h-9 rounded-full bg-bg border border-card-border flex items-center justify-center text-gray-300"
            >
              <MX.ui.icons.close size={18} />
            </MX.ui.Ripple>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-bg rounded-xl p-3 border border-card-border">
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <MX.ui.icons.calendar size={14} /> Fecha
              </div>
              <div className="font-condensed font-bold text-xl mt-1">
                {d.day} {d.month}
              </div>
            </div>
            <div className="bg-bg rounded-xl p-3 border border-card-border">
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <MX.ui.icons.flame size={14} /> Cuenta atrás
              </div>
              <div className="font-condensed font-bold text-xl mt-1">
                {days > 0 ? `${days} días` : days === 0 ? "¡Hoy!" : "—"}
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <MX.ui.Ripple
              onClick={() => agenda.toggle(event.id)}
              className={
                "flex-1 py-3 rounded-xl font-condensed font-bold tracking-wide uppercase flex items-center justify-center gap-2 " +
                (saved ? "bg-success text-white" : "bg-card border border-card-border text-white")
              }
            >
              {saved ? <MX.ui.icons.check size={18} /> : <MX.ui.icons.plus size={18} />}
              {saved ? "Agendado" : "Añadir a agenda"}
            </MX.ui.Ripple>
            <MX.ui.Ripple
              as="a"
              href={event.url}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-3 rounded-xl bg-primary text-white font-condensed font-bold tracking-wide uppercase flex items-center justify-center gap-2"
            >
              Inscripción <MX.ui.icons.external size={16} />
            </MX.ui.Ripple>
          </div>
        </div>
      </div>
    );
  }

  // ---- Main Eventos tab ----
  MX.Eventos = function Eventos() {
    const [region, setRegion] = useState("all");
    const [selected, setSelected] = useState(null);
    const agenda = MX.useAgenda();

    const mapEl = useRef(null);
    const mapRef = useRef(null);
    const markersRef = useRef(null);

    const events = useMemo(
      () =>
        MX.EVENTS.filter((e) => region === "all" || e.region === region).sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        ),
      [region]
    );

    // init map once
    useEffect(() => {
      if (mapRef.current || !mapEl.current) return;
      const map = L.map(mapEl.current, {
        center: [46, 6],
        zoom: 4,
        zoomControl: true,
        attributionControl: true,
        scrollWheelZoom: false,
      });
      L.tileLayer(TILE_URL, { attribution: TILE_ATTR, subdomains: "abcd", maxZoom: 19 }).addTo(map);
      markersRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
      setTimeout(() => map.invalidateSize(), 200);
    }, []);

    // refresh markers when filter changes
    useEffect(() => {
      const layer = markersRef.current;
      if (!layer) return;
      layer.clearLayers();
      events.forEach((ev) => {
        const m = L.marker([ev.lat, ev.lng], { icon: pinIcon(ev.type) });
        m.on("click", () => setSelected(ev));
        layer.addLayer(m);
      });
      if (mapRef.current && events.length) {
        const bounds = L.latLngBounds(events.map((e) => [e.lat, e.lng]));
        mapRef.current.fitBounds(bounds.pad(0.25), { animate: true, maxZoom: 6 });
      }
    }, [events]);

    return (
      <div className="pb-2">
        {/* Map */}
        <div
          ref={mapEl}
          style={{ height: "clamp(240px, 50vh, 320px)" }}
          className="w-full z-0"
        />

        <Legend />
        <Filters active={region} onChange={setRegion} />

        {/* List */}
        <div className="px-4 pt-1">
          <h2 className="font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm mb-3 uppercase">
            Próximas carreras
          </h2>
          <div className="flex flex-col gap-3">
            {events.map((ev) => (
              <EventCard key={ev.id} event={ev} agenda={agenda} />
            ))}
            {events.length === 0 && (
              <p className="text-center text-gray-500 py-8 font-sans">
                No hay carreras en esta región.
              </p>
            )}
          </div>
        </div>

        <EventSheet event={selected} agenda={agenda} onClose={() => setSelected(null)} />
      </div>
    );
  };
})(window.MX);
