// lib/data.ts
import { Project, Experience, Skill } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "E-commerce Platform",
    description:
      "Full-stack e-commerce solution built with Next.js, TypeScript, and GraphQL",
    technologies: ["Next.js", "TypeScript", "GraphQL", "Prisma", "PostgreSQL"],
    imageUrl: "/images/ecommerce-preview.jpg",
    demoUrl: "https://demo.example.com",
    githubUrl: "https://github.com/murillo/ecommerce",
    category: "fullstack",
    featured: true,
  },
  {
    id: "2",
    title: "Real-time Dashboard",
    description: "Analytics dashboard with real-time data visualization",
    technologies: ["React", "D3.js", "WebSocket", "Node.js"],
    imageUrl: "/images/dashboard-preview.jpg",
    demoUrl: "https://dashboard.example.com",
    category: "web",
    featured: true,
  },
  // Add more projects...
];

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Tech Corp",
    position: "Senior Frontend Software Engineer",
    period: "2022 - Present",
    description: [
      "Led development of micro-frontend architecture serving 1M+ users",
      "Mentored junior developers and established coding standards",
      "Improved application performance by 40% through optimization techniques",
    ],
    technologies: ["React", "TypeScript", "GraphQL", "Next.js"],
    current: true,
  },
  // Add more experiences...
];

export const skills: Skill[] = [
  { name: "React", category: "frontend", level: 95 },
  { name: "TypeScript", category: "frontend", level: 90 },
  { name: "Next.js", category: "frontend", level: 88 },
  { name: "GraphQL", category: "backend", level: 85 },
  { name: "Node.js", category: "backend", level: 80 },
  // Add more skills...
];
