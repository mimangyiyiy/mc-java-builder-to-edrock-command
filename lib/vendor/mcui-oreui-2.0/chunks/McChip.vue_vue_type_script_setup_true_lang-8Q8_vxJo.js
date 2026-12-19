import { defineComponent as f, getCurrentInstance as k, computed as h, openBlock as l, createElementBlock as s, mergeProps as i, unref as d, renderSlot as r, createCommentVNode as y } from "vue";
/* empty css                        */
import { u as C } from "./attrs-DQw-WCKa.js";
const B = ["disabled"], v = {
  key: 1,
  class: "mc-chip__text"
}, A = ["disabled"], R = /* @__PURE__ */ f({
  inheritAttrs: !1,
  __name: "McChip",
  props: {
    closable: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    selected: { type: Boolean, default: !1 },
    color: {}
  },
  emits: ["click", "close"],
  setup(e, { emit: m }) {
    const n = m, { rootAttrs: u, controlAttrs: b } = C(), c = k(), p = h(() => {
      var t;
      return !!((t = c == null ? void 0 : c.vnode.props) != null && t.onClick);
    });
    return (t, o) => (l(), s("span", i(d(u), {
      class: ["mc-chip", { "mc-chip--selected": e.selected, "mc-chip--disabled": e.disabled }],
      style: e.color ? { "--mc-chip-color": e.color } : void 0
    }), [
      p.value ? (l(), s("button", i({ key: 0 }, d(b), {
        type: "button",
        class: "mc-chip__button",
        disabled: e.disabled,
        onClick: o[0] || (o[0] = (a) => n("click", a))
      }), [
        r(t.$slots, "default")
      ], 16, B)) : (l(), s("span", v, [
        r(t.$slots, "default")
      ])),
      e.closable ? (l(), s("button", {
        key: 2,
        type: "button",
        class: "mc-chip__close",
        disabled: e.disabled,
        "aria-label": "Remove",
        onClick: o[1] || (o[1] = (a) => n("close"))
      }, " × ", 8, A)) : y("", !0)
    ], 16));
  }
});
export {
  R as _
};
//# sourceMappingURL=McChip.vue_vue_type_script_setup_true_lang-8Q8_vxJo.js.map
