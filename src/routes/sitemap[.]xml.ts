import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { studyCountries, visitCountries } from "../data/content";
// import { articles } from "../data/articles";

const BASE_URL = "";

interface SitemapEntry { path: string; changefreq?: string; priority?: string }

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.7" },
          { path: "/study-abroad", changefreq: "weekly", priority: "0.9" },
          { path: "/visit-visas", changefreq: "weekly", priority: "0.9" },
          { path: "/immigration-consultancy", changefreq: "weekly", priority: "0.9" },
          { path: "/success-stories", changefreq: "monthly", priority: "0.6" },
          // { path: "/articles", changefreq: "weekly", priority: "0.8" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          ...studyCountries.map((c) => ({ path: `/study-abroad/${c.slug}`, changefreq: "monthly", priority: "0.8" })),
          ...visitCountries.map((c) => ({ path: `/visit-visas/${c.slug}`, changefreq: "monthly", priority: "0.8" })),
          // ...articles.map((a) => ({ path: `/articles/${a.slug}`, changefreq: "monthly", priority: "0.7" })),
        ];
        const urls = entries.map((e) => `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`);
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
