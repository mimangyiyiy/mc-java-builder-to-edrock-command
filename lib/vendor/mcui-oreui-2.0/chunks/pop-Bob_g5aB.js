import { ref as h, readonly as F } from "vue";
import { u as M } from "./fallback-C2rdYrEX.js";
const b = Symbol.for("mcui:pop"), A = 5, q = 160;
function P(f) {
  const t = h([]), a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  let v = 0, u = !1;
  const c = (e) => {
    const i = a.get(e);
    i !== void 0 && clearTimeout(i), a.delete(e);
    const o = r.get(e);
    o !== void 0 && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(o), r.delete(e);
  }, m = (e) => {
    c(e), t.value = t.value.filter((i) => i.id !== e);
  }, p = (e) => {
    if (!(u || (c(e), !t.value.find((o) => o.id === e)))) {
      if (t.value = t.value.map((o) => o.id === e ? { ...o, show: !1 } : o), typeof window > "u") {
        m(e);
        return;
      }
      a.set(
        e,
        setTimeout(() => m(e), q)
      );
    }
  }, d = () => {
    for (const e of t.value) c(e.id);
    t.value = [];
  };
  return {
    state: F(t),
    show(e, i = 3e3, o) {
      if (u) return -1;
      const l = Number(i), w = Number.isFinite(l) && l > 0 ? l : 3e3, s = ++v;
      t.value = [{ id: s, message: e, styleClass: o, show: typeof window > "u" }, ...t.value].slice(
        0,
        A
      );
      for (const n of [...a.keys(), ...r.keys()])
        t.value.some((y) => y.id === n) || c(n);
      return f == null || f.play("toast"), typeof window < "u" && (typeof requestAnimationFrame == "function" ? r.set(
        s,
        requestAnimationFrame(() => {
          r.delete(s), !u && (t.value = t.value.map((n) => n.id === s ? { ...n, show: !0 } : n));
        })
      ) : t.value = t.value.map((n) => n.id === s ? { ...n, show: !0 } : n), a.set(
        s,
        setTimeout(() => p(s), w)
      )), s;
    },
    dismiss: p,
    clear: d,
    dispose() {
      u || (d(), u = !0);
    }
  };
}
function x() {
  return M(b, P);
}
export {
  P as c,
  b as m,
  x as u
};
//# sourceMappingURL=pop-Bob_g5aB.js.map
