import { defineComponent as m, openBlock as t, createBlock as r, resolveDynamicComponent as i, withCtx as a, createElementBlock as n, renderSlot as s, createCommentVNode as o, createElementVNode as c, unref as l } from "vue";
/* empty css                        */
import { _ as p } from "./McCardSubtitle.vue_vue_type_script_setup_true_lang-Det2t21T.js";
import { _ } from "./McCardTitle.vue_vue_type_script_setup_true_lang-Da0dWeup.js";
const u = {
  key: 0,
  class: "mc-card-item__prepend"
}, f = { class: "mc-card-item__content" }, $ = {
  key: 1,
  class: "mc-card-item__append"
}, B = /* @__PURE__ */ m({
  __name: "McCardItem",
  props: {
    tag: { default: "div" }
  },
  setup(d) {
    return (e, k) => (t(), r(i(d.tag), { class: "mc-card-item" }, {
      default: a(() => [
        e.$slots.prepend ? (t(), n("div", u, [
          s(e.$slots, "prepend")
        ])) : o("", !0),
        c("div", f, [
          e.$slots.title ? (t(), r(l(_), { key: 0 }, {
            default: a(() => [
              s(e.$slots, "title")
            ]),
            _: 3
          })) : o("", !0),
          e.$slots.subtitle ? (t(), r(l(p), { key: 1 }, {
            default: a(() => [
              s(e.$slots, "subtitle")
            ]),
            _: 3
          })) : o("", !0),
          s(e.$slots, "default")
        ]),
        e.$slots.append ? (t(), n("div", $, [
          s(e.$slots, "append")
        ])) : o("", !0)
      ]),
      _: 3
    }));
  }
});
export {
  B as _
};
//# sourceMappingURL=McCardItem.vue_vue_type_script_setup_true_lang-D9iOUSSf.js.map
