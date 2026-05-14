import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { homepageData } from "@/data/homepage";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center bg-gradient-to-br from-background via-background to-card">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(31,59,91,0.12),transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance">
              {homepageData.hero.title}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground font-medium max-w-3xl mx-auto">
              {homepageData.hero.description}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              size="lg"
              className="bg-orange-primary text-orange-primary-foreground hover:bg-orange-hover text-base px-8 py-3"
            >
              <Link
                href={homepageData.hero.primaryCta.href}
                aria-label={homepageData.hero.primaryCta.ariaLabel}
                className="flex items-center gap-2"
              >
                {homepageData.hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-orange-primary-foreground text-base px-8 py-3 bg-transparent"
            >
              <Link
                href={homepageData.hero.secondaryCta.href}
                aria-label={homepageData.hero.secondaryCta.ariaLabel}
                className="flex items-center gap-2"
              >
                {homepageData.hero.secondaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {homepageData.hero.trustBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-border/60 bg-background px-4 py-2 text-xs font-medium text-muted-foreground"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
