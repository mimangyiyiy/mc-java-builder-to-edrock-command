import { defineComponent as b, openBlock as n, createBlock as c, unref as o, mergeProps as a, withCtx as p, createElementVNode as f, createCommentVNode as k, renderSlot as y } from "vue";
/* empty css                        */
import { useSound as A } from "../composables/useSound.js";
import { u as _ } from "./attrs-DQw-WCKa.js";
import { _ as h } from "./McIcon.vue_vue_type_script_setup_true_lang-uSKsHcM_.js";
import { _ as B } from "./McTooltip.vue_vue_type_script_setup_true_lang-BWNtQ5f9.js";
const C = ["disabled"], v = /* @__PURE__ */ b({
  inheritAttrs: !1,
  __name: "McAppbarButton",
  props: {
    disabled: { type: Boolean, default: !1 },
    icon: {},
    tip: {},
    color: {}
  },
  emits: ["click"],
  setup(t, { emit: i }) {
    const { playSound: r } = A(), l = t, s = i, { rootAttrs: m, controlAttrs: d } = _();
    function u(e) {
      l.disabled || (r("click"), s("click", e));
    }
    return (e, S) => (n(), c(o(B), a(o(m), {
      class: "mc-appbar-button__tooltip",
      content: t.tip,
      disabled: !t.tip
    }), {
      default: p(() => [
        f("button", a(o(d), {
          class: "mc-appbar-button",
          type: "button",
          disabled: t.disabled,
          style: t.color ? { "--mc-appbar-button-color": t.color } : void 0,
          onClick: u
        }), [
          t.icon ? (n(), c(o(h), {
            key: 0,
            name: t.icon,
            class: "mc-appbar-button__icon"
          }, null, 8, ["name"])) : k("", !0),
          y(e.$slots, "default")
        ], 16, C)
      ]),
      _: 3
    }, 16, ["content", "disabled"]));
  }
});
export {
  v as _
};
//# sourceMappingURL=McAppbarButton.vue_vue_type_script_setup_true_lang-CNdX9TR0.js.map
