import type { Project } from "@/types/project";

// I load each project from its own folder so I can add or remove work without
// editing this catalog or the presentation components.
const projectFiles = import.meta.glob("./projects/*/project.json", {
  eager: true,
  import: "default",
}) as Record<string, Project>;

export const projects = Object.values(projectFiles).sort(
  (first, second) => second.year - first.year || first.title.localeCompare(second.title),
);
