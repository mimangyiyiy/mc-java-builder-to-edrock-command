import { defineComponent as g, shallowReactive as x, provide as V, openBlock as _, createElementBlock as k, renderSlot as A } from "vue";
/* empty css                        */
import { m as w } from "./expansionContext-CJHDBvUv.js";
const E = { class: "mc-expansion-panels" }, O = /* @__PURE__ */ g({
  __name: "McExpansionPanels",
  props: {
    modelValue: { default: null },
    multiple: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change"],
  setup(m, { emit: p }) {
    const s = m, a = p, r = x([]), c = (e) => Array.isArray(s.modelValue) ? s.modelValue.includes(e) : Object.is(s.modelValue, e);
    function f(e, l) {
      if (l) return;
      let n;
      if (s.multiple) {
        const o = Array.isArray(s.modelValue) ? s.modelValue : [];
        n = o.includes(e) ? o.filter((t) => t !== e) : [...o, e];
      } else n = c(e) ? null : e;
      a("update:modelValue", n), a("change", n);
    }
    function h(e, l, n) {
      const o = { value: e, header: l, disabled: n };
      return r.push(o), () => {
        const t = r.indexOf(o);
        t >= 0 && r.splice(t, 1);
      };
    }
    function y(e, l) {
      var d, u;
      const n = r.filter((i) => !i.disabled());
      let t = n.findIndex((i) => i.value === e);
      if (l.key === "ArrowDown") t += 1;
      else if (l.key === "ArrowUp") t -= 1;
      else if (l.key === "Home") t = 0;
      else if (l.key === "End") t = n.length - 1;
      else return;
      l.preventDefault(), (u = (d = n[(t + n.length) % n.length]) == null ? void 0 : d.header.value) == null || u.focus();
    }
    return V(w, { isSelected: c, toggle: f, register: h, navigate: y }), (e, l) => (_(), k("div", E, [
      A(e.$slots, "default")
    ]));
  }
});
export {
  O as _
};
//# sourceMappingURL=McExpansionPanels.vue_vue_type_script_setup_true_lang-Cucm427g.js.map
