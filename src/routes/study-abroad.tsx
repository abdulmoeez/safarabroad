import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { PageHero } from "../components/PageHero";
import { studyCountries } from "../data/content";
import { ArrowRight, GraduationCap, Trophy, BookOpen, Briefcase } from "lucide-react";

export const Route = createFileRoute("/study-abroad")({
  head: () => ({
    meta: [
      { title: "Study Abroad — Universities, Scholarships & Student Visas | Safar Abroad" },
      { name: "description", content: "Study in Canada, Australia, UK, USA and Germany. End-to-end support from admission to visa to landing." },
      { property: "og:title", content: "Study Abroad with Safar Abroad" },
      { property: "og:description", content: "University admissions, scholarships and student visas — guided by experienced counsellors." },
    ],
    links: [{ rel: "canonical", href: "/study-abroad" }],
  }),
  component: StudyAbroadLayout,
});

function StudyAbroadLayout() {
  const matches = useMatches();
  const isLeaf = matches.some((m) => m.routeId === "/study-abroad/$country");
  if (isLeaf) return <Outlet />;

  return (
    <>
      <PageHero
        eyebrow="Study abroad"
        title="Your global degree starts here."
        subtitle="From shortlisting universities to packing your bags — our counsellors handle every step of your study-abroad journey across the world's top destinations."
      />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {studyCountries.map((c) => (
            <Link key={c.slug} to="/study-abroad/$country" params={{ country: c.slug }} className="soft-card group p-7">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{c.flag}</span>
                <h3 className="font-display text-xl font-semibold text-navy">{c.name}</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{c.tagline}</p>
              <p className="mt-3 text-sm font-medium text-foreground/80">{c.tuition}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">View destination <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-semibold text-navy">How we help you get there</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { i: <GraduationCap className="h-5 w-5" />, t: "Profile assessment", d: "Free 1-on-1 evaluation of your academics, budget and goals." },
              { i: <BookOpen className="h-5 w-5" />, t: "University shortlisting", d: "We match you with 5–8 universities across reach, target and safe options." },
              { i: <Trophy className="h-5 w-5" />, t: "Scholarship hunt", d: "We identify every scholarship you qualify for and help you apply." },
              { i: <Briefcase className="h-5 w-5" />, t: "Visa & landing", d: "Documentation, mock interview, pre-departure briefing and airport pickup arrangements." },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl border border-border bg-card p-6">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-gold">{x.i}</div>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">{x.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
