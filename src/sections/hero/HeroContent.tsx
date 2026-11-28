import { profile } from "@/data/profile";
import Heading from "@/components/ui/Heading";

export default function HeroContent() {
  return (
    <>
      <Heading>
        {profile.firstName} {profile.lastName}
      </Heading>

      <p className="mt-4 text-2xl text-neutral-600">{profile.headline}</p>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-400">
        {profile.description}
      </p>
    </>
  );
}
