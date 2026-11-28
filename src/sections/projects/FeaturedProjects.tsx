import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "./ProjectCard";
import { getFeaturedProjects } from "@/lib/projects";
import { Link } from "react-router-dom";

export default function FeaturedProjects() {
  const featuredProjects = getFeaturedProjects();

  return (
    <section
      id="projects"
      className="py-28"
    >
      <Container>
        <SectionTitle
          title="Featured Projects"
          description="A selection of my most notable projects, showcasing my skills and experience."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/projects"
            className="inline-flex rounded-lg border border-neutral-700 px-5 py-3 text-sm font-medium transition-colors hover:bg-neutral-800"
          >
            Browse all projects
          </Link>
        </div>
      </Container>
    </section>
  );
}
