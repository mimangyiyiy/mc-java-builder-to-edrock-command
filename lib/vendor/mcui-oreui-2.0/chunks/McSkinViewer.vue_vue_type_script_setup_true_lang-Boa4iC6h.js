import { defineComponent as le, ref as x, watch as Z, computed as h, onBeforeUnmount as N, onMounted as ce, openBlock as $, createElementBlock as j, normalizeStyle as w, normalizeClass as Y, createElementVNode as p, Fragment as O, renderList as G } from "vue";
/* empty css                        */
const ue = { class: "mc-skin-stage" }, fe = { class: "mc-skin-float" }, me = /* @__PURE__ */ le({
  __name: "McSkinViewer",
  props: {
    skin: {},
    slim: { type: Boolean, default: !1 },
    scale: { default: 6 },
    showSecondLayer: { type: Boolean, default: !0 },
    pose: { default: "idle" },
    autoRotate: { type: Boolean, default: !0 },
    pitch: { default: -12 },
    yaw: { default: -20 },
    interactive: { type: Boolean, default: !0 },
    background: { default: "transparent" }
  },
  emits: ["load", "error"],
  setup(k, { emit: J }) {
    const s = k, L = J, b = x(!1);
    let y;
    function M() {
      y && (y.onload = null, y.onerror = null, y.src = "", y = void 0);
    }
    Z(
      () => s.skin,
      (e) => {
        if (M(), !e || typeof window > "u" || typeof Image > "u") return;
        const a = new Image();
        y = a, a.onload = () => {
          if (y !== a) return;
          const t = a.naturalWidth || 64, n = a.naturalHeight || 64;
          b.value = n * 2 === t, L("load", { width: t, height: n, legacy: b.value });
        }, a.onerror = (t) => {
          y === a && L("error", t);
        }, a.src = e;
      },
      { immediate: !0 }
    );
    const l = h(() => s.scale), C = h(() => s.slim ? 3 : 4), o = (e) => e * l.value, K = h(() => ({
      backgroundImage: `url("${s.skin}")`,
      backgroundSize: `${64 * l.value}px ${64 * l.value}px`,
      backgroundRepeat: "no-repeat"
    }));
    function i(e, a, t, n, r, d = !1) {
      const c = { x: e + r, y: a + r, w: t, h: n }, u = { x: e, y: a + r, w: r, h: n }, f = { x: e + r + t, y: a + r, w: r, h: n }, D = { x: e + r + t + r, y: a + r, w: t, h: n }, H = { x: e + r, y: a, w: t, h: r }, U = { x: e + r + t, y: a, w: t, h: r };
      return d ? {
        front: { ...c, mirror: !0 },
        back: { ...D, mirror: !0 },
        top: { ...H, mirror: !0 },
        bottom: { ...U, mirror: !0 },
        left: { ...u, mirror: !0 },
        right: { ...f, mirror: !0 }
      } : { front: c, back: D, right: u, left: f, top: H, bottom: U };
    }
    const Q = h(() => {
      const e = C.value, a = b.value, t = [];
      return t.push({ key: "head", w: 8, h: 8, d: 8, jx: 0, jy: 24, jz: 0, oy: 4, faces: i(0, 0, 8, 8, 8) }), t.push({ key: "body", w: 8, h: 12, d: 4, jx: 0, jy: 24, jz: 0, oy: -6, faces: i(16, 16, 8, 12, 4) }), t.push({
        key: "arm-right",
        w: e,
        h: 12,
        d: 4,
        jx: -(4 + e / 2),
        jy: 24,
        jz: 0,
        oy: -6,
        faces: i(40, 16, e, 12, 4),
        swing: "a"
      }), t.push(
        a ? {
          key: "arm-left",
          w: e,
          h: 12,
          d: 4,
          jx: 4 + e / 2,
          jy: 24,
          jz: 0,
          oy: -6,
          faces: i(40, 16, e, 12, 4, !0),
          swing: "b"
        } : {
          key: "arm-left",
          w: e,
          h: 12,
          d: 4,
          jx: 4 + e / 2,
          jy: 24,
          jz: 0,
          oy: -6,
          faces: i(32, 48, e, 12, 4),
          swing: "b"
        }
      ), t.push({
        key: "leg-right",
        w: 4,
        h: 12,
        d: 4,
        jx: -2,
        jy: 12,
        jz: 0,
        oy: -6,
        faces: i(0, 16, 4, 12, 4),
        swing: "b"
      }), t.push(
        a ? {
          key: "leg-left",
          w: 4,
          h: 12,
          d: 4,
          jx: 2,
          jy: 12,
          jz: 0,
          oy: -6,
          faces: i(0, 16, 4, 12, 4, !0),
          swing: "a"
        } : {
          key: "leg-left",
          w: 4,
          h: 12,
          d: 4,
          jx: 2,
          jy: 12,
          jz: 0,
          oy: -6,
          faces: i(16, 48, 4, 12, 4),
          swing: "a"
        }
      ), s.showSecondLayer && (t.push({
        key: "head-overlay",
        w: 8,
        h: 8,
        d: 8,
        overlay: !0,
        jx: 0,
        jy: 24,
        jz: 0,
        oy: 4,
        faces: i(32, 0, 8, 8, 8)
      }), a || (t.push({
        key: "body-overlay",
        w: 8,
        h: 12,
        d: 4,
        overlay: !0,
        jx: 0,
        jy: 24,
        jz: 0,
        oy: -6,
        faces: i(16, 32, 8, 12, 4)
      }), t.push({
        key: "arm-right-overlay",
        w: e,
        h: 12,
        d: 4,
        overlay: !0,
        jx: -(4 + e / 2),
        jy: 24,
        jz: 0,
        oy: -6,
        faces: i(40, 32, e, 12, 4),
        swing: "a"
      }), t.push({
        key: "arm-left-overlay",
        w: e,
        h: 12,
        d: 4,
        overlay: !0,
        jx: 4 + e / 2,
        jy: 24,
        jz: 0,
        oy: -6,
        faces: i(48, 48, e, 12, 4),
        swing: "b"
      }), t.push({
        key: "leg-right-overlay",
        w: 4,
        h: 12,
        d: 4,
        overlay: !0,
        jx: -2,
        jy: 12,
        jz: 0,
        oy: -6,
        faces: i(0, 32, 4, 12, 4),
        swing: "b"
      }), t.push({
        key: "leg-left-overlay",
        w: 4,
        h: 12,
        d: 4,
        overlay: !0,
        jx: 2,
        jy: 12,
        jz: 0,
        oy: -6,
        faces: i(0, 48, 4, 12, 4),
        swing: "a"
      }))), t;
    });
    function ee(e) {
      return `translate3d(${o(e.jx)}px, ${o(-e.jy)}px, ${o(e.jz)}px)`;
    }
    function te(e) {
      return `translate3d(${o(e.ox ?? 0)}px, ${o(-(e.oy ?? 0))}px, ${o(e.oz ?? 0)}px)`;
    }
    function ae(e, a, t, n, r) {
      const d = o(a), c = o(t), u = o(n), f = r ? " scaleX(-1)" : "";
      switch (e) {
        case "front":
          return `translateZ(${u / 2}px) translate(${-d / 2}px, ${-c / 2}px)${f}`;
        case "back":
          return `translateZ(${-u / 2}px) rotateY(180deg) translate(${-d / 2}px, ${-c / 2}px)${f}`;
        case "right":
          return `translateX(${-d / 2}px) rotateY(-90deg) translate(${-u / 2}px, ${-c / 2}px)${f}`;
        case "left":
          return `translateX(${d / 2}px) rotateY(90deg) translate(${-u / 2}px, ${-c / 2}px)${f}`;
        case "top":
          return `translateY(${-c / 2}px) rotateX(90deg) translate(${-d / 2}px, ${-u / 2}px)${f}`;
        case "bottom":
          return `translateY(${c / 2}px) rotateX(-90deg) translate(${-d / 2}px, ${-u / 2}px)${f}`;
      }
    }
    function X(e, a, t, n) {
      switch (e) {
        case "front":
        case "back":
          return { w: o(a), h: o(t) };
        case "right":
        case "left":
          return { w: o(n), h: o(t) };
        case "top":
        case "bottom":
          return { w: o(a), h: o(n) };
      }
      return { w: 0, h: 0 };
    }
    function ne(e) {
      return `${-e.x * l.value}px ${-e.y * l.value}px`;
    }
    const z = h(() => 1 + 0.5 / Math.max(s.scale, 1)), _ = x(0), S = x(0), g = x(!1);
    let P = 0, B = 0;
    function re(e) {
      var a, t;
      s.interactive && (g.value = !0, P = e.clientX, B = e.clientY, (t = (a = e.target).setPointerCapture) == null || t.call(a, e.pointerId));
    }
    function oe(e) {
      g.value && (_.value += (e.clientX - P) * 0.6, S.value = Math.max(-60, Math.min(60, S.value - (e.clientY - B) * 0.4)), P = e.clientX, B = e.clientY);
    }
    function E(e) {
      var a, t;
      g.value = !1, (t = (a = e.target).releasePointerCapture) == null || t.call(a, e.pointerId);
    }
    N(() => {
      g.value = !1, M();
    });
    const R = x(0);
    let m = 0, v = 0, A = !1, I = !0;
    function T() {
      return A && s.autoRotate && I && !g.value;
    }
    function V() {
      m && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(m), m = 0, v = 0;
    }
    function F() {
      if (!T() || typeof requestAnimationFrame != "function") {
        V();
        return;
      }
      m || (m = requestAnimationFrame(q));
    }
    function q(e) {
      if (m = 0, !T()) {
        v = 0;
        return;
      }
      if (v) {
        const a = e - v;
        R.value += a * 0.04;
      }
      v = e, m = requestAnimationFrame(q);
    }
    function W() {
      I = document.visibilityState !== "hidden", F();
    }
    Z([() => s.autoRotate, g], F), ce(() => {
      A = !0, I = document.visibilityState !== "hidden", document.addEventListener("visibilitychange", W), F();
    }), N(() => {
      A = !1, document.removeEventListener("visibilitychange", W), V();
    });
    const ie = h(() => {
      const e = s.yaw + _.value + R.value;
      return {
        transform: `rotateX(${s.pitch + S.value}deg) rotateY(${e}deg)`,
        transformOrigin: `0 ${-16 * l.value}px 0`
      };
    }), se = h(() => ({
      width: `${(8 + C.value * 2 + 8) * l.value}px`,
      height: `${40 * l.value}px`,
      background: s.background,
      perspective: `${120 * l.value}px`
    }));
    return (e, a) => ($(), j("div", {
      class: Y(["mc-skin-viewer", {
        "is-walking": k.pose === "walk",
        "is-idle": k.pose === "idle",
        "is-interactive": k.interactive
      }]),
      style: w(se.value),
      onPointerdown: re,
      onPointermove: oe,
      onPointerup: E,
      onPointercancel: E
    }, [
      p("div", ue, [
        p("div", {
          class: "mc-skin-character",
          style: w(ie.value)
        }, [
          p("div", fe, [
            ($(!0), j(O, null, G(Q.value, (t) => ($(), j("div", {
              key: t.key,
              class: "mc-skin-pivot",
              style: w({ transform: ee(t) })
            }, [
              p("div", {
                class: Y(["mc-skin-swing", t.swing ? `swing-${t.swing}` : ""])
              }, [
                p("div", {
                  class: "mc-skin-center",
                  style: w({
                    transform: te(t) + (t.overlay ? ` scale3d(${z.value}, ${z.value}, ${z.value})` : "")
                  })
                }, [
                  ($(), j(O, null, G(["back", "bottom", "right", "left", "top", "front"], (n) => p("div", {
                    key: n,
                    class: Y(["mc-skin-face", { "is-overlay": t.overlay }]),
                    style: w({
                      ...K.value,
                      width: `${X(n, t.w, t.h, t.d).w}px`,
                      height: `${X(n, t.w, t.h, t.d).h}px`,
                      backgroundPosition: ne(t.faces[n]),
                      transform: ae(n, t.w, t.h, t.d, t.faces[n].mirror)
                    })
                  }, null, 6)), 64))
                ], 4)
              ], 2)
            ], 4))), 128))
          ])
        ], 4)
      ])
    ], 38));
  }
});
export {
  me as _
};
//# sourceMappingURL=McSkinViewer.vue_vue_type_script_setup_true_lang-Boa4iC6h.js.map
