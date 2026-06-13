import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "../components/PageHero";
import { ContactForm } from "../components/ContactForm";
import {
  Award,
  Calendar,
  Check,
  Eye,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Plane,
  Scale,
  Shield,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Safar Abroad Education & Migration Services" },
      {
        name: "description",
        content:
          "SafarAbroad Education and Migration Services helps students, professionals, and families navigate international education, visa, and immigration opportunities with transparent advice and reliable support.",
      },
      { property: "og:title", content: "About Us — Safar Abroad" },
      {
        property: "og:description",
        content:
          "Guiding futures beyond borders — learn about our mission, services, and commitment to honest, personalized guidance.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const services = [
  {
    icon: <GraduationCap className="h-5 w-5" />,
    title: "Study Abroad Services",
    intro:
      "We assist students in securing admissions at colleges and universities across leading international destinations.",
    items: [
      "University & College Selection",
      "Admission Applications",
      "Statement of Purpose (SOP) Guidance",
      "Student Visa Applications",
      "Application Review",
      "Pre-Departure Guidance",
    ],
    destinations: ["Canada", "Australia", "United Kingdom", "United States", "Germany", "New Zealand"],
    footer:
      "Our goal is to help students make informed educational decisions that support both their academic and career aspirations.",
  },
  {
    icon: <Globe2 className="h-5 w-5" />,
    title: "Visitor Visa Services",
    intro:
      "Whether you're travelling for tourism, family visits, business purposes, or special occasions, we provide professional support throughout the visa application process.",
    items: [
      "Canada Visitor Visa",
      "Australia Visitor Visa",
      "UK Visitor Visa",
      "USA Visitor Visa",
      "Tourist Visa Applications",
      "Family Visit Applications",
      "Business Visit Applications",
    ],
    footer:
      "Our team helps clients prepare complete and well-organized applications while ensuring they understand each step of the process.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Immigration Services",
    intro:
      "For individuals and families seeking long-term opportunities abroad, we provide guidance on immigration pathways and application preparation.",
    items: [
      "Skilled Immigration Pathways",
      "Permanent Residency Guidance",
      "Work Permit Support",
      "Immigration Assessments",
      "Profile Evaluation",
      "Application Preparation",
    ],
    footer:
      "We focus on providing clear information and realistic guidance so clients can make informed decisions about their future.",
  },
  {
    icon: <Calendar className="h-5 w-5" />,
    title: "Visa Appointment Assistance",
    intro:
      "Securing visa appointments can often be confusing and time-consuming. Our appointment assistance services help clients navigate booking systems and prepare for upcoming visa submissions.",
    items: [
      "Visa Appointment Booking Guidance",
      "Document Checklists",
      "Application Review",
      "Interview Preparation Support",
      "Travel Planning Assistance",
    ],
  },
];

const whyChoose = [
  {
    icon: <Users className="h-5 w-5" />,
    title: "Personalized Support",
    description:
      "Every client has unique goals and circumstances. We provide tailored guidance based on your specific profile and objectives.",
  },
  {
    icon: <Scale className="h-5 w-5" />,
    title: "Transparent Process",
    description: "We believe in honest communication, clear expectations, and straightforward advice.",
  },
  {
    icon: <Award className="h-5 w-5" />,
    title: "Professional Standards",
    description:
      "Our team follows a structured approach to ensure applications are prepared accurately and professionally.",
  },
  {
    icon: <Plane className="h-5 w-5" />,
    title: "End-to-End Assistance",
    description:
      "From your first consultation to the final submission of your application, we remain available to support you throughout the process.",
  },
  {
    icon: <HeartHandshake className="h-5 w-5" />,
    title: "Long-Term Relationships",
    description:
      "Many of our clients return for additional services and refer friends and family because of the trust we work hard to earn.",
  },
];

const values = [
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Integrity",
    description: "Providing honest advice and ethical guidance at every stage.",
  },
  {
    icon: <Eye className="h-5 w-5" />,
    title: "Transparency",
    description: "Clear communication and realistic expectations.",
  },
  {
    icon: <Award className="h-5 w-5" />,
    title: "Excellence",
    description: "Delivering professional service with attention to detail.",
  },
  {
    icon: <Check className="h-5 w-5" />,
    title: "Accountability",
    description: "Taking responsibility for the quality of our work.",
  },
  {
    icon: <HeartHandshake className="h-5 w-5" />,
    title: "Respect",
    description: "Treating every client with professionalism, fairness, and care.",
  },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Guiding Futures Beyond Borders"
        subtitle="At SafarAbroad Education and Migration Services, we help students, professionals, and families navigate international opportunities with confidence."
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl space-y-5 text-foreground/85 leading-relaxed">
          <p>
            Whether you're pursuing higher education abroad, applying for a visitor visa, exploring immigration
            pathways, or seeking professional guidance through a complex application process, our team is committed to
            providing transparent advice and reliable support from start to finish.
          </p>
          <p>
            We understand that every application represents a major life decision. That's why we focus on accuracy,
            honesty, and personalized service at every stage of your journey.
          </p>
        </div>
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="space-y-5 text-foreground/85 leading-relaxed">
              <h2 className="font-display text-3xl font-semibold text-navy">Who We Are</h2>
              <p>
                SafarAbroad Education and Migration Services was established with a clear purpose: to make global
                opportunities more accessible for individuals and families across Pakistan.
              </p>
              <p>
                We specialize in international education consulting, visa services, immigration guidance, and
                application support for clients seeking opportunities abroad.
              </p>
              <p>
                Our team works with students, graduates, skilled professionals, families, and travelers who are looking
                to build a better future through education, international mobility, and global career opportunities.
              </p>
              <p>
                We believe that professional guidance should be honest, practical, and focused on long-term success—not
                unrealistic promises.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="soft-card p-6 sm:col-span-2">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-gold">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">Our Mission</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  To provide accessible, transparent, and professional education, visa, and immigration services that
                  help individuals and families pursue opportunities around the world.
                </p>
              </div>
              <div className="soft-card p-6 sm:col-span-2">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-gold">
                  <Globe2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">Our Vision</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  To become one of Pakistan's most trusted education and migration consultancies by helping clients
                  achieve their international goals through expert guidance and exceptional service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display text-3xl font-semibold text-navy">What We Do</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Comprehensive support across education, travel, immigration, and visa appointment services.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-border bg-card p-7">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold">{s.icon}</div>
              <h3 className="mt-5 font-display text-lg font-semibold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.intro}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-navy/70">Our services include</p>
              <ul className="mt-3 space-y-2 text-sm">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              {s.destinations && (
                <>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-navy/70">
                    Popular destinations include
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.destinations.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-foreground/80"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </>
              )}
              {s.footer && <p className="mt-5 text-sm text-muted-foreground">{s.footer}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-semibold text-navy">Why Choose SafarAbroad?</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((x) => (
              <div key={x.title} className="soft-card p-7">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold">{x.icon}</div>
                <h3 className="mt-5 font-display text-lg font-semibold text-navy">{x.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{x.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display text-3xl font-semibold text-navy">Our Values</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-border bg-card p-6">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-gold">{v.icon}</div>
              <h3 className="mt-4 font-display text-base font-semibold text-navy">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-12">
        <div className="rounded-2xl border border-gold/40 bg-navy p-10 text-center text-white">
          <h2 className="font-display text-3xl font-semibold">Start Your Journey With Confidence</h2>
          <p className="mt-4 text-white/80">
            Whether you're planning to study abroad, visit loved ones, explore immigration opportunities, or prepare a
            visa application, SafarAbroad Education and Migration Services is here to guide you every step of the way.
          </p>
          <p className="mt-4 font-display text-lg font-semibold text-gold">
            Global Opportunities. Trusted Guidance. Better Futures.
          </p>
          <Link to="/contact" className="btn-gold mt-7 inline-flex items-center rounded-full px-7 py-3 text-sm font-semibold">
            Get in touch
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold text-navy">Let's talk</h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Share your goals with us — whether you're a student exploring options, a family applying for a visit
              visa, or a professional planning to migrate. We're here to help from your first consultation onward.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
