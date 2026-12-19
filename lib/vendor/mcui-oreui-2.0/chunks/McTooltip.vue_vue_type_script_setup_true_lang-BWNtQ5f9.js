import { defineComponent as T, useAttrs as b, ref as h, useId as _, useSlots as B, onBeforeUnmount as M, openBlock as V, createBlock as S, unref as r, withCtx as f, createElementVNode as p, renderSlot as m, createTextVNode as k, toDisplayString as E, mergeProps as F } from "vue";
/* empty css                        */
import { _ as P } from "./McOverlay.vue_vue_type_script_setup_true_lang-S8s1NGKl.js";
const $ = ["aria-describedby", "onMouseenter", "onFocusin"], x = ["id"], N = /* @__PURE__ */ T({
  inheritAttrs: !1,
  __name: "McTooltip",
  props: {
    content: {},
    placement: { default: "top" },
    location: { default: void 0 },
    disabled: { type: Boolean, default: !1 },
    delay: { default: 0 },
    teleport: { type: [String, Boolean], default: "body" }
  },
  setup(n) {
    const s = n, w = b(), o = h(!1), d = _(), y = B();
    let l = 0;
    function u(e, i) {
      if (s.disabled || !s.content && !y.content) return;
      const t = e.currentTarget instanceof HTMLElement ? e.currentTarget : void 0;
      if (typeof window > "u") {
        o.value = !0, i(t);
        return;
      }
      window.clearTimeout(l), l = window.setTimeout(() => {
        o.value = !0, i(t);
      }, s.delay);
    }
    function a() {
      typeof window < "u" && window.clearTimeout(l), o.value = !1;
    }
    function g(e) {
      e.key === "Escape" && a();
    }
    function v(e) {
      (e.pointerType === "touch" || e.pointerType === "pen") && a();
    }
    return M(() => {
      typeof window < "u" && window.clearTimeout(l);
    }), (e, i) => (V(), S(r(P), {
      modelValue: o.value,
      "onUpdate:modelValue": i[0] || (i[0] = (t) => o.value = t),
      teleport: n.teleport,
      "location-strategy": "connected",
      location: n.location || { left: "start", right: "end", top: "top", bottom: "bottom" }[n.placement],
      offset: 8,
      scrim: !1,
      "close-on-overlay": !1,
      "close-on-escape": !1,
      "scroll-strategy": "reposition",
      "focus-strategy": "none",
      transition: "mc-tooltip-transition"
    }, {
      activator: f(({ open: t }) => [
        p("span", F(r(w), {
          class: "mc-tooltip mc-tooltip__trigger",
          "aria-describedby": o.value ? r(d) : void 0,
          onMouseenter: (c) => u(c, t),
          onMouseleave: a,
          onFocusin: (c) => u(c, t),
          onFocusout: a,
          onKeydown: g,
          onPointerdown: v
        }), [
          m(e.$slots, "default")
        ], 16, $)
      ]),
      default: f(() => [
        p("div", {
          id: r(d),
          class: "mc-tooltip__content",
          role: "tooltip"
        }, [
          m(e.$slots, "content", {}, () => [
            k(E(n.content), 1)
          ])
        ], 8, x)
      ]),
      _: 3
    }, 8, ["modelValue", "teleport", "location"]));
  }
});
export {
  N as _
};
//# sourceMappingURL=McTooltip.vue_vue_type_script_setup_true_lang-BWNtQ5f9.js.map
