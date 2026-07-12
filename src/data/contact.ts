import type { Contact } from "@/types/contact";
import { profile } from "./profile";

export const contact: Contact = {
  title: "Let's work together",

  description:
    "Whether you have a project, an opportunity or just want to connect, feel free to reach out.",

  email: profile.email,
  github: profile.github,
  linkedin: profile.linkedin,
};