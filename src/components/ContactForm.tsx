import { useState } from "react";

import { submitContactForm } from "../lib/api/contact.functions";
import { contactFormSchema } from "../lib/contact-schema";

const interests = [
  { value: "study", label: "Study Abroad" },
  { value: "visit", label: "Visit Visa" },
  { value: "immigration", label: "Immigration Consultancy" },
  { value: "other", label: "Other" },
] as const;

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const parsed = contactFormSchema.safeParse(data);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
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
        error instanceof Error
          ? error.message
          : "Unable to send your request right now. Please try again or contact us directly.",
      );
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className={`rounded-2xl border border-border bg-card p-6 shadow-sm ${compact ? "" : "md:p-8"}`}>
      <h3 className="font-display text-2xl font-semibold text-navy">Request a Free Consultation</h3>
      <p className="mt-1 text-sm text-muted-foreground">Tell us about your goal — we'll respond within one business day.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label="Full Name" name="name" placeholder="e.g. Ayesha Khan" error={errors.name} />
        <Field label="Phone" name="phone" type="tel" placeholder="+92 331 9648137" error={errors.phone} />
        <Field label="Email" name="email" type="email" placeholder="you@example.com" error={errors.email} className="md:col-span-2" />
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Interested In</label>
          <select name="interest" defaultValue="study" className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30">
            {interests.map((i) => (
              <option key={i.value} value={i.value}>{i.label}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message (optional)</label>
          <textarea name="message" rows={4} placeholder="Share any details that help us guide you better." className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-gold mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "sending" ? "Sending..." : "Send Request"}
      </button>

      {status === "sent" && (
        <p className="mt-4 rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">
          Thank you! We've received your request and will reach out shortly.
        </p>
      )}
      {submitError && (
        <p className="mt-4 rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          {submitError}
        </p>
      )}
    </form>
  );
}

function Field({ label, name, type = "text", placeholder, error, className = "" }: { label: string; name: string; type?: string; placeholder?: string; error?: string; className?: string }) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
