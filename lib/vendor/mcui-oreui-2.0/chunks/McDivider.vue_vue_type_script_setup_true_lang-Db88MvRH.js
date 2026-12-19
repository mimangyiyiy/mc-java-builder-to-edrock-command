import { defineComponent as t, openBlock as a, createElementBlock as i, normalizeClass as r } from "vue";
/* empty css                        */
const o = ["role", "aria-orientation"], v = /* @__PURE__ */ t({
  __name: "McDivider",
  props: {
    vertical: { type: Boolean, default: !1 },
    decorative: { type: Boolean, default: !0 }
  },
  setup(e) {
    return (n, c) => (a(), i("div", {
      class: r(["mc-divider", { "mc-divider--vertical": e.vertical }]),
      role: e.decorative ? "presentation" : "separator",
      "aria-orientation": e.decorative ? void 0 : e.vertical ? "vertical" : "horizontal"
    }, null, 10, o));
  }
});
export {
  v as _
};
//# sourceMappingURL=McDivider.vue_vue_type_script_setup_true_lang-Db88MvRH.js.map
