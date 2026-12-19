import { defineComponent as o, openBlock as r, createBlock as a, resolveDynamicComponent as n, withCtx as c, renderSlot as s } from "vue";
/* empty css                        */
const d = /* @__PURE__ */ o({
  __name: "McCardText",
  props: {
    tag: { default: "div" }
  },
  setup(e) {
    return (t, l) => (r(), a(n(e.tag), { class: "mc-card-text" }, {
      default: c(() => [
        s(t.$slots, "default")
      ]),
      _: 3
    }));
  }
});
export {
  d as _
};
//# sourceMappingURL=McCardText.vue_vue_type_script_setup_true_lang-cmJ95a90.js.map
