/* global window */
// LOGROS tab: collectible medal case (accordion), hazañas badges, and an
// Instagram-style shareable card.
window.MX = window.MX || {};

(function (MX) {
  const React = window.React;
  const { useState } = React;

  function iconFor(catKey) {
    if (catKey === "wc") return MX.ui.icons.star;
    if (catKey === "majors") return MX.ui.icons.trophy;
    if (catKey === "open") return MX.ui.icons.medal;
    return MX.ui.icons.pin; // regionals
  }

  // ---- Global counter ----
  function CounterCard() {
    const { obtained, total } = MX.medalStats();
    const all = MX.MEDAL_CATEGORIES.flatMap((c) => c.medals);
    const oro = all.filter((m) => m.unlocked && (!m.m || m.m === "oro")).length;
    const plata = all.filter((m) => m.unlocked && m.m === "plata").length;
    const bronce = all.filter((m) => m.unlocked && m.m === "bronce").length;
    const Metal = ({ color, n, label }) => (
      <div className="flex items-center gap-1.5">
        <span className="w-3 h-3 rounded-full" style={{ background: color }} />
        <span className="font-condensed font-bold">{n}</span>
        <span className="text-[10px] text-gray-500 uppercase">{label}</span>
      </div>
    );
    return (
      <div className="m-4 rounded-2xl bg-card border border-card-border p-5">
        <div className="flex items-end justify-between">
          <div>
            <div className="font-condensed font-extrabold text-4xl leading-none">
              {obtained}
              <span className="text-gray-500 text-2xl"> / {total}</span>
            </div>
            <div className="text-xs text-gray-400 tracking-widest uppercase mt-1">
              Medallas obtenidas
            </div>
          </div>
        </div>
        <div className="flex gap-4 mt-4">
          <Metal color="#BA7517" n={oro} label="Oro" />
          <Metal color="#9CA3AF" n={plata} label="Plata" />
          <Metal color="#A65A2E" n={bronce} label="Bronce" />
        </div>
      </div>
    );
  }

  // ---- Medal pin ----
  function MedalPin({ medal, category }) {
    const unlocked = medal.unlocked;
    const color = medal.m ? MX.METAL_COLORS[medal.m] : category.color;
    const Icon = iconFor(category.key);
    return (
      <div className="flex flex-col items-center gap-1.5 w-full fade-up">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={
            unlocked
              ? {
                  background: `radial-gradient(circle at 35% 28%, ${color}, ${color}99 60%, ${color}55)`,
                  boxShadow: `0 0 14px ${color}55, inset 0 0 0 2px rgba(255,255,255,0.25)`,
                  color: "#fff",
                }
              : { background: "#161616", border: "1px dashed #333", color: "#4B5563" }
          }
        >
          {unlocked ? <Icon size={26} /> : <MX.ui.icons.lock size={20} />}
        </div>
        <span className="text-[10px] text-center text-gray-300 font-condensed font-semibold tracking-wide leading-tight w-full truncate">
          {medal.name}
        </span>
      </div>
    );
  }

  // ---- Accordion category ----
  function Category({ cat, open, onToggle }) {
    const got = cat.medals.filter((m) => m.unlocked).length;
    return (
      <div className="rounded-2xl bg-card border border-card-border overflow-hidden">
        <MX.ui.Ripple
          as="div"
          onClick={onToggle}
          className="w-full flex items-center gap-2 p-4 cursor-pointer block"
        >
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: cat.color }} />
          <span className="font-condensed font-bold tracking-wide uppercase">{cat.title}</span>
          <span className="text-xs text-gray-500 ml-1 font-condensed font-bold">
            {got}/{cat.medals.length}
          </span>
          <span className="ml-auto" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 200ms" }}>
            <MX.ui.icons.chevronDown size={18} className="text-gray-400" />
          </span>
        </MX.ui.Ripple>
        {open && (
          <div className="px-4 pb-4 grid grid-cols-4 gap-3">
            {cat.medals.map((m) => (
              <MedalPin key={m.id} medal={m} category={cat} />
            ))}
          </div>
        )}
      </div>
    );
  }

  // ---- Hazañas ----
  function FeatBadge({ feat }) {
    const u = feat.unlocked;
    return (
      <div
        className="rounded-xl p-3 text-center fade-up"
        style={
          u
            ? { border: "1px solid rgba(186,117,23,0.5)", background: "rgba(186,117,23,0.08)" }
            : { border: "1px solid #2A2A2A", background: "#161616" }
        }
      >
        <div
          className="mx-auto w-11 h-11 flex items-center justify-center rounded-lg"
          style={
            u
              ? { background: "linear-gradient(135deg,#BA7517,#E0A030)", color: "#fff" }
              : { background: "#0D0D0D", color: "#4B5563" }
          }
        >
          {u ? <MX.ui.icons.star size={22} /> : <MX.ui.icons.lock size={18} />}
        </div>
        <div className={"text-[11px] font-condensed font-bold uppercase mt-2 leading-tight " + (u ? "" : "text-gray-400")}>
          {feat.name}
        </div>
        {!u && feat.progress && (
          <div className="text-[10px] text-gray-500 font-sans mt-0.5">
            {feat.progress.current} / {feat.progress.target}
          </div>
        )}
      </div>
    );
  }

  // ---- Shareable card ----
  function ShareSection() {
    const [fmt, setFmt] = useState("post");
    const a = MX.ATHLETE;
    const recent = MX.MEDAL_CATEGORIES.flatMap((c) =>
      c.medals.filter((m) => m.unlocked).map((m) => ({ m, cat: c }))
    ).slice(0, 5);

    const share = async () => {
      const text = `Mi progreso en MyRox · ${a.name} · Overall ${a.overall}\n${MX.SHARE_TAGLINE}`;
      if (navigator.share) {
        try {
          await navigator.share({ title: "MyRox", text });
        } catch (e) {
          /* cancelled */
        }
      } else {
        alert(text);
      }
    };

    return (
      <div className="px-4 pt-2">
        <div className="flex gap-2 mb-3">
          {[
            { key: "post", label: "Post 1:1" },
            { key: "story", label: "Stories 9:16" },
          ].map((o) => {
            const on = fmt === o.key;
            return (
              <MX.ui.Ripple
                key={o.key}
                onClick={() => setFmt(o.key)}
                className={
                  "flex-1 py-2 rounded-xl font-condensed font-bold text-sm tracking-wide uppercase " +
                  (on ? "bg-accent text-white" : "bg-card text-gray-400 border border-card-border")
                }
              >
                {o.label}
              </MX.ui.Ripple>
            );
          })}
        </div>

        <div
          className="mx-auto w-full rounded-2xl overflow-hidden border border-card-border p-5 flex flex-col"
          style={{
            aspectRatio: fmt === "post" ? "1 / 1" : "9 / 16",
            background: "linear-gradient(160deg, #1b1140 0%, #0d0d0d 70%)",
          }}
        >
          <div className="flex items-center gap-2">
            <MX.ui.Logo size={24} />
            <span className="font-condensed font-bold tracking-[0.3em] text-sm uppercase">MyRox</span>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <MX.ui.Avatar name={a.name} color="#185FA5" size={56} />
            <div>
              <div className="font-condensed font-extrabold text-2xl tracking-wide uppercase leading-none">
                {a.name}
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-widest">
                {a.category} · {a.city}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-5">
            {[
              { v: MX.RANKING_USER.time, l: "Mejor" },
              { v: "12", l: "Carreras" },
              { v: a.overall, l: "Overall" },
            ].map((x) => (
              <div key={x.l} className="rounded-xl bg-black/30 p-2.5 text-center">
                <div className="font-condensed font-extrabold text-lg leading-none">{x.v}</div>
                <div className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{x.l}</div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-5">
            {recent.map(({ m, cat }) => (
              <div
                key={m.id}
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{
                  background: `radial-gradient(circle at 35% 28%, ${
                    m.m ? MX.METAL_COLORS[m.m] : cat.color
                  }, ${(m.m ? MX.METAL_COLORS[m.m] : cat.color) + "66"})`,
                }}
              >
                {React.createElement(iconFor(cat.key), { size: 16 })}
              </div>
            ))}
          </div>

          <div className="mt-auto pt-5 text-center">
            <p className="font-condensed font-semibold tracking-wide text-xs text-gray-300 uppercase">
              {MX.SHARE_TAGLINE}
            </p>
          </div>
        </div>

        <div className="flex gap-3 mt-3">
          <MX.ui.Ripple
            onClick={() => alert("Exportar PNG: disponible al pasar a la app nativa.")}
            className="flex-1 py-3 rounded-xl bg-card border border-card-border font-condensed font-bold tracking-wide uppercase flex items-center justify-center gap-2"
          >
            <MX.ui.icons.download size={18} /> PNG
          </MX.ui.Ripple>
          <MX.ui.Ripple
            onClick={share}
            className="flex-1 py-3 rounded-xl bg-accent font-condensed font-bold tracking-wide uppercase flex items-center justify-center gap-2"
          >
            <MX.ui.icons.share size={18} /> Compartir
          </MX.ui.Ripple>
        </div>
      </div>
    );
  }

  MX.Logros = function Logros() {
    const [openKey, setOpenKey] = useState("wc");
    return (
      <div className="pb-6">
        <CounterCard />

        <div className="px-4 flex flex-col gap-3">
          {MX.MEDAL_CATEGORIES.map((cat) => (
            <Category
              key={cat.key}
              cat={cat}
              open={openKey === cat.key}
              onToggle={() => setOpenKey((k) => (k === cat.key ? null : cat.key))}
            />
          ))}
        </div>

        <h2 className="px-4 pt-6 font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm uppercase">
          Hazañas
        </h2>
        <div className="px-4 pt-3 grid grid-cols-3 gap-3">
          {MX.FEATS.map((f) => (
            <FeatBadge key={f.id} feat={f} />
          ))}
        </div>

        <h2 className="px-4 pt-6 pb-1 font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm uppercase">
          Comparte tu progreso
        </h2>
        <ShareSection />
      </div>
    );
  };
})(window.MX);
