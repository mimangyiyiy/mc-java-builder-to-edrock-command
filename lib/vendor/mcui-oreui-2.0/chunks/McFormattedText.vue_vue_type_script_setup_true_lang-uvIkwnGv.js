import { defineComponent as f, computed as i, openBlock as u, createBlock as k, resolveDynamicComponent as F, withCtx as _, createElementBlock as b, Fragment as A, renderList as p, normalizeStyle as y, normalizeClass as h, toDisplayString as v } from "vue";
/* empty css                        */
const g = {
  0: { code: "§0", name: "black", label: "黑色", foreground: "#000000", background: "#000000" },
  1: { code: "§1", name: "dark_blue", label: "深蓝色", foreground: "#0000AA", background: "#00002A" },
  2: { code: "§2", name: "dark_green", label: "深绿色", foreground: "#00AA00", background: "#002A00" },
  3: { code: "§3", name: "dark_aqua", label: "暗水蓝色", foreground: "#00AAAA", background: "#002A2A" },
  4: { code: "§4", name: "dark_red", label: "深红色", foreground: "#AA0000", background: "#2A0000" },
  5: { code: "§5", name: "dark_purple", label: "深紫色", foreground: "#AA00AA", background: "#2A002A" },
  6: { code: "§6", name: "gold", label: "金色", foreground: "#FFAA00", background: "#402A00" },
  7: { code: "§7", name: "gray", label: "灰色", foreground: "#AAAAAA", background: "#2A2A2A" },
  8: { code: "§8", name: "dark_gray", label: "深灰色", foreground: "#555555", background: "#151515" },
  9: { code: "§9", name: "blue", label: "蓝色", foreground: "#5555FF", background: "#15153F" },
  a: { code: "§a", name: "green", label: "绿色", foreground: "#55FF55", background: "#153F15" },
  b: { code: "§b", name: "aqua", label: "水蓝色", foreground: "#55FFFF", background: "#153F3F" },
  c: { code: "§c", name: "red", label: "红色", foreground: "#FF5555", background: "#3F1515" },
  d: { code: "§d", name: "light_purple", label: "淡紫色", foreground: "#FF55FF", background: "#3F153F" },
  e: { code: "§e", name: "yellow", label: "黄色", foreground: "#FFFF55", background: "#3F3F15" },
  f: { code: "§f", name: "white", label: "白色", foreground: "#FFFFFF", background: "#3F3F3F" },
  g: {
    code: "§g",
    name: "minecoin_gold",
    label: "Minecoin 金色",
    foreground: "#DDD605",
    background: "#373501",
    bedrockOnly: !0
  },
  h: {
    code: "§h",
    name: "material_quartz",
    label: "石英色",
    foreground: "#E3D4D1",
    background: "#383534",
    bedrockOnly: !0
  },
  i: {
    code: "§i",
    name: "material_iron",
    label: "铁锭色",
    foreground: "#CECACA",
    background: "#333232",
    bedrockOnly: !0
  },
  j: {
    code: "§j",
    name: "material_netherite",
    label: "下界合金色",
    foreground: "#443A3B",
    background: "#110E0E",
    bedrockOnly: !0
  },
  m: {
    code: "§m",
    name: "material_redstone",
    label: "红石色 / Java 删除线",
    foreground: "#971607",
    background: "#250501",
    bedrockOnly: !0,
    formatConflict: !0
  },
  n: {
    code: "§n",
    name: "material_copper",
    label: "铜锭色 / Java 下划线",
    foreground: "#B4684D",
    background: "#2D1A13",
    bedrockOnly: !0,
    formatConflict: !0
  },
  p: {
    code: "§p",
    name: "material_gold",
    label: "金锭色",
    foreground: "#DEB12D",
    background: "#372C0B",
    bedrockOnly: !0
  },
  q: {
    code: "§q",
    name: "material_emerald",
    label: "绿宝石色",
    foreground: "#47A036",
    background: "#04280D",
    bedrockOnly: !0
  },
  s: {
    code: "§s",
    name: "material_diamond",
    label: "钻石色",
    foreground: "#2CBAA8",
    background: "#0B2E2A",
    bedrockOnly: !0
  },
  t: {
    code: "§t",
    name: "material_lapis",
    label: "青金石色",
    foreground: "#21497B",
    background: "#08121E",
    bedrockOnly: !0
  },
  u: {
    code: "§u",
    name: "material_amethyst",
    label: "紫水晶色",
    foreground: "#9A5CC6",
    background: "#261731",
    bedrockOnly: !0
  },
  v: {
    code: "§v",
    name: "material_resin",
    label: "树脂色",
    foreground: "#EB7114",
    background: "#3B1D05",
    bedrockOnly: !0
  },
  w: {
    code: "§w",
    name: "party_blue_color",
    label: "组队蓝色",
    foreground: "#8CB3FF",
    background: "#232D40",
    bedrockOnly: !0,
    upcomingBedrock: !0
  }
}, s = {
  k: { code: "§k", name: "obfuscated", label: "混淆/随机", bedrock: !0, java: !0 },
  l: { code: "§l", name: "bold", label: "粗体", bedrock: !0, java: !0 },
  o: { code: "§o", name: "italic", label: "斜体", bedrock: !0, java: !0 },
  m: { code: "§m", name: "strikethrough", label: "删除线", bedrock: !1, java: !0 },
  n: { code: "§n", name: "underlined", label: "下划线", bedrock: !1, java: !0 },
  r: { code: "§r", name: "reset", label: "重置", bedrock: !0, java: !0 }
}, m = () => ({
  color: void 0,
  bold: !1,
  italic: !1,
  underline: !1,
  strikethrough: !1,
  obfuscated: !1
});
function C(a, c = "java") {
  const t = [];
  let o = "";
  const r = () => {
    o && (t.push({ type: "text", value: o }), o = "");
  };
  for (let n = 0; n < a.length; n += 1) {
    const e = a[n];
    if (e !== "§" || n === a.length - 1) {
      o += e;
      continue;
    }
    const d = a[n + 1], l = d.toLowerCase();
    r(), l === "r" ? t.push({ type: "reset", code: l, value: `§${d}` }) : c === "java" && s[l] ? t.push({ type: "format", code: l, value: `§${d}` }) : g[l] ? t.push({ type: "color", code: l, value: `§${d}` }) : s[l] ? t.push({ type: "format", code: l, value: `§${d}` }) : t.push({ type: "unknown", code: l, value: `§${d}` }), n += 1;
  }
  return r(), t;
}
function x(a, c = "java") {
  var n;
  const t = C(a, c);
  let o = m();
  const r = [];
  for (const e of t) {
    if (e.type === "text") {
      r.push({ ...o, text: e.value });
      continue;
    }
    if (e.type === "reset") {
      o = m();
      continue;
    }
    if (e.type === "color" && e.code) {
      o.color = (n = g[e.code]) == null ? void 0 : n.foreground;
      continue;
    }
    if (e.type === "format")
      switch (e.code) {
        case "k":
          o.obfuscated = !0;
          break;
        case "l":
          o.bold = !0;
          break;
        case "o":
          o.italic = !0;
          break;
        case "m":
          o.strikethrough = !0;
          break;
        case "n":
          o.underline = !0;
          break;
      }
  }
  return r;
}
function B(a) {
  return a.replace(/§./g, "");
}
const j = /* @__PURE__ */ f({
  __name: "McFormattedText",
  props: {
    text: {},
    edition: { default: "java" },
    as: { default: "span" }
  },
  setup(a) {
    const c = a, t = i(() => x(c.text, c.edition)), o = (r) => ({
      "mc-formatted-text__segment--bold": r.bold,
      "mc-formatted-text__segment--italic": r.italic,
      "mc-formatted-text__segment--underline": r.underline,
      "mc-formatted-text__segment--strikethrough": r.strikethrough,
      "mc-formatted-text__segment--obfuscated": r.obfuscated
    });
    return (r, n) => (u(), k(F(a.as), { class: "mc-formatted-text" }, {
      default: _(() => [
        (u(!0), b(A, null, p(t.value, (e, d) => (u(), b("span", {
          key: d,
          class: h(["mc-formatted-text__segment", o(e)]),
          style: y(e.color ? { color: e.color } : void 0)
        }, v(e.text), 7))), 128))
      ]),
      _: 1
    }));
  }
});
export {
  g as M,
  j as _,
  s as a,
  m as c,
  C as p,
  x as r,
  B as s
};
//# sourceMappingURL=McFormattedText.vue_vue_type_script_setup_true_lang-uvIkwnGv.js.map
