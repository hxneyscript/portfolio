import type { Project } from "@/types/project";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
   <Link to={`/projects/${project.id}`}>
    <article className="overflow-hidden rounded-xl border border-neutral-800 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-700 hover:shadow-2xl">
      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold tracking-tight">
          {project.title}
        </h3>

        <p className="mt-3 leading-7 text-neutral-400">
          {project.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.platforms.map((platform) => (
            <span
              key={`${platform.type}-${platform.label}`}
              className="rounded-full border border-neutral-700 px-3 py-1 text-xs font-medium text-neutral-300"
            >
              {platform.label}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md bg-neutral-800 px-2 py-1 text-xs font-medium"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-neutral-500">
          <span>{project.year}</span>

          <span>
            {project.completed ? "Completed" : "In Progress"}
          </span>
        </div>
      </div>
    </article>
   </Link>
  );
}
