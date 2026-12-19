import { defineComponent as $, useSlots as B, computed as v, openBlock as n, createElementBlock as u, createElementVNode as l, unref as c, Fragment as I, renderList as N, normalizeClass as D, toDisplayString as r, createTextVNode as E, createCommentVNode as C, createBlock as L, resolveDynamicComponent as M, renderSlot as V } from "vue";
/* empty css                        */
import { u as j } from "./locale-Bp1LRC-T.js";
const z = { class: "mc-stepper" }, F = ["aria-label"], O = ["disabled", "aria-current", "onClick"], T = { class: "mc-stepper__number" }, q = { class: "mc-stepper__label" }, w = { key: 0 }, A = {
  key: 0,
  class: "mc-stepper__content"
}, G = { class: "mc-stepper__actions" }, H = ["disabled"], J = ["disabled"], U = /* @__PURE__ */ $({
  __name: "McStepper",
  props: {
    items: {},
    modelValue: { default: "" },
    linear: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change"],
  setup(_, { emit: x }) {
    const s = _, h = x, d = j(), k = B(), b = v(() => s.items.findIndex((e) => Object.is(e.value, s.modelValue))), t = v(() => b.value >= 0 ? b.value : 0), p = v(() => b.value >= 0), a = v(() => p.value ? s.items[t.value] : void 0);
    function y(e, m) {
      return !e.disabled && (!s.linear || e.editable || m <= t.value + 1);
    }
    function f(e, m) {
      y(e, m) && (h("update:modelValue", e.value), h("change", e.value));
    }
    function g() {
      const e = s.items[t.value + 1];
      e && f(e, t.value + 1);
    }
    function S() {
      const e = s.items[t.value - 1];
      e && f(e, t.value - 1);
    }
    return (e, m) => (n(), u("div", z, [
      l("ol", {
        class: "mc-stepper__header",
        "aria-label": c(d).t("progress")
      }, [
        (n(!0), u(I, null, N(_.items, (i, o) => (n(), u("li", {
          key: String(i.value),
          class: D(["mc-stepper__step", {
            "mc-stepper__step--active": p.value && o === t.value,
            "mc-stepper__step--complete": p.value && o < t.value
          }])
        }, [
          l("button", {
            type: "button",
            disabled: !y(i, o),
            "aria-current": p.value && o === t.value ? "step" : void 0,
            onClick: (K) => f(i, o)
          }, [
            l("span", T, r(o + 1), 1),
            l("span", q, [
              E(r(i.title), 1),
              i.optional ? (n(), u("small", w, r(c(d).t("optional")), 1)) : C("", !0)
            ])
          ], 8, O)
        ], 2))), 128))
      ], 8, F),
      a.value ? (n(), u("div", A, [
        c(k)[`item.${String(a.value.value)}`] ? (n(), L(M(c(k)[`item.${String(a.value.value)}`]), {
          key: 0,
          item: a.value,
          index: t.value
        }, null, 8, ["item", "index"])) : V(e.$slots, "default", {
          key: 1,
          item: a.value,
          index: t.value
        })
      ])) : C("", !0),
      l("div", G, [
        V(e.$slots, "actions", {
          item: a.value,
          index: t.value,
          next: g,
          previous: S
        }, () => [
          l("button", {
            type: "button",
            disabled: t.value <= 0,
            onClick: S
          }, r(c(d).t("previous")), 9, H),
          l("button", {
            type: "button",
            disabled: t.value >= _.items.length - 1,
            onClick: g
          }, r(c(d).t("next")), 9, J)
        ])
      ])
    ]));
  }
});
export {
  U as _
};
//# sourceMappingURL=McStepper.vue_vue_type_script_setup_true_lang-Ch1-F-nf.js.map
