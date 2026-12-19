import { defineComponent as u, useAttrs as m, computed as b, openBlock as a, createElementBlock as t, mergeProps as h, unref as f, createElementVNode as _, Fragment as p, renderList as g, renderSlot as o, createTextVNode as v, toDisplayString as c, createCommentVNode as k } from "vue";
/* empty css                        */
import { u as y } from "./locale-Bp1LRC-T.js";
const $ = ["aria-label"], B = { class: "mc-breadcrumbs__list" }, L = {
  key: 0,
  class: "mc-breadcrumbs__divider",
  "aria-hidden": "true"
}, N = ["aria-current", "aria-disabled"], V = ["href", "aria-current"], S = /* @__PURE__ */ u({
  inheritAttrs: !1,
  __name: "McBreadcrumbs",
  props: {
    items: {},
    divider: { default: "/" }
  },
  setup(s) {
    const d = y(), i = m(), n = b(
      () => typeof i["aria-label"] == "string" ? i["aria-label"] : d.t("breadcrumb")
    );
    return (l, A) => (a(), t("nav", h(f(i), {
      class: "mc-breadcrumbs",
      "aria-label": n.value
    }), [
      _("ol", B, [
        (a(!0), t(p, null, g(s.items, (e, r) => (a(), t("li", {
          key: `${e.title}-${r}`,
          class: "mc-breadcrumbs__item"
        }, [
          r ? (a(), t("span", L, [
            o(l.$slots, "divider", {}, () => [
              v(c(s.divider), 1)
            ])
          ])) : k("", !0),
          o(l.$slots, "item", {
            item: e,
            index: r,
            props: { href: e.href, "aria-current": r === s.items.length - 1 ? "page" : void 0 }
          }, () => [
            e.disabled || !e.href ? (a(), t("span", {
              key: 0,
              "aria-current": r === s.items.length - 1 ? "page" : void 0,
              "aria-disabled": e.disabled || void 0
            }, c(e.title), 9, N)) : (a(), t("a", {
              key: 1,
              href: e.href,
              "aria-current": r === s.items.length - 1 ? "page" : void 0
            }, c(e.title), 9, V))
          ])
        ]))), 128))
      ])
    ], 16, $));
  }
});
export {
  S as _
};
//# sourceMappingURL=McBreadcrumbs.vue_vue_type_script_setup_true_lang-D1LZyHGT.js.map
