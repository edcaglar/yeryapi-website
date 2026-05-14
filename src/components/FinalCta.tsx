import Link from "next/link";
import { homepageData } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export default function FinalCta() {
  const { finalCta, contact } = homepageData;

  return (
    <section id="teklif" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border/60 bg-card p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                {finalCta.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {finalCta.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {finalCta.ctas.map((cta) => (
                  <Button
                    key={cta.label}
                    asChild
                    className="bg-orange-primary text-orange-primary-foreground hover:bg-orange-hover"
                  >
                    <Link href={cta.href} aria-label={cta.ariaLabel}>
                      {cta.label}
                    </Link>
                  </Button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border/50 bg-background p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                İletişim Bilgileri
              </h3>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div>
                  <div className="font-semibold text-foreground">Adres</div>
                  <div>{contact.address}</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Telefon</div>
                  <div>{contact.phones.join(" - ")}</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Tel / Faks</div>
                  <div>{contact.phones[0]}</div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">E-posta</div>
                  <Link
                    href={`mailto:${contact.email}`}
                    className="text-orange-primary hover:text-orange-hover"
                  >
                    {contact.email}
                  </Link>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Web</div>
                  <Link
                    href={`https://${contact.website}`}
                    className="text-orange-primary hover:text-orange-hover"
                  >
                    {contact.website}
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
