import { defineComponent as $, useId as k, computed as m, openBlock as o, createElementBlock as l, normalizeClass as B, unref as h, renderSlot as a, createTextVNode as d, toDisplayString as n, createCommentVNode as c, createElementVNode as I, Fragment as y } from "vue";
/* empty css                        */
const p = ["for"], q = {
  key: 0,
  "aria-hidden": "true",
  class: "mc-form-field__required"
}, C = { class: "mc-form-field__control" }, E = ["role"], V = /* @__PURE__ */ $({
  __name: "McFormField",
  props: {
    id: {},
    label: {},
    description: {},
    error: {},
    hint: {},
    success: {},
    required: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 }
  },
  setup(e) {
    const s = e, b = k(), i = s.id || `${b}-control`, u = `${i}-description`, f = `${i}-message`, v = m(() => s.error == null ? [] : Array.isArray(s.error) ? s.error.filter(Boolean) : s.error ? [s.error] : []), t = m(() => v.value.length > 0), g = m(() => t.value || !!s.hint || !!s.success);
    return (r, F) => (o(), l("div", {
      class: B(["mc-form-field", {
        "mc-form-field--error": t.value,
        "mc-form-field--success": e.success && !t.value,
        "mc-form-field--disabled": e.disabled
      }])
    }, [
      e.label || r.$slots.label ? (o(), l("label", {
        key: 0,
        class: "mc-form-field__label",
        for: h(i)
      }, [
        a(r.$slots, "label", {}, () => [
          d(n(e.label), 1)
        ]),
        e.required ? (o(), l("span", q, " *")) : c("", !0)
      ], 8, p)) : c("", !0),
      e.description || r.$slots.description ? (o(), l("div", {
        key: 1,
        id: u,
        class: "mc-form-field__description"
      }, [
        a(r.$slots, "description", {}, () => [
          d(n(e.description), 1)
        ])
      ])) : c("", !0),
      I("div", C, [
        a(r.$slots, "default", {
          id: h(i),
          descriptionId: e.description ? u : void 0,
          messageId: g.value ? f : void 0
        })
      ]),
      g.value || r.$slots.message ? (o(), l("div", {
        key: 2,
        id: f,
        class: "mc-form-field__message",
        role: t.value ? "alert" : "status",
        "aria-live": "polite"
      }, [
        a(r.$slots, "message", {}, () => [
          t.value ? (o(), l(y, { key: 0 }, [
            d(n(v.value.join(", ")), 1)
          ], 64)) : (o(), l(y, { key: 1 }, [
            d(n(e.success || e.hint), 1)
          ], 64))
        ])
      ], 8, E)) : c("", !0)
    ], 2));
  }
});
export {
  V as _
};
//# sourceMappingURL=McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js.map
