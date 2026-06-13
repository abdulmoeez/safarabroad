import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { visitCountries, type VisitCountry } from "../data/content";
import { ContactForm } from "../components/ContactForm";
import { Check, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/visit-visas/$country")({
  loader: ({ params }) => {
    const country = visitCountries.find((c) => c.slug === params.country);
    if (!country) throw notFound();
    return { country };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.country;
    if (!c) return { meta: [{ title: "Visit Visa — Safar Abroad" }] };
    return {
      meta: [
        { title: `${c.name} Visit Visa — Requirements, Fees & Processing | Safar Abroad` },
        { name: "description", content: `Apply for a ${c.name} visit visa with Safar Abroad. Documentation, fees (${c.fee}) and processing details.` },
      ],
      links: [{ rel: "canonical", href: `/visit-visas/${c.slug}` }],
    };
  },
  component: VisitCountry,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Country not found</h1>
      <Link to="/visit-visas" className="mt-4 inline-block text-gold">← Back to visit visas</Link>
    </div>
  ),
});

function VisitCountry() {
  const { country: c } = Route.useLoaderData() as { country: VisitCountry };
  return (
    <>
      <section className="hero-bg relative overflow-hidden text-primary-foreground">
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <Link to="/visit-visas" className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-gold"><ArrowLeft className="h-4 w-4" /> All visit visas</Link>
          <div className="mt-6 flex items-center gap-4"><span className="text-5xl">{c.flag}</span><p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Visit visa</p></div>
          <h1 className="mt-2 font-display text-4xl font-semibold md:text-6xl">{c.name} Visit Visa</h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <div className="grid gap-5 sm:grid-cols-2">
            <Box label="Processing time" value={c.processing} />
            <Box label="Government fees" value={c.fee} />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">Eligible purposes</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {c.purpose.map((p) => <li key={p} className="flex items-start gap-2.5 text-sm text-foreground/85"><Check className="mt-0.5 h-4 w-4 text-gold" />{p}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">Documents required</h2>
            <ul className="mt-4 space-y-2.5">
              {c.documents.map((d) => <li key={d} className="flex items-start gap-2.5 text-sm text-foreground/85"><Check className="mt-0.5 h-4 w-4 text-gold" />{d}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">Our process</h2>
            <ol className="mt-4 space-y-4">
              {["Free eligibility assessment", "Document collection & file building", "Form filling & embassy submission", "Interview prep (if required)", "Passport collection & briefing"].map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-navy font-semibold text-gold">{i + 1}</span>
                  <p className="pt-1 text-sm text-foreground/85">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start"><ContactForm compact /></aside>
      </section>
    </>
  );
}

function Box({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1.5 font-display text-base font-semibold text-navy">{value}</div>
    </div>
  );
}
