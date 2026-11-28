import Container from "@/components/layout/Container";
import HeroActions from "./HeroActions";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <HeroContent />
          <HeroActions />
        </div>
      </Container>
    </section>
  );
}