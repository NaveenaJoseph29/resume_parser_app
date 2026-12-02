import { jsx, jsxs } from "react/jsx-runtime";
import { tone } from "../lib/tone.js";
function History({ reports, isLoading, error, onOpen }) {
  if (error) {
    return /* @__PURE__ */ jsx("p", { className: "text-sm text-muted", children: error });
  }
  if (isLoading && reports.length === 0) {
    return /* @__PURE__ */ jsx("p", { className: "text-sm text-muted", children: "Loading your history..." });
  }
  if (reports.length === 0) {
    return /* @__PURE__ */ jsx("p", { className: "text-sm text-muted", children: "No analyses saved yet. Your results will appear here." });
  }
  return /* @__PURE__ */ jsx("ul", { className: "mt-6 divide-y divide-line border-y border-line", children: reports.map((report) => {
    const t = tone(report.overall);
    return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        onClick: () => onOpen(report.id),
        className: "flex w-full items-center justify-between gap-4 py-4 text-left transition hover:bg-accent/5",
        children: [
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("span", { className: "block text-sm text-faint", children: new Date(report.createdAt).toLocaleString() }),
            /* @__PURE__ */ jsxs("span", { className: "block text-muted", children: [
              report.words,
              " words analysed"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("span", { className: `font-display text-4xl leading-none ${t.text}`, children: [
            report.overall,
            /* @__PURE__ */ jsx("span", { className: "text-base text-muted", children: "/100" })
          ] })
        ]
      }
    ) }, report.id);
  }) });
}
export {
  History as default
};
