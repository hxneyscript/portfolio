import Container from "@/components/layout/Container";
import { profile } from "@/data/profile";

export default function Navbar() {
  return (
    <header className="py-6">
      <Container>
        <nav className="flex items-center justify-between">
          <span className="text-lg font-semibold">
            {profile.firstName} {profile.lastName}
          </span>

          <div className="flex items-center gap-8">
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </Container>
    </header>
  );
}