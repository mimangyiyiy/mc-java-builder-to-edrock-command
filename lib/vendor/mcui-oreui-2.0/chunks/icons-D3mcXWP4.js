import { u as g } from "./fallback-C2rdYrEX.js";
const y = Symbol.for("mcui:icons"), I = {
  svg: /* @__PURE__ */ new Set(["xmlns", "width", "height", "viewBox", "shape-rendering"]),
  path: /* @__PURE__ */ new Set(["d", "fill", "fill-opacity", "shape-rendering"]),
  image: /* @__PURE__ */ new Set(["width", "height", "x", "y", "href"])
};
function d(e, c = !1) {
  var i;
  if (!e || !["svg", "path", "image"].includes(e.name))
    throw new TypeError("McIcon nodes only support svg, path and image");
  if (c && e.name !== "svg") throw new TypeError("A McIcon definition must have an svg root node");
  for (const [n, f] of Object.entries(e.attrs ?? {})) {
    if (/^on/i.test(n) || !I[e.name].has(n))
      throw new TypeError(`Unsafe McIcon ${e.name} attribute: ${n}`);
    const t = String(f);
    if (/javascript:|(?:^|\W)url\s*\(/i.test(t)) throw new TypeError(`Unsafe McIcon attribute value: ${n}`);
    if (e.name === "image" && n === "href" && !/^data:image\/png;base64,[a-z0-9+/=]+$/i.test(t))
      throw new TypeError("McIcon image href must be an embedded PNG data URL");
  }
  if (e.name !== "svg" && ((i = e.children) != null && i.length))
    throw new TypeError(`McIcon ${e.name} nodes cannot have children`);
  for (const n of e.children ?? []) {
    if (n.name === "svg") throw new TypeError("Nested McIcon svg nodes are not allowed");
    d(n);
  }
}
function w(e) {
  if (!a(e)) throw new TypeError("McIcon definitions must use a structured node");
  d(e.node, !0);
}
function l(e = {}) {
  const c = {};
  for (const [t, s] of Object.entries(e.sets ?? {})) {
    const o = { ...s.icons ?? {} };
    for (const r of Object.values(o)) {
      if (typeof r == "string") throw new TypeError("Raw SVG strings are not supported by McIcon");
      a(r) && w(r);
    }
    c[t] = { ...s, icons: o };
  }
  const i = { ...e.aliases ?? {} }, n = e.defaultSet ?? "mc";
  return {
    defaultSet: n,
    aliases: i,
    sets: c,
    get(t) {
      var u, h;
      const s = t == null ? void 0 : t.trim();
      if (!s) return;
      const o = i[s] ?? s, r = o.indexOf(":"), m = r > 0 ? o.slice(0, r) : n, p = r > 0 ? o.slice(r + 1) : o;
      return (h = (u = c[m]) == null ? void 0 : u.icons) == null ? void 0 : h[p];
    },
    register(t, s) {
      for (const r of Object.values(s)) {
        if (typeof r == "string") throw new TypeError("Raw SVG strings are not supported by McIcon");
        a(r) && w(r);
      }
      const o = c[t] ?? {};
      c[t] = { ...o, icons: { ...o.icons ?? {}, ...s } };
    },
    names(t = n) {
      var s;
      return Object.keys(((s = c[t]) == null ? void 0 : s.icons) ?? {}).sort();
    }
  };
}
const b = l();
function v() {
  return g(y, l);
}
function a(e) {
  return !!(e && typeof e == "object" && "node" in e);
}
export {
  l as c,
  b as d,
  a as i,
  y as m,
  v as u
};
//# sourceMappingURL=icons-D3mcXWP4.js.map
