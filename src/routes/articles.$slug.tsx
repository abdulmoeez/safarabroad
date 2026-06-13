import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articles, type Article } from "../data/articles";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";

export const Route = createFileRoute("/articles/$slug")({
  loader: ({ params }) => {
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    if (!a) {
      return { meta: [{ title: "Article not found — Safar Abroad" }] };
    }
    return {
      meta: [
        { title: `${a.title} | Safar Abroad` },
        { name: "description", content: a.excerpt },
        { name: "author", content: a.author },
        { property: "article:published_time", content: a.date },
        { property: "article:section", content: a.category },
        { property: "og:type", content: "article" },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.excerpt },
      ],
      links: [{ rel: "canonical", href: `/articles/${a.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <h1 className="font-display text-3xl font-semibold text-navy">Article not found</h1>
      <p className="mt-3 text-muted-foreground">The article you're looking for doesn't exist or was moved.</p>
      <Link to="/articles" className="btn-gold mt-6 inline-flex rounded-full px-6 py-2.5 text-sm font-semibold">Back to articles</Link>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <h1 className="font-display text-2xl font-semibold text-navy">Couldn't load article</h1>
      <p className="mt-3 text-sm text-muted-foreground">{error.message}</p>
      <button onClick={reset} className="btn-gold mt-6 inline-flex rounded-full px-6 py-2.5 text-sm font-semibold">Try again</button>
    </div>
  ),
  component: ArticleDetail,
});

function ArticleDetail() {
  const { article } = Route.useLoaderData();
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Link to="/articles" className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
            <ArrowLeft className="h-3.5 w-3.5" /> All articles
          </Link>
          <span className="mt-6 inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">{article.category}</span>
          <h1 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl">{article.title}</h1>
          <p className="mt-5 text-lg text-white/80">{article.excerpt}</p>
          <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-white/70">
            <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-gold" /> {article.author}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-gold" /> {new Date(article.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-gold" /> {article.read}</span>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-6 py-16">
        <div className="space-y-5 text-foreground/90 leading-relaxed">
          {article.body.map((b: Article["body"][number], i: number) => {
            if (b.type === "h2") return <h2 key={i} className="mt-10 font-display text-2xl font-semibold text-navy">{b.text}</h2>;
            if (b.type === "h3") return <h3 key={i} className="mt-8 font-display text-xl font-semibold text-navy">{b.text}</h3>;
            if (b.type === "ul") return (
              <ul key={i} className="ml-5 list-disc space-y-2 text-foreground/85">
                {b.items?.map((it: string, j: number) => <li key={j}>{it}</li>)}
              </ul>
            );
            if (b.type === "quote") return (
              <blockquote key={i} className="my-8 border-l-4 border-gold bg-secondary/60 px-6 py-5 font-display text-lg italic text-navy">
                {b.text}
              </blockquote>
            );
            return <p key={i}>{b.text}</p>;
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-gold/40 bg-navy p-8 text-white">
          <h3 className="font-display text-xl font-semibold">Want a personal review of your profile?</h3>
          <p className="mt-2 text-sm text-white/80">Book a free 30-minute consultation with a Safar Abroad counsellor. We'll tell you exactly which pathway fits.</p>
          <Link to="/contact" className="btn-gold mt-5 inline-flex rounded-full px-6 py-2.5 text-sm font-semibold">Book free consultation</Link>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-secondary/60 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="font-display text-2xl font-semibold text-navy">Keep reading</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((a) => (
                <Link key={a.slug} to="/articles/$slug" params={{ slug: a.slug }} className="soft-card group block p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold">{a.category}</span>
                  <h3 className="mt-2 font-display text-base font-semibold text-navy group-hover:text-gold">{a.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{a.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
