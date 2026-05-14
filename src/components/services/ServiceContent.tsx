import type { ServiceDetail } from "@/data/services";

type ServiceContentProps = {
  service: ServiceDetail;
};

export default function ServiceContent({ service }: ServiceContentProps) {
  const paragraphs = service.intro.split("\n\n");

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Hizmet Açıklaması
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Hangi Çalışmalarda Kullanılır?
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                {service.usageAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-primary" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.deliverables && service.deliverables.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">
                  Sunulan Çıktılar
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            {service.relatedStaff && service.relatedStaff.length > 0 && (
              <div className="rounded-xl border border-border/50 bg-card p-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Yer Yapı&apos;nın Teknik Kapasitesi
                </h2>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {service.relatedStaff.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.relatedInstitutions && service.relatedInstitutions.length > 0 && (
              <div className="rounded-xl border border-border/50 bg-card p-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  İlgili Kurum Deneyimi
                </h2>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {service.relatedInstitutions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
