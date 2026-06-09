import { Quote } from "lucide-react";

const items = [
  { name: "Rafael Moura", bike: "BMW S1000RR", text: "Mandei preparar meu motor e a moto virou outra coisa. Resposta brutal e acabamento impecável. Não confio em outra oficina." },
  { name: "Juliana Castro", bike: "Ducati Panigale V2", text: "Atendimento de outro nível. Me explicaram cada parte do serviço e o resultado superou tudo que esperava. Virei cliente fiel." },
  { name: "Diego Almeida", bike: "Kawasaki ZX-10R", text: "O remap mudou completamente a entrega de potência. Sente o torque chegando muito antes. Equipe que entende de pista." },
  { name: "Lucas Ferraz", bike: "Yamaha MT-09", text: "Fizeram uma custom no meu estilo. Cada detalhe pensado. Quando ligo a moto, sei que tem alma de garagem ali dentro." },
];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 text-center">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary">
            [05] · Depoimentos
          </div>
          <h2 className="font-display text-5xl font-black uppercase leading-none md:text-6xl">
            Quem pilota <span className="text-gradient-fire">aprova.</span>
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((t) => (
            <figure key={t.name} className="group relative cut-corner border border-border bg-card p-8 transition-colors hover:border-primary/60">
              <Quote className="h-8 w-8 text-primary/60 mb-4" />
              <blockquote className="text-lg leading-relaxed text-foreground/90">"{t.text}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-4 border-t border-border pt-5">
                <div className="flex h-12 w-12 items-center justify-center bg-primary/10 font-display font-bold text-primary text-lg">
                  {t.name.split(" ").map(n => n[0]).slice(0,2).join("")}
                </div>
                <div>
                  <div className="font-display font-bold uppercase tracking-wide">{t.name}</div>
                  <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{t.bike}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
