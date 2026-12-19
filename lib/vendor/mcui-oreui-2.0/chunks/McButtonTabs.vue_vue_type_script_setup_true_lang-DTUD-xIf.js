import { defineComponent as b, computed as m, openBlock as l, createElementBlock as c, createElementVNode as s, toDisplayString as r, createCommentVNode as v, Fragment as f, renderList as p, createBlock as h, unref as k, normalizeStyle as V, normalizeClass as g, withCtx as y, renderSlot as C } from "vue";
/* empty css                        */
import { _ as B } from "./McButton.vue_vue_type_script_setup_true_lang-PkEzJYjh.js";
const S = { class: "mc-button-tabs" }, $ = { class: "mc-button-tabs__header" }, x = {
  key: 0,
  class: "mc-button-tabs__title"
}, z = { class: "mc-button-tabs__nav" }, E = { class: "mc-button-tabs__label" }, N = { class: "mc-button-tabs__panel" }, M = /* @__PURE__ */ b({
  __name: "McButtonTabs",
  props: {
    modelValue: { default: "" },
    items: { default: () => [] },
    title: {}
  },
  emits: ["update:modelValue", "change"],
  setup(a, { emit: i }) {
    const n = a, u = i, o = m(() => {
      var t;
      return n.modelValue || ((t = n.items.find((d) => !d.disabled)) == null ? void 0 : t.value) || "";
    });
    function _(t) {
      t.disabled || t.value === o.value || (u("update:modelValue", t.value), u("change", t.value));
    }
    return (t, d) => (l(), c("div", S, [
      s("div", $, [
        a.title ? (l(), c("span", x, r(a.title), 1)) : v("", !0),
        s("div", z, [
          (l(!0), c(f, null, p(a.items, (e) => (l(), h(k(B), {
            key: String(e.value),
            class: g(["mc-button-tabs__tab", {
              "mc-button-tabs__tab--active": e.value === o.value,
              "mc-button-tabs__tab--custom": !!e.color
            }]),
            style: V(e.color ? { "--mc-tab-custom-bg": e.color } : {}),
            disabled: e.disabled,
            color: e.color,
            onClick: (w) => _(e)
          }, {
            default: y(() => [
              s("span", E, r(e.label), 1)
            ]),
            _: 2
          }, 1032, ["class", "style", "disabled", "color", "onClick"]))), 128))
        ])
      ]),
      s("div", N, [
        C(t.$slots, "default", { active: o.value })
      ])
    ]));
  }
});
export {
  M as _
};
//# sourceMappingURL=McButtonTabs.vue_vue_type_script_setup_true_lang-DTUD-xIf.js.map
