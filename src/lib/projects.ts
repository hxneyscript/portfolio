import { projects } from "@/data/projects";

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}