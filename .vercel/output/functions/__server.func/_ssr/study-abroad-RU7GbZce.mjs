import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useMatches, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageHero } from "./PageHero-C6fjSLbT.mjs";
import { s as studyCountries } from "./router-CkLg1krV.mjs";
import { A as ArrowRight, G as GraduationCap, B as BookOpen, T as Trophy, d as Briefcase } from "../_libs/lucide-react.mjs";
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
function StudyAbroadLayout() {
  const matches = useMatches();
  const isLeaf = matches.some((m) => m.routeId === "/study-abroad/$country");
  if (isLeaf) return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { eyebrow: "Study abroad", title: "Your global degree starts here.", subtitle: "From shortlisting universities to packing your bags — our counsellors handle every step of your study-abroad journey across the world's top destinations." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto max-w-7xl px-6 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3", children: studyCountries.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/study-abroad/$country", params: {
      country: c.slug
    }, className: "soft-card group p-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: c.flag }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-navy", children: c.name })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: c.tagline }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm font-medium text-foreground/80", children: c.tuition }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold", children: [
        "View destination ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] })
    ] }, c.slug)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/60 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-semibold text-navy", children: "How we help you get there" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4", children: [{
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-5 w-5" }),
        t: "Profile assessment",
        d: "Free 1-on-1 evaluation of your academics, budget and goals."
      }, {
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5" }),
        t: "University shortlisting",
        d: "We match you with 5–8 universities across reach, target and safe options."
      }, {
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "h-5 w-5" }),
        t: "Scholarship hunt",
        d: "We identify every scholarship you qualify for and help you apply."
      }, {
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "h-5 w-5" }),
        t: "Visa & landing",
        d: "Documentation, mock interview, pre-departure briefing and airport pickup arrangements."
      }].map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-10 w-10 place-items-center rounded-lg bg-navy text-gold", children: x.i }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-lg font-semibold text-navy", children: x.t }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: x.d })
      ] }, x.t)) })
    ] }) })
  ] });
}
export {
  StudyAbroadLayout as component
};
