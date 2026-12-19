import { defineComponent as c, openBlock as d, createElementBlock as i, mergeProps as a, unref as t, renderSlot as l, createElementVNode as s, createTextVNode as m, toDisplayString as u } from "vue";
/* empty css                        */
import { u as f } from "./attrs-DQw-WCKa.js";
const b = ["aria-label", "aria-hidden"], A = /* @__PURE__ */ c({
  inheritAttrs: !1,
  __name: "McBadge",
  props: {
    content: {},
    color: {},
    dot: { type: Boolean, default: !1 },
    inline: { type: Boolean, default: !1 }
  },
  setup(e) {
    const { rootAttrs: r, controlAttrs: o } = f();
    return (n, g) => (d(), i("span", a(t(r), {
      class: ["mc-badge", { "mc-badge--inline": e.inline }]
    }), [
      l(n.$slots, "default"),
      s("span", a(t(o), {
        class: ["mc-badge__content", { "mc-badge__content--dot": e.dot }],
        style: e.color ? { backgroundColor: e.color } : void 0,
        "aria-label": t(o)["aria-label"] || (e.dot || e.content == null ? void 0 : String(e.content)),
        "aria-hidden": !t(o)["aria-label"] && e.dot || void 0
      }), [
        l(n.$slots, "badge", {}, () => [
          m(u(e.dot ? "" : e.content ?? ""), 1)
        ])
      ], 16, b)
    ], 16));
  }
});
export {
  A as _
};
//# sourceMappingURL=McBadge.vue_vue_type_script_setup_true_lang-DqqyNXRH.js.map
