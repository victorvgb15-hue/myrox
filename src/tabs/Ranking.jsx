/* global window */
// RANKING tab ("Tu rendimiento"): athlete profile (radar + attrs), league,
// filterable leaderboard and active challenges.
window.MX = window.MX || {};

(function (MX) {
  const React = window.React;
  const { useState } = React;

  // ---- Radar chart (6 attributes, 0-99) ----
  function polar(cx, cy, r, i) {
    const theta = (Math.PI / 3) * i; // 60° steps, 0 = top
    return [cx + r * Math.sin(theta), cy - r * Math.cos(theta)];
  }

  function Radar({ attrs }) {
    const cx = 160,
      cy = 118,
      R = 84;
    const axes = MX.RADAR_AXES;
    const grid = [0.33, 0.66, 1].map((f) =>
      axes.map((_, i) => polar(cx, cy, R * f, i).join(",")).join(" ")
    );
    const dataPts = axes.map((a, i) => polar(cx, cy, R * (attrs[a.key] / 99), i));
    const dataStr = dataPts.map((p) => p.join(",")).join(" ");

    return (
      <svg viewBox="0 0 320 250" className="w-full">
        <defs>
          <linearGradient id="radarFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#185FA5" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        {grid.map((p, i) => (
          <polygon key={"g" + i} points={p} fill="none" stroke="#2A2A2A" strokeWidth="1" />
        ))}
        {axes.map((_, i) => {
          const [x, y] = polar(cx, cy, R, i);
          return <line key={"a" + i} x1={cx} y1={cy} x2={x} y2={y} stroke="#2A2A2A" strokeWidth="1" />;
        })}
        <polygon points={dataStr} fill="url(#radarFill)" stroke="#7C5CFC" strokeWidth="2" />
        {dataPts.map((p, i) => (
          <circle key={"d" + i} cx={p[0]} cy={p[1]} r="3.5" fill="#A78BFA" />
        ))}
        {axes.map((a, i) => {
          const [lx, ly] = polar(cx, cy, R + 20, i);
          const anchor = Math.abs(lx - cx) < 6 ? "middle" : lx < cx ? "end" : "start";
          return (
            <text
              key={a.key}
              x={lx}
              y={ly + 4}
              textAnchor={anchor}
              fill="#9CA3AF"
              fontSize="12"
              fontFamily="Barlow Condensed, sans-serif"
            >
              {a.label}
            </text>
          );
        })}
      </svg>
    );
  }

  function AttrRow({ label, val }) {
    return (
      <div className="flex items-center gap-2">
        <span className="w-8 text-xs text-gray-400 font-condensed font-semibold tracking-wide">
          {label}
        </span>
        <div className="flex-1 h-1.5 rounded-full bg-bg overflow-hidden">
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${(val / 99) * 100}%` }}
          />
        </div>
        <span className="w-7 text-right font-condensed font-bold text-sm">{val}</span>
      </div>
    );
  }

  function ProfileCard({ a }) {
    return (
      <div
        className="m-4 rounded-3xl border border-card-border p-5"
        style={{ background: "linear-gradient(to bottom, #13233f, #0D0D0D)" }}
      >
        <div className="flex items-start gap-4">
          <MX.ui.Avatar name={a.name} color="#185FA5" size={64} />
          <div className="flex-1 min-w-0 pt-1">
            <h2 className="font-condensed font-extrabold text-2xl tracking-wide leading-none">
              {a.name}
            </h2>
            <div className="text-xs text-gray-400 font-condensed tracking-widest uppercase mt-1">
              {a.category} · {a.city}
            </div>
            <span className="inline-block mt-2 px-2.5 py-1 rounded-md bg-gold text-white font-condensed font-bold text-xs tracking-wide uppercase">
              Liga {a.league}
            </span>
          </div>
          <div className="text-right">
            <div className="font-condensed font-extrabold text-5xl leading-none">{a.overall}</div>
            <div className="font-condensed font-semibold text-[11px] tracking-[0.2em] text-gray-400">
              OVERALL
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-3">
          {a.feats.map((f) => (
            <span
              key={f}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-card border border-card-border text-xs font-condensed font-semibold"
            >
              <MX.ui.icons.star size={12} className="text-gold" /> {f}
            </span>
          ))}
        </div>

        <Radar attrs={a.attrs} />

        <div className="grid grid-cols-2 gap-x-5 gap-y-3 mt-2">
          <AttrRow label="RUN" val={a.attrs.run} />
          <AttrRow label="FUE" val={a.attrs.fue} />
          <AttrRow label="RES" val={a.attrs.res} />
          <AttrRow label="TEC" val={a.attrs.tec} />
          <AttrRow label="PAC" val={a.attrs.pac} />
          <AttrRow label="POT" val={a.attrs.pot} />
        </div>
      </div>
    );
  }

  // ---- Streak + League cards ----
  function StreakLeague({ a }) {
    const goldTint = { background: "rgba(186,117,23,0.15)" };
    return (
      <div className="px-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-card border border-card-border p-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={goldTint}>
              <MX.ui.icons.flame size={22} />
            </div>
            <div>
              <div className="text-[11px] text-gray-400 font-condensed font-semibold tracking-widest uppercase">
                Streak
              </div>
              <div className="font-condensed font-bold text-xl leading-none">
                {a.streak} <span className="text-sm text-gray-400">días</span>
              </div>
            </div>
          </div>
          <MX.ui.Ripple
            className="mt-3 w-full py-2 rounded-xl font-condensed font-bold text-sm tracking-wide uppercase text-gold"
            style={{ border: "1px solid rgba(186,117,23,0.6)" }}
          >
            + Hoy
          </MX.ui.Ripple>
        </div>

        <div className="rounded-2xl bg-card border border-card-border p-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={goldTint}>
              <MX.ui.icons.trophy size={22} className="text-gold" />
            </div>
            <div>
              <div className="text-[11px] text-gray-400 font-condensed font-semibold tracking-widest uppercase">
                Liga
              </div>
              <div className="font-condensed font-bold text-xl leading-none">{a.league}</div>
            </div>
          </div>
          <div className="h-2 rounded-full bg-bg overflow-hidden mt-4">
            <div
              className="h-full rounded-full bg-gold"
              style={{ width: `${a.leagueProgress * 100}%` }}
            />
          </div>
          <div className="text-xs text-gray-400 font-sans mt-1">
            {a.ovrToNext} OVR para {a.nextLeague}
          </div>
        </div>
      </div>
    );
  }

  // ---- Filter segmented control (blue active) ----
  function Segmented({ label, options, value, onChange }) {
    return (
      <div className="px-4 pt-3">
        <div className="text-[11px] text-gray-500 font-condensed font-semibold tracking-[0.2em] uppercase mb-1.5">
          {label}
        </div>
        <div className="flex gap-2">
          {options.map((o) => {
            const on = value === o.key;
            return (
              <MX.ui.Ripple
                key={o.key}
                onClick={() => onChange(o.key)}
                className={
                  "flex-1 py-2.5 rounded-xl font-condensed font-bold text-sm tracking-wide uppercase " +
                  (on ? "bg-primary text-white" : "bg-card text-gray-400 border border-card-border")
                }
              >
                {o.label}
              </MX.ui.Ripple>
            );
          })}
        </div>
      </div>
    );
  }

  function Badge({ code }) {
    const b = MX.RANK_BADGES[code];
    if (!b) return null;
    return (
      <span
        style={{ background: b.bg }}
        className="px-1.5 py-0.5 rounded text-[10px] font-condensed font-bold tracking-wide text-white"
      >
        {b.label}
      </span>
    );
  }

  function Delta({ delta }) {
    if (!delta) return <span className="text-gray-500 font-condensed font-bold text-sm">—</span>;
    const up = delta > 0;
    return (
      <span className={"font-condensed font-bold text-sm " + (up ? "text-success" : "text-danger")}>
        {up ? "↑" : "↓"}
        {Math.abs(delta)}
      </span>
    );
  }

  function RankRow({ row }) {
    const you = row.you;
    return (
      <div
        className="flex items-center gap-3 px-3 py-3 rounded-xl"
        style={
          you
            ? { background: "rgba(186,117,23,0.12)", border: "1px solid rgba(186,117,23,0.5)" }
            : undefined
        }
      >
        <div
          className={
            "w-6 text-center font-condensed font-bold " + (you ? "text-gold" : "text-gray-400")
          }
        >
          {row.pos}
        </div>
        <MX.ui.Avatar name={row.name} size={44} />
        <div className="min-w-0">
          <div className="font-sans font-bold leading-tight flex items-center gap-1.5">
            {row.name}
            {you && (
              <span className="text-gold text-xs font-condensed font-bold uppercase">· Tú</span>
            )}
          </div>
          <div className="text-xs text-gray-400 font-sans">{row.city}</div>
          {row.badges.length > 0 && (
            <div className="flex gap-1 mt-1">
              {row.badges.map((b) => (
                <Badge key={b} code={b} />
              ))}
            </div>
          )}
        </div>
        <div className="ml-auto text-right">
          <div className="font-condensed font-bold text-lg">{row.time}</div>
          <Delta delta={row.delta} />
        </div>
      </div>
    );
  }

  // ---- Challenges ----
  function ChallengeCard({ icon: Icon, title, badge, badgeColor, desc, value, label, color, rank }) {
    return (
      <div className="rounded-2xl bg-card border border-card-border p-4 fade-up">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: color + "26", color }}
          >
            <Icon size={22} />
          </div>
          <div className="flex items-center gap-2 flex-1">
            <span className="font-condensed font-bold tracking-wide uppercase" style={{ color }}>
              {title}
            </span>
            {badge && (
              <span
                className="px-1.5 py-0.5 rounded text-[10px] font-condensed font-bold uppercase text-white"
                style={{ background: badgeColor }}
              >
                {badge}
              </span>
            )}
          </div>
          {rank && (
            <span
              className="px-2 py-0.5 rounded-md text-xs font-condensed font-bold text-white"
              style={{ background: color }}
            >
              {rank}
            </span>
          )}
        </div>
        <p className="mt-3 text-gray-100 font-sans">{desc}</p>
        <div className="h-2 rounded-full bg-bg overflow-hidden mt-3">
          <div className="h-full rounded-full" style={{ width: `${value * 100}%`, background: color }} />
        </div>
        <div className="text-xs text-gray-400 font-sans mt-1">{label}</div>
      </div>
    );
  }

  MX.Ranking = function Ranking() {
    const a = MX.ATHLETE;
    const f = MX.RANK_FILTERS;
    const [gender, setGender] = useState(f.gender.default);
    const [category, setCategory] = useState(f.category.default);
    const [scope, setScope] = useState(f.scope.default);
    const ch = MX.CHALLENGES;

    return (
      <div className="pb-4">
        <ProfileCard a={a} />
        <StreakLeague a={a} />

        {/* Destacados */}
        <div className="flex items-center justify-between px-4 pt-5">
          <h2 className="font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm uppercase">
            Destacados <span className="text-gray-600">{a.feats.length}/{a.featsTotal}</span>
          </h2>
          <MX.ui.Ripple className="flex items-center gap-1 text-accent font-condensed font-bold text-sm">
            <MX.ui.icons.edit size={15} /> Editar
          </MX.ui.Ripple>
        </div>

        {/* Ranking */}
        <h2 className="px-4 pt-4 font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm uppercase">
          Ranking
        </h2>
        <Segmented label={f.gender.label} options={f.gender.options} value={gender} onChange={setGender} />
        <Segmented
          label={f.category.label}
          options={f.category.options}
          value={category}
          onChange={setCategory}
        />
        <Segmented label={f.scope.label} options={f.scope.options} value={scope} onChange={setScope} />

        <div className="px-4 pt-3 flex flex-col gap-1">
          {MX.RANKING.map((r) => (
            <RankRow key={r.pos} row={r} />
          ))}
          <div className="h-2" />
          <RankRow row={MX.RANKING_USER} />
        </div>

        {/* Retos activos */}
        <h2 className="px-4 pt-5 font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm uppercase">
          Retos activos
        </h2>
        <div className="px-4 pt-3 flex flex-col gap-3">
          <ChallengeCard
            icon={MX.ui.icons.flame}
            title={ch.daily.title}
            badge={ch.daily.isNew ? "Nuevo" : null}
            badgeColor="#E24B4A"
            desc={ch.daily.desc}
            value={ch.daily.done / ch.daily.total}
            label={ch.daily.label}
            color="#BA7517"
          />
          <ChallengeCard
            icon={MX.ui.icons.users}
            title={ch.weekly.title}
            rank={ch.weekly.rank}
            desc={ch.weekly.desc}
            value={ch.weekly.current / ch.weekly.total}
            label={ch.weekly.label}
            color="#7C5CFC"
          />
        </div>
      </div>
    );
  };
})(window.MX);
