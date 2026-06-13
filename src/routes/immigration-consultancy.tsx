import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "../components/PageHero";
import { Check, FileCheck2, Globe2, Scale, ShieldCheck, Users } from "lucide-react";

export const Route = createFileRoute("/immigration-consultancy")({
  head: () => ({
    meta: [
      { title: "Immigration Consultancy — Work, Skilled & PR Visas | Safar Abroad" },
      { name: "description", content: "End-to-end immigration consultancy for Pakistanis: skilled worker visas, PR pathways, family sponsorship and work permits for Canada, Australia, UK, Germany and more." },
      { property: "og:title", content: "Immigration Consultancy — Safar Abroad" },
      { property: "og:description", content: "Trusted, transparent immigration consultancy. We assess your profile honestly and only recommend pathways that fit." },
    ],
    links: [{ rel: "canonical", href: "/immigration-consultancy" }],
  }),
  component: ImmigrationConsultancy,
});

const pathways = [
  { country: "Canada", flag: "🇨🇦", routes: ["Express Entry (FSW / CEC)", "Provincial Nominee Program", "Spousal & Family Sponsorship", "LMIA-backed Work Permits"] },
  { country: "Australia", flag: "🇦🇺", routes: ["Skilled Independent (189)", "Skilled Nominated (190)", "Employer-Sponsored (482 / 186)", "Partner Visas (820/801)"] },
  { country: "United Kingdom", flag: "🇬🇧", routes: ["Skilled Worker Visa", "Health & Care Worker Visa", "Global Talent", "Dependant & Family Visas"] },
  { country: "Germany", flag: "🇩🇪", routes: ["EU Blue Card", "Chancenkarte (Opportunity Card)", "Job Seeker Visa", "Family Reunification"] },
  { country: "USA", flag: "🇺🇸", routes: ["EB-2 / EB-3 Employment", "H-1B Specialty Occupation", "L-1 Intra-company Transfer", "Family-based Green Cards"] },
  { country: "UAE & GCC", flag: "🇦🇪", routes: ["Golden Visa (10-year)", "Employment Permits", "Investor & Business Visas", "Family Sponsorship"] },
];

const steps = [
  { n: "01", t: "Free eligibility assessment", d: "We review your education, work experience, language scores and family situation against current immigration rules." },
  { n: "02", t: "Pathway recommendation", d: "We shortlist 2–3 realistic visa routes — never push the most expensive one. You get an honest, written assessment." },
  { n: "03", t: "Document preparation", d: "ECA / qualification recognition, IELTS/PTE planning, employment references, proof of funds — handled end to end." },
  { n: "04", t: "Application filing", d: "Express Entry profile, EOI, or direct application — filed correctly the first time with full documentation." },
  { n: "05", t: "Post-decision support", d: "Visa stamping, pre-departure briefing, settlement guidance, and help with onward family sponsorship." },
];

function ImmigrationConsultancy() {
  return (
    <>
      <PageHero
        eyebrow="Immigration Consultancy"
        title="Honest immigration advice. Real pathways. No false promises."
        subtitle="We assess your profile against current immigration rules and recommend only the routes you actually qualify for — across Canada, Australia, UK, Germany, USA and the GCC."
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { i: <ShieldCheck className="h-5 w-5" />, t: "Licensed consultants", d: "Our team works with ICCRC-registered associates in Canada and MARA-licensed agents in Australia." },
            { i: <Scale className="h-5 w-5" />, t: "Honest eligibility check", d: "If you don't qualify, we'll tell you upfront — and outline what you'd need to change to qualify in 12–24 months." },
            { i: <FileCheck2 className="h-5 w-5" />, t: "End-to-end filing", d: "ECA, language tests, EOI, principal application, biometrics and landing — handled by one team." },
            { i: <Globe2 className="h-5 w-5" />, t: "6+ destination countries", d: "Up-to-date with policy changes across Canada, Australia, UK, Germany, USA and the GCC." },
            { i: <Users className="h-5 w-5" />, t: "Family-first planning", d: "We plan your immigration around your spouse, children and long-term family-reunification goals." },
            { i: <Check className="h-5 w-5" />, t: "Transparent pricing", d: "Itemized fee structure in writing. No surprise charges, no commission-driven recommendations." },
          ].map((x) => (
            <div key={x.t} className="soft-card p-7">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold">{x.i}</div>
              <h3 className="mt-5 font-display text-lg font-semibold text-navy">{x.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-semibold text-navy">Pathways we handle</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">A snapshot of the immigration routes our consultants file most frequently for Pakistani applicants in 2026.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pathways.map((p) => (
              <div key={p.country} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{p.flag}</span>
                  <h3 className="font-display text-lg font-semibold text-navy">{p.country}</h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  {p.routes.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-foreground/85"><Check className="mt-0.5 h-4 w-4 text-gold" />{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display text-3xl font-semibold text-navy">How our process works</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-border bg-card p-6">
              <div className="font-display text-2xl font-semibold text-gold">{s.n}</div>
              <h3 className="mt-3 font-display text-base font-semibold text-navy">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="rounded-2xl border border-gold/40 bg-navy p-10 text-center text-white">
          <h2 className="font-display text-3xl font-semibold">Ready for an honest assessment?</h2>
          <p className="mt-3 text-white/80">Book a 30-minute eligibility consultation. We'll tell you which immigration routes realistically fit your profile — no commitment, no pressure.</p>
          <Link to="/contact" className="btn-gold mt-7 inline-flex items-center rounded-full px-7 py-3 text-sm font-semibold">Book free consultation</Link>
        </div>
      </section>
    </>
  );
}
