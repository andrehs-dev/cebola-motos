import { motion } from "framer-motion";
import engine from "@/assets/engine.jpg";

export function Experience() {
  return (
    <section id="experiencia" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-stripes opacity-30" />
      <div className="container relative mx-auto grid gap-16 px-4 md:px-8 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-3 border border-primary/40 cut-corner" />
          <div className="relative cut-corner overflow-hidden">
            <img src={engine} alt="Preparação de motor" className="aspect-square w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-primary">RPM</div>
                <div className="font-display text-5xl font-black">14.800</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-xs uppercase tracking-widest text-primary">HP</div>
                <div className="font-display text-5xl font-black">+38%</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div>
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary">
            [02] · Experiência
          </div>
          <h2 className="font-display text-5xl font-black uppercase leading-none md:text-6xl">
            Sentir o motor.<br />
            <span className="text-gradient-fire">Não apenas ouvi-lo.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Aqui, cada parafuso conta. Cada milissegundo de resposta da ECU é trabalhado para que
            você sinta a moto reagindo como uma extensão do seu corpo. Adrenalina não é marketing —
            é o resultado de mecânica de precisão.
          </p>

          <div className="mt-10 space-y-px bg-border">
            {[
              { k: "01", t: "Adrenalina", d: "Cada projeto entregue para acelerar mais forte." },
              { k: "02", t: "Precisão Mecânica", d: "Torque, ajuste e detalhe em cada montagem." },
              { k: "03", t: "DNA Racing", d: "Inspiração direta de pista, MotoGP e superbike." },
              { k: "04", t: "Paixão por motos", d: "Mecânicos que vivem moto 24/7." },
            ].map((row) => (
              <div key={row.k} className="grid grid-cols-[60px_1fr_auto] items-center gap-4 bg-background p-5 transition-colors hover:bg-card">
                <span className="font-mono text-sm text-primary">{row.k}</span>
                <div>
                  <div className="font-display text-lg font-bold uppercase tracking-wide">{row.t}</div>
                  <div className="text-sm text-muted-foreground">{row.d}</div>
                </div>
                <div className="h-8 w-px bg-primary/40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
