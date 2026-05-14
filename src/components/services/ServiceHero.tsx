import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ServiceDetail } from "@/data/services";

type ServiceHeroProps = {
  service: ServiceDetail;
};

export default function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="bg-gradient-to-br from-background via-background to-card py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-xs text-muted-foreground mb-6" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-orange-primary">
                Ana Sayfa
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/hizmetler" className="hover:text-orange-primary">
                Hizmetler
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground font-medium" aria-current="page">
              {service.title}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            {service.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {service.shortDescription}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              className="bg-orange-primary text-orange-primary-foreground hover:bg-orange-hover"
            >
              <Link href="/iletisim" aria-label="Teklif almak için iletişim sayfasına git">
                Teklif Al
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-orange-primary-foreground"
            >
              <Link href="/iletisim" aria-label="İletişim sayfasına git">
                İletişime Geç
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
