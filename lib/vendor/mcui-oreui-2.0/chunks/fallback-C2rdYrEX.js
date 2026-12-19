import { getCurrentInstance as d, inject as v } from "vue";
const l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakSet();
function x(r, i) {
  const s = d();
  if (!s) return i();
  const a = v(r, null);
  if (a) return a;
  const t = s.appContext;
  let e = l.get(t);
  e || (e = /* @__PURE__ */ new Map(), l.set(t, e));
  const p = r;
  let n = e.get(p);
  if (n || (n = i(), e.set(p, n)), !c.has(t)) {
    c.add(t);
    const u = s.appContext.app;
    u && u.onUnmount(() => {
      var f;
      for (const o of e.values())
        (f = o.dispose) == null || f.call(o);
      e.clear(), c.delete(t);
    });
  }
  return n;
}
export {
  x as u
};
//# sourceMappingURL=fallback-C2rdYrEX.js.map
