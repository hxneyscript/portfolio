import { useLocation } from "react-router-dom";
import Container from "@/components/layout/Container";
import { navigation } from "@/constants/navigation";
import { profile } from "@/data/profile";

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="py-6">
      <Container>
        <nav className="flex items-center justify-between">
          <a
            href="/"
            className="text-lg font-semibold tracking-tight"
          >
            {profile.firstName} {profile.lastName}
          </a>

          <div className="flex items-center gap-8">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={pathname === "/" ? item.href : `/${item.href}`}
                className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </Container>
    </header>
  );
}
