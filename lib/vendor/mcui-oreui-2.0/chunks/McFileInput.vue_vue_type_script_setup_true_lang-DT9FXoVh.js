import { defineComponent as j, computed as D, ref as h, openBlock as u, createBlock as N, unref as r, mergeProps as B, withCtx as R, createElementVNode as s, withModifiers as c, normalizeClass as S, toDisplayString as V, createElementBlock as b, Fragment as z, renderList as K, createTextVNode as P, createCommentVNode as x } from "vue";
/* empty css                        */
import { u as G } from "./validation-C_5E7e1j.js";
import { u as H } from "./locale-Bp1LRC-T.js";
import { u as J } from "./attrs-DQw-WCKa.js";
import { _ as Q } from "./McFormField.vue_vue_type_script_setup_true_lang-CIkVozTB.js";
const U = ["id", "multiple", "accept", "capture", "disabled", "required"], X = ["id", "disabled", "aria-disabled", "aria-readonly", "aria-required", "aria-labelledby", "aria-describedby"], Y = ["id"], Z = {
  key: 0,
  class: "mc-file-input__files"
}, _ = ["disabled", "aria-label"], ne = /* @__PURE__ */ j({
  inheritAttrs: !1,
  __name: "McFileInput",
  props: {
    modelValue: { default: null },
    multiple: { type: Boolean, default: !1 },
    accept: {},
    capture: { type: [Boolean, String], default: !1 },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    label: {},
    hint: {},
    description: {},
    id: {},
    rules: { default: () => [] },
    errorMessages: {},
    validateOn: {},
    variant: { default: "dropzone" }
  },
  emits: ["update:modelValue", "change"],
  setup(i, { expose: w, emit: O }) {
    const a = i, p = O, { rootAttrs: W, controlAttrs: $ } = J(), q = D(
      () => Object.fromEntries(
        Object.entries($.value).filter(([e]) => e === "title" || e.startsWith("aria-"))
      )
    ), f = H(), m = h(null), v = h(!1), o = h(""), y = D(
      () => a.modelValue ? Array.isArray(a.modelValue) ? a.modelValue : [a.modelValue] : []
    ), d = G({
      id: a.id,
      value: () => a.modelValue,
      rules: () => [...a.rules ?? [], E],
      required: () => a.required,
      disabled: () => a.disabled,
      errorMessages: () => a.errorMessages,
      validateOn: () => a.validateOn,
      emitReset: (e) => {
        o.value = "", p("update:modelValue", e);
      }
    });
    function E(e) {
      if (o.value) return o.value;
      const t = e ? Array.isArray(e) ? e : [e] : [];
      return a.accept && t.some((l) => !A(l)) ? f.t("invalid") : !0;
    }
    function A(e) {
      return a.accept ? a.accept.split(",").map((t) => t.trim().toLowerCase()).some(
        (t) => t.startsWith(".") ? e.name.toLowerCase().endsWith(t) : t.endsWith("/*") ? e.type.startsWith(t.slice(0, -1)) : e.type === t
      ) : !0;
    }
    function g(e) {
      const t = e.filter(A);
      o.value = t.length !== e.length ? f.t("fileType", { accept: a.accept || "" }) : "";
      const l = a.multiple ? t : t[0] ?? null;
      p("update:modelValue", l), p("change", l), d.validate();
    }
    function F(e) {
      g(Array.from(e.target.files ?? []));
    }
    function k(e) {
      a.disabled || a.readonly || (v.value = e);
    }
    function I(e) {
      var t;
      v.value = !1, !(a.disabled || a.readonly) && g(Array.from(((t = e.dataTransfer) == null ? void 0 : t.files) ?? []));
    }
    function M() {
      var e;
      !a.disabled && !a.readonly && ((e = m.value) == null || e.click());
    }
    function C() {
      a.disabled || a.readonly || (m.value && (m.value.value = ""), g([]));
    }
    function L(e) {
      return e < 1024 ? `${e} B` : e < 1024 ** 2 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1024 ** 2).toFixed(1)} MB`;
    }
    return w({ ...d, browse: M, clear: C }), (e, t) => (u(), N(r(Q), B(r(W), {
      id: i.id || r(d).id,
      label: i.label,
      description: i.description,
      hint: i.hint,
      error: o.value || r(d).errorMessage.value,
      required: i.required,
      disabled: i.disabled
    }), {
      default: R((l) => [
        s("div", {
          class: S(["mc-file-input", [
            `mc-file-input--${i.variant}`,
            { "mc-file-input--dragging": v.value, "mc-file-input--disabled": i.disabled }
          ]]),
          onDragenter: t[1] || (t[1] = c((n) => k(!0), ["prevent"])),
          onDragover: t[2] || (t[2] = c(() => {
          }, ["prevent"])),
          onDragleave: t[3] || (t[3] = c((n) => k(!1), ["prevent"])),
          onDrop: c(I, ["prevent"])
        }, [
          s("input", B(r($), {
            id: `${l.id}-input`,
            ref_key: "input",
            ref: m,
            class: "mc-visually-hidden",
            type: "file",
            tabindex: "-1",
            "aria-hidden": "true",
            multiple: i.multiple,
            accept: i.accept || void 0,
            capture: i.capture || void 0,
            disabled: i.disabled || i.readonly,
            required: i.required,
            onChange: F
          }), null, 16, U),
          s("button", B(q.value, {
            id: l.id,
            type: "button",
            class: "mc-file-input__surface",
            disabled: i.disabled || i.readonly,
            "aria-disabled": i.disabled || void 0,
            "aria-readonly": i.readonly || void 0,
            "aria-required": i.required || void 0,
            "aria-labelledby": q.value["aria-label"] ? void 0 : `${l.id}-prompt`,
            "aria-describedby": [l.descriptionId, l.messageId].filter(Boolean).join(" ") || void 0,
            onClick: M,
            onBlur: t[0] || (t[0] = //@ts-ignore
            (...n) => r(d).onBlur && r(d).onBlur(...n))
          }), null, 16, X),
          s("span", {
            id: `${l.id}-prompt`,
            class: "mc-file-input__prompt"
          }, V(r(f).t("fileDrop")), 9, Y),
          y.value.length ? (u(), b("ul", Z, [
            (u(!0), b(z, null, K(y.value, (n, T) => (u(), b("li", {
              key: `${n.name}-${n.size}-${T}`
            }, [
              P(V(n.name) + " ", 1),
              s("span", null, V(L(n.size)), 1)
            ]))), 128))
          ])) : x("", !0),
          y.value.length ? (u(), b("button", {
            key: 1,
            type: "button",
            class: "mc-file-input__clear",
            disabled: i.disabled || i.readonly,
            "aria-label": r(f).t("clearFiles"),
            onClick: c(C, ["stop"])
          }, " × ", 8, _)) : x("", !0)
        ], 34)
      ]),
      _: 1
    }, 16, ["id", "label", "description", "hint", "error", "required", "disabled"]));
  }
});
export {
  ne as _
};
//# sourceMappingURL=McFileInput.vue_vue_type_script_setup_true_lang-DT9FXoVh.js.map
