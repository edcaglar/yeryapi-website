import Link from "next/link";
import type { ServiceDetail } from "@/data/services";
import { Button } from "@/components/ui/button";
import { homepageData } from "@/data/homepage";

type ServiceCTAProps = {
  service: ServiceDetail;
};

export default function ServiceCTA({ service }: ServiceCTAProps) {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border/50 bg-background p-8 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                Bu hizmet için teklif almak ister misiniz?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Projenizin kapsamını paylaşın, Yer Yapı Group ekibi saha ve
                mühendislik ihtiyaçlarınıza göre sizinle iletişime geçsin.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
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
                  <Link
                    href="tel:+905388822812"
                    aria-label="Telefonla aramak için arama başlat"
                  >
                    Bizi Arayın
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-orange-primary-foreground"
                >
                  <Link
                    href="https://wa.me/905388822812"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${service.title} için WhatsApp ile iletişime geç`}
                  >
                    WhatsApp ile İletişime Geçin
                  </Link>
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-border/50 bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                İletişim Bilgileri
              </h3>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div>
                  <div className="font-semibold text-foreground">Adres</div>
                  <div>{homepageData.contact.address}</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">GSM</div>
                  <div>{homepageData.contact.phones.join(" - ")}</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Tel / Faks</div>
                  <div>{homepageData.contact.phones[0]}</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">E-posta</div>
                  <Link
                    href={`mailto:${homepageData.contact.email}`}
                    className="text-orange-primary hover:text-orange-hover"
                  >
                    {homepageData.contact.email}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
