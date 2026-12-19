import { inject as R, useId as k, ref as A, computed as c, toValue as a, onMounted as C, onBeforeUnmount as F, watch as j } from "vue";
import { m as K } from "./form-R_x7qc7h.js";
import { u as L } from "./locale-Bp1LRC-T.js";
function D(e) {
  const t = R(K, null), y = L(), h = e.id || `${k()}-field`, o = A([]), n = A(!1), u = A(!1);
  let i = 0, m = !1;
  const p = () => e.initialValue !== void 0 ? b(e.initialValue) : b(a(e.value));
  let q = p();
  const V = c(() => {
    const r = a(e.errorMessages);
    return r ? Array.isArray(r) ? r.filter(Boolean) : [r] : [];
  }), s = c(() => [...V.value, ...o.value]), d = c(() => a(e.validateOn) ?? (t == null ? void 0 : t.validateOn.value) ?? "input"), w = (r) => typeof r == "boolean" ? r === !0 : Array.isArray(r) ? r.length > 0 : r != null && r !== "";
  function f() {
    return s.value.length === 0;
  }
  async function v() {
    if (a(e.disabled))
      return i += 1, o.value = [], n.value = !1, f();
    const r = ++i;
    n.value = !0, u.value = !0;
    const g = [], I = a(e.value);
    a(e.required) && !w(I) && g.push(e.requiredMessage ?? y.t("required"));
    for (const O of a(e.rules) ?? [])
      try {
        const l = await O(I);
        if (r !== i) return f();
        l !== !0 && g.push(typeof l == "string" ? l : y.t("invalid"));
      } catch (l) {
        if (r !== i) return f();
        g.push(l instanceof Error && l.message ? l.message : y.t("invalid"));
      }
    return r !== i || (o.value = g, n.value = !1), f();
  }
  function B() {
    m = !0, e.emitReset(b(q)), M();
  }
  function M() {
    i += 1, o.value = [], u.value = !1, n.value = !1;
  }
  function E() {
    if (m) {
      m = !1;
      return;
    }
    (d.value === "input" || d.value === "lazy" && u.value) && v();
  }
  function x() {
    (d.value === "blur" || d.value === "lazy") && v();
  }
  const z = { id: h, validate: v, reset: B, resetValidation: M, errorMessages: s, validating: n, dirty: u };
  return C(() => {
    q = p(), e.register !== !1 && (t == null || t.register(z));
  }), F(() => {
    e.register !== !1 && (t == null || t.unregister(h));
  }), j(() => a(e.value), E, { flush: "post" }), j(V, () => {
    V.value.length && (u.value = !0);
  }), {
    id: h,
    errorMessages: s,
    errorMessage: c(() => s.value[0] ?? ""),
    valid: c(() => u.value ? s.value.length === 0 : null),
    validating: n,
    dirty: u,
    validate: v,
    reset: B,
    resetValidation: M,
    onInput: E,
    onBlur: x
  };
}
function b(e) {
  return Array.isArray(e) ? [...e] : e && typeof e == "object" ? { ...e } : e;
}
export {
  D as u
};
//# sourceMappingURL=validation-C_5E7e1j.js.map
