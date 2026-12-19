import { defineComponent as B, ref as y, watch as q, openBlock as k, createBlock as w, unref as n, mergeProps as V, withCtx as A, createElementVNode as c } from "vue";
/* empty css                        */
/* empty css                       */
import { u as I } from "./validation-C_5E7e1j.js";
import { u as N } from "./locale-Bp1LRC-T.js";
import { u as S } from "./attrs-DQw-WCKa.js";
import { _ as C } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
const $ = { class: "mc-number-input" }, E = ["disabled", "aria-label"], F = ["id", "value", "placeholder", "disabled", "readonly", "required", "aria-invalid", "aria-describedby"], O = ["disabled", "aria-label"], U = /* @__PURE__ */ B({
  inheritAttrs: !1,
  __name: "McNumberInput",
  props: {
    modelValue: { default: null },
    min: { default: -1 / 0 },
    max: { default: 1 / 0 },
    step: { default: 1 },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    label: {},
    hint: {},
    description: {},
    id: {},
    placeholder: {},
    rules: { default: () => [] },
    errorMessages: {},
    validateOn: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { expose: g, emit: h }) {
    const l = e, r = h, { rootAttrs: p, controlAttrs: M } = S(), f = N(), s = y(!1), i = y(l.modelValue === null ? "" : String(l.modelValue));
    q(
      () => l.modelValue,
      (a) => {
        s.value || (i.value = a === null ? "" : String(a));
      }
    );
    const o = I({
      id: l.id,
      value: () => l.modelValue,
      initialValue: null,
      rules: () => l.rules,
      required: () => l.required,
      disabled: () => l.disabled,
      errorMessages: () => l.errorMessages,
      validateOn: () => l.validateOn,
      emitReset: (a) => r("update:modelValue", a)
    });
    function v(a) {
      return Number(Math.min(l.max, Math.max(l.min, a)).toPrecision(12));
    }
    function b() {
      s.value = !1;
      const a = i.value.trim() === "" ? null : Number(i.value), t = a === null || !Number.isFinite(a) ? null : v(a);
      i.value = t === null ? "" : String(t), r("update:modelValue", t), r("change", t), o.onBlur();
    }
    function u(a) {
      if (l.disabled || l.readonly) return;
      const t = l.modelValue ?? (Number.isFinite(l.min) ? l.min : 0), d = v(t + l.step * a);
      i.value = String(d), r("update:modelValue", d), r("change", d);
    }
    function x(a) {
      if (a.key === "ArrowUp") u(1);
      else if (a.key === "ArrowDown") u(-1);
      else if (a.key === "Enter") b();
      else if (a.key === "Escape")
        i.value = l.modelValue === null ? "" : String(l.modelValue), s.value = !1;
      else return;
      a.preventDefault();
    }
    return g({ ...o, commit: b, increment: () => u(1), decrement: () => u(-1) }), (a, t) => (k(), w(n(C), V(n(p), {
      id: e.id || n(o).id,
      label: e.label,
      description: e.description,
      hint: e.hint,
      error: n(o).errorMessage.value,
      required: e.required,
      disabled: e.disabled
    }), {
      default: A((d) => [
        c("div", $, [
          c("button", {
            type: "button",
            class: "mc-number-input__button",
            disabled: e.disabled || e.readonly || e.modelValue !== null && e.modelValue <= e.min,
            "aria-label": n(f).t("decrement"),
            onClick: t[0] || (t[0] = (m) => u(-1))
          }, " − ", 8, E),
          c("input", V(n(M), {
            id: d.id,
            class: "mc-input mc-number-input__field",
            type: "text",
            inputmode: "decimal",
            value: i.value,
            placeholder: e.placeholder,
            disabled: e.disabled,
            readonly: e.readonly,
            required: e.required,
            "aria-invalid": !!n(o).errorMessage.value,
            "aria-describedby": [d.descriptionId, d.messageId].filter(Boolean).join(" ") || void 0,
            onFocus: t[1] || (t[1] = (m) => s.value = !0),
            onInput: t[2] || (t[2] = (m) => i.value = m.target.value),
            onBlur: b,
            onKeydown: x
          }), null, 16, F),
          c("button", {
            type: "button",
            class: "mc-number-input__button",
            disabled: e.disabled || e.readonly || e.modelValue !== null && e.modelValue >= e.max,
            "aria-label": n(f).t("increment"),
            onClick: t[3] || (t[3] = (m) => u(1))
          }, " + ", 8, O)
        ])
      ]),
      _: 1
    }, 16, ["id", "label", "description", "hint", "error", "required", "disabled"]));
  }
});
export {
  U as _
};
//# sourceMappingURL=McNumberInput.vue_vue_type_script_setup_true_lang-D8NNsyIv.js.map
