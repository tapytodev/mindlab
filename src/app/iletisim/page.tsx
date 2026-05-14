import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { contactData } from "@/data/contact.data";
import { ArrowUpRight } from "lucide-react";

export const metadata = { title: "İletişim" };

export default function IletisimPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 lg:pt-24 pb-16 lg:pb-20">
            <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-muted-foreground border-b border-border pb-4 mb-12">
              <span className="font-display">{contactData.hero.index} — {contactData.hero.label}</span>
              <span>MIND LAB — 2026</span>
            </div>
            <div className="grid grid-cols-12 gap-x-6 gap-y-10">
              <h1 className="col-span-12 lg:col-span-8 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
                {contactData.hero.title}
              </h1>
              <p className="col-span-12 lg:col-span-4 lg:pl-6 lg:border-l lg:border-border text-base text-muted-foreground leading-relaxed">
                {contactData.hero.description}
              </p>
            </div>
          </div>
        </section>

        {/* WhatsApp CTA */}
        <section className="border-b border-border bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
            <a
              href={contactData.whatsappCta.href}
              target="_blank"
              rel="noopener"
              className="group flex flex-col md:flex-row md:items-end md:justify-between gap-6"
            >
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase opacity-70 mb-4 font-display">Ön Görüşme</p>
                <p className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05]">
                  {contactData.whatsappCta.label}
                </p>
                <p className="mt-3 text-sm opacity-70">{contactData.whatsappCta.sub}</p>
              </div>
              <span className="inline-flex items-center gap-2 border border-primary-foreground/40 px-5 py-3 text-sm font-medium group-hover:bg-primary-foreground group-hover:text-primary transition-colors">
                WhatsApp'ı Aç <ArrowUpRight size={16} />
              </span>
            </a>
          </div>
        </section>

        {/* Channels + hours */}
        <section className="border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-16">
              {/* Channels */}
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-6 font-display border-b border-border pb-4">
                  Kanallar
                </p>
                <ul className="divide-y divide-border border-b border-border">
                  {contactData.channels.map((c) => (
                    <li key={c.k}>
                      <a href={c.href} className="flex items-baseline justify-between py-5 hover:opacity-70 transition-opacity">
                        <span className="text-xs tracking-[0.12em] uppercase text-muted-foreground">{c.k}</span>
                        <span className="font-display text-lg lg:text-xl">{c.v}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hours */}
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-6 font-display border-b border-border pb-4">
                  Çalışma Saatleri
                </p>
                <ul className="divide-y divide-border border-b border-border">
                  {contactData.hours.map((h) => (
                    <li key={h.k} className="flex items-baseline justify-between py-5">
                      <span className="text-xs tracking-[0.12em] uppercase text-muted-foreground">{h.k}</span>
                      <span className="font-display text-lg lg:text-xl">{h.v}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 border border-border p-6">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground font-display mb-3">
                    {contactData.online.title}
                  </p>
                  <p className="text-sm text-foreground/85 leading-relaxed">{contactData.online.body}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Address + Map */}
        <section className="border-b border-border bg-[color:var(--surface-muted)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
            <div className="grid grid-cols-12 gap-x-6 gap-y-8 mb-10">
              <div className="col-span-12 lg:col-span-4">
                <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-4 font-display">Adres</p>
                <p className="font-display text-2xl lg:text-3xl leading-tight">{contactData.address.line1}</p>
                <p className="font-display text-2xl lg:text-3xl leading-tight text-muted-foreground">{contactData.address.line2}</p>
                <a
                  href={contactData.address.mapLink}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 inline-flex items-center gap-2 text-sm border-b border-foreground pb-1 hover:opacity-70"
                >
                  Yol tarifi al <ArrowUpRight size={14} />
                </a>
              </div>
              <div className="col-span-12 lg:col-span-8">
                <div className="aspect-[16/10] w-full border border-border overflow-hidden bg-background">
                  <iframe
                    src={contactData.address.mapEmbed}
                    className="w-full h-full"
                    title="Mind Lab — harita"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
