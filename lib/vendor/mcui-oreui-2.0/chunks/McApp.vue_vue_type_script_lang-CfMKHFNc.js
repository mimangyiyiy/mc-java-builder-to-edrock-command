/* empty css                        */
import { defineComponent as m, h as u } from "vue";
import { u as o, a as p } from "./defaults-BxIyRFlb.js";
import { u as r } from "./locale-Bp1LRC-T.js";
import { u as l } from "./theme-DtHmUaZF.js";
const _ = m({
  name: "McApp",
  setup(f, { slots: e }) {
    const a = l(), t = r(), c = o();
    return () => {
      var s;
      return u(
        "div",
        { class: ["mc-app", ...a.classes.value], style: a.styles.value, dir: t.dir.value },
        p(((s = e.default) == null ? void 0 : s.call(e)) ?? [], c)
      );
    };
  }
});
export {
  _
};
//# sourceMappingURL=McApp.vue_vue_type_script_lang-CfMKHFNc.js.map
