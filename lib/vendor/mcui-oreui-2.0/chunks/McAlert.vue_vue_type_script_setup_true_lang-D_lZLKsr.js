import { defineComponent as m, openBlock as t, createElementBlock as l, normalizeClass as d, createElementVNode as u, renderSlot as r, createCommentVNode as s, unref as _ } from "vue";
/* empty css                        */
import { u as f } from "./locale-Bp1LRC-T.js";
const p = ["role"], v = { class: "mc-alert__content" }, b = {
  key: 0,
  class: "mc-alert__title"
}, k = {
  key: 1,
  class: "mc-alert__text"
}, $ = ["aria-label"], E = /* @__PURE__ */ m({
  __name: "McAlert",
  props: {
    variant: { default: "info" },
    closable: { type: Boolean, default: !1 }
  },
  emits: ["close"],
  setup(o, { emit: n }) {
    const c = n, i = f();
    return (e, a) => (t(), l("div", {
      class: d(["mc-alert", `mc-alert--${o.variant}`]),
      role: o.variant === "error" ? "alert" : "status"
    }, [
      u("div", v, [
        e.$slots.title ? (t(), l("strong", b, [
          r(e.$slots, "title")
        ])) : s("", !0),
        e.$slots.default ? (t(), l("div", k, [
          r(e.$slots, "default")
        ])) : s("", !0)
      ]),
      o.closable ? (t(), l("button", {
        key: 0,
        type: "button",
        class: "mc-alert__close",
        "aria-label": _(i).t("close"),
        onClick: a[0] || (a[0] = (y) => c("close"))
      }, " × ", 8, $)) : s("", !0)
    ], 10, p));
  }
});
export {
  E as _
};
//# sourceMappingURL=McAlert.vue_vue_type_script_setup_true_lang-D_lZLKsr.js.map
