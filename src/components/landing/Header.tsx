import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#galeria", label: "Galeria" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-background/80 border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rotate-45 border-2 border-primary" />
            <div className="absolute inset-1 rotate-45 bg-primary" />
          </div>
          <span className="font-display text-xl font-bold tracking-widest">
            CEBOLA<span className="text-primary">/</span>MOTOS
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-sm tracking-widest text-muted-foreground uppercase transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contato"
          className="hidden md:inline-flex cut-corner bg-primary px-5 py-2.5 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90 animate-pulse-glow"
        >
          Orçamento
        </a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <nav className="container mx-auto flex flex-col gap-1 px-4 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-sm uppercase tracking-widest py-3 border-b border-border/50"
              >
                {l.label}
              </a>
            ))}
            <a href="#contato" onClick={() => setOpen(false)} className="cut-corner bg-primary text-center px-5 py-3 mt-2 font-display font-bold uppercase tracking-widest text-primary-foreground">
              Orçamento
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
