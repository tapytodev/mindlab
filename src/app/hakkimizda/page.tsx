import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { aboutData } from "@/data/about.data";

export const metadata = { title: "Hakkımızda" };

export default function HakkimizdaPage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 lg:pt-24 pb-16 lg:pb-24">
            <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-muted-foreground border-b border-border pb-4 mb-12">
              <span className="font-display">{aboutData.hero.index} — {aboutData.hero.label}</span>
              <span>MIND LAB — 2026</span>
            </div>
            <div className="grid grid-cols-12 gap-x-6 gap-y-10">
              <h1 className="col-span-12 lg:col-span-8 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
                {aboutData.hero.title}
              </h1>
              <p className="col-span-12 lg:col-span-4 lg:pl-6 lg:border-l lg:border-border text-base text-muted-foreground leading-relaxed">
                {aboutData.hero.description}
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="border-b border-border bg-[color:var(--surface-muted)]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="flex items-baseline justify-between border-b border-border pb-4 mb-12">
              <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground font-display">
                {aboutData.mission.index} — {aboutData.mission.label}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
              {aboutData.mission.items.map((it) => (
                <div key={it.n} className="bg-background p-8 lg:p-10">
                  <div className="flex items-baseline justify-between mb-6">
                    <span className="font-display text-2xl text-muted-foreground">{it.n}</span>
                    <span className="h-px w-12 bg-border" />
                  </div>
                  <h3 className="font-display text-xl mb-3">{it.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{it.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="border-b border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="flex items-baseline justify-between border-b border-border pb-4 mb-12">
              <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground font-display">
                {aboutData.team.index} — {aboutData.team.label}
              </p>
              <h2 className="font-display text-2xl lg:text-3xl tracking-tight">{aboutData.team.title}</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-16">
              {aboutData.team.members.map((m) => (
                <article key={m.name} className="grid grid-cols-12 gap-x-5">
                  <div className="col-span-4 relative aspect-[3/4] overflow-hidden border border-border">
                    <Image src={m.image} alt={m.name} fill className="object-cover grayscale" />
                  </div>
                  <div className="col-span-8">
                    <h3 className="font-display text-xl lg:text-2xl leading-tight">{m.name}</h3>
                    <p className="text-xs tracking-[0.12em] uppercase text-muted-foreground mt-2">{m.role}</p>

                    <div className="mt-6 border-t border-border pt-4">
                      <p className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-2 font-display">Eğitim</p>
                      <ul className="space-y-1">
                        {m.education.map((e) => (
                          <li key={e} className="text-sm text-foreground/85">{e}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 border-t border-border pt-4">
                      <p className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-2 font-display">Üyelikler</p>
                      <ul className="space-y-1">
                        {m.memberships.map((mb) => (
                          <li key={mb} className="text-sm text-foreground/85">{mb}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 border-t border-border pt-4">
                      <p className="text-[10px] tracking-[0.18em] uppercase text-muted-foreground mb-2 font-display">Yayınlar</p>
                      <p className="text-sm text-foreground/85">{m.publications}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
