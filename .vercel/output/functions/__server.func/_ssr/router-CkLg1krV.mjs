import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { S as notFound } from "../_libs/tanstack__router-core.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as Plane, X, M as Menu, a as Phone, b as MapPin, c as Mail, C as Clock } from "../_libs/lucide-react.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
const appCss = "/assets/styles-CQm7GD5G.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const contact = {
  email: "contact@moeez.ca",
  emailHref: "mailto:contact@moeez.ca",
  officeHours: "9:00 AM – 7:00 PM",
  pakistan: {
    label: "Pakistan",
    phone: "+92 3319648137",
    phoneHref: "tel:+923319648137",
    whatsappHref: "https://wa.me/923319648137",
    address: "Al Raheem Garden, Lahore"
  },
  canada: {
    label: "Canada",
    phone: "+1 (431) 293 2026",
    phoneHref: "tel:+14312932026",
    address: "Hamilton, Ontario, Canada"
  }
};
function TopBar() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden bg-navy-deep text-white/85 md:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: contact.pakistan.phoneHref, className: "inline-flex items-center gap-1.5 hover:text-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3.5 w-3.5 text-gold" }),
        " ",
        contact.pakistan.phone
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: contact.emailHref, className: "inline-flex items-center gap-1.5 hover:text-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-3.5 w-3.5 text-gold" }),
        " ",
        contact.email
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hidden items-center gap-1.5 lg:inline-flex", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-gold" }),
        " ",
        contact.pakistan.address
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5 text-gold" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Office hours: ",
        contact.officeHours
      ] })
    ] })
  ] }) });
}
const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/study-abroad", label: "Study Abroad" },
  { to: "/visit-visas", label: "Visit Visas" },
  { to: "/immigration-consultancy", label: "Immigration" },
  { to: "/success-stories", label: "Success Stories" },
  // { to: "/articles", label: "Articles" },
  { to: "/contact", label: "Contact" }
];
function SiteHeader() {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-50", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopBar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "border-b border-border/60 bg-background/90 backdrop-blur-lg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "leading-tight", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold text-navy", children: "Safar Abroad" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.18em] text-muted-foreground", children: "Education & Immigration" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden items-center gap-6 lg:flex", children: nav.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: n.to,
            className: "text-sm font-medium text-foreground/75 transition-colors hover:text-navy",
            activeProps: { className: "text-navy" },
            children: n.label
          },
          n.to
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "btn-gold inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold", children: "Free Consultation" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "lg:hidden", "aria-label": "Toggle menu", onClick: () => setOpen(!open), children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, {}) })
      ] }),
      open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border bg-background lg:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4", children: [
        nav.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: n.to,
            onClick: () => setOpen(false),
            className: "rounded-md px-2 py-2 text-sm font-medium text-foreground/80 hover:bg-muted",
            children: n.label
          },
          n.to
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", onClick: () => setOpen(false), className: "btn-gold mt-2 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold", children: "Free Consultation" })
      ] }) })
    ] })
  ] });
}
function SiteFooter() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "mt-24 bg-navy-deep text-primary-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-10 w-10 place-items-center rounded-lg bg-gold text-navy", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl font-semibold", children: "Safar Abroad" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.18em] text-white/60", children: "Education & Immigration" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-sm leading-relaxed text-white/70", children: "Connecting dreams across borders — global education, visit visas and honest immigration consultancy for Pakistani families, with a Canada-based team you can trust." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mb-4 text-sm font-semibold uppercase tracking-wider text-gold", children: "Explore" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2.5 text-sm text-white/75", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/study-abroad", className: "hover:text-gold", children: "Study Abroad" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/visit-visas", className: "hover:text-gold", children: "Visit Visas" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/immigration-consultancy", className: "hover:text-gold", children: "Immigration Consultancy" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/success-stories", className: "hover:text-gold", children: "Success Stories" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mb-4 text-sm font-semibold uppercase tracking-wider text-gold", children: "Destinations" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2.5 text-sm text-white/75", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/study-abroad/$country", params: { country: "canada" }, className: "hover:text-gold", children: "Canada" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/study-abroad/$country", params: { country: "australia" }, className: "hover:text-gold", children: "Australia" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/study-abroad/$country", params: { country: "uk" }, className: "hover:text-gold", children: "United Kingdom" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/study-abroad/$country", params: { country: "usa" }, className: "hover:text-gold", children: "United States" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/study-abroad/$country", params: { country: "germany" }, className: "hover:text-gold", children: "Germany" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mb-4 text-sm font-semibold uppercase tracking-wider text-gold", children: "Get in touch" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-4 text-sm text-white/80", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: contact.pakistan.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "mt-0.5 h-4 w-4 text-gold" }),
              " ",
              contact.pakistan.phone
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "mt-0.5 h-4 w-4 text-gold" }),
              " ",
              contact.pakistan.address
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: contact.canada.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "mt-0.5 h-4 w-4 text-gold" }),
              " ",
              contact.canada.phone
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-start gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "mt-0.5 h-4 w-4 text-gold" }),
              " ",
              contact.canada.address
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "mt-0.5 h-4 w-4 text-gold" }),
            " ",
            contact.email
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "mt-0.5 h-4 w-4 text-gold" }),
            " Office hours: ",
            contact.officeHours
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/60 md:flex-row", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Safar Abroad Education & Immigration. All rights reserved."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Connecting Dreams Across Borders." })
    ] }) })
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$c = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Safar Abroad — Study Abroad, Visit Visas & Immigration Consultancy" },
      { name: "description", content: "Safar Abroad Education & Immigration: trusted partner for study abroad, visit visas and licensed immigration consultancy. Connecting dreams across borders." },
      { name: "author", content: "Safar Abroad" },
      { property: "og:site_name", content: "Safar Abroad" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$c.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] }) });
}
const $$splitComponentImporter$a = () => import("./visit-visas-CaC-0oob.mjs");
const Route$b = createFileRoute("/visit-visas")({
  head: () => ({
    meta: [{
      title: "Visit Visas — Canada, UK, USA, Australia | Safar Abroad"
    }, {
      name: "description",
      content: "Tourist, family and business visit visas with end-to-end documentation, file building and interview prep."
    }, {
      property: "og:title",
      content: "Visit Visas with Safar Abroad"
    }, {
      property: "og:description",
      content: "Honest, transparent visit-visa processing for Canada, UK, USA and Australia."
    }],
    links: [{
      rel: "canonical",
      href: "/visit-visas"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./success-stories-7MF8JZdg.mjs");
const Route$a = createFileRoute("/success-stories")({
  head: () => ({
    meta: [{
      title: "Success Stories — Real Students & Migrants | Safar Abroad"
    }, {
      name: "description",
      content: "Read genuine stories from students admitted to top universities and professionals who migrated abroad with Safar Abroad."
    }],
    links: [{
      rel: "canonical",
      href: "/success-stories"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./study-abroad-RU7GbZce.mjs");
const Route$9 = createFileRoute("/study-abroad")({
  head: () => ({
    meta: [{
      title: "Study Abroad — Universities, Scholarships & Student Visas | Safar Abroad"
    }, {
      name: "description",
      content: "Study in Canada, Australia, UK, USA and Germany. End-to-end support from admission to visa to landing."
    }, {
      property: "og:title",
      content: "Study Abroad with Safar Abroad"
    }, {
      property: "og:description",
      content: "University admissions, scholarships and student visas — guided by experienced counsellors."
    }],
    links: [{
      rel: "canonical",
      href: "/study-abroad"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const studyCountries = [
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    tagline: "World-class education with a clear PR pathway.",
    intro: "Canada remains the top choice for Pakistani students thanks to its globally ranked universities, post-graduation work permits (PGWP), and a transparent path to permanent residency.",
    benefits: ["3-year post-study work permit", "Affordable tuition vs UK/US", "Multicultural & safe", "Strong job market for graduates"],
    universities: ["University of Toronto", "University of British Columbia", "McGill University", "University of Waterloo", "University of Alberta"],
    tuition: "CAD 15,000 – 35,000 per year",
    scholarships: ["Vanier Canada Graduate Scholarship", "Lester B. Pearson Award", "University-specific entrance scholarships"],
    workRights: "20 hrs/week during studies, full-time during breaks",
    prPathway: "PGWP → Canadian Experience Class → Permanent Residency"
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    tagline: "Globally respected degrees and a sunny lifestyle.",
    intro: "Australia hosts 7 of the world's top 100 universities and offers generous post-study work rights of 2–4 years depending on the qualification.",
    benefits: ["Up to 4 years post-study work rights", "High graduate employability", "Quality of life", "Skilled migration pathways"],
    universities: ["University of Melbourne", "ANU", "University of Sydney", "UNSW", "Monash University"],
    tuition: "AUD 20,000 – 45,000 per year",
    scholarships: ["Australia Awards", "Destination Australia", "University merit scholarships"],
    workRights: "48 hrs/fortnight during studies, unlimited during breaks",
    prPathway: "Temporary Graduate Visa (485) → Skilled Migration"
  },
  {
    slug: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    tagline: "Heritage, prestige and a 2-year Graduate Route.",
    intro: "Study at institutions that shaped modern thought. The UK's Graduate Route lets you stay and work for 2 years (3 for PhDs) after graduation.",
    benefits: ["1-year master's programs", "Graduate Route stay-back", "English-speaking environment", "Gateway to Europe"],
    universities: ["University of Oxford", "University of Cambridge", "Imperial College London", "UCL", "University of Edinburgh"],
    tuition: "GBP 12,000 – 30,000 per year",
    scholarships: ["Chevening Scholarship", "Commonwealth Scholarships", "GREAT Scholarships"],
    workRights: "20 hrs/week during term, full-time in vacations",
    prPathway: "Graduate Route → Skilled Worker Visa → Settlement (5 yrs)"
  },
  {
    slug: "usa",
    name: "United States",
    flag: "🇺🇸",
    tagline: "Innovation, scale and the world's best research universities.",
    intro: "The US is home to 7 of the top 10 universities globally and the OPT program lets STEM graduates work for up to 3 years post-study.",
    benefits: ["12-month OPT (36 months for STEM)", "Cutting-edge research", "Massive alumni networks", "Diverse program choices"],
    universities: ["MIT", "Stanford", "Harvard", "UC Berkeley", "Carnegie Mellon"],
    tuition: "USD 25,000 – 60,000 per year",
    scholarships: ["Fulbright Program", "University assistantships", "Need & merit-based aid"],
    workRights: "20 hrs/week on-campus during studies",
    prPathway: "OPT → H-1B → Green Card"
  },
  {
    slug: "germany",
    name: "Germany",
    flag: "🇩🇪",
    tagline: "Tuition-free public universities and an industrial powerhouse.",
    intro: "Most public universities in Germany charge no tuition fees — even for international students. Combine this with a strong economy and 18-month job-search visa post-graduation.",
    benefits: ["Tuition-free public universities", "18-month job-search visa", "Strong engineering & research", "Affordable cost of living"],
    universities: ["TU Munich", "LMU Munich", "Heidelberg University", "RWTH Aachen", "Humboldt University Berlin"],
    tuition: "EUR 0 – 1,500 per year (public)",
    scholarships: ["DAAD Scholarships", "Erasmus+", "Deutschlandstipendium"],
    workRights: "120 full or 240 half days per year",
    prPathway: "Job-Search Visa → EU Blue Card → Settlement"
  }
];
const visitCountries = [
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    purpose: ["Tourism & sightseeing", "Family / friends visit", "Business meetings", "Conferences & events", "Weddings"],
    documents: ["Valid passport (6+ months)", "Bank statements (6 months)", "Invitation letter (if applicable)", "Travel itinerary", "Proof of ties to home country"],
    processing: "4 – 8 weeks",
    fee: "CAD 100 (visa) + CAD 85 (biometrics)"
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    purpose: ["Tourism", "Family visit", "Short business trips", "Medical treatment"],
    documents: ["Valid passport", "Bank statements", "Employment letter", "Travel insurance", "Return flight booking"],
    processing: "3 – 6 weeks",
    fee: "AUD 190"
  },
  {
    slug: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    purpose: ["Tourism", "Family / friends visit", "Business meetings", "Short courses (under 6 months)"],
    documents: ["Valid passport", "Bank statements (6 months)", "Employment / business proof", "Accommodation details", "Travel plan"],
    processing: "3 weeks (standard)",
    fee: "GBP 115"
  },
  {
    slug: "usa",
    name: "United States",
    flag: "🇺🇸",
    purpose: ["Tourism (B2)", "Business (B1)", "Family visit", "Medical treatment"],
    documents: ["Valid passport", "DS-160 form", "Bank statements", "Proof of income / employment", "Travel insurance"],
    processing: "Depends on appointment availability",
    fee: "USD 185"
  }
];
const BASE_URL = "";
const Route$8 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.7" },
          { path: "/study-abroad", changefreq: "weekly", priority: "0.9" },
          { path: "/visit-visas", changefreq: "weekly", priority: "0.9" },
          { path: "/immigration-consultancy", changefreq: "weekly", priority: "0.9" },
          { path: "/success-stories", changefreq: "monthly", priority: "0.6" },
          // { path: "/articles", changefreq: "weekly", priority: "0.8" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          ...studyCountries.map((c) => ({ path: `/study-abroad/${c.slug}`, changefreq: "monthly", priority: "0.8" })),
          ...visitCountries.map((c) => ({ path: `/visit-visas/${c.slug}`, changefreq: "monthly", priority: "0.8" }))
          // ...articles.map((a) => ({ path: `/articles/${a.slug}`, changefreq: "monthly", priority: "0.7" })),
        ];
        const urls = entries.map((e) => `  <url>
    <loc>${BASE_URL}${e.path}</loc>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`);
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      }
    }
  }
});
const $$splitComponentImporter$7 = () => import("./immigration-consultancy-50Vw_jOn.mjs");
const Route$7 = createFileRoute("/immigration-consultancy")({
  head: () => ({
    meta: [{
      title: "Immigration Consultancy — Work, Skilled & PR Visas | Safar Abroad"
    }, {
      name: "description",
      content: "End-to-end immigration consultancy for Pakistanis: skilled worker visas, PR pathways, family sponsorship and work permits for Canada, Australia, UK, Germany and more."
    }, {
      property: "og:title",
      content: "Immigration Consultancy — Safar Abroad"
    }, {
      property: "og:description",
      content: "Trusted, transparent immigration consultancy. We assess your profile honestly and only recommend pathways that fit."
    }],
    links: [{
      rel: "canonical",
      href: "/immigration-consultancy"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./contact-dl2oQw0y.mjs");
const Route$6 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact Safar Abroad — Free Consultation"
    }, {
      name: "description",
      content: "Get in touch with Safar Abroad for a free consultation on study abroad, visit visas and immigration consultancy. Offices in Lahore, Pakistan and Hamilton, Ontario, Canada."
    }],
    links: [{
      rel: "canonical",
      href: "/contact"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./articles-DcOhp9NP.mjs");
const Route$5 = createFileRoute("/articles")({
  head: () => ({
    meta: [{
      title: "Articles — Study Abroad, Visa & Immigration Guides | Safar Abroad"
    }, {
      name: "description",
      content: "In-depth articles on student visas, work permits, PR pathways and immigration consultancy for Pakistani applicants. Updated for 2026."
    }, {
      property: "og:title",
      content: "Safar Abroad Articles"
    }, {
      property: "og:description",
      content: "Honest, expert-written guides on studying and migrating abroad from Pakistan."
    }],
    links: [{
      rel: "canonical",
      href: "/articles"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./about-DRxAVuIM.mjs");
const Route$4 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "About Us — Safar Abroad Education & Migration Services"
    }, {
      name: "description",
      content: "SafarAbroad Education and Migration Services helps students, professionals, and families navigate international education, visa, and immigration opportunities with transparent advice and reliable support."
    }, {
      property: "og:title",
      content: "About Us — Safar Abroad"
    }, {
      property: "og:description",
      content: "Guiding futures beyond borders — learn about our mission, services, and commitment to honest, personalized guidance."
    }],
    links: [{
      rel: "canonical",
      href: "/about"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./index-wK-G33Vw.mjs");
const Route$3 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Safar Abroad — Study Abroad, Visit Visas & Immigration Consultancy"
    }, {
      name: "description",
      content: "Safar Abroad is your trusted partner for university admissions abroad, visit visas to Canada/UK/USA/Australia, and licensed immigration consultancy. Honest advice, transparent pricing."
    }, {
      property: "og:title",
      content: "Safar Abroad — Connecting Dreams Across Borders"
    }, {
      property: "og:description",
      content: "Study abroad, visit visas and expert immigration consultancy for Pakistani families."
    }],
    links: [{
      rel: "canonical",
      href: "/"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitNotFoundComponentImporter$2 = () => import("./visit-visas._country-CcjZ1VCh.mjs");
const $$splitComponentImporter$2 = () => import("./visit-visas._country-DzT2i2gb.mjs");
const Route$2 = createFileRoute("/visit-visas/$country")({
  loader: ({
    params
  }) => {
    const country = visitCountries.find((c) => c.slug === params.country);
    if (!country) throw notFound();
    return {
      country
    };
  },
  head: ({
    loaderData
  }) => {
    const c = loaderData?.country;
    if (!c) return {
      meta: [{
        title: "Visit Visa — Safar Abroad"
      }]
    };
    return {
      meta: [{
        title: `${c.name} Visit Visa — Requirements, Fees & Processing | Safar Abroad`
      }, {
        name: "description",
        content: `Apply for a ${c.name} visit visa with Safar Abroad. Documentation, fees (${c.fee}) and processing details.`
      }],
      links: [{
        rel: "canonical",
        href: `/visit-visas/${c.slug}`
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$2, "notFoundComponent")
});
const $$splitNotFoundComponentImporter$1 = () => import("./study-abroad._country-7-7mpUjb.mjs");
const $$splitComponentImporter$1 = () => import("./study-abroad._country-C8xLP5i3.mjs");
const Route$1 = createFileRoute("/study-abroad/$country")({
  loader: ({
    params
  }) => {
    const country = studyCountries.find((c) => c.slug === params.country);
    if (!country) throw notFound();
    return {
      country
    };
  },
  head: ({
    loaderData
  }) => {
    const c = loaderData?.country;
    if (!c) return {
      meta: [{
        title: "Study Destination — Safar Abroad"
      }]
    };
    return {
      meta: [{
        title: `Study in ${c.name} — ${c.tagline} | Safar Abroad`
      }, {
        name: "description",
        content: c.intro
      }, {
        property: "og:title",
        content: `Study in ${c.name}`
      }, {
        property: "og:description",
        content: c.intro
      }],
      links: [{
        rel: "canonical",
        href: `/study-abroad/${c.slug}`
      }]
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent")
});
const articles = [
  {
    slug: "study-canada-from-pakistan-2026",
    title: "How to Study in Canada from Pakistan: A Step-by-Step 2026 Guide",
    excerpt: "From choosing a DLI and proving funds to landing your study permit — a clear, no-fluff roadmap for Pakistani students applying to Canada in 2026.",
    category: "Study Abroad",
    author: "Safar Abroad Counsellors",
    date: "2026-05-22",
    read: "12 min read",
    body: [
      { type: "p", text: "Canada continues to be the most popular destination for Pakistani students in 2026, and for good reason: globally ranked universities, a 3-year Post-Graduation Work Permit, and one of the clearest pathways to permanent residency in the world." },
      { type: "h2", text: "Step 1 — Pick a DLI that fits your goals" },
      { type: "p", text: "Only Designated Learning Institutions (DLIs) can host international students. Beyond the brand name, look at PGWP eligibility, co-op programs, tuition vs. living costs in the city, and the post-graduation employment rate of the program you're considering." },
      { type: "h2", text: "Step 2 — Prepare for English proficiency" },
      { type: "p", text: "IELTS Academic remains the standard for most universities and the SDS stream requires a minimum overall band of 6.0 (no band below 6.0). PTE Academic is also accepted under SDS as of August 2023." },
      { type: "h2", text: "Step 3 — Show genuine funds" },
      { type: "ul", items: [
        "Tuition for one academic year (paid or proof of capacity to pay)",
        "A Guaranteed Investment Certificate (GIC) of CAD 20,635 for living expenses",
        "Proof of unencumbered funds in your sponsor's account for the last 4–6 months"
      ] },
      { type: "h2", text: "Step 4 — File a strong study permit application" },
      { type: "p", text: "A clear Statement of Purpose, complete financial documentation, and a study plan that matches your background are non-negotiable. Most refusals trace back to one of three things: weak ties to Pakistan, gaps not explained, or a program that doesn't fit the applicant's profile." },
      { type: "quote", text: "Your application is a story. Make the narrative consistent — your academic record, your funds, your career plan and your chosen program should all point in the same direction." },
      { type: "h2", text: "How Safar Abroad helps" },
      { type: "p", text: "We screen your profile against current IRCC trends, shortlist DLIs that match your budget and career goal, prepare a refusal-proof SOP, and file your study permit with full documentation — from GIC to medicals." }
    ]
  },
  {
    slug: "uk-graduate-route-explained",
    title: "The UK Graduate Route Explained for Pakistani Students",
    excerpt: "Two years of unrestricted work after graduation, no employer sponsorship needed — here's exactly how the UK Graduate Route works in 2026.",
    category: "Study Abroad",
    author: "Safar Abroad Counsellors",
    date: "2026-04-10",
    read: "7 min read",
    body: [
      { type: "p", text: "The UK Graduate Route lets international students stay in the UK for 2 years (3 years for PhD graduates) after completing an eligible course — without needing a job offer or employer sponsorship." },
      { type: "h2", text: "Who is eligible?" },
      { type: "ul", items: [
        "You completed a UK bachelor's, master's, or PhD at a track-record sponsor",
        "You held a valid Student visa when you finished the course",
        "You apply before your Student visa expires"
      ] },
      { type: "h2", text: "What you can do on the Graduate Route" },
      { type: "p", text: "Work in almost any role at any skill level, switch jobs freely, be self-employed, or take time to job-hunt. The only restrictions are no access to public funds and no professional sportsperson roles." },
      { type: "h2", text: "Converting to a Skilled Worker visa" },
      { type: "p", text: "Once you land a sponsored role above the salary threshold, you can switch from Graduate Route to Skilled Worker — which is the route that counts toward Indefinite Leave to Remain (ILR) after 5 years." }
    ]
  },
  {
    slug: "australia-student-visa-subclass-500-checklist",
    title: "Australia Student Visa (Subclass 500) — Complete 2026 Checklist",
    excerpt: "GTE statement, financial evidence, English-test scores and OSHC — the full document set Pakistani students need for an Australia Subclass 500 application.",
    category: "Visa",
    author: "Safar Abroad Counsellors",
    date: "2026-03-18",
    read: "10 min read",
    body: [
      { type: "p", text: "Australia's Subclass 500 student visa lets you study full-time at a registered course for up to 5 years. Approval depends heavily on the strength of your Genuine Student (GS) requirement and financial evidence." },
      { type: "h2", text: "Core documents" },
      { type: "ul", items: [
        "Valid passport (6+ months validity)",
        "Confirmation of Enrolment (CoE) from your CRICOS-registered provider",
        "Genuine Student (GS) statement — replaced the GTE in 2024",
        "English proficiency: IELTS 5.5 overall (6.0 for direct entry to most universities)",
        "Overseas Student Health Cover (OSHC) for the full visa duration",
        "Financial evidence: AUD 29,710/year living costs + tuition + travel"
      ] },
      { type: "h2", text: "What case officers actually look for" },
      { type: "p", text: "A clear career narrative that explains why this course, why Australia, and how it fits your plans after graduation. Generic statements get refused; specific, evidence-backed ones get approved." }
    ]
  },
  {
    slug: "canada-visit-visa-rejection-reasons",
    title: "Top 7 Reasons Canada Visitor Visas Get Refused (and How to Fix Them)",
    excerpt: "Weak ties to home country, insufficient funds, vague purpose — the most common Canada visitor visa refusal grounds and exactly how to address each one.",
    category: "Visa",
    author: "Safar Abroad Counsellors",
    date: "2026-02-09",
    read: "8 min read",
    body: [
      { type: "p", text: "Canada visitor visa refusal letters are short and rarely explain the real reason. Almost every refusal we see falls into one of seven categories — and each has a clear fix." },
      { type: "h2", text: "1. Weak ties to Pakistan" },
      { type: "p", text: "Show employment letters, property ownership, family responsibilities, and ongoing business interests. The officer needs to believe you have strong reasons to return." },
      { type: "h2", text: "2. Insufficient or unexplained funds" },
      { type: "p", text: "6 months of bank statements showing consistent activity beat a single large deposit. If a sponsor is funding the trip, include their affidavit, ITR and proof of relationship." },
      { type: "h2", text: "3. Vague purpose of visit" },
      { type: "p", text: "A day-by-day itinerary, hotel bookings, and a clear invitation letter (if visiting family) dramatically increase approval chances." },
      { type: "h2", text: "4–7. Travel history, documentation gaps, status in Canada, and immigration history" },
      { type: "p", text: "Build a travel history with easier visas first (Malaysia, Türkiye, GCC). Submit a complete document checklist. Disclose all previous refusals truthfully." }
    ]
  },
  {
    slug: "germany-job-search-visa-pakistan",
    title: "Germany's Job-Seeker Visa: A Practical Guide for Pakistani Professionals",
    excerpt: "Move to Germany for up to 12 months to find a job — eligibility, funds, recognition of qualifications and the smooth path to an EU Blue Card.",
    category: "Immigration",
    author: "Safar Abroad Counsellors",
    date: "2026-01-26",
    read: "11 min read",
    body: [
      { type: "p", text: "Germany's Job-Seeker Visa (Chancenkarte and the classic Arbeitsplatzsuche) lets qualified professionals from Pakistan move to Germany for up to 12 months specifically to find a job matching their qualifications." },
      { type: "h2", text: "Who can apply?" },
      { type: "ul", items: [
        "Bachelor's or master's degree (recognised in Germany — check Anabin database)",
        "At least 5 years of relevant professional experience (for Chancenkarte points)",
        "German A1 or English B2 language proof",
        "Proof of funds: ~EUR 12,324 for the year (blocked account or formal sponsorship)",
        "Health insurance covering the full stay"
      ] },
      { type: "h2", text: "Why Germany?" },
      { type: "p", text: "Acute shortage of skilled workers in IT, engineering, healthcare and skilled trades, no tuition for public universities if you decide to upskill, and a clear path from Job-Seeker → EU Blue Card → Permanent Residency in 21–33 months." },
      { type: "h2", text: "How Safar Abroad helps" },
      { type: "p", text: "We assess your eligibility under the new Chancenkarte points system, handle Anabin/ZAB qualification recognition, prepare a Germany-ready CV (Lebenslauf), and book your visa appointment at the German embassy in Islamabad." }
    ]
  }
];
const $$splitComponentImporter = () => import("./articles._slug-Dp3vk7Wo.mjs");
const $$splitErrorComponentImporter = () => import("./articles._slug-M_kqjw18.mjs");
const $$splitNotFoundComponentImporter = () => import("./articles._slug-yYHs0ZOA.mjs");
const Route = createFileRoute("/articles/$slug")({
  loader: ({
    params
  }) => {
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return {
      article
    };
  },
  head: ({
    loaderData
  }) => {
    const a = loaderData?.article;
    if (!a) {
      return {
        meta: [{
          title: "Article not found — Safar Abroad"
        }]
      };
    }
    return {
      meta: [{
        title: `${a.title} | Safar Abroad`
      }, {
        name: "description",
        content: a.excerpt
      }, {
        name: "author",
        content: a.author
      }, {
        property: "article:published_time",
        content: a.date
      }, {
        property: "article:section",
        content: a.category
      }, {
        property: "og:type",
        content: "article"
      }, {
        property: "og:title",
        content: a.title
      }, {
        property: "og:description",
        content: a.excerpt
      }],
      links: [{
        rel: "canonical",
        href: `/articles/${a.slug}`
      }]
    };
  },
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const VisitVisasRoute = Route$b.update({
  id: "/visit-visas",
  path: "/visit-visas",
  getParentRoute: () => Route$c
});
const SuccessStoriesRoute = Route$a.update({
  id: "/success-stories",
  path: "/success-stories",
  getParentRoute: () => Route$c
});
const StudyAbroadRoute = Route$9.update({
  id: "/study-abroad",
  path: "/study-abroad",
  getParentRoute: () => Route$c
});
const SitemapDotxmlRoute = Route$8.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$c
});
const ImmigrationConsultancyRoute = Route$7.update({
  id: "/immigration-consultancy",
  path: "/immigration-consultancy",
  getParentRoute: () => Route$c
});
const ContactRoute = Route$6.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$c
});
const ArticlesRoute = Route$5.update({
  id: "/articles",
  path: "/articles",
  getParentRoute: () => Route$c
});
const AboutRoute = Route$4.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$c
});
const IndexRoute = Route$3.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$c
});
const VisitVisasCountryRoute = Route$2.update({
  id: "/$country",
  path: "/$country",
  getParentRoute: () => VisitVisasRoute
});
const StudyAbroadCountryRoute = Route$1.update({
  id: "/$country",
  path: "/$country",
  getParentRoute: () => StudyAbroadRoute
});
const ArticlesSlugRoute = Route.update({
  id: "/$slug",
  path: "/$slug",
  getParentRoute: () => ArticlesRoute
});
const ArticlesRouteChildren = {
  ArticlesSlugRoute
};
const ArticlesRouteWithChildren = ArticlesRoute._addFileChildren(
  ArticlesRouteChildren
);
const StudyAbroadRouteChildren = {
  StudyAbroadCountryRoute
};
const StudyAbroadRouteWithChildren = StudyAbroadRoute._addFileChildren(
  StudyAbroadRouteChildren
);
const VisitVisasRouteChildren = {
  VisitVisasCountryRoute
};
const VisitVisasRouteWithChildren = VisitVisasRoute._addFileChildren(
  VisitVisasRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  ArticlesRoute: ArticlesRouteWithChildren,
  ContactRoute,
  ImmigrationConsultancyRoute,
  SitemapDotxmlRoute,
  StudyAbroadRoute: StudyAbroadRouteWithChildren,
  SuccessStoriesRoute,
  VisitVisasRoute: VisitVisasRouteWithChildren
};
const routeTree = Route$c._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$2 as R,
  articles as a,
  Route$1 as b,
  contact as c,
  Route as d,
  router as r,
  studyCountries as s,
  visitCountries as v
};
