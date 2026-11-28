export interface Project {
  id: string;

  title: string;
  shortDescription: string;
  description: string;

  technologies: string[];

  platforms: ProjectPlatform[];

  githubUrl?: string;
  liveUrl?: string;

  image: string;

  featured: boolean;

  completed: boolean;

  year: number;

  overview: string;

  objectives: string[];

  challenges: string[];

  lessons: string[];
}

export interface ProjectPlatform {
  type: "web" | "mobile";
  label: string;
  url?: string;
}
