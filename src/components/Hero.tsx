"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { heroData } from "@/data/hero.data";

export default function Hero() {
  return (
    <section className="border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 lg:pt-24 pb-16 lg:pb-24">
        {/* Top index row */}
        <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-muted-foreground border-b border-border pb-4 mb-12">
          <span className="font-display">{heroData.index} — Enstitü</span>
          <span>{heroData.label}</span>
        </div>

        <div className="grid grid-cols-12 gap-x-6 gap-y-12">
          {/* Headline */}
          <h1 className="col-span-12 lg:col-span-9 font-display text-4xl sm:text-5xl lg:text-7xl xl:text-[5.5rem] leading-[1.02] tracking-tight text-foreground">
            {heroData.title}
          </h1>

          {/* Right meta column */}
          <div className="col-span-12 lg:col-span-3 lg:pl-6 lg:border-l lg:border-border flex flex-col justify-end">
            <p className="text-base text-muted-foreground leading-relaxed">
              {heroData.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <a
                href={heroData.cta.primary.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-between gap-3 bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover:bg-foreground transition-colors"
              >
                {heroData.cta.primary.label}
                <ArrowUpRight size={16} />
              </a>
              <a
                href={heroData.cta.secondary.href}
                className="inline-flex items-center justify-between gap-3 border border-foreground px-5 py-3 text-sm font-medium hover:bg-foreground hover:text-background transition-colors"
              >
                {heroData.cta.secondary.label}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Image band */}
        <div className="mt-16 relative aspect-[16/7] w-full overflow-hidden border border-border">
          <Image
            src={heroData.image}
            alt="Mind Lab klinik enstitü"
            fill
            className="object-cover grayscale-[15%]"
            priority
          />
        </div>

        {/* Meta strip */}
        <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 border-t border-border">
          {heroData.meta.map((m) => (
            <div key={m.k} className="py-6 sm:px-6 sm:first:pl-0 sm:[&:not(:last-child)]:border-r sm:border-border">
              <dt className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground">{m.k}</dt>
              <dd className="mt-2 font-display text-xl">{m.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
