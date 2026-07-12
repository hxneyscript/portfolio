export interface Project {
  id: string;

  title: string;
  shortDescription: string;
  description: string;

  technologies: string[];

  githubUrl: string;
  liveUrl?: string;

  image: string;

  featured: boolean;

  completed: boolean;

  year: number;
}