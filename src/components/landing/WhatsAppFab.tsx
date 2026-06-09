import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/5511999999999?text=Olá!%20Quero%20um%20orçamento."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 cut-corner bg-primary px-4 py-3 font-display font-bold uppercase tracking-widest text-primary-foreground shadow-2xl animate-pulse-glow"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
