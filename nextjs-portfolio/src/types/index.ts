// types/index.ts
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  videoUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  category: ProjectCategory;
  featured: boolean;
}

export type ProjectCategory =
  | "web"
  | "mobile"
  | "fullstack"
  | "open-source"
  | "game"
  | "utility"
  | "landing";

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string[];
  technologies: string[];
  current: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: string;
}

export interface Skill {
  name: string;
  category: SkillCategory;
  level: number;
  icon?: string;
}

export type SkillCategory = "frontend" | "backend" | "uiux" | "devops" | "testing" | "database" | "dataviz" | "cms" | "methodology";
