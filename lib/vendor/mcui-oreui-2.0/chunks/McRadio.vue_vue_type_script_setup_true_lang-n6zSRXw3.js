import { defineComponent as C, useId as I, computed as c, inject as N, openBlock as m, createBlock as A, unref as l, mergeProps as v, withCtx as O, createElementVNode as i, normalizeClass as R, normalizeStyle as $, createElementBlock as b, renderSlot as j, createTextVNode as x, toDisplayString as E, createCommentVNode as y } from "vue";
/* empty css                        */
import { useSound as z } from "../composables/useSound.js";
import { u as D } from "./validation-C_5E7e1j.js";
import { u as w } from "./attrs-DQw-WCKa.js";
import { _ as G } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
const K = Symbol.for("mcui:radio-group"), P = ["for"], T = ["id", "name", "value", "checked", "disabled", "required", "aria-readonly", "aria-invalid", "aria-describedby"], F = {
  key: 0,
  class: "mc-radio__label"
}, H = {
  key: 0,
  "aria-hidden": "true"
}, Y = /* @__PURE__ */ C({
  inheritAttrs: !1,
  __name: "McRadio",
  props: {
    modelValue: { type: [String, Number, Boolean], default: "" },
    value: { type: [String, Number, Boolean], default: "" },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    label: {},
    name: {},
    id: {},
    rotate: { type: Boolean, default: !1 },
    color: {},
    description: {},
    hint: {},
    required: { type: Boolean, default: !1 },
    rules: { default: () => [] },
    errorMessages: {},
    validateOn: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { expose: g, emit: B }) {
    const { playSound: h } = z(), a = e, n = B, { rootAttrs: k, controlAttrs: p } = w(), V = I(), S = c(() => a.id || `${V}-radio`), s = c(() => Object.is(a.modelValue, a.value)), q = !!N(K, null), d = D({
      id: a.id,
      value: () => a.modelValue,
      rules: () => a.rules,
      required: () => a.required,
      disabled: () => a.disabled,
      errorMessages: () => a.errorMessages,
      validateOn: () => a.validateOn,
      register: !q,
      emitReset: (t) => n("update:modelValue", t)
    }), f = c(() => d.errorMessage.value);
    function M() {
      a.disabled || a.readonly || s.value || (h("click"), n("update:modelValue", a.value), n("change", a.value));
    }
    return g(d), (t, o) => (m(), A(l(G), v(l(k), {
      id: S.value,
      description: e.description,
      hint: e.hint,
      error: f.value,
      disabled: e.disabled
    }), {
      default: O((r) => [
        i("label", {
          class: R(["mc-radio", {
            "mc-radio--checked": s.value,
            "mc-radio--disabled": e.disabled,
            "mc-radio--readonly": e.readonly,
            "mc-radio--rotate": e.rotate
          }]),
          for: r.id
        }, [
          i("input", v(l(p), {
            id: r.id,
            class: "mc-radio__input",
            type: "radio",
            name: e.name || void 0,
            value: String(e.value),
            checked: s.value,
            disabled: e.disabled,
            required: e.required,
            "aria-readonly": e.readonly || void 0,
            "aria-invalid": !!f.value,
            "aria-describedby": [r.descriptionId, r.messageId].filter(Boolean).join(" ") || void 0,
            onClick: o[0] || (o[0] = (u) => e.readonly && u.preventDefault()),
            onChange: M,
            onBlur: o[1] || (o[1] = //@ts-ignore
            (...u) => l(d).onBlur && l(d).onBlur(...u))
          }), null, 16, T),
          i("span", {
            class: "mc-radio__control",
            style: $(e.color ? { "--mc-control-color": e.color } : void 0),
            "aria-hidden": "true"
          }, [...o[2] || (o[2] = [
            i("span", { class: "mc-radio__dot" }, null, -1)
          ])], 4),
          e.label || t.$slots.default ? (m(), b("span", F, [
            j(t.$slots, "default", {}, () => [
              x(E(e.label), 1)
            ]),
            e.required ? (m(), b("span", H, " *")) : y("", !0)
          ])) : y("", !0)
        ], 10, P)
      ]),
      _: 3
    }, 16, ["id", "description", "hint", "error", "disabled"]));
  }
});
export {
  Y as _,
  K as m
};
//# sourceMappingURL=McRadio.vue_vue_type_script_setup_true_lang-n6zSRXw3.js.map
