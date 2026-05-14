"use client";

import { expertiseData } from "@/data/expertise.data";

export default function Expertise() {
  return (
    <section id="yaklasimlar" className="border-b border-border bg-[var(--surface-muted)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6 mb-16">
          <div className="col-span-12 lg:col-span-3">
            <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground font-display">
              {expertiseData.index} / {expertiseData.label}
            </p>
          </div>
          <h2 className="col-span-12 lg:col-span-6 font-display text-3xl lg:text-5xl leading-[1.05] tracking-tight">
            {expertiseData.title}
          </h2>
          <p className="col-span-12 lg:col-span-3 text-sm text-muted-foreground leading-relaxed">
            {expertiseData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border">
          {expertiseData.items.map((item) => (
            <article
              key={item.code}
              className="border-r border-b border-border p-8 lg:p-10 bg-background hover:bg-[var(--surface-muted)] transition-colors"
            >
              <div className="flex items-start justify-between gap-6 mb-6">
                <span className="font-display text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                  {item.conditions}
                </span>
                <span className="font-display text-xs tracking-[0.18em] border border-foreground px-2 py-1">
                  {item.code}
                </span>
              </div>
              <h3 className="font-display text-2xl lg:text-3xl leading-tight mb-4">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
