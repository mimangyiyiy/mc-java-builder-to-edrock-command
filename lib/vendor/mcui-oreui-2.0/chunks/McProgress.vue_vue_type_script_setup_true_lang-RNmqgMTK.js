import { defineComponent as b, computed as t, openBlock as r, createElementBlock as o, mergeProps as u, unref as l, createElementVNode as s, toDisplayString as d, createCommentVNode as v, normalizeStyle as x } from "vue";
/* empty css                        */
import { u as p } from "./attrs-DQw-WCKa.js";
const y = {
  key: 0,
  class: "mc-progress__header"
}, w = { class: "mc-progress__label" }, k = {
  key: 0,
  class: "mc-progress__value"
}, M = ["aria-valuemax", "aria-valuenow", "aria-label"], N = /* @__PURE__ */ b({
  inheritAttrs: !1,
  __name: "McProgress",
  props: {
    value: { default: 0 },
    max: { default: 100 },
    label: {},
    showValue: { type: Boolean, default: !0 },
    indeterminate: { type: Boolean, default: !1 },
    variant: { default: "normal" },
    color: {}
  },
  setup(e) {
    const a = e, n = t(() => {
      if (a.indeterminate) return 100;
      const i = Number.isFinite(a.max) && a.max > 0 ? a.max : 100, m = a.value / i * 100;
      return Math.max(0, Math.min(m, 100));
    }), g = t(() => `${Math.round(n.value)}%`), h = t(() => a.color ? { "--mc-progress-color": a.color } : void 0), { rootAttrs: f, controlAttrs: c } = p();
    return (i, m) => (r(), o("div", u(l(f), {
      class: ["mc-progress", [`mc-progress--${e.variant}`, { "mc-progress--indeterminate": e.indeterminate, "mc-progress--custom": e.color }]]
    }), [
      e.label || e.showValue ? (r(), o("div", y, [
        s("span", w, d(e.label), 1),
        e.showValue ? (r(), o("span", k, d(e.indeterminate ? "..." : g.value), 1)) : v("", !0)
      ])) : v("", !0),
      s("div", u(l(c), {
        class: "mc-progress__track",
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": e.max,
        "aria-valuenow": e.indeterminate ? void 0 : e.value,
        "aria-label": l(c)["aria-label"] || e.label || "progress"
      }), [
        s("div", {
          class: "mc-progress__bar",
          style: x([{ width: n.value + "%" }, h.value])
        }, null, 4)
      ], 16, M)
    ], 16));
  }
});
export {
  N as _
};
//# sourceMappingURL=McProgress.vue_vue_type_script_setup_true_lang-RNmqgMTK.js.map
