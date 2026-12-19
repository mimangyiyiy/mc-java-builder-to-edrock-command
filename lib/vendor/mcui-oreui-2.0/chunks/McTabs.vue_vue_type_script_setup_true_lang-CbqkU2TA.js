import { defineComponent as C, useId as E, ref as A, computed as b, openBlock as c, createElementBlock as u, normalizeClass as _, createElementVNode as D, Fragment as g, renderList as $, unref as v, toDisplayString as z, renderSlot as B, createCommentVNode as K, nextTick as L } from "vue";
/* empty css                        */
import { useSound as N } from "../composables/useSound.js";
const T = ["aria-orientation"], F = ["id", "aria-selected", "aria-controls", "disabled", "tabindex", "onClick", "onKeydown"], H = ["id", "aria-labelledby", "hidden", "tabindex"], j = /* @__PURE__ */ C({
  __name: "McTabs",
  props: {
    modelValue: { default: "" },
    items: { default: () => [] },
    direction: { default: "horizontal" },
    activation: { default: "automatic" }
  },
  emits: ["update:modelValue", "change"],
  setup(r, { emit: w }) {
    const { playSound: I } = N(), l = r, k = w, d = E(), p = A([]), f = b(() => l.items.findIndex((e) => e.value === l.modelValue && !e.disabled)), h = b(() => l.items.findIndex((e) => !e.disabled)), i = b(() => f.value >= 0 ? f.value : h.value), s = b(() => f.value >= 0);
    function y(e) {
      const a = l.items[e];
      !a || a.disabled || a.value === l.modelValue || (I("click"), k("update:modelValue", a.value), k("change", a.value));
    }
    function m(e, a) {
      let n = e;
      for (let t = 0; t < l.items.length; t += 1)
        if (n = (n + a + l.items.length) % l.items.length, !l.items[n].disabled) return n;
      return e;
    }
    async function S(e) {
      var a;
      await L(), (a = p.value[e]) == null || a.focus(), l.activation === "automatic" && y(e);
    }
    function V(e, a) {
      const n = l.direction === "vertical" ? "ArrowUp" : "ArrowLeft", t = l.direction === "vertical" ? "ArrowDown" : "ArrowRight";
      let o = a;
      if (e.key === n) o = m(a, -1);
      else if (e.key === t) o = m(a, 1);
      else if (e.key === "Home") o = m(-1, 1);
      else if (e.key === "End") o = m(l.items.length, -1);
      else if ((e.key === "Enter" || e.key === " ") && l.activation === "manual") y(a);
      else return;
      e.preventDefault(), S(o);
    }
    return (e, a) => (c(), u("div", {
      class: _(["mc-tabs", `mc-tabs--${r.direction}`])
    }, [
      D("div", {
        class: "mc-tabs__nav",
        role: "tablist",
        "aria-orientation": r.direction
      }, [
        (c(!0), u(g, null, $(r.items, (n, t) => (c(), u("button", {
          id: `${v(d)}-tab-${t}`,
          key: String(n.value),
          ref_for: !0,
          ref: (o) => {
            o && (p.value[t] = o);
          },
          class: _(["mc-tabs__tab", { "mc-tabs__tab--active": s.value && t === i.value }]),
          type: "button",
          role: "tab",
          "aria-selected": s.value && t === i.value,
          "aria-controls": `${v(d)}-panel-${t}`,
          disabled: n.disabled,
          tabindex: t === (s.value ? i.value : h.value) ? 0 : -1,
          onClick: (o) => y(t),
          onKeydown: (o) => V(o, t)
        }, z(n.label), 43, F))), 128))
      ], 8, T),
      (c(!0), u(g, null, $(r.items, (n, t) => (c(), u("div", {
        id: `${v(d)}-panel-${t}`,
        key: `${String(n.value)}-panel`,
        class: "mc-tabs__panel",
        role: "tabpanel",
        "aria-labelledby": `${v(d)}-tab-${t}`,
        hidden: !(s.value && t === i.value),
        tabindex: s.value && t === i.value ? 0 : -1
      }, [
        s.value && t === i.value ? B(e.$slots, "default", {
          key: 0,
          active: n.value,
          item: n
        }) : K("", !0)
      ], 8, H))), 128))
    ], 2));
  }
});
export {
  j as _
};
//# sourceMappingURL=McTabs.vue_vue_type_script_setup_true_lang-CbqkU2TA.js.map
