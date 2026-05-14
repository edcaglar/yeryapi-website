"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/data/projects";
import ProjectsList from "@/components/projects/ProjectsList";

type ProjectsFilterProps = {
  projects: Project[];
  categories: ProjectCategory[];
};

type FilterCategory = "Tümü" | ProjectCategory;

export default function ProjectsFilter({ projects, categories }: ProjectsFilterProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("Tümü");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Tümü") {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  const filterOptions: FilterCategory[] = ["Tümü", ...categories];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {filterOptions.map((option) => {
          const isActive = option === activeCategory;

          return (
            <button
              key={option}
              type="button"
              onClick={() => setActiveCategory(option)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? "border-orange-primary bg-orange-primary/10 text-orange-primary"
                  : "border-border/60 text-muted-foreground hover:border-orange-primary/50"
              }`}
              aria-pressed={isActive}
            >
              {option}
            </button>
          );
        })}
      </div>

      <ProjectsList projects={filteredProjects} />
    </div>
  );
}
