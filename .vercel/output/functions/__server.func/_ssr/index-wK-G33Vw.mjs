import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { C as ContactForm } from "./ContactForm-C-2SLXLC.mjs";
import { c as contact, s as studyCountries, v as visitCountries } from "./router-CkLg1krV.mjs";
import "../_libs/seroval.mjs";
import { n as Sparkles, A as ArrowRight, h as MessageCircle, G as GraduationCap, P as Plane, d as Briefcase, o as BookOpenCheck, e as ShieldCheck, U as Users, p as Handshake, q as Building2 } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "./server-CS4ss4hl.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "./contact-schema-C26FVkJc.mjs";
import "../_libs/zod.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
const heroImg = "/assets/hero-gj2uRQ74.jpg";
const studyImg = "/assets/study-CsgU4Lvj.jpg";
const visitImg = "/assets/visit-C2H2L5Qr.jpg";
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-navy-deep text-primary-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroImg, alt: "", className: "absolute inset-0 h-full w-full object-cover opacity-55", width: 1920, height: 1080 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:py-36 lg:grid-cols-2 lg:items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5" }),
          " Connecting Dreams Across Borders"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl font-semibold leading-[1.05] md:text-6xl", children: [
          "Your trusted partner for ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-text", children: "Study Abroad" }),
          ", Visit Visas & Immigration."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-xl text-base text-white/80 md:text-lg", children: "From university admissions in Canada and Australia to skilled-worker visas for the UK and Germany — we guide you through every step with honesty, expertise and care." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-9 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/contact", className: "btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold", children: [
            "Free Consultation ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: contact.pakistan.whatsappHref, className: "btn-outline-light inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }),
            " WhatsApp Us"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid max-w-md grid-cols-3 gap-6 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { n: "12+", l: "Years guiding" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { n: "2,500+", l: "Happy clients" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { n: "20+", l: "Destinations" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto max-w-7xl px-6 py-20 md:py-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "What we do", title: "Three journeys. One trusted partner.", subtitle: "Whether you're chasing a global degree, planning a family visit abroad, or migrating for work and PR — we cover the entire journey under one roof." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 grid gap-6 md:grid-cols-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceCard, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "h-6 w-6" }), title: "Study Abroad", desc: "University admissions, scholarships and student visas for Canada, Australia, UK, USA and Germany.", href: "/study-abroad", img: studyImg }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceCard, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { className: "h-6 w-6" }), title: "Visit Visas", desc: "Tourist, family and business visit visas with end-to-end documentation support.", href: "/visit-visas", img: visitImg }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceCard, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "h-6 w-6" }), title: "Immigration Consultancy", desc: "Skilled worker visas, PR pathways and family sponsorship — honestly assessed and expertly filed.", href: "/immigration-consultancy", img: studyImg })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/60 py-20 md:py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "Why Safar Abroad", title: "Built on trust. Backed by results.", subtitle: "We don't sell visas — we build long-term relationships with families who trust us across generations of journeys." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: [{
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpenCheck, { className: "h-5 w-5" }),
        t: "University Partnerships",
        d: "Direct relationships with recognized institutions across 5 continents."
      }, {
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5" }),
        t: "End-to-End Visa Guidance",
        d: "From documentation to interview prep — nothing left to chance."
      }, {
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5" }),
        t: "Experienced Team",
        d: "Certified counsellors with 12+ years of regional experience."
      }, {
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(Handshake, { className: "h-5 w-5" }),
        t: "Transparent Process",
        d: "Itemized quotes, no hidden fees, written agreements for every engagement."
      }, {
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-5 w-5" }),
        t: "Canada Office Presence",
        d: "With an office in Hamilton, Ontario, we combine on-the-ground Canadian insight with dedicated support from Lahore — a partnership Pakistani families can rely on."
      }, {
        i: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5" }),
        t: "Round-the-clock Support",
        d: "WhatsApp, phone and in-person — we stay reachable throughout your journey."
      }].map((x) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "soft-card p-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold", children: x.i }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-lg font-semibold text-navy", children: x.t }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: x.d })
      ] }, x.t)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto max-w-7xl px-6 py-20 md:py-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-end justify-between gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "Study abroad", title: "Popular destinations", subtitle: "Explore the countries our students are choosing in 2026.", className: "max-w-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/study-abroad", className: "inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold", children: [
          "View all ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5", children: studyCountries.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/study-abroad/$country", params: {
        country: c.slug
      }, className: "soft-card group flex flex-col p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: c.flag }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-lg font-semibold text-navy", children: c.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 line-clamp-2 text-sm text-muted-foreground", children: c.tagline }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-auto pt-4 text-xs font-semibold uppercase tracking-wider text-gold opacity-0 transition-opacity group-hover:opacity-100", children: "Explore →" })
      ] }, c.slug)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-navy text-primary-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-navy-deep to-navy/70" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.25em] text-gold", children: "Immigration Consultancy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 font-display text-3xl font-semibold md:text-5xl", children: "Skilled, PR & work-visa pathways — honestly assessed." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-lg text-white/75", children: "Express Entry, Australian Skilled Migration, UK Skilled Worker, German Blue Card, US employment routes — we shortlist what realistically fits your profile, not what pays us most." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/immigration-consultancy", className: "btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold", children: [
            "Explore Pathways ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2", children: [{
          c: "🇨🇦 Canada",
          r: "Express Entry · PNP"
        }, {
          c: "🇦🇺 Australia",
          r: "Skilled 189 / 190"
        }, {
          c: "🇬🇧 United Kingdom",
          r: "Skilled Worker · HCWV"
        }, {
          c: "🇩🇪 Germany",
          r: "EU Blue Card · Chancenkarte"
        }].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-semibold text-gold", children: p.c }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-white/75", children: p.r })
        ] }, p.c)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeading, { eyebrow: "Get in touch", title: "Start your journey today.", subtitle: "Tell us where you want to go — study, visit or immigrate — and we'll put together a clear, honest plan within 24 hours." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 space-y-5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: contact.pakistan.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-3 text-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold", children: "📞" }),
              contact.pakistan.phone
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-3 text-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold", children: "📍" }),
              contact.pakistan.address
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: contact.canada.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-3 text-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold", children: "📞" }),
              contact.canada.phone
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-3 text-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold", children: "📍" }),
              contact.canada.address
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-foreground/80", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold", children: "✉️" }),
            contact.email
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-foreground/80", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold", children: "🕐" }),
            "Office hours: ",
            contact.officeHours
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid gap-3 sm:grid-cols-2", children: visitCountries.slice(0, 4).map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/visit-visas/$country", params: {
          country: v.slug
        }, className: "rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-gold/50 hover:text-navy", children: [
          v.flag,
          " ",
          v.name,
          " Visit Visa"
        ] }, v.slug)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ContactForm, {})
    ] })
  ] });
}
function Stat({
  n,
  l
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold text-gold", children: n }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-white/60", children: l })
  ] });
}
function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `max-w-3xl ${className}`, children: [
    eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.25em] text-gold", children: eyebrow }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 font-display text-3xl font-semibold text-navy md:text-4xl", children: title }),
    subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-base text-muted-foreground", children: subtitle })
  ] });
}
function ServiceCard({
  icon,
  title,
  desc,
  href,
  img
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: href, className: "soft-card group overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-44 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: "", className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105", loading: "lazy" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-lg bg-gold text-navy", children: icon })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-navy", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: desc }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold", children: [
        "Learn more ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
      ] })
    ] })
  ] });
}
export {
  Home as component
};
