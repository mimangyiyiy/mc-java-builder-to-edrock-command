import { defineComponent as le, ref as v, computed as w, watch as W, onMounted as ie, onBeforeUnmount as re, openBlock as P, createElementBlock as H, Fragment as ue, renderSlot as K, createBlock as se, Teleport as ce, createVNode as de, Transition as fe, withCtx as ve, mergeProps as q, unref as h, createElementVNode as me, createCommentVNode as pe, nextTick as N } from "vue";
/* empty css                        */
import { u as ye, c as ge } from "./overlay-BG-sdcHd.js";
import { u as we } from "./locale-Bp1LRC-T.js";
import { u as he } from "./theme-DtHmUaZF.js";
import { u as be } from "./attrs-DQw-WCKa.js";
const Se = ["dir"], Ee = ["data-location"], G = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', Oe = /* @__PURE__ */ le({
  inheritAttrs: !1,
  __name: "McOverlay",
  props: {
    modelValue: { type: Boolean, default: !1 },
    teleport: { type: [String, Boolean], default: "body" },
    locationStrategy: { default: "static" },
    location: { default: "bottom start" },
    offset: { default: 0 },
    boundaryPadding: { default: 8 },
    matchWidth: { type: Boolean, default: !1 },
    scrollStrategy: { default: "block" },
    focusStrategy: { default: "trap" },
    closeOnOverlay: { type: Boolean, default: !0 },
    closeOnEscape: { type: Boolean, default: !0 },
    persistent: { type: Boolean, default: !1 },
    scrim: { type: [Boolean, String], default: !0 },
    transition: { default: "mc-overlay-fade" }
  },
  emits: ["update:modelValue", "open", "close", "afterEnter"],
  setup(d, { expose: U, emit: X }) {
    const t = d, m = X, { rootAttrs: Y, controlAttrs: _ } = be(), u = ye(), A = we(), M = he(), a = v(null), l = v(null), i = v(null), b = v(2e3), S = v({ top: 0, left: 0, location: t.location }), x = v(!1), C = v(!1), j = w(() => t.teleport === !1 || !C.value), J = w(() => t.teleport === !1 ? "body" : t.teleport), s = w(() => t.locationStrategy === "connected");
    let f, T = 0, E = [], p = !1, y = 0, O = !0;
    function Q(e) {
      if (typeof window > "u") return [];
      const o = [window];
      let n = e == null ? void 0 : e.parentElement;
      for (; n; ) {
        const r = window.getComputedStyle(n);
        /(auto|scroll|overlay)/.test(`${r.overflow}${r.overflowX}${r.overflowY}`) && o.push(n), n = n.parentElement;
      }
      return o;
    }
    function k() {
      if (!s.value || !l.value || !a.value || typeof window > "u") return;
      const e = l.value.getBoundingClientRect(), o = a.value.getBoundingClientRect();
      S.value = ge({
        activator: e,
        content: { width: o.width, height: o.height },
        viewport: { width: window.innerWidth, height: window.innerHeight },
        location: t.location,
        offset: t.offset,
        padding: t.boundaryPadding,
        rtl: A.isRtl.value
      }), x.value = !0;
    }
    function g() {
      typeof window > "u" || (window.cancelAnimationFrame(T), T = window.requestAnimationFrame(k));
    }
    function Z() {
      var o, n;
      if (t.focusStrategy !== "trap") return;
      (n = ((o = a.value) == null ? void 0 : o.querySelector(`[autofocus],${G}`)) ?? a.value) == null || n.focus({ preventScroll: !0 });
    }
    function c() {
      t.persistent || m("update:modelValue", !1);
    }
    function R(e) {
      (e == null ? void 0 : e.currentTarget) instanceof HTMLElement && (l.value = e.currentTarget), m("update:modelValue", !t.modelValue);
    }
    function $(e) {
      const o = e instanceof HTMLElement ? e : e == null ? void 0 : e.currentTarget;
      o instanceof HTMLElement && (l.value = o), m("update:modelValue", !0);
    }
    function ee(e) {
      !s.value && e.target === e.currentTarget && t.closeOnOverlay && c();
    }
    function z(e) {
      var n, r;
      if (!s.value || !t.closeOnOverlay) return;
      const o = e.target;
      !((n = a.value) != null && n.contains(o)) && !((r = l.value) != null && r.contains(o)) && c();
    }
    function L(e) {
      if (!t.modelValue || !i.value || !u.isTop(i.value)) return;
      if (e.key === "Escape" && t.closeOnEscape) {
        e.preventDefault(), c();
        return;
      }
      if (e.key !== "Tab" || t.focusStrategy !== "trap" || !a.value) return;
      const o = Array.from(a.value.querySelectorAll(G));
      if (!o.length) {
        e.preventDefault(), a.value.focus();
        return;
      }
      const n = o[0], r = o.at(-1), V = document.activeElement;
      if (!a.value.contains(V)) {
        e.preventDefault(), (e.shiftKey ? r : n).focus();
        return;
      }
      e.shiftKey && (V === n || V === a.value) ? (e.preventDefault(), r.focus()) : !e.shiftKey && V === r && (e.preventDefault(), n.focus());
    }
    function D() {
      t.scrollStrategy === "close" ? c() : t.scrollStrategy === "reposition" && g();
    }
    function te() {
      if (!(!s.value || typeof document > "u")) {
        B(), E = Q(l.value);
        for (const e of E) e.addEventListener("scroll", D, { passive: !0 });
        window.addEventListener("resize", g, { passive: !0 }), document.addEventListener("pointerdown", z), typeof ResizeObserver < "u" && (f = new ResizeObserver(g), l.value && f.observe(l.value), a.value && f.observe(a.value));
      }
    }
    function B() {
      for (const e of E) e.removeEventListener("scroll", D);
      E = [], typeof window < "u" && (window.removeEventListener("resize", g), window.cancelAnimationFrame(T)), typeof document < "u" && document.removeEventListener("pointerdown", z), f == null || f.disconnect(), f = void 0;
    }
    async function F(e) {
      !p || e !== y || !t.modelValue || !i.value || (t.scrollStrategy === "block" && u.lockScroll(), typeof document < "u" && document.addEventListener("keydown", L), await N(), await N(), !(e !== y || !p || !t.modelValue) && (k(), te(), Z(), m("afterEnter")));
    }
    function I(e = {}) {
      var n;
      const o = e.restore ?? O;
      O = !0, i.value && u.unregister(i.value), i.value = null, p ? (t.scrollStrategy === "block" && u.unlockScroll(), typeof document < "u" && document.removeEventListener("keydown", L), B(), o && t.focusStrategy !== "none" && ((n = l.value) == null || n.focus({ preventScroll: !0 }))) : typeof document < "u" && (document.removeEventListener("keydown", L), B());
    }
    W(
      () => t.modelValue,
      async (e) => {
        if (e) {
          const o = ++y, n = u.register(c);
          if (i.value = n.id, b.value = n.zIndex, x.value = !s.value, m("open"), !p) return;
          await F(o);
        } else i.value && (y += 1, I(), m("close"));
      },
      { immediate: !0 }
    ), W([() => t.location, () => t.offset, () => t.boundaryPadding], g, { deep: !0 }), ie(async () => {
      var e;
      p = !0, C.value = !0, u.mount(), i.value && (b.value = ((e = u.stack.find((o) => o.id === i.value)) == null ? void 0 : e.zIndex) ?? b.value, await F(y));
    }), re(() => {
      y += 1, !!i.value ? I({ restore: !1 }) : (typeof document < "u" && document.removeEventListener("keydown", L), B()), u.unmount(), p = !1;
    });
    const oe = w(() => ({
      "aria-expanded": String(t.modelValue),
      "aria-haspopup": s.value ? "menu" : "dialog",
      onClick: R
    })), ne = w(
      () => s.value ? {
        top: `${S.value.top}px`,
        left: `${S.value.left}px`,
        minWidth: t.matchWidth && l.value ? `${l.value.getBoundingClientRect().width}px` : void 0,
        visibility: x.value ? void 0 : "hidden"
      } : void 0
    );
    function ae() {
      O = !1, c();
    }
    return U({ content: a, activator: l, updatePosition: k, close: c, closeWithoutRestore: ae, open: $, toggle: R }), (e, o) => (P(), H(ue, null, [
      K(e.$slots, "activator", {
        props: oe.value,
        isActive: d.modelValue,
        toggle: R,
        open: $
      }),
      (P(), se(ce, {
        to: J.value,
        disabled: j.value
      }, [
        de(fe, { name: d.transition }, {
          default: ve(() => [
            d.modelValue ? (P(), H("div", q({ key: 0 }, h(Y), {
              class: ["mc-overlay", [h(M).classes.value, { "mc-overlay--connected": s.value, "mc-overlay--scrim": d.scrim }]],
              style: [h(M).styles.value, { zIndex: b.value, background: typeof d.scrim == "string" ? d.scrim : void 0 }],
              dir: h(A).dir.value,
              onMousedown: ee
            }), [
              me("div", q(h(_), {
                ref_key: "content",
                ref: a,
                class: "mc-overlay__content",
                "data-location": S.value.location,
                style: ne.value,
                tabindex: "-1"
              }), [
                K(e.$slots, "default", {
                  close: c,
                  updateLocation: k
                })
              ], 16, Ee)
            ], 16, Se)) : pe("", !0)
          ]),
          _: 3
        }, 8, ["name"])
      ], 8, ["to", "disabled"]))
    ], 64));
  }
});
export {
  Oe as _
};
//# sourceMappingURL=McOverlay.vue_vue_type_script_setup_true_lang-S8s1NGKl.js.map
