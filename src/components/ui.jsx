/* global window */
// Shared UI primitives: ripple button, brand logo, inline icon set.
window.MX = window.MX || {};

(function (MX) {
  const React = window.React;

  // ---- Ripple + scale press button (microinteraction spec) ----
  function Ripple({ as = "button", className = "", children, onClick, ...rest }) {
    const Comp = as;
    const ref = React.useRef(null);

    const handleClick = (e) => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ink = document.createElement("span");
        ink.className = "ripple-ink";
        ink.style.width = ink.style.height = size + "px";
        ink.style.left = (e.clientX ?? rect.left + rect.width / 2) - rect.left - size / 2 + "px";
        ink.style.top = (e.clientY ?? rect.top + rect.height / 2) - rect.top - size / 2 + "px";
        el.appendChild(ink);
        setTimeout(() => ink.remove(), 600);
      }
      onClick && onClick(e);
    };

    return React.createElement(
      Comp,
      { ref, className: "ripple press " + className, onClick: handleClick, ...rest },
      children
    );
  }
  MX.ui = MX.ui || {};
  MX.ui.Ripple = Ripple;

  // ---- Brand logo: hexagon with M ----
  MX.ui.Logo = function Logo({ size = 28 }) {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <path
          d="M16 2l12 7v14l-12 7-12-7V9z"
          fill="#0D0D0D"
          stroke="#185FA5"
          strokeWidth="2"
        />
        <path
          d="M10 22V12l6 6 6-6v10"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  };

  // ---- Icon set (stroke style) ----
  const I = (paths, props = {}) =>
    function Icon({ size = 24, className = "", strokeWidth = 2 }) {
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={props.fill || "none"}
          stroke={props.fill ? "none" : "currentColor"}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          {paths}
        </svg>
      );
    };

  MX.ui.icons = {
    pin: I(
      <>
        <path d="M12 21s-7-6.5-7-11a7 7 0 1 1 14 0c0 4.5-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    users: I(
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    trophy: I(
      <>
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
      </>
    ),
    plan: I(
      <>
        <path d="M6.5 6.5l11 11" />
        <path d="M21 21l-1-1" />
        <path d="M3 3l1 1" />
        <path d="M18 22l4-4" />
        <path d="M2 6l4-4" />
        <path d="M3 10l7-7" />
        <path d="M14 21l7-7" />
      </>
    ),
    medal: I(
      <>
        <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
        <path d="M11 12 5.12 2.2" />
        <path d="M13 12l5.88-9.8" />
        <path d="M8 7h8" />
        <circle cx="12" cy="17" r="5" />
        <path d="M12 18v-2h-.5" />
      </>
    ),
    bell: I(
      <>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </>
    ),
    plus: I(
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </>
    ),
    check: I(<path d="M20 6 9 17l-5-5" />),
    flame: I(
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />,
      { fill: "#BA7517" }
    ),
    calendar: I(
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    external: I(
      <>
        <path d="M15 3h6v6" />
        <path d="M10 14 21 3" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </>
    ),
    close: I(
      <>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </>
    ),
  };

  // ---- Type badge pill ----
  MX.ui.TypeBadge = function TypeBadge({ type, className = "" }) {
    const t = MX.EVENT_TYPES[type];
    if (!t) return null;
    return (
      <span
        className={
          "inline-flex items-center px-2 py-0.5 rounded-md font-condensed font-bold text-[11px] tracking-wider uppercase " +
          className
        }
        style={{ background: t.color, color: "#fff" }}
      >
        {t.badge}
      </span>
    );
  };
})(window.MX);
