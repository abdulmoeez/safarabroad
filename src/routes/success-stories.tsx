import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/PageHero";
import { Star } from "lucide-react";

const stories = [
  { name: "Hamza A.", country: "Canada 🇨🇦", program: "MSc Computer Science, University of Waterloo", quote: "Safar Abroad walked me through every form. My visa was approved on the first attempt and I'm now in my second semester at Waterloo." },
  { name: "Fatima R.", country: "Australia 🇦🇺", program: "Bachelor of Nursing, Monash University", quote: "From shortlisting to landing in Melbourne, the team made every step calm and clear. I never felt alone in the process." },
  { name: "Ahmed K.", country: "Canada 🇨🇦", program: "Express Entry — PR approved in 8 months", quote: "Honest assessment up front and a flawlessly prepared file. CRS strategy worked exactly as they predicted." },
  { name: "Bilal S.", country: "UK 🇬🇧", program: "MBA, University of Edinburgh", quote: "Chevening assistance, mock interviews, and post-arrival support — the whole package. Highly recommended." },
  { name: "Maria & Tariq", country: "Canada 🇨🇦", program: "Visit Visa — daughter's graduation", quote: "We had been refused twice by other consultants. Safar Abroad rebuilt our file properly and we got approved within 5 weeks." },
  { name: "Usman J.", country: "Germany 🇩🇪", program: "EU Blue Card — Senior Software Engineer", quote: "ZAB recognition, employer search guidance and visa filing — handled end to end. I landed in Berlin within 6 months." },
];

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Success Stories — Real Students & Migrants | Safar Abroad" },
      { name: "description", content: "Read genuine stories from students admitted to top universities and professionals who migrated abroad with Safar Abroad." },
    ],
    links: [{ rel: "canonical", href: "/success-stories" }],
  }),
  component: Stories,
});

function Stories() {
  return (
    <>
      <PageHero eyebrow="Success stories" title="Real journeys. Real outcomes." subtitle="A small selection of the students, families and pilgrims we've had the privilege to serve over the years." />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <div key={s.name + s.program} className="soft-card flex flex-col p-7">
              <div className="flex gap-0.5 text-gold">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <p className="mt-5 flex-1 text-sm leading-relaxed text-foreground/85">"{s.quote}"</p>
              <div className="mt-6 border-t border-border pt-4">
                <div className="font-semibold text-navy">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.program}</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold">{s.country}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
