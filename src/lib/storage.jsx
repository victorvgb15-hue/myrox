/* global window */
// Local persistence wrapper. Mirrors the `window.storage` API the original
// Lovable artifact expected, backed by localStorage with a `myrox:` prefix.
window.MX = window.MX || {};

(function (MX) {
  const PREFIX = "myrox:";

  const storage = {
    get(key, fallback = null) {
      try {
        const raw = window.localStorage.getItem(PREFIX + key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) {
        console.warn("storage.get failed", key, e);
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
      } catch (e) {
        console.warn("storage.set failed", key, e);
      }
    },
    remove(key) {
      try {
        window.localStorage.removeItem(PREFIX + key);
      } catch (e) {
        console.warn("storage.remove failed", key, e);
      }
    },
  };

  // Expose a window.storage-like global (as the artifact used).
  MX.storage = storage;
  if (!window.storage) window.storage = storage;

  // ---- React hook: useStored(key, initial) ----
  MX.useStored = function (key, initial) {
    const { useState, useCallback } = window.React;
    const [value, setValue] = useState(() => {
      const v = storage.get(key, undefined);
      return v == null ? initial : v;
    });
    const update = useCallback(
      (next) => {
        setValue((prev) => {
          const resolved = typeof next === "function" ? next(prev) : next;
          storage.set(key, resolved);
          return resolved;
        });
      },
      [key]
    );
    return [value, update];
  };

  // ---- Agenda (saved races) helpers ----
  MX.useAgenda = function () {
    const [stored, setAgenda] = MX.useStored("agenda", []);
    const agenda = Array.isArray(stored) ? stored : [];
    const toggle = (eventId) =>
      setAgenda((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        return list.includes(eventId)
          ? list.filter((id) => id !== eventId)
          : [...list, eventId];
      });
    const has = (eventId) => agenda.includes(eventId);
    return { agenda, toggle, has };
  };
})(window.MX);
