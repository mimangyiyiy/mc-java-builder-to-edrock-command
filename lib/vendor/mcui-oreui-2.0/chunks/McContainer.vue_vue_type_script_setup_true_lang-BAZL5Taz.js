import { defineComponent as a, computed as c, openBlock as l, createBlock as s, resolveDynamicComponent as r, normalizeClass as i, withCtx as m, renderSlot as u } from "vue";
/* empty css                        */
const C = /* @__PURE__ */ a({
  name: "McContainer",
  __name: "McContainer",
  props: {
    fluid: { type: Boolean, default: !1 },
    tag: { default: "div" }
  },
  setup(e) {
    const t = e, n = c(() => ({
      "mc-container": !0,
      "mc-container--fluid": t.fluid
    }));
    return (o, d) => (l(), s(r(e.tag), {
      class: i(n.value)
    }, {
      default: m(() => [
        u(o.$slots, "default")
      ]),
      _: 3
    }, 8, ["class"]));
  }
});
export {
  C as _
};
//# sourceMappingURL=McContainer.vue_vue_type_script_setup_true_lang-BAZL5Taz.js.map
