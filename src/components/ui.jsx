/* global window */
// Shared UI primitives: ripple button, brand logo, avatars, inline icon set.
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

  // ---- Brand logo: angular twin-peak "M" mark ----
  MX.ui.Logo = function Logo({ size = 30, color = "#fff" }) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="MyRox">
        <path
          d="M4 88 L26 12 L34 12 L50 52 L66 12 L74 12 L96 88 L80 88 L62 42 L50 70 L38 42 L20 88 Z"
          fill={color}
        />
      </svg>
    );
  };

  // ---- Deterministic avatar color from a name ----
  const AVATAR_COLORS = ["#7C5CFC", "#185FA5", "#1D9E75", "#BA7517", "#E24B4A", "#0EA5E9"];
  MX.avatarColor = function (name = "") {
    const sum = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    return AVATAR_COLORS[sum % AVATAR_COLORS.length];
  };

  // ---- Avatar (initials, or photo with fallback) ----
  MX.ui.Avatar = function Avatar({ name = "", src, size = 40, color, className = "" }) {
    const [ok, setOk] = React.useState(!!src);
    const initials = name
      .split(" ")
      .map((w) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
    const style = { width: size, height: size, fontSize: size * 0.38 };
    if (src && ok) {
      return (
        <img
          src={src}
          alt={name}
          onError={() => setOk(false)}
          style={style}
          className={"rounded-full object-cover " + className}
        />
      );
    }
    return (
      <div
        style={{ ...style, background: color || MX.avatarColor(name) }}
        className={
          "rounded-full flex items-center justify-center font-condensed font-bold text-white " +
          className
        }
      >
        {initials}
      </div>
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
    search: I(
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
    message: I(
      <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 0 1-.9-3.8A8.38 8.38 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z" />
    ),
    share: I(
      <>
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <path d="M16 6l-4-4-4 4" />
        <path d="M12 2v13" />
      </>
    ),
    kudos: I(
      <path d="M7 10v12M2 14l1-9 5 5h11a2 2 0 0 1 2 2l-1.5 7a2 2 0 0 1-2 1.5H7" />
    ),
    heart: I(
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
    ),
    star: I(
      <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 6 20.2l1.4-6.8L2.3 9l6.9-.7L12 2z" />,
      { fill: "currentColor" }
    ),
    sliders: I(
      <>
        <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" />
        <path d="M1 14h6M9 8h6M17 16h6" />
      </>
    ),
    fork: I(
      <>
        <path d="M3 2v7c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2V2" />
        <path d="M6 2v20" />
        <path d="M18 2v9a3 3 0 0 1-3 3v8" />
        <path d="M18 2v9" />
      </>
    ),
    target: I(
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
      </>
    ),
    clock: I(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    edit: I(
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
      </>
    ),
    lock: I(
      <>
        <rect x="4" y="11" width="16" height="9" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </>
    ),
    chevronDown: I(<path d="m6 9 6 6 6-6" />),
    play: I(<path d="M7 4v16l13-8z" />, { fill: "currentColor" }),
    download: I(
      <>
        <path d="M12 3v12" />
        <path d="m7 12 5 5 5-5" />
        <path d="M5 21h14" />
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

  // ---- Medal/result chip (ORO / PLATA / BRONCE) ----
  const METALS = {
    oro: { label: "ORO", bg: "#BA7517" },
    plata: { label: "PLATA", bg: "#9CA3AF" },
    bronce: { label: "BRONCE", bg: "#A65A2E" },
  };
  MX.ui.MetalChip = function MetalChip({ metal }) {
    const m = METALS[metal];
    if (!m) return null;
    return (
      <span
        className="inline-flex items-center justify-center w-12 h-12 rounded-full font-condensed font-bold text-[11px] tracking-wide text-white shrink-0"
        style={{ background: m.bg, boxShadow: `0 0 0 3px ${m.bg}33` }}
      >
        {m.label}
      </span>
    );
  };
})(window.MX);
