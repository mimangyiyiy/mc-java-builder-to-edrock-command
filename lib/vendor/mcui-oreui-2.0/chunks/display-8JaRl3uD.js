import { onMounted as w, onBeforeUnmount as p, ref as s, computed as l } from "vue";
import { u as h } from "./fallback-C2rdYrEX.js";
const m = { sm: 600, md: 960, lg: 1280, xl: 1920, xxl: 2560 }, y = Symbol.for("mcui:display");
function g(t = {}) {
  const n = { ...m, ...t.thresholds ?? {} }, e = s(t.ssrWidth ?? m.md), u = s(0), d = l(() => e.value < n.sm ? "xs" : e.value < n.md ? "sm" : e.value < n.lg ? "md" : e.value < n.xl ? "lg" : e.value < n.xxl ? "xl" : "xxl"), a = typeof t.mobileBreakpoint == "number" ? t.mobileBreakpoint : n[t.mobileBreakpoint && t.mobileBreakpoint !== "xs" ? t.mobileBreakpoint : "md"], r = () => {
    typeof window > "u" || (e.value = window.innerWidth, u.value = window.innerHeight);
  };
  let i = 0;
  const f = () => {
    i += 1, !(i > 1 || typeof window > "u") && (r(), window.addEventListener("resize", r, { passive: !0 }));
  }, x = () => {
    i !== 0 && (i -= 1, !(i > 0 || typeof window > "u") && window.removeEventListener("resize", r));
  }, c = () => {
    i > 0 && typeof window < "u" && window.removeEventListener("resize", r), i = 0;
  }, o = (v) => l(() => d.value === v);
  return {
    width: e,
    height: u,
    name: d,
    mobile: l(() => e.value < a),
    xs: o("xs"),
    sm: o("sm"),
    md: o("md"),
    lg: o("lg"),
    xl: o("xl"),
    xxl: o("xxl"),
    smAndUp: l(() => e.value >= n.sm),
    mdAndUp: l(() => e.value >= n.md),
    lgAndUp: l(() => e.value >= n.lg),
    xlAndUp: l(() => e.value >= n.xl),
    smAndDown: l(() => e.value < n.md),
    mdAndDown: l(() => e.value < n.lg),
    lgAndDown: l(() => e.value < n.xl),
    xlAndDown: l(() => e.value < n.xxl),
    thresholds: n,
    update: r,
    mount: f,
    unmount: x,
    dispose: c
  };
}
function D() {
  const t = h(y, g);
  return w(t.mount), p(t.unmount), t;
}
export {
  g as c,
  y as m,
  D as u
};
//# sourceMappingURL=display-8JaRl3uD.js.map
