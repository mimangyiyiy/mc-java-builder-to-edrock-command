import { defineComponent as p, computed as z, openBlock as c, createBlock as k, unref as i, mergeProps as m, withCtx as B, createElementVNode as l, normalizeClass as F, normalizeStyle as H, createElementBlock as h, renderSlot as V, createTextVNode as x, toDisplayString as q, createCommentVNode as v } from "vue";
/* empty css                        */
import { useSound as C } from "../composables/useSound.js";
import { u as S } from "./validation-C_5E7e1j.js";
import { u as E } from "./attrs-DQw-WCKa.js";
import { _ as O } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
const A = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%20shape-rendering='crispEdges'%3e%3cpath%20d='M3%203h2v2H3zM5%205h2v2H5zM7%207h2v2H7zM9%205h2v2H9zM11%203h2v2h-2zM9%209h2v2H9zM11%2011h2v2h-2zM5%209h2v2H5zM3%2011h2v2H3z'%20fill='%23FFFFFF'/%3e%3c/svg%3e", I = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%20shape-rendering='crispEdges'%3e%3cpath%20d='M2%207h2v2H2zM4%209h2v2H4zM6%2011h2v2H6zM8%209h2v2H8zM10%207h2v2h-2zM12%205h2v2h-2z'%20fill='%23FFFFFF'/%3e%3c/svg%3e", D = ["for"], N = ["id", "name", "checked", "disabled", "required", "aria-readonly", "aria-invalid", "aria-describedby"], $ = { class: "mc-switch__mark mc-switch__mark--on" }, R = ["src"], j = { class: "mc-switch__mark mc-switch__mark--off" }, P = ["src"], T = {
  key: 0,
  class: "mc-switch__label"
}, _ = {
  key: 0,
  "aria-hidden": "true"
}, W = /* @__PURE__ */ p({
  inheritAttrs: !1,
  __name: "McSwitch",
  props: {
    modelValue: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    label: {},
    name: {},
    id: {},
    color: {},
    hint: {},
    description: {},
    rules: { default: () => [] },
    errorMessages: {},
    validateOn: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { expose: f, emit: g }) {
    const { playSound: w } = C(), t = e, d = g, { rootAttrs: b, controlAttrs: M } = E(), o = S({
      id: t.id,
      value: () => t.modelValue,
      initialValue: !1,
      rules: () => t.rules,
      required: () => t.required,
      disabled: () => t.disabled,
      errorMessages: () => t.errorMessages,
      validateOn: () => t.validateOn,
      emitReset: (s) => d("update:modelValue", s)
    }), u = z(() => o.errorMessage.value);
    function y(s) {
      if (t.readonly) {
        s.preventDefault();
        return;
      }
      const a = s.target.checked;
      w("click"), d("update:modelValue", a), d("change", a);
    }
    return f(o), (s, a) => (c(), k(i(O), m(i(b), {
      id: e.id || i(o).id,
      description: e.description,
      hint: e.hint,
      error: u.value,
      disabled: e.disabled
    }), {
      default: B((r) => [
        l("label", {
          class: F(["mc-switch", { "mc-switch--disabled": e.disabled, "mc-switch--readonly": e.readonly }]),
          for: r.id
        }, [
          l("input", m(i(M), {
            id: r.id,
            class: "mc-switch__input",
            type: "checkbox",
            role: "switch",
            name: e.name || void 0,
            checked: e.modelValue,
            disabled: e.disabled,
            required: e.required,
            "aria-readonly": e.readonly || void 0,
            "aria-invalid": !!u.value,
            "aria-describedby": [r.descriptionId, r.messageId].filter(Boolean).join(" ") || void 0,
            onClick: a[0] || (a[0] = (n) => e.readonly && n.preventDefault()),
            onChange: y,
            onBlur: a[1] || (a[1] = //@ts-ignore
            (...n) => i(o).onBlur && i(o).onBlur(...n))
          }), null, 16, N),
          l("span", {
            class: "mc-switch__track",
            style: H(e.color ? { "--mc-control-color": e.color } : void 0),
            "aria-hidden": "true"
          }, [
            l("span", $, [
              l("img", {
                src: i(I),
                alt: ""
              }, null, 8, R)
            ]),
            l("span", j, [
              l("img", {
                src: i(A),
                alt: ""
              }, null, 8, P)
            ]),
            a[2] || (a[2] = l("span", { class: "mc-switch__thumb" }, null, -1))
          ], 4),
          e.label || s.$slots.default ? (c(), h("span", T, [
            V(s.$slots, "default", {}, () => [
              x(q(e.label), 1)
            ]),
            e.required ? (c(), h("span", _, " *")) : v("", !0)
          ])) : v("", !0)
        ], 10, D)
      ]),
      _: 3
    }, 16, ["id", "description", "hint", "error", "disabled"]));
  }
});
export {
  W as _
};
//# sourceMappingURL=McSwitch.vue_vue_type_script_setup_true_lang-ClLrd9s5.js.map
