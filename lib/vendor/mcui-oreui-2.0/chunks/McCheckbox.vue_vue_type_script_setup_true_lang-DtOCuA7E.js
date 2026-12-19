import { defineComponent as V, computed as q, openBlock as r, createBlock as C, unref as i, mergeProps as b, withCtx as M, createElementVNode as n, normalizeClass as h, normalizeStyle as S, createElementBlock as u, createCommentVNode as m, renderSlot as A, createTextVNode as D, toDisplayString as E } from "vue";
/* empty css                        */
import { c as N } from "./check-white-7cd2f4hh.js";
import { useSound as O } from "../composables/useSound.js";
import { u as $ } from "./validation-C_5E7e1j.js";
import { u as z } from "./attrs-DQw-WCKa.js";
import { _ as I } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
const R = ["for"], j = ["id", "name", "checked", "disabled", "required", "aria-readonly", "aria-checked", "aria-invalid", "aria-describedby"], p = ["src"], w = {
  key: 0,
  class: "mc-checkbox__label"
}, P = {
  key: 0,
  "aria-hidden": "true"
}, L = /* @__PURE__ */ V({
  inheritAttrs: !1,
  __name: "McCheckbox",
  props: {
    modelValue: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    indeterminate: { type: Boolean, default: !1 },
    label: {},
    name: {},
    id: {},
    required: { type: Boolean, default: !1 },
    color: {},
    hint: {},
    description: {},
    rules: { default: () => [] },
    errorMessages: {},
    validateOn: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { expose: k, emit: y }) {
    const { playSound: v } = O(), a = e, c = y, { rootAttrs: x, controlAttrs: B } = z(), d = $({
      id: a.id,
      value: () => a.modelValue,
      initialValue: !1,
      rules: () => a.rules,
      required: () => a.required,
      disabled: () => a.disabled,
      errorMessages: () => a.errorMessages,
      validateOn: () => a.validateOn,
      emitReset: (t) => c("update:modelValue", t)
    }), f = q(() => d.errorMessage.value);
    function g(t) {
      if (a.readonly) {
        t.preventDefault();
        return;
      }
      const l = t.target.checked;
      v("click"), c("update:modelValue", l), c("change", l);
    }
    return k(d), (t, l) => (r(), C(i(I), b(i(x), {
      id: e.id || i(d).id,
      description: e.description,
      hint: e.hint,
      error: f.value,
      disabled: e.disabled
    }), {
      default: M((o) => [
        n("label", {
          class: h(["mc-checkbox", { "mc-checkbox--disabled": e.disabled, "mc-checkbox--readonly": e.readonly }]),
          for: o.id
        }, [
          n("input", b(i(B), {
            id: o.id,
            class: "mc-checkbox__input",
            type: "checkbox",
            name: e.name || void 0,
            checked: e.modelValue,
            disabled: e.disabled,
            required: e.required,
            "aria-readonly": e.readonly || void 0,
            "aria-checked": e.indeterminate ? "mixed" : e.modelValue,
            "aria-invalid": !!f.value,
            "aria-describedby": [o.descriptionId, o.messageId].filter(Boolean).join(" ") || void 0,
            onClick: l[0] || (l[0] = (s) => e.readonly && s.preventDefault()),
            onChange: g,
            onBlur: l[1] || (l[1] = //@ts-ignore
            (...s) => i(d).onBlur && i(d).onBlur(...s))
          }), null, 16, j),
          n("span", {
            class: "mc-checkbox__control",
            style: S(e.color ? { "--mc-control-color": e.color } : void 0),
            "aria-hidden": "true"
          }, [
            n("span", {
              class: h(["mc-checkbox__mark", { "mc-checkbox__mark--mixed": e.indeterminate }])
            }, [
              e.indeterminate ? m("", !0) : (r(), u("img", {
                key: 0,
                src: i(N),
                alt: ""
              }, null, 8, p))
            ], 2)
          ], 4),
          e.label || t.$slots.default ? (r(), u("span", w, [
            A(t.$slots, "default", {}, () => [
              D(E(e.label), 1)
            ]),
            e.required ? (r(), u("span", P, " *")) : m("", !0)
          ])) : m("", !0)
        ], 10, R)
      ]),
      _: 3
    }, 16, ["id", "description", "hint", "error", "disabled"]));
  }
});
export {
  L as _
};
//# sourceMappingURL=McCheckbox.vue_vue_type_script_setup_true_lang-DtOCuA7E.js.map
