import Link from "next/link";
import { Button } from "@/components/ui/button";
import { projectCategories, projects } from "@/data/projects";

export default function ProjectExperience() {
  return (
    <section id="proje-deneyimi" className="py-16 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Proje <span className="text-orange-primary">Deneyimi</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Yer Yapı Group&apos;un katalogda yer alan proje deneyimi ve hizmet
            alanlarından örnekler.
          </p>
          <div className="w-24 h-1 bg-orange-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projectCategories.map((category) => {
            const items = projects
              .filter((project) => project.category === category)
              .slice(0, 3);

            return (
              <article
                key={category}
                className="rounded-lg border border-border/50 bg-background p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {category}
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {items.map((project) => (
                    <li key={project.id} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-primary" />
                      <span>{project.title}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Button
            asChild
            className="bg-orange-primary text-orange-primary-foreground hover:bg-orange-hover"
          >
            <Link
              href="/projeler"
              aria-label="Projelerimizi incelemek için projeler sayfasına git"
            >
              Projelerimizi İncele
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
