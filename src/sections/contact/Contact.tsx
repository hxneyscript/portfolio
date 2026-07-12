import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { contact } from "@/data/contact";

export default function Contact() {
  return (
    <section id="contact" className="py-28">
      <Container>
        <SectionTitle
          title={contact.title}
          description={contact.description}
        />

        <div className="mt-12 flex flex-col gap-4">
          <a
            href={`mailto:${contact.email}`}
            className="text-lg text-neutral-300 transition-colors hover:text-white"
          >
            {contact.email}
          </a>

          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg text-neutral-300 transition-colors hover:text-white"
          >
            GitHub
          </a>

          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg text-neutral-300 transition-colors hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </Container>
    </section>
  );
}