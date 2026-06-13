import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { d as Route, a as articles } from "./router-CkLg1krV.mjs";
import { r as ArrowLeft, s as User, i as Calendar, C as Clock } from "../_libs/lucide-react.mjs";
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
function ArticleDetail() {
  const {
    article
  } = Route.useLoaderData();
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-navy text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl px-6 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/articles", className: "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3.5 w-3.5" }),
        " All articles"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-6 inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold", children: article.category }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl", children: article.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg text-white/80", children: article.excerpt }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-7 flex flex-wrap items-center gap-5 text-xs text-white/70", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5 text-gold" }),
          " ",
          article.author
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 text-gold" }),
          " ",
          new Date(article.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric"
          })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5 text-gold" }),
          " ",
          article.read
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "mx-auto max-w-3xl px-6 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5 text-foreground/90 leading-relaxed", children: article.body.map((b, i) => {
        if (b.type === "h2") return /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-10 font-display text-2xl font-semibold text-navy", children: b.text }, i);
        if (b.type === "h3") return /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-8 font-display text-xl font-semibold text-navy", children: b.text }, i);
        if (b.type === "ul") return /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "ml-5 list-disc space-y-2 text-foreground/85", children: b.items?.map((it, j) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: it }, j)) }, i);
        if (b.type === "quote") return /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { className: "my-8 border-l-4 border-gold bg-secondary/60 px-6 py-5 font-display text-lg italic text-navy", children: b.text }, i);
        return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: b.text }, i);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 rounded-2xl border border-gold/40 bg-navy p-8 text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: "Want a personal review of your profile?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-white/80", children: "Book a free 30-minute consultation with a Safar Abroad counsellor. We'll tell you exactly which pathway fits." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn-gold mt-5 inline-flex rounded-full px-6 py-2.5 text-sm font-semibold", children: "Book free consultation" })
      ] })
    ] }),
    related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/60 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-navy", children: "Keep reading" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid gap-6 md:grid-cols-3", children: related.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/articles/$slug", params: {
        slug: a.slug
      }, className: "soft-card group block p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: a.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 font-display text-base font-semibold text-navy group-hover:text-gold", children: a.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 line-clamp-2 text-sm text-muted-foreground", children: a.excerpt })
      ] }, a.slug)) })
    ] }) })
  ] });
}
export {
  ArticleDetail as component
};
