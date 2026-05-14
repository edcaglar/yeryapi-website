import Link from "next/link";
import { homepageData } from "@/data/homepage";

export default function Services() {
  // Tüm kategorilerden tüm hizmetleri birleştir
  const allServices = homepageData.services.flatMap(
    (category) =>
      category.items.map((item) => ({
        ...item,
        category: category.title,
      }))
  );

  // İlk 6 hizmeti göster
  const displayedServices = allServices.slice(0, 6);
  const hasMore = allServices.length > 6;

  return (
    <section id="hizmetler" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Hizmet <span className="text-orange-primary">Alanlarımız</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Yer Yapı Group&apos;un jeolojik-jeoteknik ve jeofizik hizmet kapsamını
            katalogdaki başlıklarla sunuyoruz.
          </p>
          <div className="w-24 h-1 bg-orange-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedServices.map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-border/50 bg-card p-4 hover:border-orange-primary/30 transition-colors"
            >
              <p className="text-xs font-semibold text-orange-primary mb-2">
                {item.category}
              </p>
              <h3 className="text-sm font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                {item.description}
              </p>
              {"slug" in item && item.slug && (
                <Link
                  href={`/hizmetler/${item.slug}`}
                  className="mt-3 inline-flex text-xs font-semibold text-orange-primary hover:text-orange-hover"
                  aria-label={`${item.title} hizmetini incele`}
                >
                  Hizmeti İncele
                </Link>
              )}
            </article>
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-8">
            <Link
              href="/hizmetler"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-orange-primary/30 bg-orange-primary/5 text-orange-primary hover:bg-orange-primary/10 font-semibold transition-colors"
              aria-label="Tüm hizmetleri görüntüle"
            >
              Tümünü Gör
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
