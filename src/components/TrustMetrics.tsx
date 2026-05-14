import { homepageData } from "@/data/homepage";

export default function TrustMetrics() {
  return (
    <section id="guven-gostergeleri" className="py-16 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Sayısal <span className="text-orange-primary">Güven</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Teknik kadro ve saha kapasitemizi katalogdaki verilerle özetliyoruz.
          </p>
          <div className="w-24 h-1 bg-orange-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {homepageData.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-border/50 bg-background p-6 text-center"
            >
              <div className="text-3xl font-bold text-foreground">
                {metric.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-orange-primary">
                {metric.label}
              </div>
              {"description" in metric && metric.description && (
                <p className="mt-2 text-xs text-muted-foreground">
                  {metric.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
