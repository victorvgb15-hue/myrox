/* global window */
// PLANES tab: physical-profile onboarding (first time) + active AI plan,
// phase progress, weekly grid, premium upsell and 8 station guides.
window.MX = window.MX || {};

(function (MX) {
  const React = window.React;
  const { useState } = React;

  // ---- Onboarding (only when no profile) ----
  function Field({ label, children }) {
    return (
      <label className="block">
        <span className="text-[11px] text-gray-400 font-condensed font-semibold tracking-widest uppercase">
          {label}
        </span>
        <div className="mt-1">{children}</div>
      </label>
    );
  }

  const inputCls =
    "w-full px-3 py-2.5 rounded-xl bg-bg border border-card-border text-white font-sans outline-none focus:border-accent";

  function Onboarding({ onDone }) {
    const [form, setForm] = useState({
      age: "",
      weight: "",
      height: "",
      days: "3",
      experience: "primero",
      goal: "primer",
      nextRace: "",
    });
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    return (
      <div className="p-4">
        <div className="rounded-2xl bg-card border border-card-border p-5 fade-up">
          <h2 className="font-condensed font-extrabold text-2xl tracking-wide uppercase">
            Tu perfil físico
          </h2>
          <p className="text-gray-400 font-sans text-sm mt-1">
            Lo usamos para generar tu plan con IA. Solo te lo pedimos una vez.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <Field label="Edad">
              <input className={inputCls} type="number" value={form.age} onChange={set("age")} placeholder="32" />
            </Field>
            <Field label="Peso (kg)">
              <input className={inputCls} type="number" value={form.weight} onChange={set("weight")} placeholder="74" />
            </Field>
            <Field label="Altura (cm)">
              <input className={inputCls} type="number" value={form.height} onChange={set("height")} placeholder="178" />
            </Field>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <Field label="Días/semana">
              <select className={inputCls} value={form.days} onChange={set("days")}>
                {["2", "3", "4", "5", "6"].map((d) => (
                  <option key={d} value={d}>{d} días</option>
                ))}
              </select>
            </Field>
            <Field label="Experiencia HYROX">
              <select className={inputCls} value={form.experience} onChange={set("experience")}>
                <option value="primero">Es mi primero</option>
                <option value="1-3">1-3 carreras</option>
                <option value="4+">4+ carreras</option>
              </select>
            </Field>
          </div>

          <div className="mt-3">
            <Field label="Objetivo">
              <select className={inputCls} value={form.goal} onChange={set("goal")}>
                <option value="primer">Terminar mi primer HYROX</option>
                <option value="bajar">Bajar de un tiempo concreto</option>
                <option value="majors">Clasificar a Majors</option>
              </select>
            </Field>
          </div>

          <div className="mt-3">
            <Field label="Próxima carrera (opcional)">
              <input className={inputCls} value={form.nextRace} onChange={set("nextRace")} placeholder="HYROX Barcelona · Sep" />
            </Field>
          </div>

          <MX.ui.Ripple
            onClick={onDone}
            className="mt-5 w-full py-3.5 rounded-2xl bg-accent font-condensed font-bold tracking-wide uppercase"
          >
            Generar mi plan
          </MX.ui.Ripple>
        </div>
      </div>
    );
  }

  // ---- Active plan ----
  function HeroCard({ plan }) {
    return (
      <div
        className="m-4 rounded-3xl p-5 border border-card-border"
        style={{ background: "linear-gradient(135deg, #5B2FB0, #185FA5)" }}
      >
        <div className="text-[11px] font-condensed font-semibold tracking-[0.25em] uppercase text-white/70">
          Plan activo
        </div>
        <h2 className="font-condensed font-extrabold text-3xl tracking-wide uppercase leading-none mt-1">
          {plan.block}
        </h2>
        <div className="text-sm text-white/80 font-sans mt-1">
          Semana {plan.week} de {plan.totalWeeks} · {plan.daysToRace} días para tu carrera
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {[
            { label: "Racha", value: `${plan.streak} d` },
            { label: "FC media", value: `${plan.hrAvg}` },
            { label: "Volumen", value: `${plan.volumeKm} km` },
          ].map((m) => (
            <div key={m.label} className="rounded-xl bg-black/25 p-2.5 text-center">
              <div className="font-condensed font-extrabold text-xl leading-none">{m.value}</div>
              <div className="text-[10px] text-white/70 font-condensed tracking-widest uppercase mt-1">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function PhaseBar({ plan }) {
    return (
      <div className="px-4">
        <div className="flex gap-1">
          {Array.from({ length: plan.totalWeeks }).map((_, i) => {
            const w = i + 1;
            const done = w <= plan.week;
            return (
              <div
                key={w}
                className={"flex-1 h-2 rounded-full " + (done ? "bg-accent" : "bg-card")}
              />
            );
          })}
        </div>
        <div className="flex justify-between mt-2">
          {plan.phases.map((p) => {
            const active = plan.week >= p.from && plan.week <= p.to;
            return (
              <span
                key={p.name}
                className={
                  "text-[10px] font-condensed font-bold tracking-wide uppercase " +
                  (active ? "text-accent" : "text-gray-500")
                }
              >
                {p.name}
              </span>
            );
          })}
        </div>
      </div>
    );
  }

  function WeekGrid({ plan }) {
    return (
      <div className="px-4 pt-5">
        <h2 className="font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm mb-3 uppercase">
          Esta semana
        </h2>
        <div className="grid grid-cols-7 gap-1.5">
          {plan.days.map((day, i) => {
            const t = MX.SESSION_TYPES[day.type];
            return (
              <MX.ui.Ripple
                key={i}
                className="rounded-xl p-2 flex flex-col items-center gap-1.5 border"
                style={{ background: t.color + "1F", borderColor: t.color + "55" }}
              >
                <span className="text-[11px] font-condensed font-bold text-gray-300">{day.d}</span>
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: t.color }}
                >
                  {day.done ? (
                    <MX.ui.icons.check size={14} />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                  )}
                </span>
              </MX.ui.Ripple>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-3 mt-3">
          {Object.values(MX.SESSION_TYPES).map((t) => (
            <div key={t.label} className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: t.color }} />
              {t.label}
            </div>
          ))}
        </div>
      </div>
    );
  }

  function PremiumCard() {
    const p = MX.PREMIUM;
    return (
      <div className="mx-4 mt-5 rounded-2xl p-5 border border-gold/40" style={{ background: "rgba(186,117,23,0.08)" }}>
        <div className="flex items-center justify-between">
          <h3 className="font-condensed font-extrabold text-xl tracking-wide uppercase text-gold">
            Plan Premium
          </h3>
          <span className="font-condensed font-bold text-gold">{p.price}</span>
        </div>
        <ul className="mt-3 space-y-1.5">
          {p.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-gray-200 font-sans">
              <MX.ui.icons.check size={15} className="text-gold" /> {f}
            </li>
          ))}
        </ul>
        <MX.ui.Ripple className="mt-4 w-full py-3 rounded-xl bg-gold text-white font-condensed font-bold tracking-wide uppercase">
          Probar premium
        </MX.ui.Ripple>
      </div>
    );
  }

  function StationCard({ station, i }) {
    const [imgOk, setImgOk] = useState(true);
    return (
      <MX.ui.Ripple
        as="div"
        className="relative rounded-2xl overflow-hidden h-32 border border-card-border block"
      >
        {imgOk ? (
          <img
            src={station.image}
            onError={() => setImgOk(false)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-card to-bg" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
        <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 border border-white/20 flex items-center justify-center">
          <MX.ui.icons.play size={13} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <div className="font-condensed font-bold tracking-wide uppercase text-sm leading-none">
            {i + 1}. {station.name}
          </div>
          <div className="text-[11px] text-gray-300 font-sans mt-1 leading-tight">{station.tip}</div>
        </div>
      </MX.ui.Ripple>
    );
  }

  MX.Planes = function Planes() {
    const [done, setDone] = MX.useStored("plan_profile_done", false);
    const plan = MX.PLAN;

    if (!done) return <Onboarding onDone={() => setDone(true)} />;

    return (
      <div className="pb-4">
        <HeroCard plan={plan} />
        <PhaseBar plan={plan} />
        <WeekGrid plan={plan} />
        <PremiumCard />

        <h2 className="px-4 pt-6 font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm uppercase">
          Las 8 estaciones
        </h2>
        <div className="px-4 pt-3 grid grid-cols-2 gap-3">
          {MX.STATIONS.map((s, i) => (
            <StationCard key={s.name} station={s} i={i} />
          ))}
        </div>
      </div>
    );
  };
})(window.MX);
