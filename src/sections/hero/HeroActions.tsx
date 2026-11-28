import Button from "@/components/ui/Button";

export default function HeroActions() {
  return (
    <div className="mt-10 flex gap-4">
      <Button href="#projects">View Projects</Button>

      <Button href="#contact" variant="secondary">
        Contact Me
      </Button>
    </div>
  );
}
