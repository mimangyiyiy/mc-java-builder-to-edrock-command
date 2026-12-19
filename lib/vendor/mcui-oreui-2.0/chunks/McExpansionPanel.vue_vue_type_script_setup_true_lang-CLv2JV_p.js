import { defineComponent as g, inject as h, useId as y, ref as $, computed as f, onBeforeUnmount as k, openBlock as B, createElementBlock as E, normalizeClass as S, createElementVNode as o, unref as b, renderSlot as x, createTextVNode as _, toDisplayString as w, withDirectives as C, vShow as I } from "vue";
/* empty css                        */
import { m as D } from "./expansionContext-CJHDBvUv.js";
const K = { class: "mc-expansion-panel__heading" }, N = ["disabled", "aria-expanded"], M = /* @__PURE__ */ g({
  __name: "McExpansionPanel",
  props: {
    value: { default: "" },
    title: {},
    disabled: { type: Boolean, default: !1 }
  },
  setup(a) {
    const r = a, e = h(D, null), s = y(), c = $(null), t = f(() => r.value || s), p = `${s}-content`, u = `${s}-header`, i = f(() => (e == null ? void 0 : e.isSelected(t.value)) ?? !1), d = e == null ? void 0 : e.register(t.value, c, () => r.disabled);
    return k(() => d == null ? void 0 : d()), (m, n) => (B(), E("section", {
      class: S(["mc-expansion-panel", { "mc-expansion-panel--open": i.value, "mc-expansion-panel--disabled": a.disabled }])
    }, [
      o("h3", K, [
        o("button", {
          id: u,
          ref_key: "header",
          ref: c,
          type: "button",
          class: "mc-expansion-panel__header",
          disabled: a.disabled,
          "aria-expanded": i.value,
          "aria-controls": p,
          onClick: n[0] || (n[0] = (v) => {
            var l;
            return (l = b(e)) == null ? void 0 : l.toggle(t.value, a.disabled);
          }),
          onKeydown: n[1] || (n[1] = (v) => {
            var l;
            return (l = b(e)) == null ? void 0 : l.navigate(t.value, v);
          })
        }, [
          x(m.$slots, "title", {}, () => [
            _(w(a.title), 1)
          ]),
          n[2] || (n[2] = o("span", {
            class: "mc-expansion-panel__icon",
            "aria-hidden": "true"
          }, "▾", -1))
        ], 40, N)
      ]),
      C(o("div", {
        id: p,
        class: "mc-expansion-panel__content",
        role: "region",
        "aria-labelledby": u
      }, [
        x(m.$slots, "default")
      ], 512), [
        [I, i.value]
      ])
    ], 2));
  }
});
export {
  M as _
};
//# sourceMappingURL=McExpansionPanel.vue_vue_type_script_setup_true_lang-CLv2JV_p.js.map
