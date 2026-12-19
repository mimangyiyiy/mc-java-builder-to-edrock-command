import { defineComponent as l, useAttrs as c, computed as d, openBlock as m, createElementBlock as p, mergeProps as u, unref as h, createElementVNode as f, toDisplayString as _ } from "vue";
/* empty css                        */
import { u as b } from "./locale-Bp1LRC-T.js";
const g = ["aria-label"], x = { class: "mc-visually-hidden" }, w = /* @__PURE__ */ l({
  inheritAttrs: !1,
  __name: "McSkeleton",
  props: {
    width: { default: "100%" },
    height: { default: 20 }
  },
  setup(i) {
    const s = c(), r = b(), n = d(
      () => typeof s["aria-label"] == "string" ? s["aria-label"] : r.t("loading")
    ), a = /^(?:\d+\.?\d*|\.\d+)$/, o = (e) => {
      if (typeof e == "number") return Number.isFinite(e) && e >= 0 ? `${e}px` : "0px";
      const t = e.trim();
      return a.test(t) ? `${t}px` : t;
    };
    return (e, t) => (m(), p("div", u(h(s), {
      class: "mc-skeleton",
      style: { width: o(i.width), height: o(i.height) },
      role: "status",
      "aria-label": n.value
    }), [
      f("span", x, _(n.value), 1)
    ], 16, g));
  }
});
export {
  w as _
};
//# sourceMappingURL=McSkeleton.vue_vue_type_script_setup_true_lang-SKIOVGAl.js.map
