import { defineComponent as B, computed as c, openBlock as s, createBlock as r, unref as n, mergeProps as m, withCtx as g, createElementVNode as d, createCommentVNode as b, createElementBlock as $, renderSlot as z } from "vue";
/* empty css                        */
import { useSound as A } from "../composables/useSound.js";
import { u as C } from "./defaults-BxIyRFlb.js";
import { u as M } from "./attrs-DQw-WCKa.js";
import { _ as S } from "./McIcon.vue_vue_type_script_setup_true_lang-uSKsHcM_.js";
import { _ as x } from "./McTooltip.vue_vue_type_script_setup_true_lang-BWNtQ5f9.js";
const D = ["type", "disabled", "aria-busy"], E = { class: "mc-button__content" }, N = {
  key: 1,
  class: "mc-button__spinner",
  "aria-hidden": "true"
}, F = /* @__PURE__ */ B({
  inheritAttrs: !1,
  __name: "McButton",
  props: {
    variant: {},
    size: {},
    disabled: { type: Boolean },
    loading: { type: Boolean },
    icon: {},
    tip: {},
    color: {},
    type: {}
  },
  emits: ["click"],
  setup(t, { emit: f }) {
    const { playSoundType: p } = A(), a = t, v = f, { rootAttrs: y, controlAttrs: k } = M(), e = C("McButton"), l = c(() => a.variant ?? e.variant ?? "normal"), _ = c(() => a.size ?? e.size ?? "middle"), u = c(() => a.disabled ?? e.disabled ?? !1), o = c(() => a.loading ?? e.loading ?? !1);
    function h(i) {
      u.value || o.value || (p(l.value), v("click", i));
    }
    return (i, V) => (s(), r(n(x), m(n(y), {
      content: t.tip,
      disabled: !t.tip
    }), {
      default: g(() => [
        d("button", m(n(k), {
          class: ["mc-button", [
            `mc-button--${l.value}`,
            `mc-button--${_.value}`,
            { "mc-button--loading": o.value, "mc-button--custom": t.color }
          ]],
          style: t.color ? { "--mc-button-color": t.color } : void 0,
          type: t.type ?? n(e).type ?? "button",
          disabled: u.value || o.value,
          "aria-busy": o.value || void 0,
          onClick: h
        }), [
          d("span", E, [
            t.icon ? (s(), r(n(S), {
              key: 0,
              name: t.icon,
              class: "mc-button__icon"
            }, null, 8, ["name"])) : b("", !0),
            o.value ? (s(), $("span", N)) : b("", !0),
            z(i.$slots, "default")
          ])
        ], 16, D)
      ]),
      _: 3
    }, 16, ["content", "disabled"]));
  }
});
export {
  F as _
};
//# sourceMappingURL=McButton.vue_vue_type_script_setup_true_lang-PkEzJYjh.js.map
