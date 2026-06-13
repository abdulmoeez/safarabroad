import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, subtitle, children }: { eyebrow?: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <section className="hero-bg relative overflow-hidden text-primary-foreground">
      <div className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_20%_30%,oklch(0.78_0.13_80/0.5),transparent_60%),radial-gradient(circle_at_80%_70%,oklch(0.45_0.15_240/0.4),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        {eyebrow && <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold">{eyebrow}</p>}
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-base text-white/75 md:text-lg">{subtitle}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
