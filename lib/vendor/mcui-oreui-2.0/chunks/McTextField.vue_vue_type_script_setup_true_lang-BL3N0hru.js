import { defineComponent as B, computed as h, openBlock as V, createBlock as q, unref as l, mergeProps as u, withCtx as x, createElementVNode as M } from "vue";
/* empty css                        */
/* empty css                       */
import { u as A } from "./validation-C_5E7e1j.js";
import { u as C } from "./attrs-DQw-WCKa.js";
import { _ as I } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
const O = ["id", "type", "value", "disabled", "readonly", "required", "aria-invalid", "aria-describedby"], Z = /* @__PURE__ */ B({
  inheritAttrs: !1,
  __name: "McTextField",
  props: {
    modelValue: { default: "" },
    filter: { default: "text" },
    type: { default: "text" },
    hint: {},
    label: {},
    description: {},
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    rules: { default: () => [] },
    errorMessages: {},
    validateOn: {},
    id: {}
  },
  emits: ["update:modelValue", "change", "invalid-input"],
  setup(t, { expose: s, emit: c }) {
    const r = t, n = c, { rootAttrs: f, controlAttrs: m } = C();
    function p(e) {
      return r.filter === "number" ? e.replace(/[^0-9]/g, "") : r.filter === "letter" ? e.replace(/[^a-zA-Z]/g, "") : r.filter === "operator" ? e.replace(/[^`!@#$%^&*()\-_=+[\]{};':"\\|,.<>/?~]/g, "") : r.filter === "base" ? e.replace(/[^0-9a-zA-Z `!@#$%^&*()\-_=+[\]{};':"\\|,.<>/?~]/g, "") : r.filter === "none" ? "" : e;
    }
    function b(e) {
      const i = e.target.value, a = p(i);
      a !== i && n("invalid-input"), a !== i && (e.target.value = a), n("update:modelValue", a);
    }
    function g(e) {
      n("change", e.target.value);
    }
    const d = A({
      id: r.id,
      value: () => r.modelValue,
      initialValue: "",
      rules: () => r.rules,
      required: () => r.required,
      disabled: () => r.disabled,
      errorMessages: () => r.errorMessages,
      validateOn: () => r.validateOn,
      emitReset: (e) => n("update:modelValue", e)
    }), o = h(() => d.errorMessage.value), v = (e, i) => [e, i].filter(Boolean).join(" ") || void 0;
    return s(d), (e, i) => (V(), q(l(I), u(l(f), {
      id: t.id || l(d).id,
      label: t.label,
      description: t.description,
      hint: t.hint,
      error: o.value,
      required: t.required,
      disabled: t.disabled
    }), {
      default: x((a) => [
        M("input", u(l(m), {
          id: a.id,
          class: "mc-input",
          type: t.type,
          value: t.modelValue,
          disabled: t.disabled,
          readonly: t.readonly,
          required: t.required,
          "aria-invalid": !!o.value,
          "aria-describedby": v(a.descriptionId, a.messageId),
          onInput: b,
          onChange: g,
          onBlur: i[0] || (i[0] = //@ts-ignore
          (...y) => l(d).onBlur && l(d).onBlur(...y))
        }), null, 16, O)
      ]),
      _: 1
    }, 16, ["id", "label", "description", "hint", "error", "required", "disabled"]));
  }
});
export {
  Z as _
};
//# sourceMappingURL=McTextField.vue_vue_type_script_setup_true_lang-BL3N0hru.js.map
