import { ref as f, computed as n } from "vue";
import { u as d } from "./fallback-C2rdYrEX.js";
const p = {
  "zh-CN": {
    close: "关闭",
    clear: "清除",
    open: "打开",
    noData: "暂无数据",
    noOptions: "没有可用选项",
    noMatches: "没有匹配选项",
    required: "此字段为必填项",
    invalid: "值无效",
    loading: "加载中",
    confirm: "确认",
    cancel: "取消",
    previous: "上一页",
    next: "下一页",
    first: "第一页",
    last: "最后一页",
    page: "第 {page} 页",
    itemsPerPage: "每页条数",
    search: "搜索",
    selectAll: "全选",
    fileDrop: "拖放文件到此处，或点击选择",
    fileType: "仅支持：{accept}",
    clearFiles: "清除文件",
    increment: "增加",
    decrement: "减少",
    pagination: "分页导航",
    breadcrumb: "面包屑",
    progress: "步骤进度",
    optional: "可选"
  },
  en: {
    close: "Close",
    clear: "Clear",
    open: "Open",
    noData: "No data available",
    noOptions: "No options available",
    noMatches: "No matching options",
    required: "This field is required",
    invalid: "Invalid value",
    loading: "Loading",
    confirm: "Confirm",
    cancel: "Cancel",
    previous: "Previous page",
    next: "Next page",
    first: "First page",
    last: "Last page",
    page: "Page {page}",
    itemsPerPage: "Items per page",
    search: "Search",
    selectAll: "Select all",
    fileDrop: "Drop files here, or click to browse",
    fileType: "Only these types are allowed: {accept}",
    clearFiles: "Clear files",
    increment: "Increment",
    decrement: "Decrement",
    pagination: "Pagination",
    breadcrumb: "Breadcrumb",
    progress: "Step progress",
    optional: "Optional"
  }
}, v = Symbol.for("mcui:locale");
function o(c, e) {
  let l = c;
  for (const r of e.split(".")) {
    if (!l || typeof l == "string") return;
    l = l[r];
  }
  return typeof l == "string" ? l : void 0;
}
function b(c = {}, e) {
  const l = f(c.locale ?? (e == null ? void 0 : e.locale.value) ?? "zh-CN"), r = c.fallback ?? (e == null ? void 0 : e.fallback) ?? "en", s = { ...p, ...(e == null ? void 0 : e.messages) ?? {}, ...c.messages ?? {} }, u = Array.isArray(c.rtl) ? new Set(c.rtl) : new Set(
    Object.entries(c.rtl ?? {}).filter(([, a]) => a).map(([a]) => a)
  ), t = n(
    () => u.has(l.value) || !c.rtl && (e == null ? void 0 : e.isRtl.value) === !0 && l.value === e.locale.value
  ), g = n(() => t.value ? "rtl" : "ltr");
  return {
    locale: l,
    fallback: r,
    messages: s,
    isRtl: t,
    dir: g,
    t(a, m = {}) {
      return (o(s[l.value], a) ?? o(s[r], a) ?? o(s.en, a) ?? a).replace(/\{(\w+)\}/g, (M, i) => String(m[i] ?? `{${i}}`));
    },
    setLocale(a) {
      l.value = a;
    }
  };
}
function C() {
  return d(v, b);
}
export {
  b as c,
  v as m,
  C as u
};
//# sourceMappingURL=locale-Bp1LRC-T.js.map
