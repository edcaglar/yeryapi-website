import type { ServiceDetail } from "@/data/services";

type ServiceEquipmentProps = {
  service: ServiceDetail;
};

export default function ServiceEquipment({ service }: ServiceEquipmentProps) {
  if (!service.relatedEquipment || service.relatedEquipment.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          İlgili Ekipmanlar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {service.relatedEquipment.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-border/50 bg-background p-4 text-sm text-muted-foreground"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
