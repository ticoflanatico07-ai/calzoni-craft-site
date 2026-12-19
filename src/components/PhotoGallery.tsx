import MediaCarousel from "@/components/MediaCarousel";
import p1 from "@/assets/pizza-new-1.webp";
import p2 from "@/assets/pizza-new-2.webp";
import p3 from "@/assets/pizza-new-3.webp";
import p4 from "@/assets/pizza-new-4.webp";
import p5 from "@/assets/pizza-new-5.webp";
import p6 from "@/assets/pizza1.webp";
import p7 from "@/assets/pizza2.webp";
import p8 from "@/assets/pizza3.webp";
import p9 from "@/assets/pizza4.webp";
import p10Asset from "@/assets/pizza-new-6.webp";

const photos = [
  { src: p10Asset, alt: "Pizza meio quatro queijos meio presunto Calzoni" },
  { src: p1, alt: "Pizza meio calabresa meio chocolate Calzoni" },
  { src: p2, alt: "Pizza artesanal Calzoni saindo do forno" },
  { src: p3, alt: "Pizza margherita Calzoni" },
  { src: p4, alt: "Pizza portuguesa Calzoni" },
  { src: p5, alt: "Pizza calabresa meio queijo Calzoni" },
  { src: p6, alt: "Pizza Calzoni sabor especial" },
  { src: p7, alt: "Pizza Calzoni tradicional" },
  { src: p8, alt: "Pizza Calzoni recheada" },
  { src: p9, alt: "Pizza Calzoni doce" },
];

const PhotoGallery = () => {
  return (
    <section id="fotos" className="py-14 md:py-20 bg-background">
      <div className="container mx-auto px-2 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Nossas Pizzas
          </h2>
          <div className="divider-gold w-24 mx-auto mt-4" />
        </div>

        <MediaCarousel label="Nossas Pizzas">
          {photos.map((photo) => (
            <div key={photo.alt} className="aspect-square overflow-hidden rounded-sm border border-border bg-card">
              <img src={photo.src} alt={photo.alt} loading="eager" decoding="async" width={400} height={400} className="w-full h-full object-cover" />
            </div>
          ))}
        </MediaCarousel>
      </div>
    </section>
  );
};

export default PhotoGallery;