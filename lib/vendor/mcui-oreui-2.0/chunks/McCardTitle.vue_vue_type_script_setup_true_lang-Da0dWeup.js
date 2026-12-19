import { defineComponent as o, openBlock as r, createBlock as a, resolveDynamicComponent as n, withCtx as c, renderSlot as l } from "vue";
/* empty css                        */
const p = /* @__PURE__ */ o({
  __name: "McCardTitle",
  props: {
    tag: { default: "div" }
  },
  setup(e) {
    return (t, s) => (r(), a(n(e.tag), { class: "mc-card-title" }, {
      default: c(() => [
        l(t.$slots, "default")
      ]),
      _: 3
    }));
  }
});
export {
  p as _
};
//# sourceMappingURL=McCardTitle.vue_vue_type_script_setup_true_lang-Da0dWeup.js.map
