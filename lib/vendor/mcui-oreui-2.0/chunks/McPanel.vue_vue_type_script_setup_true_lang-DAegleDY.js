import { defineComponent as c, openBlock as s, createElementBlock as o, renderSlot as a, createElementVNode as n, toDisplayString as i, createCommentVNode as l } from "vue";
/* empty css                        */
const r = { class: "mc-panel" }, d = {
  key: 0,
  class: "mc-panel__header"
}, _ = { class: "mc-panel__title-area" }, m = {
  key: 0,
  class: "mc-panel__title"
}, u = {
  key: 1,
  class: "mc-panel__subtitle"
}, h = {
  key: 0,
  class: "mc-panel__actions"
}, f = { class: "mc-panel__body" }, $ = {
  key: 1,
  class: "mc-panel__footer"
}, b = /* @__PURE__ */ c({
  __name: "McPanel",
  props: {
    title: {},
    subtitle: {}
  },
  setup(t) {
    return (e, k) => (s(), o("section", r, [
      e.$slots.header || t.title || t.subtitle || e.$slots.actions ? (s(), o("header", d, [
        a(e.$slots, "header", {}, () => [
          n("div", _, [
            t.title ? (s(), o("div", m, i(t.title), 1)) : l("", !0),
            t.subtitle ? (s(), o("div", u, i(t.subtitle), 1)) : l("", !0)
          ])
        ]),
        e.$slots.actions ? (s(), o("div", h, [
          a(e.$slots, "actions")
        ])) : l("", !0)
      ])) : l("", !0),
      n("div", f, [
        a(e.$slots, "default")
      ]),
      e.$slots.footer ? (s(), o("footer", $, [
        a(e.$slots, "footer")
      ])) : l("", !0)
    ]));
  }
});
export {
  b as _
};
//# sourceMappingURL=McPanel.vue_vue_type_script_setup_true_lang-DAegleDY.js.map
