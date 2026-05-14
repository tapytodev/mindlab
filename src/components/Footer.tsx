import Link from "next/link";
import { footerData } from "@/data/footer.data";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-16">
          <div className="col-span-12 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 border border-foreground text-[11px] font-display font-semibold tracking-tight">
                ML
              </span>
              <span className="font-display text-lg font-semibold">{footerData.brand}</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">{footerData.tagline}</p>
            <p className="mt-6 text-sm text-foreground/80">{footerData.address}</p>
          </div>

          {footerData.columns.map((col) => (
            <div key={col.title} className="col-span-6 sm:col-span-4 lg:col-span-2 lg:col-start-auto">
              <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground font-display mb-4">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row gap-3 justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {footerData.brand}. {footerData.legal}</p>
          <p className="opacity-70">
            Powered by{" "}
            <a href="https://tapy.to" target="_blank" rel="noopener" className="underline">
              tapy.to
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
