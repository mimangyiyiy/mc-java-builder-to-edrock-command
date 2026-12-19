import { defineComponent as h, useAttrs as V, ref as T, computed as u, watch as _, onMounted as B, onBeforeUnmount as $, openBlock as s, createBlock as g, Teleport as C, createVNode as M, Transition as N, withCtx as S, createElementBlock as m, mergeProps as w, unref as l, createElementVNode as A, renderSlot as d, createCommentVNode as f } from "vue";
/* empty css                        */
import { u as E } from "./locale-Bp1LRC-T.js";
import { u as D } from "./theme-DtHmUaZF.js";
const L = ["dir"], P = { class: "mc-snackbar__message" }, z = /* @__PURE__ */ h({
  inheritAttrs: !1,
  __name: "McSnackbar",
  props: {
    modelValue: { type: Boolean, default: !1 },
    timeout: { default: 4e3 },
    location: { default: "bottom" },
    variant: { default: "default" },
    teleport: { type: [String, Boolean], default: "body" }
  },
  emits: ["update:modelValue", "close"],
  setup(a, { emit: p }) {
    const e = a, r = p, b = V(), n = D(), k = E(), c = T(!1), v = u(() => e.teleport === !1 || !c.value), y = u(() => e.teleport || "body");
    let t;
    function i() {
      r("update:modelValue", !1), r("close");
    }
    return _(
      () => e.modelValue,
      (o) => {
        t && clearTimeout(t), o && e.timeout > 0 && (t = setTimeout(i, e.timeout));
      },
      { immediate: !0 }
    ), B(() => {
      c.value = !0;
    }), $(() => {
      t && clearTimeout(t);
    }), (o, R) => (s(), g(C, {
      to: y.value,
      disabled: v.value
    }, [
      M(N, { name: "mc-snackbar-transition" }, {
        default: S(() => [
          a.modelValue ? (s(), m("div", w({ key: 0 }, l(b), {
            class: ["mc-snackbar", [l(n).classes.value, `mc-snackbar--${a.location}`, `mc-snackbar--${a.variant}`]],
            style: l(n).styles.value,
            dir: l(k).dir.value,
            role: "status",
            "aria-live": "polite"
          }), [
            A("div", P, [
              d(o.$slots, "default")
            ]),
            o.$slots.action ? (s(), m("button", {
              key: 0,
              type: "button",
              class: "mc-snackbar__action",
              onClick: i
            }, [
              d(o.$slots, "action")
            ])) : f("", !0)
          ], 16, L)) : f("", !0)
        ]),
        _: 3
      })
    ], 8, ["to", "disabled"]));
  }
});
export {
  z as _
};
//# sourceMappingURL=McSnackbar.vue_vue_type_script_setup_true_lang-BADXXBe1.js.map
