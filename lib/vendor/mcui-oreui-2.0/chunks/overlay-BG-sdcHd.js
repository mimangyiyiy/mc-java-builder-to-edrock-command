import { reactive as I } from "vue";
import { u as S } from "./fallback-C2rdYrEX.js";
function D(n) {
  const { activator: e, content: o, viewport: f } = n, i = n.padding ?? 8, [d, t] = Array.isArray(n.offset) ? n.offset : [n.offset ?? 0, 0], r = n.rtl ?? !1, v = (n.location ?? "bottom start").split(" "), p = v[0], h = v[1], O = p === "start" ? r ? "right" : "left" : p === "end" ? r ? "left" : "right" : p, x = (s) => {
    let a = 0, u = 0;
    if (s === "top" || s === "bottom") {
      a = s === "top" ? e.top - o.height - d : e.bottom + d;
      const b = h ?? "center";
      b === "start" ? u = r ? e.right - o.width : e.left : b === "end" ? u = r ? e.left : e.right - o.width : u = e.left + (e.width - o.width) / 2, u += t;
    } else
      u = s === "left" ? e.left - o.width - d : e.right + d, h === "bottom" ? a = e.bottom - o.height : h === "top" ? a = e.top : a = e.top + (e.height - o.height) / 2, a += t;
    return { top: a, left: u };
  }, y = { top: "bottom", bottom: "top", left: "right", right: "left" };
  let c = O, l = x(c);
  const M = c === "top" ? i - l.top : c === "bottom" ? l.top + o.height - (f.height - i) : c === "left" ? i - l.left : l.left + o.width - (f.width - i);
  if (M > 0) {
    const s = x(y[c]);
    (c === "top" ? s.top + o.height - (f.height - i) : c === "bottom" ? i - s.top : c === "left" ? s.left + o.width - (f.width - i) : i - s.left) < M && (c = y[c], l = s);
  }
  l.top = Math.min(
    Math.max(l.top, i),
    Math.max(i, f.height - o.height - i)
  ), l.left = Math.min(
    Math.max(l.left, i),
    Math.max(i, f.width - o.width - i)
  );
  let g = c;
  return c === "left" && (g = r ? "end" : "start"), c === "right" && (g = r ? "start" : "end"), { ...l, location: `${g}${h ? ` ${h}` : ""}` };
}
const Z = Symbol.for("mcui:overlay"), k = /* @__PURE__ */ new WeakMap();
function w(n) {
  let e = k.get(n);
  return e || (e = { locks: 0, nextZIndex: 2e3, previousOverflow: "" }, k.set(n, e)), e;
}
function C() {
  const n = I([]);
  let e = 0, o = 0, f = 2e3;
  const i = () => {
    const t = w(document), r = t.nextZIndex;
    return t.nextZIndex += 10, r;
  }, d = () => {
    if (typeof document > "u" || e === 0) return;
    const t = w(document);
    e -= 1, t.locks = Math.max(0, t.locks - 1), t.locks === 0 && (document.documentElement.style.overflow = t.previousOverflow);
  };
  return {
    stack: n,
    register(t) {
      const r = typeof document > "u" || o === 0 ? f : i();
      (typeof document > "u" || o === 0) && (f += 10);
      const m = { id: Symbol("mc-overlay"), zIndex: r, close: t };
      return n.push(m), m;
    },
    unregister(t) {
      const r = n.findIndex((m) => m.id === t);
      r >= 0 && n.splice(r, 1);
    },
    isTop(t) {
      var r;
      return ((r = n.at(-1)) == null ? void 0 : r.id) === t;
    },
    closeTop() {
      var t;
      (t = n.at(-1)) == null || t.close();
    },
    lockScroll() {
      if (typeof document > "u") return;
      const t = w(document);
      t.locks === 0 && (t.previousOverflow = document.documentElement.style.overflow, document.documentElement.style.overflow = "hidden"), t.locks += 1, e += 1;
    },
    unlockScroll: d,
    mount() {
      if (o += 1, !(o !== 1 || typeof document > "u"))
        for (const t of n) t.zIndex = i();
    },
    unmount() {
      o = Math.max(0, o - 1);
    },
    dispose() {
      for (; e > 0; ) d();
      n.splice(0), o = 0;
    }
  };
}
function E() {
  return S(Z, C);
}
export {
  C as a,
  D as c,
  Z as m,
  E as u
};
//# sourceMappingURL=overlay-BG-sdcHd.js.map
