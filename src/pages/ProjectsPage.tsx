import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Navbar from "@/sections/navbar";
import ProjectCard from "@/sections/projects/ProjectCard";
import { getAllProjects } from "@/lib/projects";

export default function ProjectsPage() {
  const allProjects = getAllProjects();

  return (
    <>
      <Navbar />
      <main className="py-16">
        <Container>
          <a
            href="/"
            className="inline-flex text-sm text-neutral-400 transition-colors hover:text-white"
          >
            ← Back to home
          </a>

          <div className="mt-10">
            <SectionTitle
              title="All Projects"
              description="A complete collection of the projects I've built and the platforms they're available on."
            />
          </div>

          {allProjects.length > 0 ? (
            <div className="mt-16 grid gap-8 lg:grid-cols-2">
              {allProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="mt-16 text-center text-neutral-400">
              I'm preparing my first projects for this portfolio. Check back soon.
            </p>
          )}
        </Container>
      </main>
    </>
  );
}
