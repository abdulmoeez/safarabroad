import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { PageHero } from "../components/PageHero";
import { visitCountries } from "../data/content";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/visit-visas")({
  head: () => ({
    meta: [
      { title: "Visit Visas — Canada, UK, USA, Australia | Safar Abroad" },
      { name: "description", content: "Tourist, family and business visit visas with end-to-end documentation, file building and interview prep." },
      { property: "og:title", content: "Visit Visas with Safar Abroad" },
      { property: "og:description", content: "Honest, transparent visit-visa processing for Canada, UK, USA and Australia." },
    ],
    links: [{ rel: "canonical", href: "/visit-visas" }],
  }),
  component: VisitLayout,
});

function VisitLayout() {
  const matches = useMatches();
  const isLeaf = matches.some((m) => m.routeId === "/visit-visas/$country");
  if (isLeaf) return <Outlet />;
  return (
    <>
      <PageHero
        eyebrow="Visit visas"
        title="Planning a trip abroad? We handle the paperwork."
        subtitle="From file building to interview preparation, our team guides you through every step so you can focus on the journey ahead."
      />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {visitCountries.map((c) => (
            <Link key={c.slug} to="/visit-visas/$country" params={{ country: c.slug }} className="soft-card p-7">
              <span className="text-4xl">{c.flag}</span>
              <h3 className="mt-3 font-display text-xl font-semibold text-navy">{c.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">Processing: {c.processing}</p>
              <p className="mt-1 text-sm font-medium text-foreground/80">{c.fee}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">Details <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
