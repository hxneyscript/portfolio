import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "./ProjectCard";
import { getFeaturedProjects } from "@/lib/projects";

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
      </Container>
    </section>
  );
}