import Link from "next/link";
import { homepageData } from "@/data/homepage";

export default function Services() {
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {homepageData.services.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-border/50 bg-card p-6"
            >
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {category.description}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.items.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-lg border border-border/50 bg-background p-4"
                  >
                    <h4 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h4>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
