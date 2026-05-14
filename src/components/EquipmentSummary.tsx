import { homepageData } from "@/data/homepage";

export default function EquipmentSummary() {
  return (
    <section id="makine-parki" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Makine Parkı ve <span className="text-orange-primary">Ekipman</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Saha uygulamalarını destekleyen sondaj makineleri, ölçüm cihazları ve
            araçlar.
          </p>
          <div className="w-24 h-1 bg-orange-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {homepageData.equipment.map((group) => (
            <div
              key={group.title}
              className="rounded-lg border border-border/50 bg-card p-6"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
