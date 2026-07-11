import Container from "@/components/layout/Container";
import HeroActions from "./HeroActions";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center">
      <Container>
        <div className="max-w-3xl">
          <HeroContent />
          <HeroActions />
        </div>
      </Container>
    </section>
  );
}