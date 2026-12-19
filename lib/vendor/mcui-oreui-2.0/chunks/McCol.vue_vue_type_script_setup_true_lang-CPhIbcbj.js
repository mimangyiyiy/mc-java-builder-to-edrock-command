import { defineComponent as $, computed as p, openBlock as N, createBlock as b, resolveDynamicComponent as X, normalizeStyle as y, withCtx as B, renderSlot as M } from "vue";
/* empty css                        */
const L = /* @__PURE__ */ $({
  name: "McCol",
  __name: "McCol",
  props: {
    tag: { default: "div" },
    cols: { type: [Boolean, Number, String] },
    sm: { type: [Boolean, Number, String] },
    md: { type: [Boolean, Number, String] },
    lg: { type: [Boolean, Number, String] },
    xl: { type: [Boolean, Number, String] },
    xxl: { type: [Boolean, Number, String] },
    offset: {},
    offsetSm: {},
    offsetMd: {},
    offsetLg: {},
    offsetXl: {},
    offsetXxl: {},
    order: {},
    orderSm: {},
    orderMd: {},
    orderLg: {},
    orderXl: {},
    orderXxl: {},
    alignSelf: {},
    alignSelfSm: {},
    alignSelfMd: {},
    alignSelfLg: {},
    alignSelfXl: {},
    alignSelfXxl: {}
  },
  setup(u) {
    const o = u;
    function d(e) {
      return e == null || e === !1 || e === "";
    }
    function a(e) {
      if (d(e)) return;
      if (e === !0) return "";
      if (e === "auto") return "auto";
      const r = Number(e);
      if (Number.isInteger(r) && r >= 1 && r <= 12) return String(r);
    }
    function g(e) {
      if (d(e)) return;
      const r = Number(e);
      if (Number.isInteger(r) && r >= 0 && r <= 12) return String(r);
    }
    function x(e) {
      if (d(e)) return;
      if (e === "first" || e === "last") return e;
      const r = Number(e);
      if (Number.isInteger(r) && r >= 0 && r <= 12) return String(r);
    }
    function i(e, r, l) {
      const t = a(l);
      if (t === void 0) return;
      const n = r ? `${r}-` : "";
      if (t)
        if (e[`--mc-col-${n}grow`] = 0, t === "auto")
          e[`--mc-col-${n}basis`] = "auto", e[`--mc-col-${n}max`] = "100%", e[`--mc-col-${n}width`] = "auto";
        else {
          const s = `${Number(t) / 12 * 100}%`;
          e[`--mc-col-${n}basis`] = s, e[`--mc-col-${n}max`] = s, e[`--mc-col-${n}width`] = s;
        }
    }
    function f(e, r, l) {
      const t = g(l);
      if (t === void 0) return;
      const n = r ? `${r}-` : "";
      e[`--mc-col-${n}offset`] = `${Number(t) / 12 * 100}%`;
    }
    function m(e, r, l) {
      const t = x(l);
      if (t === void 0) return;
      const n = r ? `${r}-` : "";
      e[`--mc-col-${n}order`] = t === "first" ? -1 : t === "last" ? 13 : Number(t);
    }
    function c(e, r, l) {
      if (!l) return;
      const t = r ? `${r}-` : "";
      e[`--mc-col-${t}align`] = l === "start" ? "flex-start" : l === "end" ? "flex-end" : l;
    }
    const S = p(() => {
      const e = {};
      return i(e, "", o.cols), i(e, "sm", o.sm), i(e, "md", o.md), i(e, "lg", o.lg), i(e, "xl", o.xl), i(e, "xxl", o.xxl), f(e, "", o.offset), f(e, "sm", o.offsetSm), f(e, "md", o.offsetMd), f(e, "lg", o.offsetLg), f(e, "xl", o.offsetXl), f(e, "xxl", o.offsetXxl), m(e, "", o.order), m(e, "sm", o.orderSm), m(e, "md", o.orderMd), m(e, "lg", o.orderLg), m(e, "xl", o.orderXl), m(e, "xxl", o.orderXxl), c(e, "", o.alignSelf), c(e, "sm", o.alignSelfSm), c(e, "md", o.alignSelfMd), c(e, "lg", o.alignSelfLg), c(e, "xl", o.alignSelfXl), c(e, "xxl", o.alignSelfXxl), e;
    });
    return (e, r) => (N(), b(X(u.tag), {
      class: "mc-col",
      style: y(S.value)
    }, {
      default: B(() => [
        M(e.$slots, "default")
      ]),
      _: 3
    }, 8, ["style"]));
  }
});
export {
  L as _
};
//# sourceMappingURL=McCol.vue_vue_type_script_setup_true_lang-CPhIbcbj.js.map
