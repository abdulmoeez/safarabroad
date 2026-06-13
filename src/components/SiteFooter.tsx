import { Link } from "@tanstack/react-router";

import { Plane, Mail, Phone, MapPin, Clock } from "lucide-react";

import { contact } from "../data/contact";



export function SiteFooter() {

  return (

    <footer className="mt-24 bg-navy-deep text-primary-foreground">

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">

        <div>

          <div className="flex items-center gap-2.5">

            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold text-navy">

              <Plane className="h-5 w-5" />

            </span>

            <div>

              <div className="font-display text-xl font-semibold">Safar Abroad</div>

              <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">Education & Immigration</div>

            </div>

          </div>

          <p className="mt-5 text-sm leading-relaxed text-white/70">

            Connecting dreams across borders — global education, visit visas and honest immigration consultancy for Pakistani families, with a Canada-based team you can trust.

          </p>

        </div>



        <div>

          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">Explore</h4>

          <ul className="space-y-2.5 text-sm text-white/75">

            <li><Link to="/study-abroad" className="hover:text-gold">Study Abroad</Link></li>

            <li><Link to="/visit-visas" className="hover:text-gold">Visit Visas</Link></li>

            <li><Link to="/immigration-consultancy" className="hover:text-gold">Immigration Consultancy</Link></li>

            <li><Link to="/success-stories" className="hover:text-gold">Success Stories</Link></li>

            {/* <li><Link to="/articles" className="hover:text-gold">Articles & Guides</Link></li> */}

          </ul>

        </div>



        <div>

          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">Destinations</h4>

          <ul className="space-y-2.5 text-sm text-white/75">

            <li><Link to="/study-abroad/$country" params={{ country: "canada" }} className="hover:text-gold">Canada</Link></li>

            <li><Link to="/study-abroad/$country" params={{ country: "australia" }} className="hover:text-gold">Australia</Link></li>

            <li><Link to="/study-abroad/$country" params={{ country: "uk" }} className="hover:text-gold">United Kingdom</Link></li>

            <li><Link to="/study-abroad/$country" params={{ country: "usa" }} className="hover:text-gold">United States</Link></li>

            <li><Link to="/study-abroad/$country" params={{ country: "germany" }} className="hover:text-gold">Germany</Link></li>

          </ul>

        </div>



        <div>

          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">Get in touch</h4>

          <ul className="space-y-4 text-sm text-white/80">

            <li>

              <div className="text-xs font-semibold uppercase tracking-wider text-gold">{contact.pakistan.label}</div>

              <div className="mt-1.5 flex items-start gap-2.5"><Phone className="mt-0.5 h-4 w-4 text-gold" /> {contact.pakistan.phone}</div>

              <div className="mt-1.5 flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 text-gold" /> {contact.pakistan.address}</div>

            </li>

            <li>

              <div className="text-xs font-semibold uppercase tracking-wider text-gold">{contact.canada.label}</div>

              <div className="mt-1.5 flex items-start gap-2.5"><Phone className="mt-0.5 h-4 w-4 text-gold" /> {contact.canada.phone}</div>

              <div className="mt-1.5 flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 text-gold" /> {contact.canada.address}</div>

            </li>

            <li className="flex items-start gap-2.5"><Mail className="mt-0.5 h-4 w-4 text-gold" /> {contact.email}</li>

            <li className="flex items-start gap-2.5"><Clock className="mt-0.5 h-4 w-4 text-gold" /> Office hours: {contact.officeHours}</li>

          </ul>

        </div>

      </div>

      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/60 md:flex-row">

          <p>© {new Date().getFullYear()} Safar Abroad Education & Immigration. All rights reserved.</p>

          <p>Connecting Dreams Across Borders.</p>

        </div>

      </div>

    </footer>

  );

}

