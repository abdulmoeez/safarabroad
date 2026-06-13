import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./server-CS4ss4hl.mjs";
import { c as contactFormSchema } from "./contact-schema-C26FVkJc.mjs";
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const submitContactForm = createServerFn({
  method: "POST"
}).inputValidator(contactFormSchema).handler(createSsrRpc("51496c6ca2b5055341948a46205d4083f7301883d1e1b16d00d2abd04c02d91c"));
const interests = [
  { value: "study", label: "Study Abroad" },
  { value: "visit", label: "Visit Visa" },
  { value: "immigration", label: "Immigration Consultancy" },
  { value: "other", label: "Other" }
];
function ContactForm({ compact = false }) {
  const [status, setStatus] = reactExports.useState("idle");
  const [errors, setErrors] = reactExports.useState({});
  const [submitError, setSubmitError] = reactExports.useState(null);
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const parsed = contactFormSchema.safeParse(data);
    if (!parsed.success) {
      const fieldErrors = {};
      parsed.error.issues.forEach((i) => {
        if (i.path[0]) fieldErrors[String(i.path[0])] = i.message;
      });
      setErrors(fieldErrors);
      setSubmitError(null);
      setStatus("error");
      return;
    }
    setErrors({});
    setSubmitError(null);
    setStatus("sending");
    try {
      await submitContactForm({ data: parsed.data });
      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error(error);
      setSubmitError(
        error instanceof Error ? error.message : "Unable to send your request right now. Please try again or contact us directly."
      );
      setStatus("error");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: `rounded-2xl border border-border bg-card p-6 shadow-sm ${compact ? "" : "md:p-8"}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-semibold text-navy", children: "Request a Free Consultation" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Tell us about your goal — we'll respond within one business day." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Full Name", name: "name", placeholder: "e.g. Ayesha Khan", error: errors.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Phone", name: "phone", type: "tel", placeholder: "+92 331 9648137", error: errors.phone }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", name: "email", type: "email", placeholder: "you@example.com", error: errors.email, className: "md:col-span-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Interested In" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { name: "interest", defaultValue: "study", className: "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30", children: interests.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: i.value, children: i.label }, i.value)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Message (optional)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "message", rows: 4, placeholder: "Share any details that help us guide you better.", className: "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "submit",
        disabled: status === "sending",
        className: "btn-gold mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70",
        children: status === "sending" ? "Sending..." : "Send Request"
      }
    ),
    status === "sent" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground", children: "Thank you! We've received your request and will reach out shortly." }),
    submitError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive", children: submitError })
  ] });
}
function Field({ label, name, type = "text", placeholder, error, className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        name,
        type,
        placeholder,
        className: "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
      }
    ),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-destructive", children: error })
  ] });
}
export {
  ContactForm as C
};
