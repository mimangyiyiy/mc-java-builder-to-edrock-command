import { defineComponent as V, useAttrs as C, ref as m, openBlock as E, createBlock as w, unref as y, withCtx as b, createElementVNode as W, mergeProps as B, renderSlot as p, normalizeProps as O, guardReactiveProps as R, nextTick as $ } from "vue";
/* empty css                        */
import { _ as P } from "./McOverlay.vue_vue_type_script_setup_true_lang-S8s1NGKl.js";
const M = /* @__PURE__ */ V({
  inheritAttrs: !1,
  __name: "McMenu",
  props: {
    modelValue: { type: Boolean, default: !1 },
    teleport: { type: [String, Boolean], default: "body" },
    closeOnContentClick: { type: Boolean, default: !0 },
    location: { default: "bottom start" },
    offset: { default: 6 },
    minWidth: { default: 180 }
  },
  emits: ["update:modelValue"],
  setup(n, { emit: k }) {
    const h = n, u = k, g = C(), f = m(null), s = m(null);
    let l = -1;
    function c() {
      return s.value ? Array.from(
        s.value.querySelectorAll(
          '[role="menuitem"],button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])'
        )
      ).filter((e) => e.getAttribute("aria-disabled") !== "true" && !e.hasAttribute("disabled")) : [];
    }
    function r(e) {
      const t = c();
      t.length && (l = (e + t.length) % t.length, t.forEach((o, a) => {
        o.hasAttribute("role") || o.setAttribute("role", "menuitem"), o.tabIndex = a === l ? 0 : -1;
      }), t[l].focus());
    }
    async function A() {
      await $(), r(0);
    }
    function v(e) {
      var a, i, d;
      const t = c(), o = t.indexOf(document.activeElement);
      if (e.key === "ArrowDown") r((o < 0 ? l : o) + 1);
      else if (e.key === "ArrowUp") r((o < 0 ? l : o) - 1);
      else if (e.key === "Home") r(0);
      else if (e.key === "End") r(t.length - 1);
      else if (e.key === "Enter" || e.key === " ") (a = document.activeElement) == null || a.click();
      else if (e.key === "Tab") {
        (d = (i = f.value) == null ? void 0 : i.closeWithoutRestore) == null || d.call(i), u("update:modelValue", !1);
        return;
      } else return;
      e.preventDefault();
    }
    function x(e) {
      if (!h.closeOnContentClick) return;
      const t = e.target.closest('[role="menuitem"],button,a');
      t && t.getAttribute("aria-disabled") !== "true" && u("update:modelValue", !1);
    }
    return (e, t) => (E(), w(y(P), {
      ref_key: "overlayRef",
      ref: f,
      "model-value": n.modelValue,
      teleport: n.teleport,
      "location-strategy": "connected",
      location: n.location,
      offset: n.offset,
      scrim: !1,
      "close-on-overlay": !0,
      "scroll-strategy": "reposition",
      "focus-strategy": "restore",
      transition: "mc-menu-transition",
      onAfterEnter: A,
      "onUpdate:modelValue": t[0] || (t[0] = (o) => u("update:modelValue", o))
    }, {
      activator: b((o) => [
        p(e.$slots, "activator", O(R(o)))
      ]),
      default: b(() => [
        W("div", B(y(g), {
          ref_key: "menu",
          ref: s,
          class: "mc-menu",
          role: "menu",
          style: { minWidth: typeof n.minWidth == "number" ? `${n.minWidth}px` : n.minWidth },
          onKeydown: v,
          onClick: x
        }), [
          p(e.$slots, "default")
        ], 16)
      ]),
      _: 3
    }, 8, ["model-value", "teleport", "location", "offset"]));
  }
});
export {
  M as _
};
//# sourceMappingURL=McMenu.vue_vue_type_script_setup_true_lang-CjLgW83-.js.map
