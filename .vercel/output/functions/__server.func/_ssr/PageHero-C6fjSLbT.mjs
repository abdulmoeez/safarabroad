import { j as jsxRuntimeExports } from "../_libs/react.mjs";
function PageHero({ eyebrow, title, subtitle, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hero-bg relative overflow-hidden text-primary-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-25 [background:radial-gradient(circle_at_20%_30%,oklch(0.78_0.13_80/0.5),transparent_60%),radial-gradient(circle_at_80%_70%,oklch(0.45_0.15_240/0.4),transparent_55%)]" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-7xl px-6 py-20 md:py-28", children: [
      eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold", children: eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "max-w-3xl font-display text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl", children: title }),
      subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-base text-white/75 md:text-lg", children: subtitle }),
      children && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children })
    ] })
  ] });
}
export {
  PageHero as P
};
