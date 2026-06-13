import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Plane, Sparkles, ShieldCheck, Users, BookOpenCheck, HandshakeIcon, MessageCircle, Briefcase, Building2 } from "lucide-react";
import heroImg from "../assets/hero.jpg";
import studyImg from "../assets/study.jpg";
import visitImg from "../assets/visit.jpg";
import { ContactForm } from "../components/ContactForm";
import { contact } from "../data/contact";
import { studyCountries, visitCountries } from "../data/content";
// import { articles } from "../data/articles";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Safar Abroad — Study Abroad, Visit Visas & Immigration Consultancy" },
      { name: "description", content: "Safar Abroad is your trusted partner for university admissions abroad, visit visas to Canada/UK/USA/Australia, and licensed immigration consultancy. Honest advice, transparent pricing." },
      { property: "og:title", content: "Safar Abroad — Connecting Dreams Across Borders" },
      { property: "og:description", content: "Study abroad, visit visas and expert immigration consultancy for Pakistani families." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  // const latestArticles = articles.slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-deep text-primary-foreground">
        <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/30" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 md:py-36 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              <Sparkles className="h-3.5 w-3.5" /> Connecting Dreams Across Borders
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
              Your trusted partner for <span className="gold-text">Study Abroad</span>, Visit Visas & Immigration.
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/80 md:text-lg">
              From university admissions in Canada and Australia to skilled-worker visas for the UK and Germany — we guide you through every step with honesty, expertise and care.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
                Free Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={contact.pakistan.whatsappHref} className="btn-outline-light inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 text-sm">
              <Stat n="12+" l="Years guiding" />
              <Stat n="2,500+" l="Happy clients" />
              <Stat n="20+" l="Destinations" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <SectionHeading eyebrow="What we do" title="Three journeys. One trusted partner." subtitle="Whether you're chasing a global degree, planning a family visit abroad, or migrating for work and PR — we cover the entire journey under one roof." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <ServiceCard
            icon={<GraduationCap className="h-6 w-6" />}
            title="Study Abroad"
            desc="University admissions, scholarships and student visas for Canada, Australia, UK, USA and Germany."
            href="/study-abroad"
            img={studyImg}
          />
          <ServiceCard
            icon={<Plane className="h-6 w-6" />}
            title="Visit Visas"
            desc="Tourist, family and business visit visas with end-to-end documentation support."
            href="/visit-visas"
            img={visitImg}
          />
          <ServiceCard
            icon={<Briefcase className="h-6 w-6" />}
            title="Immigration Consultancy"
            desc="Skilled worker visas, PR pathways and family sponsorship — honestly assessed and expertly filed."
            href="/immigration-consultancy"
            img={studyImg}
          />
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-secondary/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Why Safar Abroad" title="Built on trust. Backed by results." subtitle="We don't sell visas — we build long-term relationships with families who trust us across generations of journeys." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { i: <BookOpenCheck className="h-5 w-5" />, t: "University Partnerships", d: "Direct relationships with recognized institutions across 5 continents." },
              { i: <ShieldCheck className="h-5 w-5" />, t: "End-to-End Visa Guidance", d: "From documentation to interview prep — nothing left to chance." },
              { i: <Users className="h-5 w-5" />, t: "Experienced Team", d: "Certified counsellors with 12+ years of regional experience." },
              { i: <HandshakeIcon className="h-5 w-5" />, t: "Transparent Process", d: "Itemized quotes, no hidden fees, written agreements for every engagement." },
              { i: <Building2 className="h-5 w-5" />, t: "Canada Office Presence", d: "With an office in Hamilton, Ontario, we combine on-the-ground Canadian insight with dedicated support from Lahore — a partnership Pakistani families can rely on." },
              { i: <MessageCircle className="h-5 w-5" />, t: "Round-the-clock Support", d: "WhatsApp, phone and in-person — we stay reachable throughout your journey." },
            ].map((x) => (
              <div key={x.t} className="soft-card p-7">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold">{x.i}</div>
                <h3 className="mt-5 font-display text-lg font-semibold text-navy">{x.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDY DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Study abroad" title="Popular destinations" subtitle="Explore the countries our students are choosing in 2026." className="max-w-2xl" />
          <Link to="/study-abroad" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {studyCountries.map((c) => (
            <Link
              key={c.slug}
              to="/study-abroad/$country"
              params={{ country: c.slug }}
              className="soft-card group flex flex-col p-6"
            >
              <span className="text-3xl">{c.flag}</span>
              <h3 className="mt-3 font-display text-lg font-semibold text-navy">{c.name}</h3>
              <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{c.tagline}</p>
              <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-wider text-gold opacity-0 transition-opacity group-hover:opacity-100">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* IMMIGRATION STRIP */}
      <section className="relative overflow-hidden bg-navy text-primary-foreground">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep to-navy/70" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Immigration Consultancy</p>
            <h2 className="mt-3 font-display text-3xl font-semibold md:text-5xl">Skilled, PR & work-visa pathways — honestly assessed.</h2>
            <p className="mt-5 max-w-lg text-white/75">
              Express Entry, Australian Skilled Migration, UK Skilled Worker, German Blue Card, US employment routes — we shortlist what realistically fits your profile, not what pays us most.
            </p>
            <Link to="/immigration-consultancy" className="btn-gold mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">
              Explore Pathways <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { c: "🇨🇦 Canada", r: "Express Entry · PNP" },
              { c: "🇦🇺 Australia", r: "Skilled 189 / 190" },
              { c: "🇬🇧 United Kingdom", r: "Skilled Worker · HCWV" },
              { c: "🇩🇪 Germany", r: "EU Blue Card · Chancenkarte" },
            ].map((p) => (
              <div key={p.c} className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur">
                <div className="font-display text-lg font-semibold text-gold">{p.c}</div>
                <p className="mt-1 text-sm text-white/75">{p.r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES — hidden for now
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Articles & guides" title="Latest from our blog" subtitle="Honest, in-depth guides written by our counsellors — updated for 2026 immigration rules." className="max-w-2xl" />
          <Link to="/articles" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {latestArticles.map((a) => (
            <Link key={a.slug} to="/articles/$slug" params={{ slug: a.slug }} className="soft-card group block overflow-hidden">
              <div className="aspect-[16/10] bg-gradient-to-br from-navy via-navy/80 to-gold/30" />
              <div className="p-6">
                <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy">{a.category}</span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-navy group-hover:text-gold">{a.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      */}

      {/* CONTACT */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Get in touch" title="Start your journey today." subtitle="Tell us where you want to go — study, visit or immigrate — and we'll put together a clear, honest plan within 24 hours." />
          <div className="mt-8 space-y-5 text-sm">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-gold">{contact.pakistan.label}</div>
              <div className="mt-2 flex items-center gap-3 text-foreground/80"><span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold">📞</span>{contact.pakistan.phone}</div>
              <div className="mt-2 flex items-center gap-3 text-foreground/80"><span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold">📍</span>{contact.pakistan.address}</div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-gold">{contact.canada.label}</div>
              <div className="mt-2 flex items-center gap-3 text-foreground/80"><span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold">📞</span>{contact.canada.phone}</div>
              <div className="mt-2 flex items-center gap-3 text-foreground/80"><span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold">📍</span>{contact.canada.address}</div>
            </div>
            <div className="flex items-center gap-3 text-foreground/80"><span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold">✉️</span>{contact.email}</div>
            <div className="flex items-center gap-3 text-foreground/80"><span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold">🕐</span>Office hours: {contact.officeHours}</div>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {visitCountries.slice(0, 4).map((v) => (
              <Link key={v.slug} to="/visit-visas/$country" params={{ country: v.slug }} className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-gold/50 hover:text-navy">
                {v.flag} {v.name} Visit Visa
              </Link>
            ))}
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-gold">{n}</div>
      <div className="text-xs uppercase tracking-wider text-white/60">{l}</div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle, className = "" }: { eyebrow?: string; title: string; subtitle?: string; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{eyebrow}</p>}
      <h2 className="mt-3 font-display text-3xl font-semibold text-navy md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function ServiceCard({ icon, title, desc, href, img }: { icon: React.ReactNode; title: string; desc: string; href: "/study-abroad" | "/visit-visas" | "/immigration-consultancy"; img: string }) {
  return (
    <Link to={href} className="soft-card group overflow-hidden">
      <div className="relative h-44 overflow-hidden">
        <img src={img} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
        <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-lg bg-gold text-navy">{icon}</span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-navy">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">Learn more <ArrowRight className="h-4 w-4" /></span>
      </div>
    </Link>
  );
}
