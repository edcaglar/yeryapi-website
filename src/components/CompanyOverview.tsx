import { homepageData } from "@/data/homepage";

export default function CompanyOverview() {
  return (
    <section id="kurumsal" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-2xl border border-border/50 bg-card p-8 md:p-10">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                {homepageData.companyIntro.title}
              </h2>
              <div className="w-20 h-1 bg-orange-primary mt-4"></div>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {homepageData.companyIntro.description}
            </p>
            <div className="rounded-lg border border-border/50 bg-background p-4 text-sm text-muted-foreground">
              {homepageData.companyIntro.highlight}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
