import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Wrench, Gauge, ShieldCheck, Zap } from "lucide-react";
import heroBike from "@/assets/hero-bike.jpg";

const badges = [
  { icon: Wrench, label: "Especialistas em motos" },
  { icon: Gauge, label: "Performance & preparação" },
  { icon: Zap, label: "Atendimento rápido" },
  { icon: ShieldCheck, label: "Peças premium" },
];

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-16">
      {/* background */}
      <div className="absolute inset-0">
        <img src={heroBike} alt="Superbike na oficina" className="h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        <div className="absolute inset-0 bg-grid opacity-40" />
      </div>

      {/* speed lines */}
      <div className="pointer-events-none absolute inset-y-0 left-0 right-0 overflow-hidden">
        {[20, 45, 70].map((y, i) => (
          <div
            key={i}
            className="absolute h-px w-1/3 bg-gradient-to-r from-transparent via-primary to-transparent animate-speed"
            style={{ top: `${y}%`, animationDelay: `${i * 0.8}s` }}
          />
        ))}
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-3 border border-primary/40 bg-background/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.3em] text-primary backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Oficina de alta performance · SP
          </div>

          <h1 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl lg:text-[8rem]">
            Potência <br />
            <span className="text-gradient-fire">que você sente</span>
            <br />
            <span className="text-stroke">no acelerador.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg text-muted-foreground md:text-xl">
            Preparação de motor, remap, suspensão e customização para quem leva moto a sério.
            Engenharia mecânica de pista. Atitude de garagem.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contato"
              className="group inline-flex items-center gap-3 cut-corner bg-primary px-7 py-4 font-display text-base font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Solicitar Orçamento
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 cut-corner border-2 border-foreground/20 bg-background/40 px-7 py-4 font-display text-base font-bold uppercase tracking-widest backdrop-blur transition-colors hover:border-primary hover:text-primary"
            >
              <MessageCircle className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 max-w-3xl">
            {badges.map((b) => (
              <div
                key={b.label}
                className="cut-corner border border-border bg-card/60 p-4 backdrop-blur flex items-center gap-3"
              >
                <div className="flex h-9 w-9 items-center justify-center bg-primary/10 text-primary">
                  <b.icon className="h-4 w-4" />
                </div>
                <span className="font-display text-xs font-bold uppercase tracking-wider leading-tight">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Ticker */}
      <div className="relative z-10 mt-8 border-y border-border bg-background/80 py-3 backdrop-blur overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-12 px-6 font-display text-sm uppercase tracking-[0.3em] text-muted-foreground">
              <span>// Preparação de Motor</span>
              <span className="text-primary">★</span>
              <span>// Remap Profissional</span>
              <span className="text-primary">★</span>
              <span>// Suspensão Racing</span>
              <span className="text-primary">★</span>
              <span>// Escape Esportivo</span>
              <span className="text-primary">★</span>
              <span>// Customização Premium</span>
              <span className="text-primary">★</span>
              <span>// Diagnóstico Avançado</span>
              <span className="text-primary">★</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
