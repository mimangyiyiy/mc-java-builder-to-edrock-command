import { defineComponent as r, openBlock as c, createElementBlock as _, createElementVNode as e, renderSlot as s, createTextVNode as i, toDisplayString as a } from "vue";
/* empty css                        */
const d = { class: "mc-header" }, l = { class: "mc-header__left" }, n = { class: "mc-header__center" }, h = { class: "mc-header__title" }, m = { class: "mc-header__right" }, g = /* @__PURE__ */ r({
  __name: "McHeader",
  props: {
    title: {}
  },
  setup(o) {
    return (t, p) => (c(), _("header", d, [
      e("div", l, [
        s(t.$slots, "left")
      ]),
      e("div", n, [
        e("div", h, [
          s(t.$slots, "title", {}, () => [
            i(a(o.title), 1)
          ])
        ])
      ]),
      e("div", m, [
        s(t.$slots, "right")
      ])
    ]));
  }
});
export {
  g as _
};
//# sourceMappingURL=McHeader.vue_vue_type_script_setup_true_lang-DKBAxQJ3.js.map
