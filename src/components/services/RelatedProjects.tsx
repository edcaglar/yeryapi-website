import { projects } from "@/data/projects";
import type { ServiceDetail } from "@/data/services";

type RelatedProjectsProps = {
  service: ServiceDetail;
};

export default function RelatedProjects({ service }: RelatedProjectsProps) {
  const relatedProjects = service.relatedProjectIds
    ? projects.filter((project) => service.relatedProjectIds?.includes(project.id))
    : [];

  if (relatedProjects.length === 0 && !service.relatedProjectsNote) {
    return null;
  }

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          İlgili Proje Deneyimi
        </h2>
        {relatedProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-lg border border-border/50 bg-card p-4 text-sm text-muted-foreground"
              >
                {project.title}
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-border/50 bg-card p-4 text-sm text-muted-foreground">
            {service.relatedProjectsNote}
          </div>
        )}
      </div>
    </section>
  );
}
