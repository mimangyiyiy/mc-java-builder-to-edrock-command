import { ref as s } from "vue";
import { u } from "./fallback-C2rdYrEX.js";
function c() {
  const t = /* @__PURE__ */ new Set();
  return {
    adapter: async (r) => {
      if (typeof Audio > "u") return;
      const e = new Audio(r);
      t.add(e);
      const a = () => t.delete(e);
      e.addEventListener("ended", a, { once: !0 }), e.addEventListener("error", a, { once: !0 });
      try {
        await e.play();
      } catch {
        a();
      }
    },
    dispose() {
      for (const r of t)
        r.pause(), r.removeAttribute("src"), r.load();
      t.clear();
    }
  };
}
const i = Symbol.for("mcui:sounds");
function f(t = {}) {
  const o = s(t.enabled ?? !1), r = { ...t.sounds ?? {} }, e = t.adapter ? void 0 : c(), a = t.adapter ?? e.adapter;
  return {
    enabled: o,
    sounds: r,
    adapter: a,
    play(n) {
      const d = r[n];
      !o.value || !d || a(d, n);
    },
    setEnabled(n) {
      o.value = n;
    },
    dispose() {
      e == null || e.dispose();
    }
  };
}
function m() {
  return u(i, f);
}
export {
  f as c,
  i as m,
  m as u
};
//# sourceMappingURL=sounds-BdkkHFcS.js.map
