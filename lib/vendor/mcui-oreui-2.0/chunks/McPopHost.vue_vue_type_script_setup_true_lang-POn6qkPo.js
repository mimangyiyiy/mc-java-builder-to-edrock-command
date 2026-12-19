import { defineComponent as p, useAttrs as i, ref as m, onMounted as u, openBlock as t, createBlock as d, Teleport as _, createElementVNode as f, mergeProps as h, unref as s, createElementBlock as a, Fragment as v, renderList as y, normalizeStyle as M, normalizeClass as g, toDisplayString as k } from "vue";
/* empty css                        */
import { u as C } from "./pop-Bob_g5aB.js";
import { u as b } from "./locale-Bp1LRC-T.js";
import { u as B } from "./theme-DtHmUaZF.js";
const P = ["dir"], D = /* @__PURE__ */ p({
  inheritAttrs: !1,
  __name: "McPopHost",
  setup(w) {
    const o = B(), l = b(), c = C(), n = i(), r = m(!1);
    return u(() => {
      r.value = !0;
    }), (x, z) => (t(), d(_, {
      to: "body",
      disabled: !r.value
    }, [
      f("div", h(s(n), {
        class: "mc-pop-host",
        dir: s(l).dir.value,
        "aria-live": "polite",
        "aria-atomic": "false"
      }), [
        (t(!0), a(v, null, y(s(c).state.value, (e) => (t(), a("div", {
          key: e.id,
          class: g(["mc-pop-host__item", [
            s(o).classes.value,
            e.styleClass ? `mc-pop-host__item--${e.styleClass}` : "",
            { "mc-pop-host__item--show": e.show }
          ]]),
          style: M(s(o).styles.value)
        }, k(e.message), 7))), 128))
      ], 16, P)
    ], 8, ["disabled"]));
  }
});
export {
  D as _
};
//# sourceMappingURL=McPopHost.vue_vue_type_script_setup_true_lang-POn6qkPo.js.map
