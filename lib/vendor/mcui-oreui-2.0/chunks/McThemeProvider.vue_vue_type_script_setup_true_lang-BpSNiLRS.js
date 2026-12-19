import { defineComponent as f, provide as p, watch as u, openBlock as d, createBlock as y, resolveDynamicComponent as T, normalizeStyle as _, unref as h, normalizeClass as v, withCtx as C, renderSlot as b } from "vue";
/* empty css                        */
import { u as g, c as M, m as N } from "./theme-DtHmUaZF.js";
const z = /* @__PURE__ */ f({
  __name: "McThemeProvider",
  props: {
    name: {},
    theme: {},
    tag: { default: "div" }
  },
  setup(m) {
    const r = m, s = g();
    function o(e) {
      return e || "local";
    }
    function a(e) {
      return {
        ...s.current.value,
        ...e,
        colors: { ...s.current.value.colors, ...e == null ? void 0 : e.colors },
        variables: { ...s.current.value.variables, ...e == null ? void 0 : e.variables },
        fonts: { ...s.current.value.fonts, ...e == null ? void 0 : e.fonts }
      };
    }
    const t = M(
      {
        defaultTheme: o(r.name),
        themes: {
          [o(r.name)]: a(r.theme)
        }
      },
      s
    );
    return p(N, t), u(
      () => [r.name, r.theme],
      ([e, c], l) => {
        const n = o(e), i = l ? o(l[0]) : t.name.value;
        t.themes.value[n] = a(c), i !== n && (delete t.themes.value[i], t.name.value = n);
      },
      { deep: !0 }
    ), (e, c) => (d(), y(T(m.tag), {
      class: v(["mc-theme-provider", h(t).classes.value]),
      style: _(h(t).styles.value)
    }, {
      default: C(() => [
        b(e.$slots, "default")
      ]),
      _: 3
    }, 8, ["class", "style"]));
  }
});
export {
  z as _
};
//# sourceMappingURL=McThemeProvider.vue_vue_type_script_setup_true_lang-BpSNiLRS.js.map
