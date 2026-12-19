import { defineComponent as d, openBlock as p, createBlock as u, unref as e, mergeProps as i, withCtx as b, createElementVNode as f, createVNode as _ } from "vue";
/* empty css                        */
import { useSound as k } from "../composables/useSound.js";
import { u as A } from "./attrs-DQw-WCKa.js";
import { _ as h } from "./McIcon.vue_vue_type_script_setup_true_lang-uSKsHcM_.js";
import { _ as x } from "./McTooltip.vue_vue_type_script_setup_true_lang-BWNtQ5f9.js";
const y = ["disabled", "aria-label"], g = /* @__PURE__ */ d({
  inheritAttrs: !1,
  __name: "McAppbarIcon",
  props: {
    icon: {},
    disabled: { type: Boolean, default: !1 },
    tip: {}
  },
  emits: ["click"],
  setup(t, { emit: a }) {
    const { playSound: n } = k(), l = t, r = a, { rootAttrs: s, controlAttrs: o } = A();
    function m(c) {
      l.disabled || (n("click"), r("click", c));
    }
    return (c, B) => (p(), u(e(x), i(e(s), {
      class: "mc-appbar-icon__tooltip",
      content: t.tip,
      disabled: !t.tip
    }), {
      default: b(() => [
        f("button", i(e(o), {
          class: "mc-appbar-icon",
          type: "button",
          disabled: t.disabled,
          "aria-label": e(o)["aria-label"] || t.tip || t.icon || "Action",
          onClick: m
        }), [
          _(e(h), {
            name: t.icon,
            class: "mc-appbar-icon__icon"
          }, null, 8, ["name"])
        ], 16, y)
      ]),
      _: 1
    }, 16, ["content", "disabled"]));
  }
});
export {
  g as _
};
//# sourceMappingURL=McAppbarIcon.vue_vue_type_script_setup_true_lang-CUg33tpS.js.map
