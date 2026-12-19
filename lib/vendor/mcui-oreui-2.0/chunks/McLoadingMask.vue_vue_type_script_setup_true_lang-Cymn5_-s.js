import { defineComponent as n, useAttrs as c, computed as d, openBlock as m, createBlock as u, Teleport as p, createElementVNode as l, mergeProps as f, unref as e, toDisplayString as g, createCommentVNode as b } from "vue";
/* empty css                        */
import { u as y } from "./locale-Bp1LRC-T.js";
import { u as _ } from "./theme-DtHmUaZF.js";
import { l as h } from "./Loading_white-CDDvDmr2.js";
const k = ["dir", "aria-label"], v = ["src"], x = { class: "mc-loading-mask__text" }, S = /* @__PURE__ */ n({
  inheritAttrs: !1,
  __name: "McLoadingMask",
  props: {
    modelValue: { type: Boolean, default: !0 },
    text: {},
    teleport: { type: [String, Boolean], default: "body" }
  },
  setup(t) {
    const r = t, a = c(), o = y(), s = _(), i = d(
      () => typeof a["aria-label"] == "string" ? a["aria-label"] : r.text || o.t("loading")
    );
    return (B, M) => t.modelValue ? (m(), u(p, {
      key: 0,
      to: t.teleport || "body",
      disabled: t.teleport === !1
    }, [
      l("div", f(e(a), {
        class: ["mc-loading-mask", e(s).classes.value],
        style: e(s).styles.value,
        dir: e(o).dir.value,
        role: "status",
        "aria-live": "polite",
        "aria-label": i.value
      }), [
        l("img", {
          class: "mc-loading-mask__spinner",
          src: e(h),
          alt: ""
        }, null, 8, v),
        l("span", x, g(t.text || e(o).t("loading")), 1)
      ], 16, k)
    ], 8, ["to", "disabled"])) : b("", !0);
  }
});
export {
  S as _
};
//# sourceMappingURL=McLoadingMask.vue_vue_type_script_setup_true_lang-Cymn5_-s.js.map
