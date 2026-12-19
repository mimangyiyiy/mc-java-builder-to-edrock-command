import { defineComponent as s, provide as r, openBlock as a, createElementBlock as c, renderSlot as n, unref as m } from "vue";
/* empty css                        */
import { c as p, m as u } from "./layout-tkPD3FTo.js";
const f = { class: "mc-layout" }, v = /* @__PURE__ */ s({
  __name: "McLayout",
  setup(l, { expose: o }) {
    const e = p();
    return r(u, e), o(e), (t, _) => (a(), c("div", f, [
      n(t.$slots, "default", {
        offsets: m(e).offsets.value
      })
    ]));
  }
});
export {
  v as _
};
//# sourceMappingURL=McLayout.vue_vue_type_script_setup_true_lang-BVzN45QR.js.map
