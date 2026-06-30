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

  // ---- Image grid (1 / 2 / 3 layouts) ----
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
        <div className="px-4 pt-4">
          <h2 className="font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm mb-3 uppercase">
            Feed
          </h2>
          <div className="flex flex-col gap-3">
            {MX.POSTS.map((p) => (
              <FeedPost key={p.id} post={p} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ---- Partners (Tinder-style stack) ----
  function PartnerCard({ partner, onConnect, onSkip }) {
    const [imgOk, setImgOk] = useState(true);
    return (
      <div className="relative rounded-3xl overflow-hidden border border-card-border h-[480px] fade-up">
        {imgOk ? (
          <img
            src={partner.photo}
            onError={() => setImgOk(false)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-bg" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur border border-white/10">
          <MX.ui.icons.heart size={14} className="text-accent" />
          <span className="font-condensed font-bold text-sm">{partner.compat}%</span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-condensed font-extrabold text-3xl tracking-wide uppercase leading-none">
            {partner.name}
          </h3>
          <p className="text-sm text-gray-300 font-sans">
            {partner.city} · {partner.age} años
          </p>

          <div className="mt-3 flex gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-condensed font-bold tracking-wide uppercase">
              {partner.category}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-condensed font-bold tracking-wide">
              {partner.time}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-condensed font-bold tracking-wide">
              {partner.races} carreras
            </span>
          </div>

          <div className="mt-3 space-y-1">
            {partner.reasons.map((r, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-gray-200 font-sans">
                <MX.ui.icons.check size={15} className="text-success" /> {r}
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {partner.feats.map((f, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md bg-accent/20 border border-accent/40 text-[11px] font-condensed font-bold tracking-wide uppercase text-accent"
              >
                {f}
              </span>
            ))}
          </div>

          <p className="mt-3 text-sm text-gray-300 font-sans">
            <span className="text-gray-500">Objetivo: </span>
            {partner.goal}
          </p>
        </div>
      </div>
    );
  }

  function Partners() {
    const [idx, setIdx] = useState(0);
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
      <div className="px-4 pt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm uppercase">
            Encuentra partner de dobles
          </h2>
          <MX.ui.icons.sliders size={18} className="text-gray-400" />
        </div>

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
    );
  }

  // ---- Grupos ----
  function GroupCard({ group }) {
    const [joined, setJoined] = useState(group.you);
    return (
      <div className="rounded-2xl bg-card border border-card-border p-4 fade-up">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 border border-accent/40 flex items-center justify-center text-accent">
            <MX.ui.icons.users size={24} />
          </div>
          <div className="min-w-0">
            <div className="font-sans font-bold leading-tight">{group.name}</div>
            <div className="text-xs text-gray-400 font-sans">
              {group.type} · {group.members.toLocaleString("es-ES")} miembros
            </div>
          </div>
          <MX.ui.Ripple
            onClick={() => setJoined((v) => !v)}
            className={
              "ml-auto px-3 py-1.5 rounded-full font-condensed font-bold text-xs tracking-wide uppercase " +
              (joined ? "bg-success text-white" : "bg-accent text-white")
            }
          >
            {joined ? "Miembro" : "Unirme"}
          </MX.ui.Ripple>
        </div>

        <div className="mt-3">
          <div className="flex items-center justify-between text-xs text-gray-400 font-sans mb-1">
            <span>{group.challenge}</span>
            <span>{Math.round(group.progress * 100)}%</span>
          </div>
          <div className="h-2 rounded-full bg-bg overflow-hidden">
            <div
              className="h-full rounded-full bg-accent"
              style={{ width: `${group.progress * 100}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  function Grupos() {
    return (
      <div className="px-4 pt-4">
        <h2 className="font-condensed font-bold text-gray-400 tracking-[0.2em] text-sm mb-3 uppercase">
          Tus grupos y retos
        </h2>
        <div className="flex flex-col gap-3">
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
