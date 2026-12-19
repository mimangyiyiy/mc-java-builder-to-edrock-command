import { defineComponent as k, provide as M, computed as m, openBlock as i, createElementBlock as r, mergeProps as $, unref as l, createTextVNode as y, toDisplayString as s, createCommentVNode as u, createElementVNode as q, normalizeClass as x, renderSlot as A, Fragment as C, renderList as N, createBlock as R, withCtx as S } from "vue";
/* empty css                        */
import { u as E } from "./validation-C_5E7e1j.js";
import { u as O } from "./attrs-DQw-WCKa.js";
import { m as z, _ as F } from "./McRadio.vue_vue_type_script_setup_true_lang-n6zSRXw3.js";
const G = ["id", "disabled", "aria-readonly", "aria-invalid", "aria-describedby"], I = {
  key: 0,
  class: "mc-radio-group-field__legend"
}, j = {
  key: 0,
  "aria-hidden": "true"
}, w = ["id"], D = ["id", "role"], H = /* @__PURE__ */ k({
  inheritAttrs: !1,
  __name: "McRadioGroup",
  props: {
    modelValue: { type: [String, Number, Boolean], default: "" },
    options: { default: () => [] },
    direction: { default: "horizontal" },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    label: {},
    description: {},
    hint: {},
    errorMessages: {},
    validateOn: {},
    rules: { default: () => [] },
    id: {},
    name: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { expose: b, emit: h }) {
    const a = e, c = h, { rootAttrs: V, controlAttrs: p } = O();
    M(z, !0);
    const d = E({
      id: a.id,
      value: () => a.modelValue,
      initialValue: "",
      rules: () => a.rules,
      required: () => a.required,
      disabled: () => a.disabled,
      errorMessages: () => a.errorMessages,
      validateOn: () => a.validateOn,
      emitReset: (t) => c("update:modelValue", t)
    }), n = m(() => d.errorMessages.value), f = m(() => a.description ? `${a.id || d.id}-description` : void 0), v = m(
      () => n.value.length || a.hint ? `${a.id || d.id}-message` : void 0
    );
    function B(t) {
      a.readonly || (c("update:modelValue", t), c("change", t));
    }
    return b(d), (t, g) => (i(), r("fieldset", $({ ...l(V), ...l(p) }, {
      id: e.id || l(d).id,
      class: "mc-radio-group-field",
      disabled: e.disabled,
      "aria-readonly": e.readonly || void 0,
      "aria-invalid": n.value.length > 0,
      "aria-describedby": [f.value, v.value].filter(Boolean).join(" ") || void 0,
      onFocusout: g[0] || (g[0] = //@ts-ignore
      (...o) => l(d).onBlur && l(d).onBlur(...o))
    }), [
      e.label ? (i(), r("legend", I, [
        y(s(e.label), 1),
        e.required ? (i(), r("span", j, " *")) : u("", !0)
      ])) : u("", !0),
      e.description ? (i(), r("div", {
        key: 1,
        id: f.value,
        class: "mc-form-field__description"
      }, s(e.description), 9, w)) : u("", !0),
      q("div", {
        class: x(["mc-radio-group", `mc-radio-group--${e.direction}`])
      }, [
        A(t.$slots, "default", {}, () => [
          (i(!0), r(C, null, N(e.options, (o) => (i(), R(l(F), {
            key: String(o.value),
            "model-value": a.modelValue,
            value: o.value,
            name: e.name || l(d).id,
            disabled: e.disabled || o.disabled,
            readonly: e.readonly,
            "onUpdate:modelValue": B
          }, {
            default: S(() => [
              y(s(o.label), 1)
            ]),
            _: 2
          }, 1032, ["model-value", "value", "name", "disabled", "readonly"]))), 128))
        ])
      ], 2),
      n.value.length || e.hint ? (i(), r("div", {
        key: 2,
        id: v.value,
        class: "mc-form-field__message",
        role: n.value.length ? "alert" : "status"
      }, s(n.value[0] || e.hint), 9, D)) : u("", !0)
    ], 16, G));
  }
});
export {
  H as _
};
//# sourceMappingURL=McRadioGroup.vue_vue_type_script_setup_true_lang-CU3Iryhv.js.map
