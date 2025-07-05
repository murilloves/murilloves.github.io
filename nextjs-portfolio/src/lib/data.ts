// lib/data.ts
import { Project, Experience, Skill } from "@/types";

export const projects: Project[] = [
  {
    id: "8",
    title: "Classic Snake Game",
    description:
      "Browser-based Snake game with high score tracking and responsive controls",
    technologies: ["JavaScript", "HTML5 Canvas", "CSS3", "Game Development"],
    imageUrl: "https://iili.io/FciXJ0g.png",
    demoUrl: "https://murilloves.github.io/old-projects/snake/",
    githubUrl: "https://github.com/murilloves/old-projects/tree/main/snake",
    category: "game",
    featured: false,
  },
  {
    id: "7",
    title: "Wheel of Fortune Game",
    description:
      "Interactive spinning wheel game with customizable options and smooth animations",
    technologies: ["NextJS", "Tailwind", "Hooks", "Game Logic"],
    imageUrl: "https://iili.io/Fci1mkN.png",
    demoUrl: "https://murilloves.github.io/projects/app-wheel-of-fortune/",
    githubUrl:
      "https://github.com/murilloves/projects/tree/main/app-wheel-of-fortune",
    category: "game",
    featured: false,
  },
  {
    id: "6",
    title: "Social Media Dashboard",
    description:
      "Modern social media management interface with post scheduling and analytics",
    technologies: ["React", "CSS3", "JavaScript", "UI/UX Design"],
    imageUrl: "https://iili.io/Fci0SDX.png",
    demoUrl: "https://murilloves.github.io/projects/app-social-media/",
    githubUrl:
      "https://github.com/murilloves/projects/tree/main/app-social-media",
    category: "web",
    featured: false,
  },
  {
    id: "3",
    title: "Crypto Dashboard",
    description:
      "Next.js cryptocurrency tracking dashboard with real-time price updates and market analytics",
    technologies: [
      "Next.js",
      "TypeScript",
      "Chart.js",
      "Tailwind CSS",
      "API Integration",
    ],
    imageUrl: "https://iili.io/Fcicjzg.png",
    demoUrl: "https://murillo-nextjs-crypto-dashboard.vercel.app/",
    githubUrl: "https://github.com/murilloves/crypto-dashboard",
    category: "web",
    featured: true,
  },
  {
    id: "4",
    title: "Interactive Todo List",
    description:
      "Feature-rich todo application with local storage functionality",
    technologies: ["JavaScript", "HTML5", "CSS3", "Local Storage"],
    imageUrl: "https://iili.io/Fcs3Bu1.png",
    demoUrl: "https://murilloves.github.io/old-projects/todolist/",
    githubUrl: "https://github.com/murilloves/old-projects/tree/main/todolist",
    category: "web",
    featured: false,
  },
  {
    id: "5",
    title: "BMI Calculator App",
    description:
      "Responsive BMI calculator with health recommendations and visual feedback",
    technologies: [
      "ReactJS",
      "JavaScript",
      "Tailwind",
      "CSS3",
      "Responsive Design",
    ],
    imageUrl: "https://iili.io/FcipwBV.png",
    demoUrl: "https://murilloves.github.io/projects/app-bmi-calculator/",
    githubUrl:
      "https://github.com/murilloves/projects/tree/main/app-bmi-calculator",
    category: "web",
    featured: false,
  },
  {
    id: "9",
    title: "MV Tooltip Library",
    description:
      "Lightweight, customizable tooltip library for modern web applications",
    technologies: ["JavaScript", "CSS3", "Open Source", "NPM Package"],
    imageUrl: "https://iili.io/Fcihkt2.png",
    demoUrl: "https://murilloves.github.io/old-projects/mv-tooltip/",
    githubUrl:
      "https://github.com/murilloves/old-projects/tree/main/mv-tooltip",
    category: "utility",
    featured: false,
  },
  // {
  //   id: "10",
  //   title: "Svelte CV Builder",
  //   description:
  //     "Online PDF customizer with standard patterns for creating professional CVs",
  //   technologies: ["Svelte", "PDF Generation", "CSS3", "Print Styles"],
  //   imageUrl: "/images/cv-builder-preview.jpg",
  //   demoUrl: "https://svelte-cv-builder.vercel.app/",
  //   githubUrl: "https://github.com/murilloves/svelte-cv-builder",
  //   category: "utility",
  //   featured: false,
  // },
  {
    id: "11",
    title: "Neon Font Customizer",
    description:
      "CSS generator tool for creating custom neon text effects with copy-to-clipboard functionality",
    technologies: ["JavaScript", "CSS3", "ReactJS", "Code Generation"],
    imageUrl:
      "https://i0.wp.com/css-tricks.com/wp-content/uploads/2021/05/neon-light-2.png?resize=434%2C357&ssl=1",
    demoUrl: "https://neon-font-customizer.vercel.app/",
    githubUrl: "https://github.com/murilloves/neon-font-customizer",
    category: "utility",
    featured: false,
  },
  {
    id: "13",
    title: "Outdoor Travel Landing",
    description:
      "Adventure travel landing page with immersive visuals and booking integration",
    technologies: ["HTML5", "CSS3", "JavaScript", "UI/UX Design"],
    imageUrl: "https://iili.io/FciSDVj.png",
    demoUrl: "https://murilloves.github.io/projects/landing-outdoor-travel/",
    githubUrl:
      "https://github.com/murilloves/projects/tree/main/landing-outdoor-travel",
    category: "landing",
    featured: false,
  },
  {
    id: "12",
    title: "Cosmetics Landing Page",
    description:
      "Elegant landing page for cosmetics brand with modern design and smooth animations",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    imageUrl: "https://iili.io/FciLlAQ.png",
    demoUrl: "https://murilloves.github.io/projects/landing-cosmetics/",
    githubUrl:
      "https://github.com/murilloves/projects/tree/main/landing-cosmetics",
    category: "landing",
    featured: false,
  },
  {
    id: "15",
    title: "Nectar Field",
    description:
      "Artistic landing page with creative design and interactive hover effects",
    technologies: ["HTML5", "CSS3", "JavaScript", "Creative Design"],
    imageUrl: "https://iili.io/FcisJEu.png",
    demoUrl: "https://murilloves.github.io/old-projects/nectar-field/",
    githubUrl:
      "https://github.com/murilloves/old-projects/tree/main/nectar-field",
    category: "landing",
    featured: false,
  },
  {
    id: "14",
    title: "Promo Site",
    description:
      "Professional promotional page with interactive elements and nice pure CSS animations",
    technologies: ["HTML5", "CSS3", "JavaScript", "CSS Animations"],
    imageUrl: "https://iili.io/Fci4oUQ.png",
    demoUrl: "https://murilloves.github.io/old-projects/portfolio/promo/",
    githubUrl:
      "https://github.com/murilloves/old-projects/tree/main/portfolio/promo",
    category: "landing",
    featured: false,
  },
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
