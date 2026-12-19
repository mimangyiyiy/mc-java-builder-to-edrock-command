function l(e) {
  return typeof e == "object" && e !== null ? {
    title: e.title ?? e.label ?? String(e.value ?? ""),
    label: e.label ?? e.title ?? String(e.value ?? ""),
    value: e.value,
    disabled: e.disabled ?? !1
  } : { title: String(e ?? ""), label: String(e ?? ""), value: e, disabled: !1 };
}
export {
  l as n
};
//# sourceMappingURL=selectTypes-f4LOHk6x.js.map
