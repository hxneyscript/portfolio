import Button from "@/components/ui/Button";

export default function HeroActions() {
  return (
    <div className="mt-10 flex gap-4">
      <Button>
        View Projects
      </Button>

      <Button variant="secondary">
        Contact Me
      </Button>
    </div>
  );
}