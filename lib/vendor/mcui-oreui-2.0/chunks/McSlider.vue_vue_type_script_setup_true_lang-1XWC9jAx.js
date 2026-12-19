import { defineComponent as k, computed as c, openBlock as v, createBlock as p, unref as t, mergeProps as f, withCtx as w, createElementVNode as r, normalizeClass as q, normalizeStyle as z, createElementBlock as A, toDisplayString as C, createCommentVNode as D } from "vue";
/* empty css                        */
import { u as E } from "./validation-C_5E7e1j.js";
import { u as I } from "./attrs-DQw-WCKa.js";
import { _ as N } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
const O = ["for"], P = ["id", "min", "max", "step", "value", "disabled", "aria-readonly", "orient", "aria-orientation", "aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-invalid", "aria-describedby"], S = ["for"], T = /* @__PURE__ */ k({
  inheritAttrs: !1,
  __name: "McSlider",
  props: {
    modelValue: { default: 0 },
    min: { default: 0 },
    max: { default: 100 },
    step: { default: 1 },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    vertical: { type: Boolean, default: !1 },
    label: {},
    description: {},
    showValue: { type: Boolean, default: !1 },
    color: {},
    hint: {},
    errorMessages: {},
    validateOn: {},
    rules: { default: () => [] },
    id: {}
  },
  emits: ["update:modelValue", "change"],
  setup(a, { expose: b, emit: y }) {
    const e = a, u = y, { rootAttrs: x, controlAttrs: m } = I(), h = c(() => m.value["aria-valuetext"]), n = c(() => Math.max(e.min, Math.min(e.modelValue, e.max))), g = c(
      () => e.max === e.min ? 0 : (n.value - e.min) / (e.max - e.min) * 100
    ), o = E({
      id: e.id,
      value: () => e.modelValue,
      initialValue: e.min,
      rules: () => e.rules,
      required: () => e.required,
      disabled: () => e.disabled,
      errorMessages: () => e.errorMessages,
      validateOn: () => e.validateOn,
      emitReset: (l) => u("update:modelValue", l)
    });
    function d(l) {
      if (e.disabled || e.readonly) return;
      const i = Math.max(e.min, Math.min(l, e.max));
      u("update:modelValue", i), u("change", i);
    }
    function B(l) {
      d(Number(l.target.value));
    }
    function M(l) {
      const i = e.step * 10;
      if (l.key === "Home") d(e.min);
      else if (l.key === "End") d(e.max);
      else if (l.key === "PageUp") d(n.value + i);
      else if (l.key === "PageDown") d(n.value - i);
      else return;
      l.preventDefault();
    }
    return b(o), (l, i) => (v(), p(t(N), f(t(x), {
      id: a.id || t(o).id,
      label: a.label,
      description: a.description,
      hint: a.hint,
      error: t(o).errorMessage.value,
      required: a.required,
      disabled: a.disabled
    }), {
      default: w((s) => [
        r("label", {
          class: q(["mc-slider", { "mc-slider--vertical": a.vertical, "mc-slider--disabled": a.disabled, "mc-slider--readonly": a.readonly }]),
          for: s.id
        }, [
          r("span", {
            class: "mc-slider__control",
            style: z({ "--mc-slider-position": `${g.value}%`, "--mc-slider-color": a.color || void 0 })
          }, [
            r("input", f(t(m), {
              id: s.id,
              class: "mc-slider__input",
              type: "range",
              role: "slider",
              min: a.min,
              max: a.max,
              step: a.step,
              value: n.value,
              disabled: a.disabled,
              "aria-readonly": a.readonly || void 0,
              orient: a.vertical ? "vertical" : void 0,
              "aria-orientation": a.vertical ? "vertical" : "horizontal",
              "aria-label": t(m)["aria-label"] || a.label || void 0,
              "aria-valuemin": a.min,
              "aria-valuemax": a.max,
              "aria-valuenow": n.value,
              "aria-invalid": !!t(o).errorMessage.value,
              "aria-describedby": [s.descriptionId, s.messageId].filter(Boolean).join(" ") || void 0,
              onInput: B,
              onKeydown: M,
              onBlur: i[0] || (i[0] = //@ts-ignore
              (...V) => t(o).onBlur && t(o).onBlur(...V))
            }), null, 16, P),
            i[1] || (i[1] = r("span", {
              class: "mc-slider__visual",
              "aria-hidden": "true"
            }, [
              r("span", { class: "mc-slider__track" }, [
                r("span", { class: "mc-slider__fill" })
              ]),
              r("span", { class: "mc-slider__thumb" })
            ], -1))
          ], 4),
          a.showValue ? (v(), A("output", {
            key: 0,
            class: "mc-slider__value",
            for: s.id
          }, C(h.value || n.value), 9, S)) : D("", !0)
        ], 10, O)
      ]),
      _: 1
    }, 16, ["id", "label", "description", "hint", "error", "required", "disabled"]));
  }
});
export {
  T as _
};
//# sourceMappingURL=McSlider.vue_vue_type_script_setup_true_lang-1XWC9jAx.js.map
