import Button from "@/components/ui/Button";

export default function HeroActions() {
  return (
    <div className="mt-10 flex gap-4">
      <a href="#projects">
        <Button>
          View Projects
        </Button>
      </a>

      <Button variant="secondary">
        Contact Me
      </Button>
    </div>
  );
}
