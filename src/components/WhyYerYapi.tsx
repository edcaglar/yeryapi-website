import { homepageData } from "@/data/homepage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function WhyYerYapi() {
  return (
    <section id="neden-yer-yapi" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Neden <span className="text-orange-primary">Yer Yapı Group</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {homepageData.companyIntro.highlight}
          </p>
          <div className="w-24 h-1 bg-orange-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {homepageData.whyUs.map((item) => (
            <Card
              key={item.title}
              className="border-border/50 bg-card hover:border-orange-primary/30 transition-colors"
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-foreground">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
