import { ref as n, computed as i } from "vue";
import { u as h } from "./fallback-C2rdYrEX.js";
const u = {
  dark: !0,
  colors: {
    background: "#48494a",
    surface: "#313233",
    "surface-light": "#58585a",
    primary: "#3c8527",
    "primary-hover": "#2a641c",
    "primary-active": "#1d4d13",
    "primary-tint": "#6cc349",
    secondary: "#d0d1d4",
    "secondary-hover": "#b1b2b5",
    "secondary-active": "#b1b2b5",
    error: "#ca3636",
    "error-hover": "#c02d2d",
    warning: "#ffe866",
    info: "#2e6be5",
    success: "#3c8527",
    border: "#1e1e1f",
    text: "#ffffff",
    "text-muted": "#d0d1d4",
    "text-dimmest": "#b1b2b5",
    disabled: "#d0d1d4",
    "disabled-shadow": "#b1b2b5",
    "disabled-border": "#8c8d90",
    "disabled-text": "#48494a",
    focus: "#ffffff",
    shadow: "#000000",
    scrim: "rgba(0, 0, 0, .62)",
    "on-primary": "#ffffff",
    "on-secondary": "#1e1e1f",
    "on-warning": "#1e1e1f",
    "control-inactive": "#8c8d90",
    "surface-bright": "#e6e8eb",
    "surface-high": "#f4f6f9",
    "border-muted": "#a1a3a5",
    "border-strong": "#131313",
    "text-inverse": "#3c3c3c",
    "error-active": "#ad1d1d"
  },
  fonts: {
    title: "'Minecraft Ten', sans-serif",
    ui: "'Minecraft Seven', sans-serif",
    body: "'Noto Sans', sans-serif"
  }
}, v = Symbol.for("mcui:theme");
function m(r) {
  return r.startsWith("--") ? r : `--mc-${r}`;
}
function y(r = {}, c) {
  const a = n({
    ore: u,
    ...(c == null ? void 0 : c.themes.value) ?? {},
    ...r.themes ?? {}
  }), f = n(r.defaultTheme ?? (c == null ? void 0 : c.name.value) ?? "ore"), o = i(() => a.value[f.value] ?? a.value.ore ?? u), d = i(() => o.value.dark ?? !0), l = i(() => [
    "mc-theme",
    `mc-theme--${f.value}`,
    d.value ? "mc-theme--dark" : "mc-theme--light"
  ]), b = i(() => {
    const e = {};
    for (const [s, t] of Object.entries(o.value.colors ?? {}))
      e[m(s)] = t;
    for (const [s, t] of Object.entries(o.value.variables ?? {}))
      e[m(s)] = String(t);
    for (const [s, t] of Object.entries(o.value.fonts ?? {}))
      t && (e[`--mc-font-${s}`] = t);
    return e.colorScheme = "only light", e;
  });
  return {
    name: f,
    current: o,
    isDark: d,
    classes: l,
    styles: b,
    themes: a,
    setTheme(e) {
      a.value[e] && (f.value = e);
    }
  };
}
function T() {
  return h(v, y);
}
export {
  y as c,
  v as m,
  T as u
};
//# sourceMappingURL=theme-DtHmUaZF.js.map
