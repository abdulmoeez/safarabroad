import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageHero } from "./PageHero-C6fjSLbT.mjs";
import { C as ContactForm } from "./ContactForm-C-2SLXLC.mjs";
import { c as contact } from "./router-CkLg1krV.mjs";
import "../_libs/seroval.mjs";
import { c as Mail, C as Clock, a as Phone, h as MessageCircle, b as MapPin } from "../_libs/lucide-react.mjs";
import "./server-CS4ss4hl.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "./contact-schema-C26FVkJc.mjs";
import "../_libs/zod.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
function Contact() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { eyebrow: "Get in touch", title: "Let's plan your next journey.", subtitle: "With teams in Lahore and Hamilton, Ontario — we're on the ground in Pakistan and Canada, ready to guide you honestly." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeCard, { label: contact.pakistan.label, phone: contact.pakistan.phone, phoneHref: contact.pakistan.phoneHref, whatsappHref: contact.pakistan.whatsappHref, address: contact.pakistan.address }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeCard, { label: contact.canada.label, phone: contact.canada.phone, phoneHref: contact.canada.phoneHref, address: contact.canada.address }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, {}), title: "Email", value: contact.email, href: contact.emailHref }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(InfoCard, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, {}), title: "Office hours", value: contact.officeHours })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ContactForm, {}) })
    ] })
  ] });
}
function OfficeCard({
  label,
  phone,
  phoneHref,
  whatsappHref,
  address
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-gold", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: phoneHref, className: "flex items-start gap-3 transition-colors hover:text-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-navy text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: phone })
        ] })
      ] }),
      whatsappHref && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: whatsappHref, className: "flex items-start gap-3 transition-colors hover:text-gold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-navy text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "WhatsApp" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: phone })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-navy text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: address })
        ] })
      ] })
    ] })
  ] });
}
function InfoCard({
  icon,
  title,
  value,
  href
}) {
  const inner = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-gold/50", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "grid h-11 w-11 flex-shrink-0 place-items-center rounded-lg bg-navy text-gold", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 font-medium text-foreground", children: value })
    ] })
  ] });
  return href ? /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, children: inner }) : inner;
}
export {
  Contact as component
};
