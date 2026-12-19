import { inject as n, shallowReactive as u, computed as i, toValue as e } from "vue";
const m = Symbol.for("mcui:layout");
function f() {
  const s = u(/* @__PURE__ */ new Map()), c = i(() => {
    const o = { top: 0, bottom: 0, start: 0, end: 0 }, r = Array.from(s.values()).filter((t) => e(t.active ?? !0)).sort((t, a) => e(t.order ?? 0) - e(a.order ?? 0));
    for (const t of r) o[e(t.position)] += Math.max(0, e(t.size));
    return o;
  });
  return {
    register(o) {
      const r = Symbol("mc-layout-item");
      return s.set(r, o), () => s.delete(r);
    },
    offsets: c
  };
}
function y() {
  return n(m, null);
}
export {
  f as c,
  m,
  y as u
};
//# sourceMappingURL=layout-tkPD3FTo.js.map
