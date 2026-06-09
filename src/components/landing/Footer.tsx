import { Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background py-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <div className="relative h-8 w-8">
                <div className="absolute inset-0 rotate-45 border-2 border-primary" />
                <div className="absolute inset-1 rotate-45 bg-primary" />
              </div>
              <span className="font-display text-xl font-bold tracking-widest">
                CEBOLA<span className="text-primary">/</span>MOTOS
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Oficina especializada em motos com atendimento de ponta. Paixão por duas rodas, precisão em cada serviço.
            </p>
          </div>
          <div>
            <div className="font-display text-sm uppercase tracking-widest text-primary mb-4">Navegação</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Serviços","Experiência","Projetos","Galeria","Contato"].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-primary transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-display text-sm uppercase tracking-widest text-primary mb-4">Conecte</div>
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube].map((I, i) => (
                <a key={i} href="#" className="flex h-10 w-10 items-center justify-center border border-border hover:border-primary hover:text-primary transition-colors">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              @cebolamotos / oficial
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col md:flex-row gap-4 justify-between border-t border-border pt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span>© {new Date().getFullYear()} Cebola Motos — Todos os direitos reservados.</span>
          <span>São Paulo · BR</span>
        </div>
      </div>
    </footer>
  );
}
