import { defineComponent as z, useId as L, ref as _, computed as p, watch as R, openBlock as y, createBlock as T, unref as d, mergeProps as V, withCtx as w, createVNode as F, createElementVNode as g, createElementBlock as B, toDisplayString as M, createCommentVNode as H, Fragment as K, renderList as P, withModifiers as G, normalizeClass as O, renderSlot as J, createTextVNode as Q, nextTick as W } from "vue";
/* empty css                        */
import { useSound as X } from "../composables/useSound.js";
import { u as Y } from "./validation-C_5E7e1j.js";
import { u as Z } from "./locale-Bp1LRC-T.js";
import { u as ee } from "./attrs-DQw-WCKa.js";
import { _ as le } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
import { _ as ae } from "./McOverlay.vue_vue_type_script_setup_true_lang-S8s1NGKl.js";
import { n as te } from "./selectTypes-f4LOHk6x.js";
const oe = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-describedby", "disabled", "aria-readonly"], re = ["id", "aria-labelledby"], ie = {
  key: 0,
  class: "mc-select__empty",
  role: "presentation"
}, se = ["id", "aria-selected", "aria-disabled", "onMouseenter", "onClick"], ye = /* @__PURE__ */ z({
  inheritAttrs: !1,
  __name: "McSelect",
  props: {
    modelValue: { type: [String, Number, Boolean, null], default: null },
    options: { default: () => [] },
    label: {},
    description: {},
    hint: {},
    errorMessages: {},
    placeholder: {},
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    rules: { default: () => [] },
    validateOn: {},
    id: {}
  },
  emits: ["update:modelValue", "change"],
  setup(s, { expose: q, emit: C }) {
    const { playSound: $ } = X(), l = s, h = C, { rootAttrs: D, controlAttrs: N } = ee(), x = Z(), U = L(), A = _(null), u = _(!1), a = _(-1), r = p(() => l.options.map(te)), c = p(() => r.value.findIndex((e) => Object.is(e.value, l.modelValue))), E = p(() => r.value[c.value]), b = p(() => `${l.id || U}-listbox`);
    function v(e, t) {
      if (!r.value.length) return -1;
      let o = e;
      for (let n = 0; n < r.value.length; n += 1)
        if (o = (o + t + r.value.length) % r.value.length, !r.value[o].disabled) return o;
      return -1;
    }
    function f(e) {
      e && (l.disabled || l.readonly) || u.value !== e && (u.value = e, a.value = e ? c.value >= 0 ? c.value : v(-1, 1) : -1, e && $("click"));
    }
    function I(e) {
      const t = r.value[e];
      !t || t.disabled || (h("update:modelValue", t.value), h("change", t.value), $("click"), f(!1), W(() => {
        var o;
        return (o = A.value) == null ? void 0 : o.focus();
      }));
    }
    function j(e) {
      if (!(l.disabled || l.readonly)) {
        if (!u.value && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
          e.preventDefault(), f(!0);
          return;
        }
        if (u.value) {
          if (e.key === "Escape") f(!1);
          else if (e.key === "Home") a.value = v(-1, 1);
          else if (e.key === "End") a.value = v(r.value.length, -1);
          else if (e.key === "ArrowDown") a.value = v(a.value, 1);
          else if (e.key === "ArrowUp") a.value = v(a.value, -1);
          else if ((e.key === "Enter" || e.key === " ") && a.value >= 0) I(a.value);
          else return;
          e.preventDefault();
        }
      }
    }
    R(
      () => l.disabled,
      (e) => {
        e && f(!1);
      }
    );
    const m = Y({
      id: l.id,
      value: () => l.modelValue,
      initialValue: null,
      rules: () => l.rules,
      required: () => l.required,
      disabled: () => l.disabled,
      errorMessages: () => l.errorMessages,
      validateOn: () => l.validateOn,
      emitReset: (e) => h("update:modelValue", e)
    }), S = p(() => m.errorMessage.value);
    return q({ ...m, open: u, close: () => f(!1) }), (e, t) => (y(), T(d(le), V(d(D), {
      id: s.id || d(m).id,
      label: s.label,
      description: s.description,
      hint: s.hint,
      error: S.value,
      required: s.required,
      disabled: s.disabled
    }), {
      default: w((o) => [
        F(d(ae), {
          "model-value": u.value,
          "location-strategy": "connected",
          location: "bottom start",
          offset: 4,
          "match-width": "",
          scrim: !1,
          "scroll-strategy": "reposition",
          "focus-strategy": "none",
          "onUpdate:modelValue": f
        }, {
          activator: w(({ props: n }) => {
            var i;
            return [
              g("button", V(V(d(N), n), {
                id: o.id,
                ref_key: "trigger",
                ref: A,
                type: "button",
                class: "mc-select__trigger",
                role: "combobox",
                "aria-haspopup": "listbox",
                "aria-expanded": u.value,
                "aria-controls": b.value,
                "aria-activedescendant": u.value && a.value >= 0 ? `${b.value}-option-${a.value}` : void 0,
                "aria-invalid": !!S.value,
                "aria-describedby": [o.descriptionId, o.messageId].filter(Boolean).join(" ") || void 0,
                disabled: s.disabled,
                "aria-readonly": s.readonly || void 0,
                onKeydown: j,
                onBlur: t[0] || (t[0] = //@ts-ignore
                (...k) => d(m).onBlur && d(m).onBlur(...k))
              }), [
                g("span", {
                  class: O({ "mc-select__placeholder": !E.value })
                }, M(((i = E.value) == null ? void 0 : i.title) ?? (s.placeholder || d(x).t("open"))), 3),
                t[2] || (t[2] = g("span", {
                  class: "mc-select__chevron",
                  "aria-hidden": "true"
                }, "▾", -1))
              ], 16, oe)
            ];
          }),
          default: w(() => [
            g("ul", {
              id: b.value,
              class: "mc-select__list",
              role: "listbox",
              "aria-labelledby": o.id
            }, [
              r.value.length ? H("", !0) : (y(), B("li", ie, M(d(x).t("noOptions")), 1)),
              (y(!0), B(K, null, P(r.value, (n, i) => (y(), B("li", {
                id: `${b.value}-option-${i}`,
                key: `${String(n.value)}-${i}`,
                class: O(["mc-select__option", {
                  "mc-select__option--active": i === a.value,
                  "mc-select__option--selected": i === c.value
                }]),
                role: "option",
                "aria-selected": i === c.value,
                "aria-disabled": n.disabled || void 0,
                onMouseenter: (k) => !n.disabled && (a.value = i),
                onMousedown: t[1] || (t[1] = G(() => {
                }, ["prevent"])),
                onClick: (k) => I(i)
              }, [
                J(e.$slots, "option", {
                  option: n,
                  selected: i === c.value
                }, () => [
                  Q(M(n.title), 1)
                ])
              ], 42, se))), 128))
            ], 8, re)
          ]),
          _: 2
        }, 1032, ["model-value"])
      ]),
      _: 3
    }, 16, ["id", "label", "description", "hint", "error", "required", "disabled"]));
  }
});
export {
  ye as _
};
//# sourceMappingURL=McSelect.vue_vue_type_script_setup_true_lang-fTiV90c4.js.map
