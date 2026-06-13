import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageHero } from "./PageHero-C6fjSLbT.mjs";
import { S as Star } from "../_libs/lucide-react.mjs";
const stories = [{
  name: "Hamza A.",
  country: "Canada 🇨🇦",
  program: "MSc Computer Science, University of Waterloo",
  quote: "Safar Abroad walked me through every form. My visa was approved on the first attempt and I'm now in my second semester at Waterloo."
}, {
  name: "Fatima R.",
  country: "Australia 🇦🇺",
  program: "Bachelor of Nursing, Monash University",
  quote: "From shortlisting to landing in Melbourne, the team made every step calm and clear. I never felt alone in the process."
}, {
  name: "Ahmed K.",
  country: "Canada 🇨🇦",
  program: "Express Entry — PR approved in 8 months",
  quote: "Honest assessment up front and a flawlessly prepared file. CRS strategy worked exactly as they predicted."
}, {
  name: "Bilal S.",
  country: "UK 🇬🇧",
  program: "MBA, University of Edinburgh",
  quote: "Chevening assistance, mock interviews, and post-arrival support — the whole package. Highly recommended."
}, {
  name: "Maria & Tariq",
  country: "Canada 🇨🇦",
  program: "Visit Visa — daughter's graduation",
  quote: "We had been refused twice by other consultants. Safar Abroad rebuilt our file properly and we got approved within 5 weeks."
}, {
  name: "Usman J.",
  country: "Germany 🇩🇪",
  program: "EU Blue Card — Senior Software Engineer",
  quote: "ZAB recognition, employer search guidance and visa filing — handled end to end. I landed in Berlin within 6 months."
}];
function Stories() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { eyebrow: "Success stories", title: "Real journeys. Real outcomes.", subtitle: "A small selection of the students, families and pilgrims we've had the privilege to serve over the years." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto max-w-7xl px-6 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: stories.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "soft-card flex flex-col p-7", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 text-gold", children: Array.from({
        length: 5
      }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 fill-current" }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-5 flex-1 text-sm leading-relaxed text-foreground/85", children: [
        '"',
        s.quote,
        '"'
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 border-t border-border pt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-navy", children: s.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: s.program }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 text-xs font-semibold uppercase tracking-wider text-gold", children: s.country })
      ] })
    ] }, s.name + s.program)) }) })
  ] });
}
export {
  Stories as component
};
