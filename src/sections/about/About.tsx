import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { about } from "@/data/about";

export default function About() {
  return (
    <section id="about" className="py-28">
      <Container>
        <SectionTitle
          title={about.title}
          description="A little more about who I am and how I approach software development."
        />

        <div className="mt-12 max-w-3xl space-y-6">
          {about.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-lg leading-8 text-neutral-400"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}