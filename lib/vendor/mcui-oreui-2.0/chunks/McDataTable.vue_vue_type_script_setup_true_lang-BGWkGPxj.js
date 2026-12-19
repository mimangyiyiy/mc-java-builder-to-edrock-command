import { defineComponent as re, useSlots as ce, ref as x, watch as U, computed as u, onMounted as de, onUpdated as ue, openBlock as i, createElementBlock as r, normalizeStyle as A, createVNode as _, unref as d, withCtx as F, createElementVNode as m, renderSlot as T, createTextVNode as V, toDisplayString as h, Fragment as v, renderList as w, createCommentVNode as R, normalizeClass as E, createBlock as me, resolveDynamicComponent as ge } from "vue";
/* empty css                        */
import { u as ye } from "./locale-Bp1LRC-T.js";
import { _ as I } from "./McCheckbox.vue_vue_type_script_setup_true_lang-DtOCuA7E.js";
import { _ as fe } from "./McPagination.vue_vue_type_script_setup_true_lang-4rglkd_t.js";
import { _ as pe } from "./McSelect.vue_vue_type_script_setup_true_lang-fTiV90c4.js";
import { _ as he } from "./McSpinner.vue_vue_type_script_setup_true_lang-RNQ1xTe3.js";
import { _ as _e } from "./McTable.vue_vue_type_script_setup_true_lang-BOUboiKf.js";
const be = ["aria-busy"], ke = {
  key: 0,
  class: "mc-data-table__select"
}, ve = ["aria-sort"], Pe = ["onClick"], Se = { "aria-hidden": "true" }, Be = { key: 1 }, xe = {
  key: 0,
  class: "mc-data-table__state-row"
}, Ve = ["colspan"], we = {
  class: "mc-data-table__state-content",
  role: "status"
}, Me = {
  key: 1,
  class: "mc-data-table__state-row"
}, $e = ["colspan"], Oe = {
  class: "mc-data-table__state-content",
  role: "status"
}, Ce = {
  key: 0,
  class: "mc-data-table__select"
}, Le = { class: "mc-data-table__footer" }, He = { class: "mc-data-table__page-size" }, ze = { class: "mc-data-table__page-size-control" }, q = 46, Re = /* @__PURE__ */ re({
  __name: "McDataTable",
  props: {
    headers: {},
    items: {},
    options: { default: () => ({ page: 1, itemsPerPage: 10, sortBy: [], search: "" }) },
    itemKey: { type: [String, Function], default: "id" },
    itemsPerPageOptions: { default: () => [10, 25, 50, 100] },
    mode: { default: "client" },
    itemsLength: { default: 0 },
    loading: { type: Boolean, default: !1 },
    loadingHeight: {},
    loadingAutoHeight: { type: Boolean, default: !0 },
    noDataText: {},
    showSelect: { type: Boolean, default: !1 },
    modelValue: { default: () => [] },
    multiSort: { type: Boolean, default: !1 }
  },
  emits: ["update:options", "update:modelValue", "change"],
  setup(c, { emit: G }) {
    const J = () => ({ page: 1, itemsPerPage: 10, sortBy: [], search: "" }), o = c, P = G, b = ye(), M = ce(), $ = x(null), S = (e) => ({
      ...J(),
      ...e,
      page: Math.max(1, Math.trunc((e == null ? void 0 : e.page) ?? 1)),
      itemsPerPage: Math.max(1, Math.trunc((e == null ? void 0 : e.itemsPerPage) ?? 10)),
      sortBy: [...(e == null ? void 0 : e.sortBy) ?? []],
      search: (e == null ? void 0 : e.search) ?? ""
    }), l = x(S(o.options));
    U(
      () => o.options,
      (e) => {
        l.value = S(e);
      },
      { deep: !0 }
    );
    const f = (e) => typeof o.itemKey == "function" ? o.itemKey(e) : e[o.itemKey], O = u(() => l.value.search.trim().toLocaleLowerCase()), C = u(
      () => o.mode === "server" || !O.value ? o.items : o.items.filter(
        (e) => o.headers.some(
          (a) => String(e[a.key] ?? "").toLocaleLowerCase().includes(O.value)
        )
      )
    ), L = u(() => o.mode === "server" || !l.value.sortBy.length ? C.value : C.value.map((e, a) => ({ item: e, index: a })).sort((e, a) => {
      for (const t of l.value.sortBy) {
        const s = e.item[t.key], n = a.item[t.key], g = typeof s == "number" && typeof n == "number" ? s - n : String(s ?? "").localeCompare(String(n ?? ""));
        if (g) return t.order === "asc" ? g : -g;
      }
      return e.index - a.index;
    }).map((e) => e.item)), Q = u(() => o.mode === "server" ? o.itemsLength : L.value.length), H = u(() => Math.max(1, Math.ceil(Q.value / l.value.itemsPerPage))), p = u(
      () => o.mode === "server" ? o.items : L.value.slice(
        (l.value.page - 1) * l.value.itemsPerPage,
        l.value.page * l.value.itemsPerPage
      )
    ), B = x(null);
    function z() {
      var a, t;
      if (o.loading) return;
      const e = (t = (a = $.value) == null ? void 0 : a.querySelector("tbody")) == null ? void 0 : t.getBoundingClientRect().height;
      e && Math.abs(e - (B.value ?? 0)) > 0.5 && (B.value = e);
    }
    de(z), ue(z);
    function W(e) {
      if (typeof e == "number") return Number.isFinite(e) ? Math.max(1, e) : null;
      if (!e) return null;
      const a = e.trim().match(/^(\d+(?:\.\d+)?)\s*(px|l)$/i);
      if (!a) return null;
      const t = Number(a[1]);
      return a[2].toLowerCase() === "l" ? Math.max(1, Math.trunc(t)) * q : Math.max(1, t);
    }
    const X = u(() => W(o.loadingHeight)), Y = u(
      () => X.value ?? (o.loadingAutoHeight ? B.value : null) ?? l.value.itemsPerPage * q
    ), Z = u(() => ({
      "--mc-data-table-loading-height": `${Y.value}px`
    })), ee = u(
      () => [
        ...new Set(
          [l.value.itemsPerPage, ...o.itemsPerPageOptions].filter((e) => Number.isFinite(e)).map((e) => Math.max(1, Math.trunc(e)))
        )
      ].sort((e, a) => e - a)
    ), D = u(
      () => p.value.length > 0 && p.value.every((e) => o.modelValue.some((a) => Object.is(a, f(e))))
    ), te = u(
      () => p.value.length > 0 && p.value.some((e) => o.modelValue.some((a) => Object.is(a, f(e))))
    );
    function k(e) {
      const a = S({ ...l.value, ...e });
      l.value = a, P("update:options", a);
    }
    function ae(e) {
      k({ page: e });
    }
    function oe(e) {
      k({ itemsPerPage: e, page: 1 });
    }
    function le(e) {
      if (e.sortable === !1) return;
      const a = l.value.sortBy.find((s) => s.key === e.key), t = o.multiSort ? l.value.sortBy.filter((s) => s.key !== e.key) : [];
      a ? a.order === "asc" && t.push({ key: e.key, order: "desc" }) : t.push({ key: e.key, order: "asc" }), k({ sortBy: t });
    }
    function N(e) {
      P("update:modelValue", e), P("change", e);
    }
    function se(e, a) {
      const t = f(e), s = o.modelValue.some((g) => Object.is(g, t));
      N(
        (typeof a == "boolean" ? a : !s) ? s ? o.modelValue : [...o.modelValue, t] : o.modelValue.filter((g) => !Object.is(g, t))
      );
    }
    function j(e, a) {
      return Object.is(e, a);
    }
    function ne(e, a) {
      const t = [...e];
      for (const s of a)
        t.some((n) => j(n, s)) || t.push(s);
      return t;
    }
    function ie(e) {
      const a = p.value.map(f);
      N(
        e ? ne(o.modelValue, a) : o.modelValue.filter((t) => !a.some((s) => j(s, t)))
      );
    }
    return U(H, (e) => {
      l.value.page > e && k({ page: e });
    }), (e, a) => (i(), r("div", {
      ref_key: "root",
      ref: $,
      class: "mc-data-table",
      "aria-busy": c.loading || void 0,
      style: A(Z.value)
    }, [
      _(d(_e), { hover: "" }, {
        header: F(() => [
          m("tr", null, [
            c.showSelect ? (i(), r("th", ke, [
              _(d(I), {
                "model-value": D.value,
                indeterminate: te.value && !D.value,
                "aria-label": d(b).t("selectAll"),
                "onUpdate:modelValue": ie
              }, null, 8, ["model-value", "indeterminate", "aria-label"])
            ])) : R("", !0),
            (i(!0), r(v, null, w(c.headers, (t) => {
              var s, n, g, K;
              return i(), r("th", {
                key: t.key,
                class: E(`mc-data-table__cell--${t.align || "start"}`),
                style: A({ width: typeof t.width == "number" ? `${t.width}px` : t.width }),
                "aria-sort": ((s = l.value.sortBy.find((y) => y.key === t.key)) == null ? void 0 : s.order) === "asc" ? "ascending" : ((n = l.value.sortBy.find((y) => y.key === t.key)) == null ? void 0 : n.order) === "desc" ? "descending" : void 0
              }, [
                t.sortable !== !1 ? (i(), r("button", {
                  key: 0,
                  type: "button",
                  class: "mc-data-table__sort",
                  onClick: (y) => le(t)
                }, [
                  V(h(t.title), 1),
                  m("span", Se, h(((g = l.value.sortBy.find((y) => y.key === t.key)) == null ? void 0 : g.order) === "asc" ? "▲" : ((K = l.value.sortBy.find((y) => y.key === t.key)) == null ? void 0 : K.order) === "desc" ? "▼" : "◆"), 1)
                ], 8, Pe)) : (i(), r("span", Be, h(t.title), 1))
              ], 14, ve);
            }), 128))
          ])
        ]),
        body: F(() => [
          c.loading ? (i(), r("tr", xe, [
            m("td", {
              colspan: c.headers.length + (c.showSelect ? 1 : 0),
              class: "mc-data-table__state mc-data-table__state--loading"
            }, [
              m("div", we, [
                T(e.$slots, "loading", {}, () => [
                  _(d(he), { size: 28 }),
                  V(h(d(b).t("loading")), 1)
                ])
              ])
            ], 8, Ve)
          ])) : p.value.length ? (i(!0), r(v, { key: 2 }, w(p.value, (t, s) => (i(), r("tr", {
            key: String(f(t)),
            class: "mc-data-table__row"
          }, [
            c.showSelect ? (i(), r("td", Ce, [
              _(d(I), {
                "model-value": c.modelValue.some((n) => Object.is(n, f(t))),
                "aria-label": String(f(t)),
                "onUpdate:modelValue": (n) => se(t, n)
              }, null, 8, ["model-value", "aria-label", "onUpdate:modelValue"])
            ])) : R("", !0),
            (i(!0), r(v, null, w(c.headers, (n) => (i(), r("td", {
              key: n.key,
              class: E(`mc-data-table__cell--${n.align || "start"}`)
            }, [
              d(M)[`item.${n.key}`] ? (i(), me(ge(d(M)[`item.${n.key}`]), {
                key: 0,
                item: t,
                value: t[n.key],
                index: s
              }, null, 8, ["item", "value", "index"])) : (i(), r(v, { key: 1 }, [
                V(h(t[n.key]), 1)
              ], 64))
            ], 2))), 128))
          ]))), 128)) : (i(), r("tr", Me, [
            m("td", {
              colspan: c.headers.length + (c.showSelect ? 1 : 0),
              class: "mc-data-table__state mc-data-table__state--empty"
            }, [
              m("div", Oe, [
                T(e.$slots, "no-data", {}, () => [
                  a[1] || (a[1] = m("span", {
                    class: "mc-data-table__empty-icon",
                    "aria-hidden": "true"
                  }, null, -1)),
                  m("strong", null, h(c.noDataText || d(b).t("noData")), 1)
                ])
              ])
            ], 8, $e)
          ]))
        ]),
        _: 3
      }),
      m("div", Le, [
        m("label", He, [
          m("span", null, h(d(b).t("itemsPerPage")), 1),
          m("span", ze, [
            _(d(pe), {
              "model-value": l.value.itemsPerPage,
              options: ee.value.map((t) => ({ title: String(t), value: t })),
              "aria-label": d(b).t("itemsPerPage"),
              "onUpdate:modelValue": a[0] || (a[0] = (t) => oe(Number(t)))
            }, null, 8, ["model-value", "options", "aria-label"])
          ])
        ]),
        _(d(fe), {
          "model-value": l.value.page,
          length: H.value,
          "onUpdate:modelValue": ae
        }, null, 8, ["model-value", "length"])
      ])
    ], 12, be));
  }
});
export {
  Re as _
};
//# sourceMappingURL=McDataTable.vue_vue_type_script_setup_true_lang-BGWkGPxj.js.map
