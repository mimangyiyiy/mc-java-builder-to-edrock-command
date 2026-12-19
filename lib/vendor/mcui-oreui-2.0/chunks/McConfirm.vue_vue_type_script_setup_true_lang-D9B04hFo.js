import { defineComponent as y, openBlock as k, createBlock as v, unref as o, normalizeClass as x, withCtx as c, renderSlot as B, createElementVNode as h, createVNode as i, createTextVNode as r, toDisplayString as m } from "vue";
/* empty css                        */
import { u as w } from "./locale-Bp1LRC-T.js";
import { _ as f } from "./McButton.vue_vue_type_script_setup_true_lang-PkEzJYjh.js";
import { _ as T } from "./McDialog.vue_vue_type_script_setup_true_lang-BCXJrqhy.js";
const _ = { class: "mc-confirm__actions" }, b = /* @__PURE__ */ y({
  __name: "McConfirm",
  props: {
    modelValue: { type: Boolean, default: !1 },
    title: {},
    confirmText: {},
    cancelText: {},
    danger: { type: Boolean, default: !1 },
    showClose: { type: Boolean, default: !1 },
    stackActions: { type: Boolean, default: !1 },
    teleport: { type: [String, Boolean], default: "body" }
  },
  emits: ["update:modelValue", "confirm", "cancel", "close"],
  setup(e, { emit: d }) {
    const u = e, t = d, n = w();
    let l = !1;
    function p(a) {
      !a && u.modelValue && !l && t("cancel"), l = !1, t("update:modelValue", a);
    }
    function V() {
      l = !0, t("cancel"), t("update:modelValue", !1);
    }
    function C() {
      l = !0, t("confirm"), t("update:modelValue", !1);
    }
    return (a, s) => (k(), v(o(T), {
      class: x(["mc-confirm", { "mc-confirm--stack-actions": e.stackActions }]),
      "model-value": e.modelValue,
      title: e.title || o(n).t("confirm"),
      teleport: e.teleport,
      "close-on-overlay": !1,
      "show-close": e.showClose,
      "onUpdate:modelValue": p,
      onClose: s[0] || (s[0] = (g) => t("close"))
    }, {
      actions: c(() => [
        h("div", _, [
          i(o(f), {
            class: "mc-confirm__action",
            variant: "normal",
            onClick: V
          }, {
            default: c(() => [
              r(m(e.cancelText || o(n).t("cancel")), 1)
            ]),
            _: 1
          }),
          i(o(f), {
            class: "mc-confirm__action",
            variant: e.danger ? "error" : "primary",
            onClick: C
          }, {
            default: c(() => [
              r(m(e.confirmText || o(n).t("confirm")), 1)
            ]),
            _: 1
          }, 8, ["variant"])
        ])
      ]),
      default: c(() => [
        B(a.$slots, "default")
      ]),
      _: 3
    }, 8, ["class", "model-value", "title", "teleport", "show-close"]));
  }
});
export {
  b as _
};
//# sourceMappingURL=McConfirm.vue_vue_type_script_setup_true_lang-D9B04hFo.js.map
