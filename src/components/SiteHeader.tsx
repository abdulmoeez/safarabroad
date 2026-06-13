import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Plane } from "lucide-react";
import { TopBar } from "./TopBar";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/study-abroad", label: "Study Abroad" },
  { to: "/visit-visas", label: "Visit Visas" },
  { to: "/immigration-consultancy", label: "Immigration" },
  { to: "/success-stories", label: "Success Stories" },
  // { to: "/articles", label: "Articles" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50">
      <TopBar />
      <header className="border-b border-border/60 bg-background/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy text-gold">
              <Plane className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold text-navy">Safar Abroad</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Education & Immigration</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-sm font-medium text-foreground/75 transition-colors hover:text-navy"
                activeProps={{ className: "text-navy" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Link to="/contact" className="btn-gold inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold">
              Free Consultation
            </Link>
          </div>
          <button className="lg:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t border-border bg-background lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-2 text-sm font-medium text-foreground/80 hover:bg-muted"
                >
                  {n.label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setOpen(false)} className="btn-gold mt-2 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold">
                Free Consultation
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
