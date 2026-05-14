"use client";

import { servicesData } from "@/data/services.data";

export default function Services() {
  return (
    <section id="hizmetler" className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6 mb-12">
          <div className="col-span-12 lg:col-span-3">
            <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground font-display">
              {servicesData.index} / {servicesData.label}
            </p>
          </div>
          <h2 className="col-span-12 lg:col-span-6 font-display text-3xl lg:text-5xl leading-[1.05] tracking-tight">
            {servicesData.title}
          </h2>
          <p className="col-span-12 lg:col-span-3 text-sm text-muted-foreground leading-relaxed">
            {servicesData.description}
          </p>
        </div>

        <ul className="border-t border-border">
          {servicesData.items.map((s) => (
            <li
              key={s.n}
              className="grid grid-cols-12 gap-x-6 border-b border-border py-6 lg:py-8 items-baseline hover:bg-[var(--surface-muted)] transition-colors px-2"
            >
              <span className="col-span-2 sm:col-span-1 font-display text-xs tracking-[0.18em] text-muted-foreground">
                {s.n}
              </span>
              <h3 className="col-span-10 sm:col-span-5 lg:col-span-4 font-display text-lg lg:text-2xl tracking-tight">
                {s.title}
              </h3>
              <p className="col-start-3 sm:col-start-7 lg:col-start-6 col-span-10 sm:col-span-6 lg:col-span-7 text-sm text-muted-foreground leading-relaxed mt-2 sm:mt-0">
                {s.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
