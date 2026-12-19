import { defineComponent as o, openBlock as r, createBlock as a, resolveDynamicComponent as n, withCtx as c, renderSlot as l } from "vue";
/* empty css                        */
const p = /* @__PURE__ */ o({
  __name: "McCardSubtitle",
  props: {
    tag: { default: "div" }
  },
  setup(t) {
    return (e, s) => (r(), a(n(t.tag), { class: "mc-card-subtitle" }, {
      default: c(() => [
        l(e.$slots, "default")
      ]),
      _: 3
    }));
  }
});
export {
  p as _
};
//# sourceMappingURL=McCardSubtitle.vue_vue_type_script_setup_true_lang-Det2t21T.js.map
