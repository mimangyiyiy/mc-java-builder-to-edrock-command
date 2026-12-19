import { defineComponent as f, provide as p, watch as t, openBlock as y, createElementBlock as _, unref as i, createElementVNode as b, renderSlot as g } from "vue";
/* empty css                        */
import { c as F, m as V } from "./form-R_x7qc7h.js";
const B = ["aria-busy"], O = ["disabled"], x = /* @__PURE__ */ f({
  __name: "McForm",
  props: {
    modelValue: { type: Boolean, default: !0 },
    validateOn: { default: "input" },
    fastFail: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["submit", "update:modelValue", "update:validating", "update:dirty"],
  setup(o, { expose: m, emit: v }) {
    const l = o, d = v, e = F({ validateOn: l.validateOn, fastFail: l.fastFail });
    p(V, e), t(
      () => l.validateOn,
      (a) => {
        e.validateOn.value = a;
      }
    ), t(
      () => l.fastFail,
      (a) => {
        e.fastFail.value = a;
      }
    ), t(e.valid, (a) => d("update:modelValue", a), { immediate: !0 }), t(e.validating, (a) => d("update:validating", a), { immediate: !0 }), t(e.dirty, (a) => d("update:dirty", a), { immediate: !0 });
    async function r() {
      return e.validate();
    }
    function n() {
      e.reset();
    }
    function s() {
      e.resetValidation();
    }
    async function c(a) {
      a.preventDefault();
      const u = await r();
      d("submit", u);
    }
    return m({
      validate: r,
      reset: n,
      resetValidation: s,
      valid: e.valid,
      validating: e.validating,
      dirty: e.dirty,
      errors: e.errors
    }), (a, u) => (y(), _("form", {
      class: "mc-form",
      novalidate: "",
      "aria-busy": i(e).validating.value || void 0,
      onSubmit: c
    }, [
      b("fieldset", {
        class: "mc-form__fieldset",
        disabled: o.disabled
      }, [
        g(a.$slots, "default", {
          valid: i(e).valid.value,
          validating: i(e).validating.value,
          dirty: i(e).dirty.value,
          errors: i(e).errors.value,
          validate: r,
          reset: n,
          resetValidation: s
        })
      ], 8, O)
    ], 40, B));
  }
});
export {
  x as _
};
//# sourceMappingURL=McForm.vue_vue_type_script_setup_true_lang-m6DxObZs.js.map
