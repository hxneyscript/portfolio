import { useParams } from "react-router-dom";
import Container from "@/components/layout/Container";
import { getProjectById } from "@/lib/projects";
import Navbar from "@/sections/navbar";

export default function ProjectPage() {
  const { id } = useParams();

  const project = id ? getProjectById(id) : undefined;

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="py-20">
          <Container>
            <h1 className="text-4xl font-bold">Project not found</h1>
            <p className="mt-4 text-neutral-400">
              This project may have been removed or the link may be incorrect.
            </p>
            <a
              href="/#projects"
              className="mt-8 inline-flex rounded-lg border border-neutral-700 px-5 py-3 transition-colors hover:bg-neutral-800"
            >
              Back to projects
            </a>
          </Container>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="py-20">
        <Container>
          <a
            href="/#projects"
            className="inline-flex text-sm text-neutral-400 transition-colors hover:text-white"
          >
            ← Back to projects
          </a>

          <img
            src={project.image}
            alt={project.title}
            className="mt-6 h-96 w-full rounded-2xl object-cover"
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

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Available versions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {project.platforms.map((platform) =>
              platform.url ? (
                <a
                  key={`${platform.type}-${platform.label}`}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-neutral-700 px-4 py-2 text-sm transition-colors hover:bg-neutral-800"
                >
                  {platform.label}
                </a>
              ) : (
                <span
                  key={`${platform.type}-${platform.label}`}
                  className="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-300"
                >
                  {platform.label}
                </span>
              ),
            )}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Overview</h2>
          <p className="mt-6 max-w-3xl leading-8 text-neutral-400">
            {project.overview}
          </p>
        </section>

        <div className="mt-10 flex items-center gap-8 text-neutral-500">
          <span>📅 {project.year}</span>

          <span>{project.completed ? "✅ Completed" : "🚧 In Progress"}</span>
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Objectives</h2>

          <ul className="mt-6 list-disc space-y-3 pl-6 text-neutral-400">
            {project.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Challenges</h2>

          <ul className="mt-6 list-disc space-y-3 pl-6 text-neutral-400">
            {project.challenges.map((challenge) => (
              <li key={challenge}>{challenge}</li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">What I Learned</h2>

          <ul className="mt-6 list-disc space-y-3 pl-6 text-neutral-400">
            {project.lessons.map((lesson) => (
              <li key={lesson}>{lesson}</li>
            ))}
          </ul>
        </section>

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
    </>
  );
}
