import { defineComponent as n, openBlock as s, createElementBlock as a, createElementVNode as r, normalizeClass as d, renderSlot as t, createTextVNode as i, toDisplayString as c, createCommentVNode as l } from "vue";
/* empty css                        */
const p = { class: "mc-table-wrapper" }, m = { key: 0 }, f = { key: 1 }, h = { key: 2 }, $ = /* @__PURE__ */ n({
  __name: "McTable",
  props: {
    caption: {},
    hover: { type: Boolean, default: !1 },
    striped: { type: Boolean, default: !1 }
  },
  setup(o) {
    return (e, u) => (s(), a("div", p, [
      r("table", {
        class: d(["mc-table", { "mc-table--hover": o.hover, "mc-table--striped": o.striped }])
      }, [
        o.caption || e.$slots.caption ? (s(), a("caption", m, [
          t(e.$slots, "caption", {}, () => [
            i(c(o.caption), 1)
          ])
        ])) : l("", !0),
        e.$slots.header ? (s(), a("thead", f, [
          t(e.$slots, "header")
        ])) : l("", !0),
        r("tbody", null, [
          t(e.$slots, "body", {}, () => [
            t(e.$slots, "default")
          ])
        ]),
        e.$slots.footer ? (s(), a("tfoot", h, [
          t(e.$slots, "footer")
        ])) : l("", !0)
      ], 2)
    ]));
  }
});
export {
  $ as _
};
//# sourceMappingURL=McTable.vue_vue_type_script_setup_true_lang-BOUboiKf.js.map
