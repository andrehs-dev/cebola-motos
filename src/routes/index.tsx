import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { Experience } from "@/components/landing/Experience";
import { Differentials } from "@/components/landing/Differentials";
import { Builds } from "@/components/landing/Builds";
import { Gallery } from "@/components/landing/Gallery";
import { Stats } from "@/components/landing/Stats";
import { Testimonials } from "@/components/landing/Testimonials";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFab } from "@/components/landing/WhatsAppFab";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cebola Motos — Oficina de Motos & Customização" },
      { name: "description", content: "Oficina especializada em motos: preparação de motor, remap, suspensão, escape e customização. Potência que você sente no acelerador." },
      { property: "og:title", content: "Cebola Motos — Potência que você sente no acelerador" },
      { property: "og:description", content: "Preparação de motor, remap, suspensão e customização para motos de alta performance." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Experience />
        <Differentials />
        <Builds />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
