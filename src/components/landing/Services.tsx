import { motion } from "framer-motion";
import {
  Wrench, Gauge, Cpu, Activity, Disc, Flame, Zap, Sparkles,
  Palette, Droplet, ScanSearch, ShieldCheck,
} from "lucide-react";

const services = [
  { icon: Wrench, title: "Mecânica Completa", desc: "Diagnóstico e reparo de todo o conjunto mecânico." },
  { icon: Flame, title: "Preparação de Motor", desc: "Aumento real de potência com engenharia precisa." },
  { icon: Cpu, title: "Remap & Performance", desc: "Reprogramação da ECU para resposta máxima." },
  { icon: Activity, title: "Suspensão", desc: "Regulagem e upgrade para track e street." },
  { icon: Disc, title: "Freios", desc: "Sistemas racing, discos e pastilhas premium." },
  { icon: Zap, title: "Escape Esportivo", desc: "Instalação e mapeamento de escapes full system." },
  { icon: Sparkles, title: "Elétrica", desc: "Diagnóstico eletrônico e injeção." },
  { icon: ShieldCheck, title: "Revisão Premium", desc: "Manutenção preventiva nível concessionária." },
  { icon: Palette, title: "Customização", desc: "Projetos únicos do conceito à pintura." },
  { icon: Droplet, title: "Troca de Óleo", desc: "Lubrificantes sintéticos de alta performance." },
  { icon: ScanSearch, title: "Diagnóstico Avançado", desc: "Scanners de última geração." },
  { icon: Gauge, title: "Dinamômetro", desc: "Medição real de potência e torque." },
];

export function Services() {
  return (
    <section id="servicos" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary">
              [01] · Serviços
            </div>
            <h2 className="font-display text-5xl font-black uppercase leading-none md:text-7xl">
              O que <span className="text-gradient-fire">fazemos</span>
              <br /> de melhor.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Da manutenção essencial à preparação de pista. Um portfólio completo de serviços
            executados por especialistas obcecados por performance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.05 }}
              className="group relative overflow-hidden bg-background p-6 transition-colors hover:bg-card"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute right-4 top-4 font-mono text-xs text-muted-foreground/40">
                0{Math.floor(i / 10)}{i % 10}
              </div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center border border-border bg-card text-primary transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-display text-xl font-bold uppercase tracking-wide">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
