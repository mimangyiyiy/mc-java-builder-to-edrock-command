import { defineComponent as y, computed as x, ref as B, watch as V, nextTick as p, onMounted as q, openBlock as w, createBlock as M, unref as l, mergeProps as m, withCtx as k, createElementVNode as A } from "vue";
/* empty css                        */
/* empty css                       */
import { u as C } from "./validation-C_5E7e1j.js";
import { u as I } from "./attrs-DQw-WCKa.js";
import { _ as O } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
const E = ["id", "value", "rows", "maxlength", "disabled", "readonly", "required", "aria-invalid", "aria-describedby"], j = /* @__PURE__ */ y({
  inheritAttrs: !1,
  __name: "McTextarea",
  props: {
    modelValue: { default: "" },
    label: {},
    description: {},
    hint: {},
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    autoGrow: { type: Boolean, default: !1 },
    rows: { default: 3 },
    maxLength: { default: 0 },
    rules: { default: () => [] },
    errorMessages: {},
    validateOn: {},
    id: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { expose: c, emit: f }) {
    const t = e, o = f, { rootAttrs: g, controlAttrs: h } = I(), i = C({
      id: t.id,
      value: () => t.modelValue,
      initialValue: "",
      rules: () => t.rules,
      required: () => t.required,
      emitReset: (a) => o("update:modelValue", a),
      disabled: () => t.disabled,
      errorMessages: () => t.errorMessages,
      validateOn: () => t.validateOn
    }), s = x(() => i.errorMessage.value), v = B(null);
    function n() {
      const a = v.value;
      !t.autoGrow || !a || (a.style.height = "auto", a.style.height = `${a.scrollHeight}px`);
    }
    function b(a) {
      const r = a.target;
      o("update:modelValue", r.value), n();
    }
    return V(
      () => t.modelValue,
      () => {
        p(n);
      }
    ), q(n), c(i), (a, r) => (w(), M(l(O), m(l(g), {
      id: e.id || l(i).id,
      label: e.label,
      description: e.description,
      hint: e.hint,
      error: s.value,
      required: e.required,
      disabled: e.disabled
    }), {
      default: k((d) => [
        A("textarea", m(l(h), {
          id: d.id,
          ref_key: "field",
          ref: d,
          class: "mc-input mc-textarea",
          value: e.modelValue,
          rows: e.rows,
          maxlength: e.maxLength || void 0,
          disabled: e.disabled,
          readonly: e.readonly,
          required: e.required,
          "aria-invalid": !!s.value,
          "aria-describedby": [d.descriptionId, d.messageId].filter(Boolean).join(" ") || void 0,
          onInput: b,
          onChange: r[0] || (r[0] = (u) => o("change", u.target.value)),
          onBlur: r[1] || (r[1] = //@ts-ignore
          (...u) => l(i).onBlur && l(i).onBlur(...u))
        }), null, 16, E)
      ]),
      _: 1
    }, 16, ["id", "label", "description", "hint", "error", "required", "disabled"]));
  }
});
export {
  j as _
};
//# sourceMappingURL=McTextarea.vue_vue_type_script_setup_true_lang-D3-2gcF-.js.map
