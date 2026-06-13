import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { contact } from "../data/contact";

export function TopBar() {
  return (
    <div className="hidden bg-navy-deep text-white/85 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-5">
          <a href={contact.pakistan.phoneHref} className="inline-flex items-center gap-1.5 hover:text-gold">
            <Phone className="h-3.5 w-3.5 text-gold" /> {contact.pakistan.phone}
          </a>
          <a href={contact.emailHref} className="inline-flex items-center gap-1.5 hover:text-gold">
            <Mail className="h-3.5 w-3.5 text-gold" /> {contact.email}
          </a>
          <span className="hidden items-center gap-1.5 lg:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-gold" /> {contact.pakistan.address}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-gold" />
          <span>Office hours: {contact.officeHours}</span>
        </div>
      </div>
    </div>
  );
}
