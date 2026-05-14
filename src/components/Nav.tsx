"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navData } from "@/data/nav.data";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="inline-flex items-center justify-center w-8 h-8 border border-foreground text-[11px] font-display font-semibold tracking-tight">
            {navData.logoMark}
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-tight">{navData.logo}</span>
            <span className="text-[10px] tracking-[0.14em] uppercase text-muted-foreground mt-0.5">{navData.tagline}</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navData.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-foreground/80 hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={navData.cta.href}
            target="_blank"
            rel="noopener"
            className="text-sm font-medium border border-foreground px-4 py-2 hover:bg-foreground hover:text-background transition-colors"
          >
            {navData.cta.label}
          </a>
        </nav>

        <button
          aria-label="Menü"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 -mr-2"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4">
            {navData.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm py-1"
              >
                {l.label}
              </Link>
            ))}
            <a
              href={navData.cta.href}
              target="_blank"
              rel="noopener"
              className="text-sm font-medium border border-foreground px-4 py-2 text-center"
            >
              {navData.cta.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
