import { defineComponent as o, openBlock as a, createBlock as n, resolveDynamicComponent as r, withCtx as c, renderSlot as s } from "vue";
/* empty css                        */
const p = /* @__PURE__ */ o({
  __name: "McCardActions",
  props: {
    tag: { default: "div" }
  },
  setup(t) {
    return (e, i) => (a(), n(r(t.tag), { class: "mc-card-actions" }, {
      default: c(() => [
        s(e.$slots, "default")
      ]),
      _: 3
    }));
  }
});
export {
  p as _
};
//# sourceMappingURL=McCardActions.vue_vue_type_script_setup_true_lang-G8jU7FZa.js.map
