/* global window */
// COMUNIDAD tab: Feed (posts), Partners (doubles matching), Grupos.
window.MX = window.MX || {};

(function (MX) {
  const React = window.React;
  const { useState } = React;

  // ---- Sub-tab segmented control ----
  function SubTabs({ active, onChange }) {
    return (
      <div className="flex gap-2 px-4 pt-3">
        {MX.COMMUNITY_TABS.map((t) => {
          const on = active === t.key;
          return (
            <MX.ui.Ripple
              key={t.key}
              onClick={() => onChange(t.key)}
              className={
                "flex-1 py-2.5 rounded-2xl font-condensed font-bold tracking-wide uppercase text-sm " +
                (on ? "bg-accent text-white" : "bg-card text-gray-400 border border-card-border")
              }
            >
              {t.label}
            </MX.ui.Ripple>
          );
        })}
      </div>
    );
  }

  // ---- Small section header with optional action ----
  function SectionHead({ title, action }) {
    return (
      <div className="flex items-center justify-between px-4 pt-4 pb-1">
        <h2 className="font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm uppercase">
          {title}
        </h2>
        {action}
      </div>
    );
  }

  function PillButton({ icon: Icon, children, onClick }) {
    return (
      <MX.ui.Ripple
        onClick={onClick}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-card-border font-condensed font-bold text-xs tracking-wide uppercase text-gray-200"
      >
        {Icon && <Icon size={14} />}
        {children}
      </MX.ui.Ripple>
    );
  }

  function SearchBar({ placeholder }) {
    return (
      <div className="px-4 pt-3">
        <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-card border border-card-border text-gray-400">
          <MX.ui.icons.search size={18} />
          <input
            className="bg-transparent outline-none w-full text-sm text-white placeholder:text-gray-500 font-sans"
            placeholder={placeholder}
          />
        </div>
      </div>
    );
  }

  // ===================== FEED =====================
  function ImageGrid({ images }) {
    if (!images || images.length === 0) return null;
    const Img = ({ src, className }) => {
      const [ok, setOk] = useState(true);
      return ok ? (
        <img
          src={src}
          loading="lazy"
          onError={() => setOk(false)}
          className={"object-cover w-full h-full " + className}
        />
      ) : (
        <div className={"w-full h-full bg-gradient-to-br from-card to-bg " + className} />
      );
    };
    if (images.length === 1) {
      return (
        <div className="mt-3 rounded-xl overflow-hidden h-56">
          <Img src={images[0]} />
        </div>
      );
    }
    if (images.length === 2) {
      return (
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl overflow-hidden h-56">
          <Img src={images[0]} />
          <Img src={images[1]} />
        </div>
      );
    }
    return (
      <div className="mt-3 grid grid-cols-2 grid-rows-2 gap-1 rounded-xl overflow-hidden h-64">
        <div className="row-span-2">
          <Img src={images[0]} />
        </div>
        <Img src={images[1]} />
        <Img src={images[2]} />
      </div>
    );
  }

  function ResultCard({ result }) {
    return (
      <div className="mt-3 flex items-center gap-3 p-3 rounded-xl bg-bg border border-card-border">
        <MX.ui.MetalChip metal={result.metal} />
        <div>
          <div className="font-condensed font-bold text-lg tracking-wide">{result.time}</div>
          <div className="text-xs text-gray-400 font-sans">{result.race}</div>
        </div>
        <MX.ui.icons.trophy size={18} className="ml-auto text-gold" />
      </div>
    );
  }

  function DietCard({ diet }) {
    return (
      <div className="mt-3 p-3 rounded-xl bg-bg border border-card-border">
        <div className="flex items-center gap-2 text-success font-condensed font-bold tracking-wide uppercase text-sm">
          <MX.ui.icons.fork size={16} /> {diet.title}
        </div>
        <ul className="mt-2 space-y-1">
          {diet.items.map((it, i) => (
            <li key={i} className="text-sm text-gray-300 font-sans flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" /> {it}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  function FeedPost({ post }) {
    const [kudoed, setKudoed] = useState(false);
    const kudos = post.kudos + (kudoed ? 1 : 0);
    return (
      <article className="rounded-2xl bg-card border border-card-border p-4 fade-up">
        <header className="flex items-center gap-3">
          <MX.ui.Avatar name={post.author.name} size={42} />
          <div className="min-w-0">
            <div className="font-sans font-bold leading-tight">{post.author.name}</div>
            <div className="text-xs text-gray-400 font-sans truncate">
              {post.author.club} · {post.time}
            </div>
          </div>
          {post.result && (
            <div className="ml-auto">
              <MX.ui.MetalChip metal={post.result.metal} />
            </div>
          )}
        </header>

        <p className="mt-3 text-[15px] leading-snug text-gray-100 font-sans">{post.text}</p>

        <ImageGrid images={post.images} />
        {post.result && <ResultCard result={post.result} />}
        {post.diet && <DietCard diet={post.diet} />}

        <footer className="mt-3 flex items-center gap-5 text-gray-400">
          <MX.ui.Ripple
            onClick={() => setKudoed((v) => !v)}
            className={
              "flex items-center gap-1.5 font-condensed font-bold tracking-wide text-sm " +
              (kudoed ? "text-accent" : "")
            }
          >
            <MX.ui.icons.kudos size={18} /> {kudos} Kudos
          </MX.ui.Ripple>
          <MX.ui.Ripple className="flex items-center gap-1.5 font-condensed font-bold tracking-wide text-sm">
            <MX.ui.icons.message size={18} /> {post.comments}
          </MX.ui.Ripple>
          <MX.ui.Ripple className="ml-auto flex items-center gap-1.5">
            <MX.ui.icons.share size={18} />
          </MX.ui.Ripple>
        </footer>
      </article>
    );
  }

  function Feed() {
    return (
      <div>
        <SearchBar placeholder="Buscar atletas, posts..." />
        <SectionHead title="Feed" />
        <div className="px-4 flex flex-col gap-3">
          {MX.POSTS.map((p) => (
            <FeedPost key={p.id} post={p} />
          ))}
        </div>
      </div>
    );
  }

  // ===================== PARTNERS =====================
  function Stat({ icon: Icon, label, value }) {
    return (
      <div className="p-2.5 rounded-xl bg-bg border border-card-border">
        <div className="flex items-center gap-1 text-gray-400 text-[10px] font-condensed font-semibold tracking-wide uppercase">
          <Icon size={12} /> {label}
        </div>
        <div className="font-condensed font-bold text-base mt-0.5">{value}</div>
      </div>
    );
  }

  function PartnerCard({ partner }) {
    const [imgOk, setImgOk] = useState(true);
    return (
      <div className="rounded-3xl overflow-hidden bg-card border border-card-border fade-up">
        {/* Photo */}
        <div className="relative h-64">
          {imgOk ? (
            <img
              src={partner.photo}
              onError={() => setImgOk(false)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-bg" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
          <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-accent font-condensed font-bold text-sm shadow-lg">
            {partner.compat}% match
          </div>
          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="font-condensed font-extrabold text-3xl tracking-wide uppercase leading-none">
              {partner.name}, {partner.age}
            </h3>
            <p className="flex items-center gap-1 text-sm text-gray-200 font-sans mt-1">
              <MX.ui.icons.pin size={15} /> {partner.city} · {partner.distanceKm} km
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          <p className="text-[15px] text-gray-100 font-sans">{partner.description}</p>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <Stat icon={MX.ui.icons.target} label="Categoría" value={partner.category} />
            <Stat icon={MX.ui.icons.clock} label="Mejor" value={partner.best} />
            <Stat icon={MX.ui.icons.trophy} label="Carreras" value={partner.races} />
          </div>

          <div className="mt-2 flex items-center gap-2 p-3 rounded-xl bg-bg border border-card-border">
            <MX.ui.icons.target size={16} className="text-gold shrink-0" />
            <span className="font-condensed font-bold text-gold tracking-wide uppercase text-xs">
              Próxima
            </span>
            <span className="text-sm text-gray-200 font-sans truncate">{partner.nextRace}</span>
          </div>
        </div>
      </div>
    );
  }

  function Partners() {
    const [idx, setIdx] = useState(0);
    const remaining = MX.PARTNERS.length - idx;
    const partner = MX.PARTNERS[idx];
    const next = () => setIdx((i) => i + 1);

    if (!partner) {
      return (
        <div className="px-6 pt-20 text-center fade-up">
          <div className="w-16 h-16 rounded-2xl bg-card border border-card-border flex items-center justify-center text-accent mx-auto mb-4">
            <MX.ui.icons.users size={30} />
          </div>
          <h3 className="font-condensed font-bold text-2xl uppercase tracking-wide">
            No hay más partners
          </h3>
          <p className="text-gray-400 font-sans mt-1">Vuelve más tarde para nuevos matches.</p>
          <MX.ui.Ripple
            onClick={() => setIdx(0)}
            className="mt-5 px-5 py-2.5 rounded-xl bg-card border border-card-border font-condensed font-bold tracking-wide uppercase"
          >
            Volver a empezar
          </MX.ui.Ripple>
        </div>
      );
    }

    return (
      <div>
        <SectionHead
          title={`${remaining} partners cerca · ≤ 50 km`}
          action={<PillButton icon={MX.ui.icons.sliders}>Filtros</PillButton>}
        />
        <div className="px-4 pt-1">
          <PartnerCard partner={partner} />
          <div className="flex gap-3 mt-4">
            <MX.ui.Ripple
              onClick={next}
              className="flex-1 py-3.5 rounded-2xl bg-card border border-card-border font-condensed font-bold tracking-wide uppercase flex items-center justify-center gap-2 text-gray-300"
            >
              <MX.ui.icons.close size={18} /> Siguiente
            </MX.ui.Ripple>
            <MX.ui.Ripple
              onClick={next}
              className="flex-1 py-3.5 rounded-2xl bg-accent font-condensed font-bold tracking-wide uppercase flex items-center justify-center gap-2"
            >
              <MX.ui.icons.heart size={18} /> Conectar
            </MX.ui.Ripple>
          </div>
        </div>
      </div>
    );
  }

  // ===================== GRUPOS =====================
  function GroupCard({ group }) {
    const [joined, setJoined] = useState(group.you);
    const [imgOk, setImgOk] = useState(true);
    return (
      <div className="rounded-2xl overflow-hidden bg-card border border-card-border fade-up">
        <div className="relative h-24">
          {imgOk ? (
            <img
              src={group.image}
              onError={() => setImgOk(false)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-bg" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
        </div>
        <div className="p-3">
          <div className="font-sans font-bold leading-tight">{group.name}</div>
          <div className="text-xs text-gray-400 font-sans">{group.members} miembros</div>
          <MX.ui.Ripple
            onClick={() => setJoined((v) => !v)}
            className={
              "mt-3 w-full py-2 rounded-xl font-condensed font-bold text-sm tracking-wide uppercase " +
              (joined ? "bg-success text-white" : "bg-accent text-white")
            }
          >
            {joined ? "Miembro" : "Unirse"}
          </MX.ui.Ripple>
        </div>
      </div>
    );
  }

  function Grupos() {
    return (
      <div>
        <SectionHead
          title="Grupos cerca"
          action={<PillButton icon={MX.ui.icons.plus}>Crear</PillButton>}
        />
        <div className="px-4 grid grid-cols-2 gap-3">
          {MX.GROUPS.map((g) => (
            <GroupCard key={g.id} group={g} />
          ))}
        </div>
      </div>
    );
  }

  MX.Comunidad = function Comunidad() {
    const [sub, setSub] = useState("feed");
    return (
      <div className="pb-4">
        <SubTabs active={sub} onChange={setSub} />
        {sub === "feed" && <Feed />}
        {sub === "partners" && <Partners />}
        {sub === "grupos" && <Grupos />}
      </div>
    );
  };
})(window.MX);
