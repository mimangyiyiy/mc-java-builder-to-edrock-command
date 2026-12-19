import { defineComponent as d, computed as m, onBeforeUnmount as h, openBlock as n, createElementBlock as c, normalizeStyle as p, normalizeClass as f, createElementVNode as r, toDisplayString as u, createCommentVNode as g, renderSlot as s } from "vue";
/* empty css                        */
import { u as b } from "./layout-tkPD3FTo.js";
const y = { class: "mc-appbar__left" }, $ = {
  key: 0,
  class: "mc-appbar__title"
}, v = { class: "mc-appbar__center" }, x = { class: "mc-appbar__right" }, C = /* @__PURE__ */ d({
  __name: "McAppbar",
  props: {
    title: {},
    height: { default: 40 },
    position: { default: "top" },
    fixed: { type: Boolean, default: !0 },
    order: { default: 0 }
  },
  setup(e) {
    const t = e, l = m(
      () => typeof t.height == "number" ? t.height : Number.parseFloat(t.height) || 0
    ), o = b(), i = o == null ? void 0 : o.register({
      position: () => t.position,
      size: l,
      order: () => t.order,
      active: () => t.fixed
    });
    return h(() => i == null ? void 0 : i()), (a, B) => (n(), c("header", {
      class: f(["mc-appbar", [`mc-appbar--${e.position}`, { "mc-appbar--fixed": e.fixed }]]),
      style: p({ height: typeof e.height == "number" ? `${e.height}px` : e.height, order: e.order })
    }, [
      r("div", y, [
        e.title ? (n(), c("span", $, u(e.title), 1)) : g("", !0),
        s(a.$slots, "left")
      ]),
      r("div", v, [
        s(a.$slots, "default")
      ]),
      r("div", x, [
        s(a.$slots, "right")
      ])
    ], 6));
  }
});
export {
  C as _
};
//# sourceMappingURL=McAppbar.vue_vue_type_script_setup_true_lang-C8ujik9U.js.map
