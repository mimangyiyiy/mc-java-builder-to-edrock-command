/* empty css                        */
import { defineComponent as f, watch as r, provide as s, h as d } from "vue";
import { u as p, c as l, m as n, a as o } from "./defaults-BxIyRFlb.js";
const v = f({
  name: "McDefaultsProvider",
  props: {
    defaults: { type: Object, default: () => ({}) },
    tag: { type: String, default: "div" }
  },
  setup(t, { slots: a }) {
    const c = p(), u = l(t.defaults, c);
    return r(
      () => t.defaults,
      (e) => {
        u.options = e;
      },
      { deep: !0 }
    ), s(n, u), () => {
      var e;
      return d(t.tag, { class: "mc-defaults-provider" }, o(((e = a.default) == null ? void 0 : e.call(a)) ?? [], u));
    };
  }
});
export {
  v as _
};
//# sourceMappingURL=McDefaultsProvider.vue_vue_type_script_lang-C_Xavx0T.js.map
