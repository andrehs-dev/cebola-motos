import { ArrowUpRight } from "lucide-react";
import b1 from "@/assets/build1.jpg";
import b2 from "@/assets/build2.jpg";
import b3 from "@/assets/build3.jpg";

const builds = [
  { img: b1, name: "Project Neon-9", cat: "Custom Street", stats: ["+42 HP", "Suspensão Öhlins", "Escape full"] },
  { img: b2, name: "Black Widow", cat: "Cafe Racer", stats: ["Quadro custom", "ECU remap", "Freios Brembo"] },
  { img: b3, name: "Track Edition 39", cat: "Track Build", stats: ["+58 HP", "Carenagem racing", "Dyno tuned"] },
];

export function Builds() {
  return (
    <section id="projetos" className="relative py-24 md:py-32 bg-card/30 border-y border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary">
              [03] · Projetos
            </div>
            <h2 className="font-display text-5xl font-black uppercase leading-none md:text-7xl">
              Builds <span className="text-gradient-fire">autorais.</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Motos transformadas do esqueleto à pintura final. Cada projeto é uma assinatura.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {builds.map((b, i) => (
            <article key={b.name} className="group relative overflow-hidden cut-corner border border-border bg-background">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={b.img} alt={b.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute top-4 left-4 font-mono text-xs px-2 py-1 border border-primary/50 bg-background/60 backdrop-blur uppercase tracking-widest text-primary">
                  N°0{i + 1}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{b.cat}</div>
                    <h3 className="mt-1 font-display text-2xl font-black uppercase">{b.name}</h3>
                  </div>
                  <ArrowUpRight className="h-6 w-6 text-primary transition-transform group-hover:rotate-45" />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {b.stats.map((s) => (
                    <span key={s} className="border border-border px-2.5 py-1 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
