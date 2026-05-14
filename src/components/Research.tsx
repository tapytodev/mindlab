"use client";

import { researchData } from "@/data/research.data";

export default function Research() {
  return (
    <section className="border-b border-border bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6 mb-16">
          <div className="col-span-12 lg:col-span-3">
            <p className="text-[11px] tracking-[0.18em] uppercase text-background/60 font-display">
              {researchData.index} / {researchData.label}
            </p>
          </div>
          <h2 className="col-span-12 lg:col-span-6 font-display text-3xl lg:text-5xl leading-[1.05] tracking-tight">
            {researchData.title}
          </h2>
          <p className="col-span-12 lg:col-span-3 text-sm text-background/70 leading-relaxed">
            {researchData.description}
          </p>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-background/20">
          {researchData.stats.map((s, i) => (
            <div
              key={s.k}
              className={`py-8 px-2 lg:px-6 border-b border-background/20 ${
                i % 2 === 0 ? "border-r border-background/20 lg:border-r" : ""
              } ${i < 2 ? "lg:border-r" : ""} ${i !== researchData.stats.length - 1 ? "lg:border-r" : ""}`}
            >
              <dt className="text-[11px] tracking-[0.18em] uppercase text-background/60">{s.k}</dt>
              <dd className="mt-4 font-display text-4xl lg:text-5xl tracking-tight">{s.v}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-16 space-y-4">
          {researchData.notes.map((n, i) => (
            <li key={i} className="flex gap-4 text-sm text-background/80 border-t border-background/20 pt-4">
              <span className="font-display text-xs tracking-[0.18em] text-background/50 mt-0.5">
                /{String(i + 1).padStart(2, "0")}
              </span>
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
