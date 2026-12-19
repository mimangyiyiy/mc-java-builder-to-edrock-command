import { isVNode as b, cloneVNode as h } from "vue";
import { u as g } from "./fallback-C2rdYrEX.js";
const D = Symbol.for("mcui:defaults");
function A(e = {}, t) {
  const n = {
    options: e,
    parent: t,
    get(r, i, u) {
      var c, o, s;
      if (u !== void 0) return u;
      const f = (o = (c = n.options.components) == null ? void 0 : c[r]) == null ? void 0 : o[i];
      if (f !== void 0) return f;
      const l = (s = n.options.global) == null ? void 0 : s[i];
      return l !== void 0 ? l : t == null ? void 0 : t.get(r, i);
    },
    component(r) {
      var i;
      return {
        ...(t == null ? void 0 : t.component(r)) ?? {},
        ...n.options.global ?? {},
        ...((i = n.options.components) == null ? void 0 : i[r]) ?? {}
      };
    }
  };
  return n;
}
function M(e) {
  const t = g(D, A);
  return e ? t.component(e) : t;
}
function p(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}
function _(e) {
  if (!e.type || typeof e.type == "string" || typeof e.type == "symbol") return;
  const t = e.type;
  return t.name ?? t.__name;
}
function K(e, t) {
  if (!e.type || typeof e.type == "string" || typeof e.type == "symbol") return !1;
  const n = e.type.props;
  return Array.isArray(n) ? n.includes(t) || n.includes(p(t)) : !!(n && (t in n || p(t) in n));
}
function y(e, t) {
  return (Array.isArray(e) ? e : [e]).map((r) => {
    if (!b(r)) return r;
    const i = r.__mcDefaultKeys ?? /* @__PURE__ */ new Set(), u = _(r), f = {}, l = new Set(i);
    if (u)
      for (const [o, s] of Object.entries(t.component(u))) {
        if (!K(r, o)) continue;
        !((o in (r.props ?? {}) || p(o) in (r.props ?? {})) && !i.has(o)) && s !== void 0 && (f[o] = s, l.add(o));
      }
    const c = h(r, f);
    if (c.__mcDefaultKeys = l, Array.isArray(r.children))
      c.children = y(r.children, t);
    else if (r.children && typeof r.children == "object") {
      const o = r.children;
      c.children = Object.fromEntries(
        Object.entries(o).map(([s, a]) => [
          s,
          typeof a == "function" ? (...m) => y(a(...m), t) : a
        ])
      );
    }
    return c;
  });
}
export {
  y as a,
  A as c,
  D as m,
  M as u
};
//# sourceMappingURL=defaults-BxIyRFlb.js.map
