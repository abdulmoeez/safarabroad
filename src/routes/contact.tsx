import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/PageHero";
import { ContactForm } from "../components/ContactForm";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { contact } from "../data/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Safar Abroad — Free Consultation" },
      { name: "description", content: "Get in touch with Safar Abroad for a free consultation on study abroad, visit visas and immigration consultancy. Offices in Lahore, Pakistan and Hamilton, Ontario, Canada." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Let's plan your next journey."
        subtitle="With teams in Lahore and Hamilton, Ontario — we're on the ground in Pakistan and Canada, ready to guide you honestly."
      />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <OfficeCard
            label={contact.pakistan.label}
            phone={contact.pakistan.phone}
            phoneHref={contact.pakistan.phoneHref}
            whatsappHref={contact.pakistan.whatsappHref}
            address={contact.pakistan.address}
          />
          <OfficeCard
            label={contact.canada.label}
            phone={contact.canada.phone}
            phoneHref={contact.canada.phoneHref}
            address={contact.canada.address}
          />
          <InfoCard icon={<Mail />} title="Email" value={contact.email} href={contact.emailHref} />
          <InfoCard icon={<Clock />} title="Office hours" value={contact.officeHours} />
        </div>
        <div className="lg:col-span-3"><ContactForm /></div>
      </section>
    </>
  );
}

function OfficeCard({
  label,
  phone,
  phoneHref,
  whatsappHref,
  address,
}: {
  label: string;
  phone: string;
  phoneHref: string;
  whatsappHref?: string;
  address: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="text-xs font-semibold uppercase tracking-wider text-gold">{label}</div>
      <div className="mt-4 space-y-3">
        <a href={phoneHref} className="flex items-start gap-3 transition-colors hover:text-gold">
          <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-navy text-gold"><Phone className="h-4 w-4" /></span>
          <div>
            <div className="text-xs text-muted-foreground">Phone</div>
            <div className="font-medium">{phone}</div>
          </div>
        </a>
        {whatsappHref && (
          <a href={whatsappHref} className="flex items-start gap-3 transition-colors hover:text-gold">
            <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-navy text-gold"><MessageCircle className="h-4 w-4" /></span>
            <div>
              <div className="text-xs text-muted-foreground">WhatsApp</div>
              <div className="font-medium">{phone}</div>
            </div>
          </a>
        )}
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-navy text-gold"><MapPin className="h-4 w-4" /></span>
          <div>
            <div className="text-xs text-muted-foreground">Address</div>
            <div className="font-medium">{address}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, value, href }: { icon: React.ReactNode; title: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-gold/50">
      <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-lg bg-navy text-gold">{icon}</span>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</div>
        <div className="mt-0.5 font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
