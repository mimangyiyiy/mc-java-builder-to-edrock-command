import { defineComponent as r, provide as n, watch as s, openBlock as m, createBlock as i, resolveDynamicComponent as u, unref as t, withCtx as p, renderSlot as d } from "vue";
/* empty css                        */
import { u as f, c as v, m as g } from "./locale-Bp1LRC-T.js";
const h = /* @__PURE__ */ r({
  __name: "McLocaleProvider",
  props: {
    locale: {},
    fallback: {},
    messages: {},
    rtl: {},
    tag: { default: "div" }
  },
  setup(o) {
    const e = o, c = f(), l = v(
      {
        locale: e.locale || c.locale.value,
        fallback: e.fallback || c.fallback,
        messages: e.messages,
        rtl: e.rtl
      },
      c
    );
    return n(g, l), s(
      () => e.locale,
      (a) => {
        l.setLocale(a || c.locale.value);
      }
    ), s(
      () => e.messages,
      (a) => {
        a && Object.assign(l.messages, a);
      },
      { deep: !0 }
    ), (a, k) => (m(), i(u(o.tag), {
      class: "mc-locale-provider",
      dir: t(l).dir.value,
      lang: t(l).locale.value
    }, {
      default: p(() => [
        d(a.$slots, "default")
      ]),
      _: 3
    }, 8, ["dir", "lang"]));
  }
});
export {
  h as _
};
//# sourceMappingURL=McLocaleProvider.vue_vue_type_script_setup_true_lang-DpjlM-d8.js.map
