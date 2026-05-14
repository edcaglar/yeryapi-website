import Link from "next/link";
import { Phone, MapPin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { homepageData } from "@/data/homepage";

export default function QuickContact() {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card className="border-orange-primary/20 bg-gradient-to-br from-card to-background">
            <CardContent className="p-8">
              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Hızlı <span className="text-orange-primary">İletişim</span>
                </h2>
                <p className="text-muted-foreground">
                  Projeleriniz için hemen bizimle iletişime geçin
                </p>
              </div>

              {/* Contact info */}
              <div className="space-y-6 mb-8">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-orange-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Telefon</div>
                    <Link
                      href="tel:+905388822812"
                      className="text-lg text-orange-primary hover:text-orange-hover transition-colors"
                    >
                      {homepageData.contact.phones.join(" - ")}
                    </Link>
                    <div className="text-sm text-muted-foreground">
                      Tel / Faks: {homepageData.contact.phones[0]}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-orange-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Adres</div>
                    <div className="text-muted-foreground">
                      {homepageData.contact.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-orange-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">E-posta</div>
                    <Link
                      href={`mailto:${homepageData.contact.email}`}
                      className="text-lg text-orange-primary hover:text-orange-hover transition-colors"
                    >
                      {homepageData.contact.email}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button
                  asChild
                  className="bg-orange-primary text-orange-primary-foreground hover:bg-orange-hover"
                >
                  <Link
                    href="tel:+905388822812"
                    className="flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    Hemen Ara
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-orange-primary-foreground bg-transparent"
                >
                  <Link
                    href="/iletisim"
                    className="flex items-center justify-center gap-2"
                  >
                    Teklif Al
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
