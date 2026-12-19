import { defineComponent as h, useAttrs as v, useId as b, openBlock as s, createBlock as $, unref as o, createSlots as k, withCtx as y, createElementVNode as c, mergeProps as B, createElementBlock as d, renderSlot as i, createTextVNode as V, toDisplayString as w, createCommentVNode as u, normalizeProps as C, guardReactiveProps as O } from "vue";
/* empty css                        */
import { u as E } from "./locale-Bp1LRC-T.js";
import { _ as S } from "./McOverlay.vue_vue_type_script_setup_true_lang-S8s1NGKl.js";
const N = ["aria-labelledby"], P = {
  key: 0,
  class: "mc-dialog__header"
}, A = ["id"], D = ["aria-label"], I = { class: "mc-dialog__body" }, M = {
  key: 1,
  class: "mc-dialog__actions"
}, U = /* @__PURE__ */ h({
  inheritAttrs: !1,
  __name: "McDialog",
  props: {
    modelValue: { type: Boolean, default: !1 },
    title: {},
    teleport: { type: [String, Boolean], default: "body" },
    closeOnOverlay: { type: Boolean, default: !0 },
    closeOnEscape: { type: Boolean, default: !0 },
    persistent: { type: Boolean, default: !1 },
    showClose: { type: Boolean, default: !0 },
    width: { default: 520 }
  },
  emits: ["update:modelValue", "close"],
  setup(e, { emit: f }) {
    const n = f, p = v(), m = b(), g = E(), r = () => {
      n("update:modelValue", !1);
    };
    return (t, l) => (s(), $(o(S), {
      "model-value": e.modelValue,
      teleport: e.teleport,
      "close-on-overlay": e.closeOnOverlay,
      "close-on-escape": e.closeOnEscape,
      persistent: e.persistent,
      "location-strategy": "static",
      "scroll-strategy": "block",
      "focus-strategy": "trap",
      scrim: !0,
      "onUpdate:modelValue": l[0] || (l[0] = (a) => n("update:modelValue", a)),
      onClose: l[1] || (l[1] = (a) => n("close"))
    }, k({
      default: y(() => [
        c("section", B(o(p), {
          class: "mc-dialog",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": e.title ? o(m) : void 0,
          style: { "--mc-dialog-width": typeof e.width == "number" ? `${e.width}px` : e.width }
        }), [
          e.title || t.$slots.title ? (s(), d("header", P, [
            c("h2", {
              id: o(m),
              class: "mc-dialog__title"
            }, [
              i(t.$slots, "title", {}, () => [
                V(w(e.title), 1)
              ])
            ], 8, A),
            e.showClose ? (s(), d("button", {
              key: 0,
              type: "button",
              class: "mc-dialog__close",
              "aria-label": o(g).t("close"),
              onClick: r
            }, " × ", 8, D)) : u("", !0)
          ])) : u("", !0),
          c("div", I, [
            i(t.$slots, "default", { close: r })
          ]),
          t.$slots.actions ? (s(), d("footer", M, [
            i(t.$slots, "actions", { close: r })
          ])) : u("", !0)
        ], 16, N)
      ]),
      _: 2
    }, [
      t.$slots.activator ? {
        name: "activator",
        fn: y((a) => [
          i(t.$slots, "activator", C(O(a)))
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["model-value", "teleport", "close-on-overlay", "close-on-escape", "persistent"]));
  }
});
export {
  U as _
};
//# sourceMappingURL=McDialog.vue_vue_type_script_setup_true_lang-BCXJrqhy.js.map
