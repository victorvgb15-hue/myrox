/* global window */
// AppShell: header (brand + streak + actions) and bottom tab navigation.
window.MX = window.MX || {};

(function (MX) {
  const React = window.React;
  const { useState } = React;

  const TABS = [
    { key: "eventos", label: "Eventos", icon: () => MX.ui.icons.pin, Comp: () => MX.Eventos },
    { key: "comunidad", label: "Comunidad", icon: () => MX.ui.icons.users, Comp: () => MX.Comunidad },
    { key: "ranking", label: "Ranking", headerTitle: "Tu rendimiento", icon: () => MX.ui.icons.trophy, Comp: () => MX.Ranking },
    { key: "planes", label: "Planes", icon: () => MX.ui.icons.plan, Comp: () => MX.Planes },
    { key: "logros", label: "Logros", icon: () => MX.ui.icons.medal, Comp: () => MX.Logros },
  ];

  function Header({ title, activeKey }) {
    return (
      <header className="shrink-0 flex items-center justify-between px-4 py-3 bg-bg border-b border-card-border">
        <div className="flex items-center gap-2.5">
          <MX.ui.Logo size={30} />
          <div className="leading-none">
            <div className="font-condensed font-semibold text-[10px] tracking-[0.35em] text-gray-400 uppercase">
              MyRox
            </div>
            <div className="font-condensed font-extrabold text-xl tracking-wide uppercase -mt-0.5">
              {title}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Contextual create button (e.g. new post in Comunidad) */}
          {activeKey === "comunidad" && (
            <MX.ui.Ripple className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white">
              <MX.ui.icons.plus size={20} />
            </MX.ui.Ripple>
          )}
          {/* Notifications */}
          <MX.ui.Ripple className="relative w-10 h-10 rounded-full bg-card border border-card-border flex items-center justify-center text-gray-200">
            <MX.ui.icons.bell size={18} />
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-danger" />
          </MX.ui.Ripple>
          {/* Avatar */}
          <MX.ui.Ripple className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-condensed font-bold text-sm">
            MR
          </MX.ui.Ripple>
        </div>
      </header>
    );
  }

  function TabBar({ active, onChange }) {
    return (
      <nav className="shrink-0 flex items-stretch bg-bg border-t border-card-border pb-[env(safe-area-inset-bottom)]">
        {TABS.map((t) => {
          const Icon = t.icon();
          const on = active === t.key;
          return (
            <MX.ui.Ripple
              key={t.key}
              onClick={() => onChange(t.key)}
              className={
                "flex-1 flex flex-col items-center justify-center gap-1 py-2.5 rounded-none " +
                (on ? "text-accent" : "text-gray-500")
              }
            >
              <Icon size={22} strokeWidth={on ? 2.4 : 2} />
              <span className="font-condensed font-semibold text-[11px] tracking-wide uppercase">
                {t.label}
              </span>
            </MX.ui.Ripple>
          );
        })}
      </nav>
    );
  }

  MX.AppShell = function AppShell() {
    const [active, setActive] = useState("eventos");
    const tab = TABS.find((t) => t.key === active);
    const ActiveComp = tab.Comp();

    return (
      <div className="app-frame h-[100dvh] flex flex-col">
        <Header title={tab.headerTitle || tab.label} activeKey={active} />
        <main className="flex-1 overflow-y-auto no-scrollbar">
          {ActiveComp ? <ActiveComp /> : null}
        </main>
        <TabBar active={active} onChange={setActive} />
      </div>
    );
  };
})(window.MX);
