import { defineComponent as B, computed as n, getCurrentInstance as C, ref as E, watch as M, openBlock as l, createElementBlock as u, mergeProps as f, unref as i, renderSlot as v, createVNode as N, createTextVNode as _, toDisplayString as V, createCommentVNode as F } from "vue";
/* empty css                        */
import { u as P } from "./attrs-DQw-WCKa.js";
import { _ as R } from "./McIcon.vue_vue_type_script_setup_true_lang-uSKsHcM_.js";
const T = ["src", "alt"], j = {
  key: 2,
  class: "mc-avatar__text"
}, H = /* @__PURE__ */ B({
  inheritAttrs: !1,
  __name: "McAvatar",
  props: {
    size: { default: "middle" },
    color: { default: "" },
    variant: { default: "elevated" },
    rounded: { default: "0" },
    src: { default: "" },
    icon: { default: "" },
    text: { default: "" },
    alt: { default: "" }
  },
  setup(r) {
    const p = {
      small: 32,
      middle: 48,
      large: 64,
      "x-large": 96
    }, t = r, { rootAttrs: g, controlAttrs: x } = P(), z = n(() => {
      var e, a;
      return !!((a = (e = C()) == null ? void 0 : e.vnode.props) != null && a.onClick);
    }), o = n(() => typeof t.size == "number" ? Number.isFinite(t.size) ? Math.max(0, t.size) : 48 : p[t.size] ?? 48), $ = n(() => typeof t.rounded == "number" ? `${t.rounded}px` : /^\d+(\.\d+)?$/.test(String(t.rounded).trim()) ? `${String(t.rounded).trim()}px` : String(t.rounded)), h = n(() => {
      const e = o.value;
      return e <= 32 ? "11px" : e <= 48 ? "14px" : e <= 64 ? "18px" : "24px";
    }), k = n(() => t.color || "var(--mc-surface-pressed, #3c3c3c)"), d = n(() => {
      const e = t.color;
      if (!e || e === "transparent") return "var(--mc-text, #d0d1d4)";
      const a = e.replace("#", "");
      if (!/^[0-9a-f]{3}$/i.test(a) && !/^[0-9a-f]{6}$/i.test(a)) return "var(--mc-text, #fff)";
      const s = a.length === 3 ? a.split("").map((m) => `${m}${m}`).join("") : a, y = parseInt(s.slice(0, 2), 16), I = parseInt(s.slice(2, 4), 16), A = parseInt(s.slice(4, 6), 16);
      return (0.299 * y + 0.587 * I + 0.114 * A) / 255 > 0.6 ? "#000000" : "#ffffff";
    }), c = E(!1), b = n(() => !!(t.src && !c.value));
    M(
      () => t.src,
      () => {
        c.value = !1;
      }
    );
    function S() {
      c.value = !0;
    }
    return (e, a) => (l(), u("div", f(i(g), {
      class: ["mc-avatar", [`mc-avatar--${r.variant}`, { "mc-avatar--clickable": z.value }]],
      style: {
        "--mc-avatar-size": `${o.value}px`,
        "--mc-avatar-radius": $.value,
        "--mc-avatar-bg": k.value,
        "--mc-avatar-color": d.value,
        "--mc-avatar-font-size": h.value
      }
    }), [
      b.value ? (l(), u("img", f({ key: 0 }, i(x), {
        src: r.src,
        alt: r.alt || "",
        class: "mc-avatar__img",
        onError: S
      }), null, 16, T)) : r.icon ? v(e.$slots, "icon", { key: 1 }, () => [
        N(i(R), {
          name: r.icon,
          size: Math.round(o.value * 0.55),
          color: d.value,
          class: "mc-avatar__icon"
        }, null, 8, ["name", "size", "color"])
      ]) : r.text || e.$slots.default ? (l(), u("span", j, [
        v(e.$slots, "default", {}, () => [
          _(V(r.text), 1)
        ])
      ])) : F("", !0)
    ], 16));
  }
});
export {
  H as _
};
//# sourceMappingURL=McAvatar.vue_vue_type_script_setup_true_lang-Y-xFihkU.js.map
