import { defineComponent as H, ref as S, computed as i, openBlock as c, createElementBlock as u, normalizeStyle as a, createElementVNode as g, Fragment as K, renderList as M, renderSlot as $ } from "vue";
/* empty css                        */
const _ = /* @__PURE__ */ H({
  __name: "McVirtualScroll",
  props: {
    items: {},
    itemHeight: {},
    height: {},
    overscan: { default: 4 },
    itemKey: { type: [String, Function], default: "" }
  },
  setup(r, { expose: p }) {
    const e = r, n = S(0), y = i(
      () => typeof e.height == "number" ? e.height : Number.parseFloat(e.height) || 0
    ), o = i(
      () => Number.isFinite(e.itemHeight) && e.itemHeight > 0 ? e.itemHeight : 1
    ), l = i(() => Math.max(0, Math.floor(n.value / o.value) - e.overscan)), f = i(() => Math.ceil(y.value / o.value) + e.overscan * 2), m = i(() => Math.min(e.items.length, l.value + f.value)), d = i(() => e.items.slice(l.value, m.value)), b = (t, s) => typeof e.itemKey == "function" ? e.itemKey(t, s) : e.itemKey && typeof t == "object" && t !== null ? t[e.itemKey] : s;
    function x(t) {
      n.value = t.currentTarget.scrollTop;
    }
    return p({ start: l, end: m, scrollTop: n }), (t, s) => (c(), u("div", {
      class: "mc-virtual-scroll",
      role: "list",
      style: a({ height: typeof r.height == "number" ? `${r.height}px` : r.height }),
      onScroll: x
    }, [
      g("div", {
        class: "mc-virtual-scroll__spacer",
        style: a({ height: `${r.items.length * o.value}px` })
      }, [
        g("div", {
          class: "mc-virtual-scroll__window",
          style: a({ transform: `translateY(${l.value * o.value}px)` })
        }, [
          (c(!0), u(K, null, M(d.value, (h, v) => (c(), u("div", {
            key: String(b(h, l.value + v)),
            class: "mc-virtual-scroll__item",
            role: "listitem",
            style: a({ height: `${o.value}px` })
          }, [
            $(t.$slots, "default", {
              item: h,
              index: l.value + v
            })
          ], 4))), 128))
        ], 4)
      ], 4)
    ], 36));
  }
});
export {
  _
};
//# sourceMappingURL=McVirtualScroll.vue_vue_type_script_setup_true_lang-CQT3Mjk8.js.map
