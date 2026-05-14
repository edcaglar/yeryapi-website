import type { Project } from "@/data/projects";

type ProjectsListProps = {
  projects: Project[];
};

export default function ProjectsList({ projects }: ProjectsListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {projects.map((project) => (
        <article
          key={project.id}
          className="rounded-xl border border-border/50 bg-card p-6"
        >
          <h3 className="text-base font-semibold text-foreground">
            {project.title}
          </h3>
          <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
            {project.category}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.serviceTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
            {project.institutionTags?.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-orange-primary/40 bg-orange-primary/5 px-3 py-1 text-xs text-orange-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
