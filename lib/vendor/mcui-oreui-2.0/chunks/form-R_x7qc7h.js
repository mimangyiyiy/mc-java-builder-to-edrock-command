import { shallowRef as m, ref as o, computed as n, getCurrentInstance as g, inject as p } from "vue";
const y = Symbol.for("mcui:form");
function M(i = {}) {
  const a = m([]), u = o(i.validateOn ?? "input"), s = o(i.fastFail ?? !1), l = n(() => a.value.flatMap((e) => e.errorMessages.value)), v = n(() => a.value.some((e) => e.validating.value)), c = n(() => a.value.some((e) => e.dirty.value)), d = n(() => l.value.length === 0);
  return {
    register(e) {
      const t = a.value.findIndex((r) => r.id === e.id);
      t >= 0 ? a.value = a.value.map((r, f) => f === t ? e : r) : a.value = [...a.value, e];
    },
    unregister(e) {
      a.value = a.value.filter((t) => t.id !== e);
    },
    async validate() {
      for (const e of a.value)
        if (!await e.validate() && s.value) break;
      return { valid: l.value.length === 0, errors: [...l.value] };
    },
    reset() {
      for (const e of a.value) e.reset();
    },
    resetValidation() {
      for (const e of a.value) e.resetValidation();
    },
    dispose() {
      a.value = [];
    },
    valid: d,
    validating: v,
    dirty: c,
    errors: l,
    validateOn: u,
    fastFail: s
  };
}
function V() {
  return g() ? p(y, null) : null;
}
export {
  M as c,
  y as m,
  V as u
};
//# sourceMappingURL=form-R_x7qc7h.js.map
