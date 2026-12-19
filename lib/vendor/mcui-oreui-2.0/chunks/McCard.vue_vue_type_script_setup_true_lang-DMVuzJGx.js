import { defineComponent as b, computed as $, openBlock as i, createBlock as o, resolveDynamicComponent as k, normalizeClass as p, withCtx as a, unref as d, createSlots as y, renderSlot as s, createCommentVNode as n } from "vue";
/* empty css                        */
import { useSound as v } from "../composables/useSound.js";
import { _ as h } from "./McCardActions.vue_vue_type_script_setup_true_lang-G8jU7FZa.js";
import { _ as C } from "./McCardItem.vue_vue_type_script_setup_true_lang-D9iOUSSf.js";
import { _ as B } from "./McCardText.vue_vue_type_script_setup_true_lang-cmJ95a90.js";
const V = /* @__PURE__ */ b({
  __name: "McCard",
  props: {
    href: {},
    to: {},
    disabled: { type: Boolean, default: !1 },
    clickable: { type: Boolean, default: !1 },
    tag: {}
  },
  emits: ["click"],
  setup(t, { emit: r }) {
    const { playSound: c } = v(), l = t, m = r, f = $(() => l.href || l.to ? "a" : l.clickable ? "button" : l.tag || "article");
    function u(e) {
      if (l.disabled) {
        e.preventDefault();
        return;
      }
      (l.href || l.to || l.clickable) && c("click"), m("click", e);
    }
    return (e, S) => (i(), o(k(f.value), {
      class: p(["mc-card", { "mc-card--interactive": t.href || t.to || t.clickable, "mc-card--disabled": t.disabled }]),
      href: t.disabled ? void 0 : t.href || t.to || void 0,
      type: t.clickable ? "button" : void 0,
      disabled: t.clickable ? t.disabled : void 0,
      "aria-disabled": !t.clickable && t.disabled || void 0,
      onClick: u
    }, {
      default: a(() => [
        e.$slots.item || e.$slots.prepend || e.$slots.title || e.$slots.subtitle || e.$slots.append ? (i(), o(d(C), { key: 0 }, y({
          default: a(() => [
            s(e.$slots, "item")
          ]),
          _: 2
        }, [
          e.$slots.prepend ? {
            name: "prepend",
            fn: a(() => [
              s(e.$slots, "prepend")
            ]),
            key: "0"
          } : void 0,
          e.$slots.title ? {
            name: "title",
            fn: a(() => [
              s(e.$slots, "title")
            ]),
            key: "1"
          } : void 0,
          e.$slots.subtitle ? {
            name: "subtitle",
            fn: a(() => [
              s(e.$slots, "subtitle")
            ]),
            key: "2"
          } : void 0,
          e.$slots.append ? {
            name: "append",
            fn: a(() => [
              s(e.$slots, "append")
            ]),
            key: "3"
          } : void 0
        ]), 1024)) : n("", !0),
        e.$slots.text ? (i(), o(d(B), { key: 1 }, {
          default: a(() => [
            s(e.$slots, "text")
          ]),
          _: 3
        })) : n("", !0),
        s(e.$slots, "default"),
        e.$slots.actions ? (i(), o(d(h), { key: 2 }, {
          default: a(() => [
            s(e.$slots, "actions")
          ]),
          _: 3
        })) : n("", !0)
      ]),
      _: 3
    }, 8, ["class", "href", "type", "disabled", "aria-disabled"]));
  }
});
export {
  V as _
};
//# sourceMappingURL=McCard.vue_vue_type_script_setup_true_lang-DMVuzJGx.js.map
