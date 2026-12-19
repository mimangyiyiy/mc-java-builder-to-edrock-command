import { defineComponent as P, useSlots as G, computed as g, ref as R, openBlock as o, createElementBlock as r, Fragment as L, renderList as J, normalizeClass as k, unref as f, createCommentVNode as m, withModifiers as c, createVNode as C, createBlock as B, createElementVNode as O, toDisplayString as E } from "vue";
/* empty css                        */
import { c as Q } from "./check-white-7cd2f4hh.js";
import { useSound as T } from "../composables/useSound.js";
import { _ as K } from "./McIcon.vue_vue_type_script_setup_true_lang-uSKsHcM_.js";
import { _ as X } from "./McListItem.vue_vue_type_script_setup_true_lang-XFf1W3xW.js";
const Y = ["role", "aria-multiselectable"], Z = ["role", "aria-selected", "aria-disabled", "tabindex", "onClick", "onKeydown"], I = {
  key: 0,
  class: "mc-list__item-indicator",
  "aria-hidden": "true"
}, ee = ["src"], te = { class: "mc-list__item-content" }, ie = { class: "mc-list__item-label" }, ne = {
  key: 0,
  class: "mc-list__item-subtitle"
}, ce = /* @__PURE__ */ P({
  __name: "McList",
  props: {
    modelValue: { default: "" },
    mode: { default: "" },
    showRadio: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "change"],
  setup(s, { emit: D }) {
    const { playSound: M } = T(), u = s, p = D, h = G(), x = P({
      name: "McListSlotOutlet",
      props: {
        content: { type: Function, required: !0 },
        item: { type: Object, required: !0 }
      },
      setup(t) {
        return () => t.content({ item: t.item });
      }
    });
    function F(t) {
      return t.props || {};
    }
    function b(t, e, i = e) {
      return t[e] ?? t[i];
    }
    function y(t, e, i = e) {
      const n = b(t, e, i);
      if (!(n == null || n === ""))
        return String(n);
    }
    function V(t, e, i) {
      const n = b(t, e);
      return n == null ? i : n === "" || n === e ? !0 : n === "false" ? !1 : !!n;
    }
    function N(t) {
      const e = b(t, "value");
      return typeof e == "number" || typeof e == "string" ? e : "";
    }
    function $(t) {
      return t.type === X || t.type === "mc-list-item";
    }
    function j(t) {
      if (!t.children || typeof t.children != "object" || Array.isArray(t.children)) return {};
      const e = t.children;
      return {
        itemLeft: e.left,
        itemRight: e.right
      };
    }
    function q(t) {
      const e = F(t);
      return {
        label: y(e, "label") || "",
        value: N(e),
        disabled: V(e, "disabled", !1),
        interactive: V(e, "interactive", !0),
        icon: y(e, "icon"),
        iconRight: y(e, "iconRight", "icon-right"),
        subtitle: y(e, "subtitle"),
        ...j(t)
      };
    }
    function S(t, e = []) {
      if (!t) return e;
      for (const i of t)
        i.type === L && Array.isArray(i.children) ? S(i.children, e) : $(i) && e.push(q(i));
      return e;
    }
    const z = g(() => {
      var t;
      return S((t = h.default) == null ? void 0 : t.call(h));
    }), l = g(() => z.value), w = R([]), v = R(0), H = g(() => {
      const t = l.value;
      if (!t.length) return -1;
      const e = t[v.value];
      return e && !e.disabled ? v.value : t.findIndex((i) => !i.disabled);
    });
    function d(t) {
      return u.mode ? u.mode === "multiple" ? Array.isArray(u.modelValue) && u.modelValue.includes(t.value) : t.value === u.modelValue : !1;
    }
    function U(t) {
      return t.interactive !== !1;
    }
    function _(t, e) {
      if (!l.value.length) return -1;
      let i = t;
      for (let n = 0; n < l.value.length; n += 1)
        if (i = (i + e + l.value.length) % l.value.length, !l.value[i].disabled) return i;
      return -1;
    }
    function A(t) {
      if (!t.disabled)
        if (M("click"), v.value = l.value.indexOf(t), u.mode === "multiple") {
          const e = Array.isArray(u.modelValue) ? [...u.modelValue] : [], i = e.indexOf(t.value);
          i >= 0 ? e.splice(i, 1) : e.push(t.value), p("update:modelValue", e), p("change", e);
        } else {
          const e = t.value;
          p("update:modelValue", e), p("change", e);
        }
    }
    function W(t, e) {
      var a;
      const i = l.value.indexOf(e);
      if (t.key === "Enter" || t.key === " ") {
        t.preventDefault(), t.repeat || A(e);
        return;
      }
      let n = i;
      if (t.key === "ArrowDown") n = _(i, 1);
      else if (t.key === "ArrowUp") n = _(i, -1);
      else if (t.key === "Home") n = _(-1, 1);
      else if (t.key === "End") n = _(l.value.length, -1);
      else return;
      n < 0 || (t.preventDefault(), v.value = n, (a = w.value[n]) == null || a.focus());
    }
    return (t, e) => (o(), r("ul", {
      class: "mc-list pa-1",
      role: s.mode ? "listbox" : "list",
      "aria-multiselectable": s.mode === "multiple" || void 0
    }, [
      (o(!0), r(L, null, J(l.value, (i, n) => (o(), r("li", {
        key: String(i.value),
        ref_for: !0,
        ref: (a) => {
          a && (w.value[n] = a);
        },
        class: k(["mc-list__item", {
          "mc-list__item--active": d(i),
          "mc-list__item--disabled": i.disabled,
          "mc-list__item--interactive": U(i)
        }]),
        role: s.mode ? "option" : "listitem",
        "aria-selected": s.mode ? d(i) : void 0,
        "aria-disabled": i.disabled ? "true" : "false",
        tabindex: i.disabled ? void 0 : n === H.value ? 0 : -1,
        onClick: (a) => A(i),
        onKeydown: (a) => W(a, i)
      }, [
        s.mode && (s.mode !== "single" || s.showRadio) ? (o(), r("span", I, [
          s.mode === "single" ? (o(), r("span", {
            key: 0,
            class: k(["mc-list__radio", { "mc-list__radio--checked": d(i) }])
          }, null, 2)) : (o(), r("span", {
            key: 1,
            class: k(["mc-list__checkbox", { "mc-list__checkbox--checked": d(i) }])
          }, [
            d(i) ? (o(), r("img", {
              key: 0,
              src: f(Q),
              alt: ""
            }, null, 8, ee)) : m("", !0)
          ], 2))
        ])) : m("", !0),
        i.itemLeft ? (o(), r("div", {
          key: 1,
          class: "mc-list__item-slot mc-list__item-slot--left",
          onClick: e[0] || (e[0] = c(() => {
          }, ["stop"])),
          onPointerdown: e[1] || (e[1] = c(() => {
          }, ["stop"])),
          onPointerup: e[2] || (e[2] = c(() => {
          }, ["stop"])),
          onKeydown: e[3] || (e[3] = c(() => {
          }, ["stop"]))
        }, [
          C(f(x), {
            content: i.itemLeft,
            item: i
          }, null, 8, ["content", "item"])
        ], 32)) : i.icon ? (o(), B(f(K), {
          key: 2,
          name: i.icon,
          class: "mc-list__item-icon mc-list__item-icon--left"
        }, null, 8, ["name"])) : m("", !0),
        O("div", te, [
          O("span", ie, E(i.label), 1),
          i.subtitle ? (o(), r("span", ne, E(i.subtitle), 1)) : m("", !0)
        ]),
        i.itemRight ? (o(), r("div", {
          key: 3,
          class: "mc-list__item-slot mc-list__item-slot--right",
          onClick: e[4] || (e[4] = c(() => {
          }, ["stop"])),
          onPointerdown: e[5] || (e[5] = c(() => {
          }, ["stop"])),
          onPointerup: e[6] || (e[6] = c(() => {
          }, ["stop"])),
          onKeydown: e[7] || (e[7] = c(() => {
          }, ["stop"]))
        }, [
          C(f(x), {
            content: i.itemRight,
            item: i
          }, null, 8, ["content", "item"])
        ], 32)) : i.iconRight ? (o(), B(f(K), {
          key: 4,
          name: i.iconRight,
          class: "mc-list__item-icon mc-list__item-icon--right"
        }, null, 8, ["name"])) : m("", !0)
      ], 42, Z))), 128))
    ], 8, Y));
  }
});
export {
  ce as _
};
//# sourceMappingURL=McList.vue_vue_type_script_setup_true_lang-BjvMMFX3.js.map
