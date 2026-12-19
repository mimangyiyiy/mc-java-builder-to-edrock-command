import { defineComponent as u, computed as g, openBlock as r, createBlock as y, resolveDynamicComponent as d, normalizeStyle as m, withCtx as c, renderSlot as j } from "vue";
/* empty css                        */
const X = /* @__PURE__ */ u({
  name: "McRow",
  __name: "McRow",
  props: {
    tag: { default: "div" },
    dense: { type: Boolean, default: !1 },
    noGutters: { type: Boolean, default: !1 },
    align: {},
    alignSm: {},
    alignMd: {},
    alignLg: {},
    alignXl: {},
    alignXxl: {},
    justify: {},
    justifySm: {},
    justifyMd: {},
    justifyLg: {},
    justifyXl: {},
    justifyXxl: {}
  },
  setup(i) {
    const l = i;
    function e(t, s, a, n) {
      if (!n) return;
      const o = a ? `${a}-` : "";
      t[`--mc-row-${o}${s}`] = n === "start" ? "flex-start" : n === "end" ? "flex-end" : n;
    }
    const f = g(() => {
      const t = { "--mc-grid-gutter": l.noGutters ? "0px" : l.dense ? "8px" : "24px" };
      return e(t, "align", "", l.align), e(t, "align", "sm", l.alignSm), e(t, "align", "md", l.alignMd), e(t, "align", "lg", l.alignLg), e(t, "align", "xl", l.alignXl), e(t, "align", "xxl", l.alignXxl), e(t, "justify", "", l.justify), e(t, "justify", "sm", l.justifySm), e(t, "justify", "md", l.justifyMd), e(t, "justify", "lg", l.justifyLg), e(t, "justify", "xl", l.justifyXl), e(t, "justify", "xxl", l.justifyXxl), t;
    });
    return (t, s) => (r(), y(d(i.tag), {
      class: "mc-row",
      style: m(f.value)
    }, {
      default: c(() => [
        j(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["style"]));
  }
});
export {
  X as _
};
//# sourceMappingURL=McRow.vue_vue_type_script_setup_true_lang-CaGxndfn.js.map
