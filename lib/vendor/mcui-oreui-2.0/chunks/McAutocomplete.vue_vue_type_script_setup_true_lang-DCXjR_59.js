import { defineComponent as z, useId as R, ref as V, computed as b, watch as O, openBlock as y, createBlock as U, unref as f, mergeProps as E, withCtx as w, createVNode as H, createElementBlock as g, Fragment as K, renderList as P, withModifiers as Q, normalizeClass as G, renderSlot as J, createTextVNode as W, toDisplayString as A, createElementVNode as X } from "vue";
/* empty css                        */
/* empty css                       */
import { u as Y } from "./validation-C_5E7e1j.js";
import { useSound as Z } from "../composables/useSound.js";
import { u as ee } from "./locale-Bp1LRC-T.js";
import { u as ae } from "./attrs-DQw-WCKa.js";
import { _ as le } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
import { _ as te } from "./McOverlay.vue_vue_type_script_setup_true_lang-S8s1NGKl.js";
import { n as oe } from "./selectTypes-f4LOHk6x.js";
const re = ["id", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-describedby", "value", "placeholder", "disabled", "readonly", "onFocus"], ie = ["id", "aria-labelledby"], ne = ["id", "aria-selected", "aria-disabled", "onMouseenter", "onClick"], ue = {
  key: 1,
  class: "mc-autocomplete__empty",
  role: "status"
}, ge = /* @__PURE__ */ z({
  inheritAttrs: !1,
  __name: "McAutocomplete",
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
    id: {},
    noFilter: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change", "update:search"],
  setup(r, { expose: D, emit: S }) {
    const { playSound: q } = Z(), l = r, v = S, { rootAttrs: C, controlAttrs: j } = ae(), x = ee(), L = R(), s = V(""), d = V(!1), i = V(-1), k = b(() => l.options.map(oe)), B = b(() => k.value.find((e) => Object.is(e.value, l.modelValue))), u = b(() => {
      if (l.noFilter || !s.value) return k.value;
      const e = s.value.toLocaleLowerCase();
      return k.value.filter((a) => a.title.toLocaleLowerCase().includes(e));
    }), m = b(() => `${l.id || L}-listbox`);
    function p(e, a) {
      if (!u.value.length) return -1;
      let o = e;
      for (let t = 0; t < u.value.length; t += 1)
        if (o = (o + a + u.value.length) % u.value.length, !u.value[o].disabled) return o;
      return -1;
    }
    function c(e) {
      if (!(e && (l.disabled || l.readonly)) && d.value !== e)
        if (d.value = e, e) {
          const a = u.value.findIndex(
            (o) => Object.is(o.value, l.modelValue) && !o.disabled
          );
          i.value = a >= 0 ? a : p(-1, 1);
        } else i.value = -1;
    }
    function N(e) {
      s.value = e, v("update:search", e), c(!0), i.value = p(-1, 1);
    }
    function M(e) {
      const a = u.value[e];
      !a || a.disabled || (s.value = a.title, v("update:search", a.title), v("update:modelValue", a.value), v("change", a.value), q("click"), c(!1));
    }
    function $() {
      var e;
      s.value = ((e = B.value) == null ? void 0 : e.title) ?? "", v("update:search", s.value);
    }
    function _(e) {
      if (!(l.disabled || l.readonly)) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault(), d.value ? i.value = p(i.value, e.key === "ArrowDown" ? 1 : -1) : c(!0);
          return;
        }
        d.value && (e.key === "Escape" ? (e.preventDefault(), c(!1), $()) : e.key === "Enter" && i.value >= 0 ? (e.preventDefault(), M(i.value)) : e.key === "Home" ? (e.preventDefault(), i.value = p(-1, 1)) : e.key === "End" ? (e.preventDefault(), i.value = p(u.value.length, -1)) : e.key === "Tab" && c(!1));
      }
    }
    function F(e) {
      var o;
      const a = e.relatedTarget;
      if (a instanceof Node) {
        const t = e.currentTarget;
        if (t instanceof Node && ((o = t.parentElement) != null && o.contains(a))) return;
        const n = typeof document < "u" ? document.getElementById(m.value) : null;
        if (n != null && n.contains(a)) return;
      }
      c(!1), $(), h.onBlur();
    }
    O(
      B,
      (e) => {
        d.value || (s.value = (e == null ? void 0 : e.title) ?? "");
      },
      { immediate: !0 }
    ), O(
      () => l.disabled,
      (e) => {
        e && c(!1);
      }
    );
    const h = Y({
      id: l.id,
      value: () => l.modelValue,
      initialValue: null,
      rules: () => l.rules,
      required: () => l.required,
      disabled: () => l.disabled,
      errorMessages: () => l.errorMessages,
      validateOn: () => l.validateOn,
      emitReset: (e) => v("update:modelValue", e)
    }), I = b(() => h.errorMessage.value);
    return D({ ...h, open: d, close: () => c(!1), search: s }), (e, a) => (y(), U(f(le), E(f(C), {
      id: r.id || f(h).id,
      label: r.label,
      description: r.description,
      hint: r.hint,
      error: I.value,
      required: r.required,
      disabled: r.disabled
    }), {
      default: w((o) => [
        H(f(te), {
          "model-value": d.value,
          "location-strategy": "connected",
          location: "bottom start",
          offset: 4,
          "match-width": "",
          scrim: !1,
          "scroll-strategy": "reposition",
          "focus-strategy": "none",
          "onUpdate:modelValue": c
        }, {
          activator: w(({ open: t }) => [
            X("input", E(f(j), {
              id: o.id,
              class: "mc-input mc-autocomplete__input",
              type: "text",
              role: "combobox",
              autocomplete: "off",
              "aria-autocomplete": "list",
              "aria-haspopup": "listbox",
              "aria-expanded": d.value,
              "aria-controls": m.value,
              "aria-activedescendant": d.value && i.value >= 0 ? `${m.value}-option-${i.value}` : void 0,
              "aria-invalid": !!I.value,
              "aria-describedby": [o.descriptionId, o.messageId].filter(Boolean).join(" ") || void 0,
              value: s.value,
              placeholder: r.placeholder || f(x).t("search"),
              disabled: r.disabled,
              readonly: r.readonly,
              onInput: a[0] || (a[0] = (n) => N(n.target.value)),
              onFocus: (n) => t(n),
              onKeydown: _,
              onBlur: F
            }), null, 16, re)
          ]),
          default: w(() => [
            u.value.length ? (y(), g("ul", {
              key: 0,
              id: m.value,
              class: "mc-autocomplete__list",
              role: "listbox",
              "aria-labelledby": o.id
            }, [
              (y(!0), g(K, null, P(u.value, (t, n) => (y(), g("li", {
                id: `${m.value}-option-${n}`,
                key: `${String(t.value)}-${n}`,
                class: G(["mc-autocomplete__option", {
                  "mc-autocomplete__option--active": n === i.value,
                  "mc-autocomplete__option--selected": Object.is(t.value, r.modelValue)
                }]),
                role: "option",
                "aria-selected": Object.is(t.value, r.modelValue),
                "aria-disabled": t.disabled || void 0,
                onMouseenter: (T) => !t.disabled && (i.value = n),
                onMousedown: a[1] || (a[1] = Q(() => {
                }, ["prevent"])),
                onClick: (T) => M(n)
              }, [
                J(e.$slots, "option", {
                  option: t,
                  selected: Object.is(t.value, r.modelValue)
                }, () => [
                  W(A(t.title), 1)
                ])
              ], 42, ne))), 128))
            ], 8, ie)) : (y(), g("div", ue, A(f(x).t("noMatches")), 1))
          ]),
          _: 2
        }, 1032, ["model-value"])
      ]),
      _: 3
    }, 16, ["id", "label", "description", "hint", "error", "required", "disabled"]));
  }
});
export {
  ge as _
};
//# sourceMappingURL=McAutocomplete.vue_vue_type_script_setup_true_lang-DCXjR_59.js.map
