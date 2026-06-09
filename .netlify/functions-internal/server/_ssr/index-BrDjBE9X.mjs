import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { X, M as Menu, A as ArrowRight, a as MessageCircle, W as Wrench, G as Gauge, Z as Zap, S as ShieldCheck, F as Flame, C as Cpu, b as Activity, D as Disc, c as Sparkles, P as Palette, d as Droplet, e as ScanSearch, f as ArrowUpRight, Q as Quote, g as MapPin, h as Phone, i as Clock, j as Send, I as Instagram, k as Facebook, Y as Youtube } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#galeria", label: "Galeria" },
  { href: "#contato", label: "Contato" }
];
function Header() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "backdrop-blur-xl bg-background/80 border-b border-border" : "bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto flex h-16 items-center justify-between px-4 md:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#top", className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-8 w-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rotate-45 border-2 border-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-1 rotate-45 bg-primary" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-xl font-bold tracking-widest", children: [
              "CEBOLA",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "/" }),
              "MOTOS"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden items-center gap-8 md:flex", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: l.href,
              className: "font-display text-sm tracking-widest text-muted-foreground uppercase transition-colors hover:text-primary",
              children: l.label
            },
            l.href
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "#contato",
              className: "hidden md:inline-flex cut-corner bg-primary px-5 py-2.5 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90 animate-pulse-glow",
              children: "Orçamento"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "md:hidden", onClick: () => setOpen(!open), "aria-label": "menu", children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, {}) })
        ] }),
        open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden border-t border-border bg-background/95 backdrop-blur-xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "container mx-auto flex flex-col gap-1 px-4 py-4", children: [
          links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: l.href,
              onClick: () => setOpen(false),
              className: "font-display text-sm uppercase tracking-widest py-3 border-b border-border/50",
              children: l.label
            },
            l.href
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#contato", onClick: () => setOpen(false), className: "cut-corner bg-primary text-center px-5 py-3 mt-2 font-display font-bold uppercase tracking-widest text-primary-foreground", children: "Orçamento" })
        ] }) })
      ]
    }
  );
}
const heroBike = "/assets/hero-bike-BxaZd_nu.jpg";
const badges = [
  { icon: Wrench, label: "Especialistas em motos" },
  { icon: Gauge, label: "Performance & preparação" },
  { icon: Zap, label: "Atendimento rápido" },
  { icon: ShieldCheck, label: "Peças premium" }
];
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "top", className: "relative min-h-screen overflow-hidden pt-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroBike, alt: "Superbike na oficina", className: "h-full w-full object-cover opacity-50" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-grid opacity-40" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 right-0 overflow-hidden", children: [20, 45, 70].map((y, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute h-px w-1/3 bg-gradient-to-r from-transparent via-primary to-transparent animate-speed",
        style: { top: `${y}%`, animationDelay: `${i * 0.8}s` }
      },
      i
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container relative z-10 mx-auto px-4 md:px-8 pt-20 pb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8 },
        className: "max-w-4xl",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 inline-flex items-center gap-3 border border-primary/40 bg-background/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.3em] text-primary backdrop-blur", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary animate-pulse" }),
            "Oficina de alta performance · SP"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl font-black uppercase leading-[0.9] tracking-tight md:text-7xl lg:text-[8rem]", children: [
            "Potência ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-fire", children: "que você sente" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-stroke", children: "no acelerador." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 max-w-xl text-lg text-muted-foreground md:text-xl", children: "Preparação de motor, remap, suspensão e customização para quem leva moto a sério. Engenharia mecânica de pista. Atitude de garagem." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "#contato",
                className: "group inline-flex items-center gap-3 cut-corner bg-primary px-7 py-4 font-display text-base font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02]",
                children: [
                  "Solicitar Orçamento",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-5 w-5 transition-transform group-hover:translate-x-1" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://wa.me/5511999999999",
                target: "_blank",
                rel: "noreferrer",
                className: "inline-flex items-center gap-3 cut-corner border-2 border-foreground/20 bg-background/40 px-7 py-4 font-display text-base font-bold uppercase tracking-widest backdrop-blur transition-colors hover:border-primary hover:text-primary",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5" }),
                  "Falar no WhatsApp"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 max-w-3xl", children: badges.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "cut-corner border border-border bg-card/60 p-4 backdrop-blur flex items-center gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center bg-primary/10 text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(b.icon, { className: "h-4 w-4" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xs font-bold uppercase tracking-wider leading-tight", children: b.label })
              ]
            },
            b.label
          )) })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 mt-8 border-y border-border bg-background/80 py-3 backdrop-blur overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex animate-ticker whitespace-nowrap", children: Array.from({ length: 2 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex shrink-0 items-center gap-12 px-6 font-display text-sm uppercase tracking-[0.3em] text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "// Preparação de Motor" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "★" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "// Remap Profissional" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "★" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "// Suspensão Racing" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "★" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "// Escape Esportivo" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "★" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "// Customização Premium" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "★" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "// Diagnóstico Avançado" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "★" })
    ] }, i)) }) })
  ] });
}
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
  { icon: Gauge, title: "Dinamômetro", desc: "Medição real de potência e torque." }
];
function Services() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "servicos", className: "relative py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary", children: "[01] · Serviços" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl font-black uppercase leading-none md:text-7xl", children: [
          "O que ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-fire", children: "fazemos" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          " de melhor."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-md text-muted-foreground", children: "Da manutenção essencial à preparação de pista. Um portfólio completo de serviços executados por especialistas obcecados por performance." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-4", children: services.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i % 4 * 0.05 },
        className: "group relative overflow-hidden bg-background p-6 transition-colors hover:bg-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity group-hover:opacity-100" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-4 top-4 font-mono text-xs text-muted-foreground/40", children: [
            "0",
            Math.floor(i / 10),
            i % 10
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 flex h-12 w-12 items-center justify-center border border-border bg-card text-primary transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "h-6 w-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2 font-display text-xl font-bold uppercase tracking-wide", children: s.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: s.desc })
        ]
      },
      s.title
    )) })
  ] }) });
}
const engine = "/assets/engine-DORlE4xz.jpg";
function Experience() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "experiencia", className: "relative overflow-hidden py-24 md:py-32", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-stripes opacity-30" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container relative mx-auto grid gap-16 px-4 md:px-8 lg:grid-cols-2 lg:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -30 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.7 },
          className: "relative",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -inset-3 border border-primary/40 cut-corner" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative cut-corner overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: engine, alt: "Preparação de motor", className: "aspect-square w-full object-cover", loading: "lazy" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-6 left-6 right-6 flex items-end justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs uppercase tracking-widest text-primary", children: "RPM" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-5xl font-black", children: "14.800" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs uppercase tracking-widest text-primary", children: "HP" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-5xl font-black", children: "+38%" })
                ] })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary", children: "[02] · Experiência" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl font-black uppercase leading-none md:text-6xl", children: [
          "Sentir o motor.",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-fire", children: "Não apenas ouvi-lo." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-lg text-muted-foreground", children: "Aqui, cada parafuso conta. Cada milissegundo de resposta da ECU é trabalhado para que você sinta a moto reagindo como uma extensão do seu corpo. Adrenalina não é marketing — é o resultado de mecânica de precisão." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 space-y-px bg-border", children: [
          { k: "01", t: "Adrenalina", d: "Cada projeto entregue para acelerar mais forte." },
          { k: "02", t: "Precisão Mecânica", d: "Torque, ajuste e detalhe em cada montagem." },
          { k: "03", t: "DNA Racing", d: "Inspiração direta de pista, MotoGP e superbike." },
          { k: "04", t: "Paixão por motos", d: "Mecânicos que vivem moto 24/7." }
        ].map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[60px_1fr_auto] items-center gap-4 bg-background p-5 transition-colors hover:bg-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-primary", children: row.k }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg font-bold uppercase tracking-wide", children: row.t }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: row.d })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-px bg-primary/40" })
        ] }, row.k)) })
      ] })
    ] })
  ] });
}
const items$1 = [
  "Equipamentos modernos",
  "Diagnóstico preciso",
  "Profissionais especializados",
  "Peças premium",
  "Atendimento transparente",
  "Projetos personalizados",
  "Oficina moderna",
  "Qualidade garantida"
];
function Differentials() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative border-y border-border bg-card/40 py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs uppercase tracking-[0.4em] text-primary", children: "// Diferenciais" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px flex-1 bg-border" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-px bg-border md:grid-cols-4", children: items$1.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative bg-background p-6 transition-colors hover:bg-primary hover:text-primary-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-xs text-primary group-hover:text-primary-foreground/70", children: [
        "/ ",
        String(i + 1).padStart(2, "0")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 font-display text-lg font-bold uppercase leading-tight", children: item })
    ] }, item)) })
  ] }) });
}
const b1 = "/assets/build1-B-AGHPEx.jpg";
const b2 = "/assets/build2-Dp94fVXL.jpg";
const b3 = "/assets/build3-CyxY7cj_.jpg";
const builds = [
  { img: b1, name: "Project Neon-9", cat: "Custom Street", stats: ["+42 HP", "Suspensão Öhlins", "Escape full"] },
  { img: b2, name: "Black Widow", cat: "Cafe Racer", stats: ["Quadro custom", "ECU remap", "Freios Brembo"] },
  { img: b3, name: "Track Edition 39", cat: "Track Build", stats: ["+58 HP", "Carenagem racing", "Dyno tuned"] }
];
function Builds() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "projetos", className: "relative py-24 md:py-32 bg-card/30 border-y border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary", children: "[03] · Projetos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl font-black uppercase leading-none md:text-7xl", children: [
          "Builds ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-fire", children: "autorais." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-sm text-muted-foreground", children: "Motos transformadas do esqueleto à pintura final. Cada projeto é uma assinatura." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: builds.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "group relative overflow-hidden cut-corner border border-border bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5] overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: b.img, alt: b.name, loading: "lazy", className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 left-4 font-mono text-xs px-2 py-1 border border-primary/50 bg-background/60 backdrop-blur uppercase tracking-widest text-primary", children: [
          "N°0",
          i + 1
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs uppercase tracking-widest text-muted-foreground", children: b.cat }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1 font-display text-2xl font-black uppercase", children: b.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "h-6 w-6 text-primary transition-transform group-hover:rotate-45" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex flex-wrap gap-2", children: b.stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "border border-border px-2.5 py-1 text-xs font-mono uppercase tracking-wider text-muted-foreground", children: s }, s)) })
      ] })
    ] }, b.name)) })
  ] }) });
}
const g1 = "/assets/gallery1-DUqLsVN0.jpg";
const g2 = "/assets/gallery2-BUAncYN2.jpg";
const g3 = "/assets/gallery3-CfUr-obk.jpg";
const imgs = [
  { src: g2, alt: "Mecânico trabalhando", span: "col-span-2 row-span-2" },
  { src: g1, alt: "Escape esportivo", span: "row-span-2" },
  { src: b1, alt: "Custom build", span: "" },
  { src: g3, alt: "Farol", span: "" },
  { src: engine, alt: "Motor", span: "col-span-2" },
  { src: b2, alt: "Cafe racer", span: "" },
  { src: b3, alt: "Racing", span: "" }
];
function Gallery() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "galeria", className: "relative py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary", children: "[04] · Galeria" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl font-black uppercase leading-none md:text-7xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-stroke", children: "Garagem" }),
        " em ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-fire", children: "movimento." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px]", children: imgs.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `group relative overflow-hidden cut-corner ${img.span}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img.src, alt: img.alt, loading: "lazy", className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" })
    ] }, i)) })
  ] }) });
}
const stats = [
  { value: 3e3, suffix: "+", label: "Motos atendidas" },
  { value: 10, suffix: "+", label: "Anos de experiência" },
  { value: 500, suffix: "+", label: "Projetos personalizados" },
  { value: 98, suffix: "%", label: "Satisfação dos clientes" }
];
function Counter({ to, suffix }) {
  const [n, setN] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1800;
        const tick = (t) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, children: [
    n.toLocaleString("pt-BR"),
    suffix
  ] });
}
function Stats() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative py-20 border-y border-border bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-grid opacity-50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container relative mx-auto grid grid-cols-2 gap-px bg-border md:grid-cols-4 px-0 md:px-8", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background p-8 text-center md:text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl md:text-6xl font-black text-gradient-fire", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: s.value, suffix: s.suffix }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 font-mono text-xs uppercase tracking-widest text-muted-foreground", children: s.label })
    ] }, s.label)) })
  ] });
}
const items = [
  { name: "Rafael Moura", bike: "BMW S1000RR", text: "Mandei preparar meu motor e a moto virou outra coisa. Resposta brutal e acabamento impecável. Não confio em outra oficina." },
  { name: "Juliana Castro", bike: "Ducati Panigale V2", text: "Atendimento de outro nível. Me explicaram cada parte do serviço e o resultado superou tudo que esperava. Virei cliente fiel." },
  { name: "Diego Almeida", bike: "Kawasaki ZX-10R", text: "O remap mudou completamente a entrega de potência. Sente o torque chegando muito antes. Equipe que entende de pista." },
  { name: "Lucas Ferraz", bike: "Yamaha MT-09", text: "Fizeram uma custom no meu estilo. Cada detalhe pensado. Quando ligo a moto, sei que tem alma de garagem ali dentro." }
];
function Testimonials() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary", children: "[05] · Depoimentos" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl font-black uppercase leading-none md:text-6xl", children: [
        "Quem pilota ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-fire", children: "aprova." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2", children: items.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "group relative cut-corner border border-border bg-card p-8 transition-colors hover:border-primary/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Quote, { className: "h-8 w-8 text-primary/60 mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "text-lg leading-relaxed text-foreground/90", children: [
        '"',
        t.text,
        '"'
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "mt-6 flex items-center gap-4 border-t border-border pt-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center bg-primary/10 font-display font-bold text-primary text-lg", children: t.name.split(" ").map((n) => n[0]).slice(0, 2).join("") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold uppercase tracking-wide", children: t.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs uppercase tracking-widest text-muted-foreground", children: t.bike })
        ] })
      ] })
    ] }, t.name)) })
  ] }) });
}
function Contact() {
  const [form, setForm] = reactExports.useState({ name: "", phone: "", bike: "", service: "" });
  const onSubmit = (e) => {
    e.preventDefault();
    const msg = `Olá! Sou ${form.name}. Moto: ${form.bike}. Serviço: ${form.service}. Telefone: ${form.phone}`;
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(msg)}`, "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contato", className: "relative py-24 md:py-32 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary", children: "[06] · Contato" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-5xl font-black uppercase leading-none md:text-7xl", children: [
        "Acelere o",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-fire", children: "orçamento." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 lg:grid-cols-[1fr_1.2fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        [
          { icon: MapPin, title: "Endereço", text: "Av. dos Pilotos, 1450 — Vila Industrial, São Paulo / SP" },
          { icon: Phone, title: "Telefone", text: "(11) 9 9999-9999" },
          { icon: Clock, title: "Horário", text: "Seg–Sex: 08h–19h · Sáb: 09h–14h" }
        ].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 border border-border bg-card/60 p-5 cut-corner", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 shrink-0 items-center justify-center bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(i.icon, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold uppercase tracking-wide", children: i.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground mt-1", children: i.text })
          ] })
        ] }, i.title)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "https://wa.me/5511999999999", target: "_blank", rel: "noreferrer", className: "flex items-center justify-center gap-3 cut-corner bg-primary px-6 py-5 font-display font-bold uppercase tracking-widest text-primary-foreground animate-pulse-glow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5" }),
          " Chamar no WhatsApp"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cut-corner overflow-hidden border border-border h-56", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "iframe",
          {
            title: "Mapa",
            src: "https://www.openstreetmap.org/export/embed.html?bbox=-46.66%2C-23.57%2C-46.61%2C-23.54&layer=mapnik",
            className: "h-full w-full grayscale contrast-125"
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "cut-corner border border-border bg-card p-6 md:p-10 space-y-5 border-glow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs uppercase tracking-[0.3em] text-primary", children: "// Orçamento rápido" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl font-black uppercase", children: "Conte sobre sua moto." }),
        [
          { k: "name", l: "Seu nome", type: "text" },
          { k: "phone", l: "Telefone / WhatsApp", type: "tel" },
          { k: "bike", l: "Moto (modelo / ano)", type: "text" }
        ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-xs uppercase tracking-widest text-muted-foreground", children: f.l }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              required: true,
              type: f.type,
              value: form[f.k],
              onChange: (e) => setForm({ ...form, [f.k]: e.target.value }),
              className: "mt-2 w-full bg-background border border-border px-4 py-3 font-body focus:border-primary focus:outline-none transition-colors"
            }
          )
        ] }, f.k)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "font-mono text-xs uppercase tracking-widest text-muted-foreground", children: "Serviço desejado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              required: true,
              rows: 4,
              value: form.service,
              onChange: (e) => setForm({ ...form, service: e.target.value }),
              className: "mt-2 w-full bg-background border border-border px-4 py-3 font-body focus:border-primary focus:outline-none transition-colors resize-none"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "group inline-flex w-full items-center justify-center gap-3 cut-corner bg-primary px-6 py-4 font-display font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.01]", children: [
          "Enviar para o WhatsApp",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-5 w-5 transition-transform group-hover:translate-x-1" })
        ] })
      ] })
    ] })
  ] }) });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "relative border-t border-border bg-background py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-8 w-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rotate-45 border-2 border-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-1 rotate-45 bg-primary" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-xl font-bold tracking-widest", children: [
            "CEBOLA",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "/" }),
            "MOTOS"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-sm text-sm text-muted-foreground", children: "Oficina especializada em motos com atendimento de ponta. Paixão por duas rodas, precisão em cada serviço." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-sm uppercase tracking-widest text-primary mb-4", children: "Navegação" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-sm text-muted-foreground", children: ["Serviços", "Experiência", "Projetos", "Galeria", "Contato"].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `#${l.toLowerCase()}`, className: "hover:text-primary transition-colors", children: l }) }, l)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-sm uppercase tracking-widest text-primary mb-4", children: "Conecte" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: [Instagram, Facebook, Youtube].map((I, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "flex h-10 w-10 items-center justify-center border border-border hover:border-primary hover:text-primary transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(I, { className: "h-4 w-4" }) }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground", children: "@cebolamotos / oficial" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-col md:flex-row gap-4 justify-between border-t border-border pt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Cebola Motos — Todos os direitos reservados."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "São Paulo · BR" })
    ] })
  ] }) });
}
function WhatsAppFab() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "a",
    {
      href: "https://wa.me/5511999999999?text=Olá!%20Quero%20um%20orçamento.",
      target: "_blank",
      rel: "noreferrer",
      className: "fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 cut-corner bg-primary px-4 py-3 font-display font-bold uppercase tracking-widest text-primary-foreground shadow-2xl animate-pulse-glow",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-5 w-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "WhatsApp" })
      ]
    }
  );
}
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stats, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Services, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Experience, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Differentials, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Builds, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Gallery, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Testimonials, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Contact, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppFab, {})
  ] });
}
export {
  Index as component
};
