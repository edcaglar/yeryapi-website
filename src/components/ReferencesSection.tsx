import { homepageData } from "@/data/homepage";

export default function ReferencesSection() {
  const { publicInstitutions, featuredCompanies } = homepageData.references;

  return (
    <section id="referanslar" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Kurumsal <span className="text-orange-primary">Deneyim</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Kamu ve özel sektör projelerinde edinilen kurumsal deneyim.
          </p>
          <div className="w-24 h-1 bg-orange-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-lg border border-border/50 bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {publicInstitutions.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {publicInstitutions.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border/50 bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {featuredCompanies.title}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
              {featuredCompanies.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
