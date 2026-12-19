import { defineComponent as V, ref as A, useAttrs as $, computed as g, openBlock as u, createElementBlock as d, mergeProps as B, unref as b, createCommentVNode as y, createElementVNode as k, Fragment as M, renderList as F, normalizeClass as R, toDisplayString as E } from "vue";
/* empty css                        */
import { u as D } from "./locale-Bp1LRC-T.js";
const N = ["aria-label"], P = ["disabled", "aria-label"], S = ["disabled", "aria-label"], q = {
  key: 0,
  class: "mc-pagination__ellipsis",
  "aria-hidden": "true"
}, z = ["data-page", "disabled", "aria-label", "aria-current", "onClick"], H = ["disabled", "aria-label"], K = ["disabled", "aria-label"], J = /* @__PURE__ */ V({
  inheritAttrs: !1,
  __name: "McPagination",
  props: {
    modelValue: { default: 1 },
    length: {},
    totalVisible: { default: 7 },
    showFirstLast: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change"],
  setup(n, { emit: x }) {
    const i = n, p = x, o = D(), v = A(null), f = $(), w = g(
      () => typeof f["aria-label"] == "string" ? f["aria-label"] : o.t("pagination")
    ), l = g(() => Math.max(1, Math.min(Math.trunc(i.modelValue), Math.max(1, i.length)))), C = g(() => {
      const a = Math.max(0, i.length), t = Math.max(3, i.totalVisible);
      if (a <= t) return Array.from({ length: a }, (h, L) => L + 1);
      const e = t - 2;
      let r = Math.max(2, l.value - Math.floor(e / 2)), c = Math.min(a - 1, r + e - 1);
      r = Math.max(2, c - e + 1);
      const m = [1];
      r > 2 && m.push("ellipsis-start");
      for (let h = r; h <= c; h += 1) m.push(h);
      return c < a - 1 && m.push("ellipsis-end"), m.push(a), m;
    });
    function s(a) {
      if (i.disabled || i.length < 1) return;
      const t = Math.max(1, Math.min(a, i.length));
      t !== l.value && (p("update:modelValue", t), p("change", t));
    }
    function _(a) {
      var r, c;
      const t = o.isRtl.value ? "ArrowRight" : "ArrowLeft", e = o.isRtl.value ? "ArrowLeft" : "ArrowRight";
      if (a.key === t) s(l.value - 1);
      else if (a.key === e) s(l.value + 1);
      else if (a.key === "Home") s(1);
      else if (a.key === "End") s(i.length);
      else return;
      a.preventDefault(), (c = (r = v.value) == null ? void 0 : r.querySelector(`[data-page="${Math.max(1, Math.min(i.length, l.value))}"]`)) == null || c.focus();
    }
    return (a, t) => (u(), d("nav", B(b(f), {
      ref_key: "root",
      ref: v,
      class: "mc-pagination",
      "aria-label": w.value,
      onKeydown: _
    }), [
      n.showFirstLast ? (u(), d("button", {
        key: 0,
        type: "button",
        class: "mc-pagination__button",
        disabled: n.disabled || l.value <= 1,
        "aria-label": b(o).t("first"),
        onClick: t[0] || (t[0] = (e) => s(1))
      }, " « ", 8, P)) : y("", !0),
      k("button", {
        type: "button",
        class: "mc-pagination__button",
        disabled: n.disabled || l.value <= 1,
        "aria-label": b(o).t("previous"),
        onClick: t[1] || (t[1] = (e) => s(l.value - 1))
      }, " ‹ ", 8, S),
      (u(!0), d(M, null, F(C.value, (e) => (u(), d(M, { key: e }, [
        typeof e != "number" ? (u(), d("span", q, "…")) : (u(), d("button", {
          key: 1,
          type: "button",
          class: R(["mc-pagination__button", { "mc-pagination__button--active": e === l.value }]),
          "data-page": e,
          disabled: n.disabled,
          "aria-label": b(o).t("page", { page: e }),
          "aria-current": e === l.value ? "page" : void 0,
          onClick: (r) => s(e)
        }, E(e), 11, z))
      ], 64))), 128)),
      k("button", {
        type: "button",
        class: "mc-pagination__button",
        disabled: n.disabled || l.value >= n.length,
        "aria-label": b(o).t("next"),
        onClick: t[2] || (t[2] = (e) => s(l.value + 1))
      }, " › ", 8, H),
      n.showFirstLast ? (u(), d("button", {
        key: 1,
        type: "button",
        class: "mc-pagination__button",
        disabled: n.disabled || l.value >= n.length,
        "aria-label": b(o).t("last"),
        onClick: t[3] || (t[3] = (e) => s(n.length))
      }, " » ", 8, K)) : y("", !0)
    ], 16, N));
  }
});
export {
  J as _
};
//# sourceMappingURL=McPagination.vue_vue_type_script_setup_true_lang-4rglkd_t.js.map
