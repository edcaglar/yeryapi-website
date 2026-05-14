import Link from "next/link";
import type { ServiceDetail } from "@/data/services";
import { serviceDetails } from "@/data/services";

const getServicePath = (slug: string) => `/hizmetler/${slug}`;

type OtherServicesProps = {
  service: ServiceDetail;
};

export default function OtherServices({ service }: OtherServicesProps) {
  const sameCategory = serviceDetails.filter(
    (item) => item.category === service.category && item.slug !== service.slug
  );
  const otherCategory = serviceDetails.filter(
    (item) => item.category !== service.category
  );

  const orderedServices = [...sameCategory, ...otherCategory];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          Diğer Hizmetler
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {orderedServices.map((item) => (
            <Link
              key={item.slug}
              href={getServicePath(item.slug)}
              className="rounded-lg border border-border/50 bg-card p-4 hover:border-orange-primary/50 transition-colors"
              aria-label={`${item.title} hizmetini incele`}
            >
              <div className="text-sm font-semibold text-foreground">
                {item.title}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                {item.shortDescription}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
