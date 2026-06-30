/* global window */
// Placeholder tabs for the upcoming iterations (Comunidad, Ranking, Planes, Logros).
window.MX = window.MX || {};

(function (MX) {
  function Stub({ icon: Icon, title, blurb }) {
    return (
      <div className="px-6 pt-16 flex flex-col items-center text-center fade-up">
        <div className="w-20 h-20 rounded-2xl bg-card border border-card-border flex items-center justify-center text-primary mb-5">
          <Icon size={36} />
        </div>
        <h2 className="font-condensed font-extrabold text-3xl tracking-wide uppercase">
          {title}
        </h2>
        <p className="text-gray-400 font-sans mt-2 max-w-[280px]">{blurb}</p>
        <span className="mt-5 px-3 py-1 rounded-full bg-card border border-card-border text-xs text-gray-400 font-condensed tracking-widest uppercase">
          Próximamente
        </span>
      </div>
    );
  }

  MX.Comunidad = function Comunidad() {
    return (
      <Stub
        icon={MX.ui.icons.users}
        title="Comunidad"
        blurb="Feed de rendimiento, matching de partners para dobles y grupos por ciudad o gimnasio."
      />
    );
  };

  MX.Ranking = function Ranking() {
    return (
      <Stub
        icon={MX.ui.icons.trophy}
        title="Tu rendimiento"
        blurb="Perfil de atleta con radar de 6 atributos, ligas semanales, streak y rankings filtrables."
      />
    );
  };

  MX.Planes = function Planes() {
    return (
      <Stub
        icon={MX.ui.icons.plan}
        title="Planes"
        blurb="Planes de entrenamiento personalizados con IA y guías técnicas de las 8 estaciones."
      />
    );
  };

  MX.Logros = function Logros() {
    return (
      <Stub
        icon={MX.ui.icons.medal}
        title="Logros"
        blurb="El medallero coleccionable: medallas por ciudad, hazañas y tarjeta compartible."
      />
    );
  };
})(window.MX);
