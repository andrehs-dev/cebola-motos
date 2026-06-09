import { useState } from "react";
import { MapPin, Phone, Clock, MessageCircle, Send } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", bike: "", service: "" });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá! Sou ${form.name}. Moto: ${form.bike}. Serviço: ${form.service}. Telefone: ${form.phone}`;
    window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section id="contato" className="relative py-24 md:py-32 border-t border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary">
            [06] · Contato
          </div>
          <h2 className="font-display text-5xl font-black uppercase leading-none md:text-7xl">
            Acelere o<br /><span className="text-gradient-fire">orçamento.</span>
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            {[
              { icon: MapPin, title: "Endereço", text: "Av. dos Pilotos, 1450 — Vila Industrial, São Paulo / SP" },
              { icon: Phone, title: "Telefone", text: "(11) 9 9999-9999" },
              { icon: Clock, title: "Horário", text: "Seg–Sex: 08h–19h · Sáb: 09h–14h" },
            ].map((i) => (
              <div key={i.title} className="flex gap-4 border border-border bg-card/60 p-5 cut-corner">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary text-primary-foreground">
                  <i.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-bold uppercase tracking-wide">{i.title}</div>
                  <div className="text-sm text-muted-foreground mt-1">{i.text}</div>
                </div>
              </div>
            ))}
            <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 cut-corner bg-primary px-6 py-5 font-display font-bold uppercase tracking-widest text-primary-foreground animate-pulse-glow">
              <MessageCircle className="h-5 w-5" /> Chamar no WhatsApp
            </a>
            <div className="cut-corner overflow-hidden border border-border h-56">
              <iframe
                title="Mapa"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-46.66%2C-23.57%2C-46.61%2C-23.54&layer=mapnik"
                className="h-full w-full grayscale contrast-125"
              />
            </div>
          </div>

          <form onSubmit={onSubmit} className="cut-corner border border-border bg-card p-6 md:p-10 space-y-5 border-glow">
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary">// Orçamento rápido</div>
            <h3 className="font-display text-3xl font-black uppercase">Conte sobre sua moto.</h3>
            {[
              { k: "name", l: "Seu nome", type: "text" },
              { k: "phone", l: "Telefone / WhatsApp", type: "tel" },
              { k: "bike", l: "Moto (modelo / ano)", type: "text" },
            ].map((f) => (
              <div key={f.k}>
                <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{f.l}</label>
                <input
                  required
                  type={f.type}
                  value={(form as any)[f.k]}
                  onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                  className="mt-2 w-full bg-background border border-border px-4 py-3 font-body focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            ))}
            <div>
              <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Serviço desejado</label>
              <textarea
                required
                rows={4}
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="mt-2 w-full bg-background border border-border px-4 py-3 font-body focus:border-primary focus:outline-none transition-colors resize-none"
              />
            </div>
            <button className="group inline-flex w-full items-center justify-center gap-3 cut-corner bg-primary px-6 py-4 font-display font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.01]">
              Enviar para o WhatsApp
              <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
