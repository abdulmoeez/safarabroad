import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { studyCountries, type StudyCountry } from "../data/content";
import { ContactForm } from "../components/ContactForm";
import { Check, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/study-abroad/$country")({
  loader: ({ params }) => {
    const country = studyCountries.find((c) => c.slug === params.country);
    if (!country) throw notFound();
    return { country };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.country;
    if (!c) return { meta: [{ title: "Study Destination — Safar Abroad" }] };
    return {
      meta: [
        { title: `Study in ${c.name} — ${c.tagline} | Safar Abroad` },
        { name: "description", content: c.intro },
        { property: "og:title", content: `Study in ${c.name}` },
        { property: "og:description", content: c.intro },
      ],
      links: [{ rel: "canonical", href: `/study-abroad/${c.slug}` }],
    };
  },
  component: CountryPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Destination not found</h1>
      <Link to="/study-abroad" className="mt-4 inline-block text-gold">← Back to study abroad</Link>
    </div>
  ),
});

function CountryPage() {
  const { country: c } = Route.useLoaderData() as { country: StudyCountry };
  return (
    <>
      <section className="hero-bg relative overflow-hidden text-primary-foreground">
        <div className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_80%_20%,oklch(0.78_0.13_80/0.5),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <Link to="/study-abroad" className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-gold"><ArrowLeft className="h-4 w-4" /> All destinations</Link>
          <div className="mt-6 flex items-center gap-4">
            <span className="text-5xl">{c.flag}</span>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Study in</p>
          </div>
          <h1 className="mt-2 font-display text-4xl font-semibold md:text-6xl">{c.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">{c.tagline}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">Why {c.name}</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">{c.intro}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {c.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/85">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold" /> {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Stat label="Tuition range" value={c.tuition} />
            <Stat label="Work rights" value={c.workRights} />
            <Stat label="PR pathway" value={c.prPathway} />
            <Stat label="Scholarships" value={c.scholarships.length + "+ programs"} />
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">Top universities</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {c.universities.map((u) => (
                <span key={u} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/85">{u}</span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">Scholarships we help with</h2>
            <ul className="mt-4 space-y-2.5 text-foreground/85">
              {c.scholarships.map((s) => (
                <li key={s} className="flex items-start gap-2.5"><Check className="mt-0.5 h-4 w-4 text-gold" /> {s}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <ContactForm compact />
        </aside>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1.5 font-display text-base font-semibold text-navy">{value}</div>
    </div>
  );
}
