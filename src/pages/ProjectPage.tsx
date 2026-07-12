import { useParams } from "react-router-dom";
import Container from "@/components/layout/Container";
import { getProjectById } from "@/lib/projects";

export default function ProjectPage() {
  const { id } = useParams();

  const project = id ? getProjectById(id) : undefined;

  if (!project) {
    return (
      <Container>
        <main className="py-20">
          <h1 className="text-4xl font-bold">Project not found</h1>
        </main>
      </Container>
    );
  }

  return (
    <main className="py-20">
      <Container>
        <img
          src={project.image}
          alt={project.title}
          className="h-96 w-full rounded-2xl object-cover"
        />

        <h1 className="mt-10 text-5xl font-bold tracking-tight">
          {project.title}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-400">
          {project.description}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md bg-neutral-800 px-3 py-2 text-sm font-medium"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-8 text-neutral-500">
          <span>📅 {project.year}</span>

          <span>{project.completed ? "✅ Completed" : "🚧 In Progress"}</span>
        </div>

        <div className="mt-10 flex gap-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-neutral-700 px-5 py-3 transition-colors hover:bg-neutral-800"
            >
              GitHub
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-5 py-3 text-black transition-opacity hover:opacity-90"
            >
              Live Demo
            </a>
          )}
        </div>
      </Container>
    </main>
  );
}
