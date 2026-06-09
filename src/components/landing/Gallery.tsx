import g1 from "@/assets/gallery1.jpg";
import g2 from "@/assets/gallery2.jpg";
import g3 from "@/assets/gallery3.jpg";
import b1 from "@/assets/build1.jpg";
import b2 from "@/assets/build2.jpg";
import b3 from "@/assets/build3.jpg";
import engine from "@/assets/engine.jpg";

const imgs = [
  { src: g2, alt: "Mecânico trabalhando", span: "col-span-2 row-span-2" },
  { src: g1, alt: "Escape esportivo", span: "row-span-2" },
  { src: b1, alt: "Custom build", span: "" },
  { src: g3, alt: "Farol", span: "" },
  { src: engine, alt: "Motor", span: "col-span-2" },
  { src: b2, alt: "Cafe racer", span: "" },
  { src: b3, alt: "Racing", span: "" },
];

export function Gallery() {
  return (
    <section id="galeria" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12">
          <div className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary">
            [04] · Galeria
          </div>
          <h2 className="font-display text-5xl font-black uppercase leading-none md:text-7xl">
            <span className="text-stroke">Garagem</span> em <span className="text-gradient-fire">movimento.</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px]">
          {imgs.map((img, i) => (
            <div key={i} className={`group relative overflow-hidden cut-corner ${img.span}`}>
              <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
