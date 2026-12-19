import { defineComponent as a, openBlock as o, createBlock as r, resolveDynamicComponent as c, withCtx as n, renderSlot as p } from "vue";
/* empty css                        */
const i = /* @__PURE__ */ a({
  name: "McSpacer",
  __name: "McSpacer",
  props: {
    tag: { default: "div" }
  },
  setup(e) {
    return (t, s) => (o(), r(c(e.tag), { class: "mc-spacer" }, {
      default: n(() => [
        p(t.$slots, "default")
      ]),
      _: 3
    }));
  }
});
export {
  i as _
};
//# sourceMappingURL=McSpacer.vue_vue_type_script_setup_true_lang-Bo2Qk5kZ.js.map
