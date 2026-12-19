import { defineComponent as a, computed as c, openBlock as m, createBlock as r, resolveDynamicComponent as l, normalizeStyle as p, withCtx as u, createElementVNode as i, renderSlot as d } from "vue";
/* empty css                        */
import { u as f } from "./layout-tkPD3FTo.js";
const _ = { class: "mc-main__content" }, b = /* @__PURE__ */ a({
  __name: "McMain",
  props: {
    tag: { default: "main" }
  },
  setup(e) {
    const s = e, o = f(), n = c(() => {
      const t = (o == null ? void 0 : o.offsets.value) ?? { top: 0, bottom: 0, start: 0, end: 0 };
      return {
        "--mc-layout-top": `${t.top}px`,
        "--mc-layout-bottom": `${t.bottom}px`,
        "--mc-layout-start": `${t.start}px`,
        "--mc-layout-end": `${t.end}px`
      };
    });
    return (t, y) => (m(), r(l(s.tag), {
      class: "mc-main",
      style: p(n.value)
    }, {
      default: u(() => [
        i("div", _, [
          d(t.$slots, "default")
        ])
      ]),
      _: 3
    }, 8, ["style"]));
  }
});
export {
  b as _
};
//# sourceMappingURL=McMain.vue_vue_type_script_setup_true_lang-B0CEhsFd.js.map
