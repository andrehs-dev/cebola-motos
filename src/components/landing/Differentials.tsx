const items = [
  "Equipamentos modernos",
  "Diagnóstico preciso",
  "Profissionais especializados",
  "Peças premium",
  "Atendimento transparente",
  "Projetos personalizados",
  "Oficina moderna",
  "Qualidade garantida",
];

export function Differentials() {
  return (
    <section className="relative border-y border-border bg-card/40 py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12 flex items-center gap-4">
          <div className="h-px flex-1 bg-border" />
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
            // Diferenciais
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
          {items.map((item, i) => (
            <div key={item} className="group relative bg-background p-6 transition-colors hover:bg-primary hover:text-primary-foreground">
              <div className="font-mono text-xs text-primary group-hover:text-primary-foreground/70">
                / {String(i + 1).padStart(2, "0")}
              </div>
              <div className="mt-3 font-display text-lg font-bold uppercase leading-tight">
                {item}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
