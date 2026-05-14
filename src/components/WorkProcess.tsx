import { homepageData } from "@/data/homepage";

export default function WorkProcess() {
  return (
    <section id="calisma-sureci" className="py-16 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Çalışma <span className="text-orange-primary">Süreci</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Proje ihtiyacına göre ilerleyen temel adımlar.
          </p>
          <div className="w-24 h-1 bg-orange-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {homepageData.process.map((step, index) => (
            <div
              key={step.title}
              className="rounded-lg border border-border/50 bg-background p-6"
            >
              <div className="text-sm font-semibold text-orange-primary">
                0{index + 1}
              </div>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
