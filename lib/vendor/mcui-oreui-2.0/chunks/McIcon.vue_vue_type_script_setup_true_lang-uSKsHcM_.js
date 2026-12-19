import { defineComponent as O, useAttrs as J, useSlots as Q, computed as n, ref as D, watch as T, onBeforeUnmount as Y, openBlock as x, createElementBlock as S, mergeProps as _, unref as b, createBlock as q, resolveDynamicComponent as Z, createCommentVNode as ee, h as ae } from "vue";
/* empty css                        */
import { u as oe, i as A } from "./icons-D3mcXWP4.js";
const ne = 128, s = /* @__PURE__ */ new Map();
function te(r) {
  const c = s.get(r);
  if (c !== void 0)
    return s.delete(r), s.set(r, c), c;
}
function le(r, c) {
  for (s.delete(r), s.set(r, c); s.size > ne; ) s.delete(s.keys().next().value);
}
const ie = ["src", "alt", "role", "aria-label", "aria-hidden"], re = ["role", "aria-label", "aria-hidden"], ce = ["role", "aria-label", "aria-hidden"], de = /* @__PURE__ */ O({
  inheritAttrs: !1,
  __name: "McIcon",
  props: {
    name: {},
    path: {},
    viewBox: { default: "0 0 24 24" },
    size: { default: 24 },
    color: {},
    pixelSize: { default: 24 }
  },
  setup(r) {
    function c(a) {
      var l;
      return ae(a.name, a.attrs ?? {}, (l = a.children) == null ? void 0 : l.map(c));
    }
    const G = O({
      name: "McIconNodeRenderer",
      props: { node: { type: Object, required: !0 } },
      setup(a) {
        return () => c(a.node);
      }
    }), e = r, m = J(), B = Q(), H = oe(), K = n(() => {
      var l;
      return e.name ? e.name.trim() : ((l = B.default) == null ? void 0 : l.call(B).map((d) => String(d.children ?? "")).join("").trim()) ?? "";
    }), $ = n(() => !!e.path), t = D(""), u = D(!1), V = n(() => !!e.color);
    let y = 0, p = "", z = !1;
    function M(a) {
      return a.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    function R() {
      p && (URL.revokeObjectURL(p), p = "");
    }
    function W() {
      const a = ++y;
      if (R(), t.value = "", u.value = !1, !$.value || typeof window > "u") return;
      const l = e.color || "#ffffff", d = `${e.path}:${e.viewBox}:${l}:${e.pixelSize}`, f = te(d);
      if (f) {
        t.value = f;
        return;
      }
      const i = Math.min(Math.max(Math.round(e.pixelSize), 1), 512), X = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${M(e.viewBox)}" width="${i}" height="${i}"><path d="${M(e.path ?? "")}" fill="${M(l)}" stroke="none" shape-rendering="crispEdges"/></svg>`, w = new Image(), F = new Blob([X], { type: "image/svg+xml;charset=utf-8" }), k = URL.createObjectURL(F);
      p = k;
      const g = () => {
        URL.revokeObjectURL(k), p === k && (p = "");
      };
      w.onload = () => {
        if (z || a !== y) {
          g();
          return;
        }
        const I = document.createElement("canvas");
        I.width = i, I.height = i;
        const C = I.getContext("2d");
        if (!C) {
          u.value = !0, g();
          return;
        }
        C.imageSmoothingEnabled = !1, C.drawImage(w, 0, 0, i, i);
        const N = I.toDataURL("image/png");
        le(d, N), t.value = N, g();
      }, w.onerror = () => {
        if (z || a !== y) {
          g();
          return;
        }
        u.value = !0, g();
      }, w.src = k;
    }
    T([() => e.path, () => e.color, () => e.pixelSize, () => e.viewBox], W, {
      immediate: !0
    }), Y(() => {
      z = !0, y += 1, R();
    });
    const U = n(() => H.get(K.value)), v = n(() => A(U.value) ? U.value : void 0), L = n(() => {
      const a = U.value;
      return a && !A(a) ? a : void 0;
    }), P = n(() => {
      var a;
      return ((a = v.value) == null ? void 0 : a.colorable) ?? !1;
    }), h = n(() => typeof e.size == "number" ? `${e.size}px` : e.size), j = n(() => ({
      "--mc-icon-size": h.value,
      "--mc-icon-color": P.value && e.color ? e.color : void 0
    })), o = n(() => typeof m["aria-label"] == "string" ? m["aria-label"] : void 0), E = n(() => o.value ? void 0 : "true");
    return (a, l) => {
      var d, f, i;
      return $.value && V.value ? (x(), S("img", _({ key: 0 }, b(m), {
        src: t.value || "",
        alt: o.value || "",
        class: ["mc-icon mc-icon--pixel", { "mc-icon--missing": u.value || !t.value }],
        style: { width: h.value, height: h.value },
        role: o.value ? "img" : void 0,
        "aria-label": o.value,
        "aria-hidden": !u.value && !o.value ? "true" : void 0
      }), null, 16, ie)) : $.value ? (x(), S("span", _({ key: 1 }, b(m), {
        class: ["mc-icon mc-icon--pixel-mask", { "mc-icon--missing": u.value || !t.value }],
        style: {
          width: h.value,
          height: h.value,
          WebkitMaskImage: t.value ? `url(${t.value})` : void 0,
          maskImage: t.value ? `url(${t.value})` : void 0
        },
        role: o.value ? "img" : void 0,
        "aria-label": o.value,
        "aria-hidden": !u.value && !o.value ? "true" : void 0
      }), null, 16, re)) : L.value ? (x(), q(Z(L.value), _({ key: 2 }, b(m), {
        class: "mc-icon",
        style: j.value,
        role: o.value ? "img" : void 0,
        "aria-label": o.value,
        "aria-hidden": E.value
      }), null, 16, ["style", "role", "aria-label", "aria-hidden"])) : (x(), S("span", _({ key: 3 }, b(m), {
        class: ["mc-icon", {
          "mc-icon--missing": !v.value,
          "mc-icon--normal": ((d = v.value) == null ? void 0 : d.type) === "normal",
          "mc-icon--key": ((f = v.value) == null ? void 0 : f.type) === "key",
          "mc-icon--x": ((i = v.value) == null ? void 0 : i.type) === "x",
          "mc-icon--colorable": P.value
        }],
        style: j.value,
        role: o.value ? "img" : void 0,
        "aria-label": o.value,
        "aria-hidden": E.value
      }), [
        v.value ? (x(), q(b(G), {
          key: 0,
          node: v.value.node
        }, null, 8, ["node"])) : ee("", !0)
      ], 16, ce));
    };
  }
});
export {
  de as _
};
//# sourceMappingURL=McIcon.vue_vue_type_script_setup_true_lang-uSKsHcM_.js.map
