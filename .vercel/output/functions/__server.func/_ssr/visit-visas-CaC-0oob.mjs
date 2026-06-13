import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useMatches, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageHero } from "./PageHero-C6fjSLbT.mjs";
import { v as visitCountries } from "./router-CkLg1krV.mjs";
import { A as ArrowRight } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
function VisitLayout() {
  const matches = useMatches();
  const isLeaf = matches.some((m) => m.routeId === "/visit-visas/$country");
  if (isLeaf) return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { eyebrow: "Visit visas", title: "Planning a trip abroad? We handle the paperwork.", subtitle: "From file building to interview preparation, our team guides you through every step so you can focus on the journey ahead." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto max-w-7xl px-6 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 md:grid-cols-2 lg:grid-cols-4", children: visitCountries.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/visit-visas/$country", params: {
      country: c.slug
    }, className: "soft-card p-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: c.flag }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-xl font-semibold text-navy", children: c.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-sm text-muted-foreground", children: [
        "Processing: ",
        c.processing
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm font-medium text-foreground/80", children: c.fee }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold", children: [
        "Details ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] })
    ] }, c.slug)) }) })
  ] });
}
export {
  VisitLayout as component
};
