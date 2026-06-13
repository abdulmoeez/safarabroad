import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "../components/PageHero";
import { articles } from "../data/articles";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export const Route = createFileRoute("/articles")({
  head: () => ({
    meta: [
      { title: "Articles — Study Abroad, Visa & Immigration Guides | Safar Abroad" },
      { name: "description", content: "In-depth articles on student visas, work permits, PR pathways and immigration consultancy for Pakistani applicants. Updated for 2026." },
      { property: "og:title", content: "Safar Abroad Articles" },
      { property: "og:description", content: "Honest, expert-written guides on studying and migrating abroad from Pakistan." },
    ],
    links: [{ rel: "canonical", href: "/articles" }],
  }),
  component: ArticlesIndex,
});

function ArticlesIndex() {
  return (
    <>
      <PageHero
        eyebrow="Articles & guides"
        title="Plainly written guides to help you decide."
        subtitle="Practical, up-to-date articles on student visas, work permits and immigration pathways — written by our licensed counsellors."
      />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.slug}
              to="/articles/$slug"
              params={{ slug: a.slug }}
              className="soft-card group block overflow-hidden"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-navy via-navy/80 to-gold/30" />
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded-full bg-secondary px-2.5 py-1 font-semibold uppercase tracking-wider text-navy">{a.category}</span>
                  <span className="inline-flex items-center gap-1 text-muted-foreground"><Clock className="h-3 w-3" /> {a.read}</span>
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold leading-snug text-navy group-hover:text-gold">{a.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{a.excerpt}</p>
                <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-gold">Read <ArrowRight className="h-4 w-4" /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
