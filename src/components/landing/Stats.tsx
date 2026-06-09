import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 3000, suffix: "+", label: "Motos atendidas" },
  { value: 10, suffix: "+", label: "Anos de experiência" },
  { value: 500, suffix: "+", label: "Projetos personalizados" },
  { value: 98, suffix: "%", label: "Satisfação dos clientes" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1800;
        const tick = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n.toLocaleString("pt-BR")}{suffix}</span>;
}

export function Stats() {
  return (
    <section className="relative py-20 border-y border-border bg-background">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="container relative mx-auto grid grid-cols-2 gap-px bg-border md:grid-cols-4 px-0 md:px-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-background p-8 text-center md:text-left">
            <div className="font-display text-4xl md:text-6xl font-black text-gradient-fire">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
