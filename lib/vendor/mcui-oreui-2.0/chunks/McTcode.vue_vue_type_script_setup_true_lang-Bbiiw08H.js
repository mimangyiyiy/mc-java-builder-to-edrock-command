import { defineComponent as c, useSlots as s, computed as u, openBlock as f, createBlock as l, unref as d } from "vue";
/* empty css                        */
import { _ as m } from "./McFormattedText.vue_vue_type_script_setup_true_lang-uvIkwnGv.js";
const h = /* @__PURE__ */ c({
  __name: "McTcode",
  props: {
    text: { default: void 0 },
    edition: { default: "java" },
    as: { default: "span" }
  },
  setup(n) {
    const o = n, r = s();
    function i(t = []) {
      return t.map((e) => typeof e.children == "string" ? e.children : Array.isArray(e.children) ? i(e.children) : "").join("");
    }
    const a = u(() => {
      var t;
      return o.text ?? i((t = r.default) == null ? void 0 : t.call(r));
    });
    return (t, e) => (f(), l(d(m), {
      text: a.value,
      edition: n.edition,
      as: n.as
    }, null, 8, ["text", "edition", "as"]));
  }
});
export {
  h as _
};
//# sourceMappingURL=McTcode.vue_vue_type_script_setup_true_lang-Bbiiw08H.js.map
