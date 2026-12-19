import { useAttrs as n, computed as s } from "vue";
function e(t) {
  return t === "class" || t === "style" || t.startsWith("data-");
}
function u() {
  const t = n(), o = s(
    () => Object.fromEntries(Object.entries(t).filter(([r]) => e(r)))
  ), c = s(
    () => Object.fromEntries(Object.entries(t).filter(([r]) => !e(r)))
  );
  return { rootAttrs: o, controlAttrs: c };
}
export {
  u
};
//# sourceMappingURL=attrs-DQw-WCKa.js.map
