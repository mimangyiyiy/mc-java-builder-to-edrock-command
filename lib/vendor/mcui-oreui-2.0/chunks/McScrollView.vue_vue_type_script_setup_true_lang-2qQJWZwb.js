import { defineComponent as k, ref as s, onMounted as y, onBeforeUnmount as M, openBlock as S, createElementBlock as T, createElementVNode as v, renderSlot as E, withDirectives as z, normalizeStyle as L, vShow as P } from "vue";
/* empty css                        */
const D = { class: "mc-scroll-view" }, O = {
  class: "mc-scroll-view__scrollbar",
  "aria-hidden": "true"
}, R = /* @__PURE__ */ k({
  __name: "McScrollView",
  setup(Y) {
    const n = s(null), a = s(null), f = s(null), g = s(null), c = s(0), h = s(0);
    let d = !1, _ = 0, p = 0;
    function o() {
      const e = n.value, t = f.value;
      if (!e || !t) return;
      const l = e.clientHeight / e.scrollHeight;
      if (l >= 1) {
        c.value = 0, h.value = 0;
        return;
      }
      c.value = Math.min(Math.max(l * t.clientHeight, 24), t.clientHeight);
      const r = e.scrollHeight - e.clientHeight, m = Math.max(t.clientHeight - c.value, 0);
      h.value = r > 0 ? e.scrollTop / r * m : 0;
    }
    function w(e) {
      var l, r;
      const t = n.value;
      t && (d = !0, _ = e.clientY, p = t.scrollTop, (r = (l = e.target).setPointerCapture) == null || r.call(l, e.pointerId), e.preventDefault());
    }
    function H(e) {
      const t = n.value, l = f.value;
      if (!d || !t || !l) return;
      const r = Math.max(l.clientHeight - c.value, 0), m = t.scrollHeight - t.clientHeight;
      if (r <= 0 || m <= 0) return;
      const x = e.clientY - _;
      t.scrollTop = p + x / r * m;
    }
    function b() {
      d = !1;
    }
    let i = null, u = null;
    return y(() => {
      var e;
      o(), (e = n.value) == null || e.addEventListener("scroll", o, { passive: !0 }), typeof ResizeObserver == "function" ? (i = new ResizeObserver(o), n.value && i.observe(n.value), a.value && i.observe(a.value)) : typeof MutationObserver == "function" && a.value && (u = new MutationObserver(o), u.observe(a.value, { attributes: !0, characterData: !0, childList: !0, subtree: !0 })), window.addEventListener("resize", o);
    }), M(() => {
      var e;
      (e = n.value) == null || e.removeEventListener("scroll", o), i == null || i.disconnect(), u == null || u.disconnect(), window.removeEventListener("resize", o);
    }), (e, t) => (S(), T("div", D, [
      v("div", {
        ref_key: "container",
        ref: n,
        class: "mc-scroll-view__container"
      }, [
        v("div", {
          ref_key: "content",
          ref: a,
          class: "mc-scroll-view__content"
        }, [
          E(e.$slots, "default")
        ], 512)
      ], 512),
      v("div", O, [
        v("div", {
          ref_key: "track",
          ref: f,
          class: "mc-scroll-view__track"
        }, [
          z(v("div", {
            ref_key: "thumb",
            ref: g,
            class: "mc-scroll-view__thumb",
            style: L({ height: c.value + "px", transform: `translateY(${h.value}px)` }),
            onPointerdown: w,
            onPointermove: H,
            onPointerup: b,
            onPointercancel: b
          }, null, 36), [
            [P, c.value > 0]
          ])
        ], 512)
      ])
    ]));
  }
});
export {
  R as _
};
//# sourceMappingURL=McScrollView.vue_vue_type_script_setup_true_lang-2qQJWZwb.js.map
