import Image from "next/image";
import type { ServiceDetail } from "@/data/services";

type ServiceGalleryProps = {
  service: ServiceDetail;
};

export default function ServiceGallery({ service }: ServiceGalleryProps) {
  if (!service.gallery || service.gallery.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          Sahadan Görseller
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.gallery.map((item) => (
            <div
              key={item.src}
              className="relative h-56 md:h-72 overflow-hidden rounded-xl border border-border/50 bg-card"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
