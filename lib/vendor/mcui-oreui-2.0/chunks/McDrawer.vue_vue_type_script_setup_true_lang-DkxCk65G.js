import { defineComponent as M, useAttrs as E, useId as S, computed as y, onBeforeUnmount as D, openBlock as s, createBlock as N, unref as a, createSlots as P, withCtx as k, createElementVNode as d, mergeProps as V, createElementBlock as i, renderSlot as r, createTextVNode as _, toDisplayString as g, createCommentVNode as n, normalizeProps as A, guardReactiveProps as I } from "vue";
/* empty css                        */
import { u as L } from "./display-8JaRl3uD.js";
import { u as U } from "./locale-Bp1LRC-T.js";
import { u as R } from "./layout-tkPD3FTo.js";
import { _ as T } from "./McOverlay.vue_vue_type_script_setup_true_lang-S8s1NGKl.js";
const j = ["aria-labelledby"], q = {
  key: 0,
  class: "mc-drawer__header"
}, F = ["id"], G = ["aria-label"], H = { class: "mc-drawer__body" }, J = {
  key: 1,
  class: "mc-drawer__footer"
}, K = ["aria-labelledby"], Q = {
  key: 0,
  class: "mc-drawer__header"
}, W = ["id"], X = ["aria-label"], Y = { class: "mc-drawer__body" }, Z = {
  key: 1,
  class: "mc-drawer__footer"
}, re = /* @__PURE__ */ M({
  inheritAttrs: !1,
  __name: "McDrawer",
  props: {
    modelValue: { type: Boolean, default: !1 },
    title: {},
    position: { default: "start" },
    mode: { default: "temporary" },
    size: { default: 320 },
    order: { default: 0 },
    closeOnOverlay: { type: Boolean, default: !0 },
    closeOnEscape: { type: Boolean, default: !0 },
    teleport: { type: [String, Boolean], default: "body" }
  },
  emits: ["update:modelValue", "close"],
  setup(e, { emit: z }) {
    const o = e, m = z, p = E(), B = L(), v = U(), u = R(), c = S(), h = y(() => o.mode === "persistent" && B.mobile.value ? "temporary" : o.mode), C = y(() => o.mode === "permanent" || h.value === "persistent" && o.modelValue), b = y(() => o.mode === "permanent" || o.modelValue), f = u == null ? void 0 : u.register({
      position: () => o.position,
      size: () => o.size,
      order: () => o.order,
      active: C
    });
    D(() => f == null ? void 0 : f());
    function O(t) {
      o.mode !== "permanent" && m("update:modelValue", t);
    }
    function l() {
      o.mode !== "permanent" && m("update:modelValue", !1);
    }
    return (t, w) => h.value === "temporary" ? (s(), N(a(T), {
      key: 0,
      "model-value": b.value,
      teleport: e.teleport,
      "location-strategy": "static",
      "close-on-overlay": e.closeOnOverlay,
      "close-on-escape": e.closeOnEscape,
      "scroll-strategy": "block",
      "focus-strategy": "trap",
      transition: "mc-drawer-transition",
      "onUpdate:modelValue": O,
      onClose: w[0] || (w[0] = ($) => m("close"))
    }, P({
      default: k(() => [
        d("aside", V(a(p), {
          class: ["mc-drawer mc-drawer--temporary", `mc-drawer--${e.position}`],
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": e.title || t.$slots.header ? a(c) : void 0,
          style: { "--mc-drawer-size": `${e.size}px` }
        }), [
          e.title || t.$slots.header ? (s(), i("header", q, [
            d("div", {
              id: a(c),
              class: "mc-drawer__title"
            }, [
              r(t.$slots, "header", {}, () => [
                _(g(e.title), 1)
              ])
            ], 8, F),
            d("button", {
              class: "mc-drawer__close",
              type: "button",
              "aria-label": a(v).t("close"),
              onClick: l
            }, "×", 8, G)
          ])) : n("", !0),
          d("div", H, [
            r(t.$slots, "default", { close: l })
          ]),
          t.$slots.footer ? (s(), i("footer", J, [
            r(t.$slots, "footer", { close: l })
          ])) : n("", !0)
        ], 16, j)
      ]),
      _: 2
    }, [
      t.$slots.activator ? {
        name: "activator",
        fn: k(($) => [
          r(t.$slots, "activator", A(I($)))
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["model-value", "teleport", "close-on-overlay", "close-on-escape"])) : b.value ? (s(), i("aside", V({ key: 1 }, a(p), {
      class: ["mc-drawer mc-drawer--layout", `mc-drawer--${e.position}`],
      "aria-labelledby": e.title || t.$slots.header ? a(c) : void 0,
      style: { "--mc-drawer-size": `${e.size}px`, order: e.order }
    }), [
      e.title || t.$slots.header ? (s(), i("header", Q, [
        d("div", {
          id: a(c),
          class: "mc-drawer__title"
        }, [
          r(t.$slots, "header", {}, () => [
            _(g(e.title), 1)
          ])
        ], 8, W),
        e.mode !== "permanent" ? (s(), i("button", {
          key: 0,
          class: "mc-drawer__close",
          type: "button",
          "aria-label": a(v).t("close"),
          onClick: l
        }, " × ", 8, X)) : n("", !0)
      ])) : n("", !0),
      d("div", Y, [
        r(t.$slots, "default", { close: l })
      ]),
      t.$slots.footer ? (s(), i("footer", Z, [
        r(t.$slots, "footer", { close: l })
      ])) : n("", !0)
    ], 16, K)) : n("", !0);
  }
});
export {
  re as _
};
//# sourceMappingURL=McDrawer.vue_vue_type_script_setup_true_lang-DkxCk65G.js.map
