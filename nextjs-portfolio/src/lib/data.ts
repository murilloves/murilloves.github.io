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
    company: "Revelo",
    position: "Senior Frontend Engineer",
    period: "Dec 2021 – Apr 2025",
    description: [
      "Spearheaded the creation of a robust style guide to align branding across the entire application, enhancing UI/UX coherence, reducing new feature development time by 50% for Fullstack developers after implementing the shared component library.",
      "Built a scalable, reusable component library from the ground up using Atomic Design principles and based on Tailwind UI, cutting UI inconsistencies by 80% by enforcing standardized design tokens and components.",
      "Developed and maintained admin interfaces using React, TypeScript, and GraphQL, streamlining internal operations for the client's financial platform, reducing support requests from analysts by 30% to 40% after launching the custom dashboard.",
      "Wrote automated tests (unit and integration) using tools like Jest and React Testing Library, resulting in improved code quality and reduced regression issues, also reducing the QA time spent in catching recurrent bugs.",
      "Reduced build warnings and deprecated APIs by upgrading to the latest versions of React and related packages, also wiping out useEffect, useMemo and other React hooks common mistakes from the codebase.",
    ],
    technologies: ["React", "TypeScript", "GraphQL", "Next.js", "Redux", "Zustand", "Tailwind", "Jest", "Vite", "Highcharts", "Ruby on Rails"],
    current: false,
  },
  {
    id: "2",
    company: "SevenApps LLC",
    position: "Senior Frontend Developer",
    period: "Dec 2020 – Nov 2021",
    description: [
      "Worked on three projects with the most significant being FanHero, helping with their newest version for the webapp for clients, which has the need of handling millions of simultaneous connections.",
      "Developed solutions for problems like requests, performance, security among other issues for high-traffic applications.",
      "Built FanHero Portal Webapp, handling scalable architecture for massive user bases.",
      "Developed Mindlab: MindZup - Gamified application for students with engaging user interfaces.",
      "Created BestBarbers: Barber Management SaaS with comprehensive booking and management features.",
    ],
    technologies: ["React", "Next.js", "React Native", "Node.js", "Redux", "Styled Components", "Chakra UI", "GraphQL", "Docker", "Google Cloud"],
    current: false,
  },
  {
    id: "3",
    company: "Nectar CRM",
    position: "Frontend Developer",
    period: "Nov 2018 – Dec 2020",
    description: [
      "Refactored the Webapp with the new UX/UI set, improving user experience and modernizing the interface.",
      "Developed new functionalities to the main software, expanding CRM capabilities for regional customers.",
      "Created personalized documentation to help new hired developers understand the applications architecture and codebase.",
      "Helped developing the new Mobile Application using React Native, bringing CRM functionality to mobile devices.",
      "Improved company's Backoffice app, streamlining internal operations and data management.",
      "Solved bugs and maintained Nectar CRM's main web app, ensuring system stability and performance.",
    ],
    technologies: ["React", "React Native", "AngularJS", "Vue.js", "Redux", "Node.js", "Azure", "Java 8", "HTML5", "CSS3", "Sass"],
    current: false,
  },
  {
    id: "4",
    company: "Clubien",
    position: "Mobile Developer and Web Developer (Contractor)",
    period: "Jul 2020 – Dec 2020",
    description: [
      "Led Clubien's Mobile APP development as main Mobile Developer for Dublin-based wellness delivery startup.",
      "Served as UI and UX primary responsible, designing intuitive interfaces for beauty and grooming service bookings.",
      "Enforced reliable app performance and integrity standards, ensuring smooth user experience.",
      "Improved Clubien's website and created landing pages for customers and professionals.",
      "Co-developed Admin's interface with Rest integration to company API for streamlined operations.",
    ],
    technologies: ["React Native", "React", "Next.js", "Redux", "Jest", "Tailwind CSS", "REST API"],
    current: false,
  },
  {
    id: "5",
    company: "Actuar",
    position: "Frontend Developer",
    period: "Jul 2017 – Nov 2018",
    description: [
      "Led a team of developers applying SCRUM methodology and worked on the development of an ERP focused on gyms management and crossfit boxes.",
      "Estimated effort for new demands and performed verification of software engineering artifacts such as requirements, design, implementation and testing.",
      "Maintained training app and created responsive blogs and webpages for the company, also performing SEO optimization.",
      "Delivered solutions for gym technology and web payment systems with focus on user experience.",
    ],
    technologies: ["Angular 2+", "Ionic 2", "TypeScript", "Jest", "AngularJS", "WordPress", "Azure", "HTML5", "CSS3", "Sass", "SVG"],
    current: false,
  },
  {
    id: "6",
    company: "MetaTecnologia",
    position: "Internship Software Developer",
    period: "Feb 2017 – Jul 2017",
    description: [
      "Worked on improvement of a product to control financial operations of mobile phone stores.",
      "Developed payment system integration to federal government systems.",
      "Gained experience as a Fullstack developer, handling entire web application development lifecycle.",
      "Learned and implemented enterprise-level solutions for retail management systems.",
    ],
    technologies: ["Java", "MongoDB", "JSP", "HTML5", "CSS3", "Bootstrap"],
    current: false,
  },
];

export const skills: Skill[] = [
  // Frontend Technologies
  { name: "React", category: "frontend", level: 95 },
  { name: "TypeScript", category: "frontend", level: 92 },
  { name: "Next.js", category: "frontend", level: 90 },
  { name: "JavaScript", category: "frontend", level: 95 },
  { name: "HTML5", category: "frontend", level: 95 },
  { name: "CSS3", category: "frontend", level: 90 },
  { name: "SCSS", category: "frontend", level: 88 },
  { name: "Sass", category: "frontend", level: 88 },
  { name: "React Native", category: "frontend", level: 85 },
  { name: "Redux", category: "frontend", level: 88 },
  { name: "React Hooks", category: "frontend", level: 92 },
  { name: "Context API", category: "frontend", level: 90 },
  { name: "Zustand", category: "frontend", level: 85 },
  { name: "Vue.js", category: "frontend", level: 75 },
  { name: "Angular 2+", category: "frontend", level: 80 },
  { name: "AngularJS", category: "frontend", level: 75 },
  { name: "Ionic 2", category: "frontend", level: 70 },
  { name: "Svelte", category: "frontend", level: 70 },

  // UI/UX & Design
  { name: "Tailwind CSS", category: "uiux", level: 92 },
  { name: "Styled Components", category: "uiux", level: 88 },
  { name: "Chakra UI", category: "uiux", level: 85 },
  { name: "React Bootstrap", category: "uiux", level: 80 },
  { name: "Bootstrap", category: "uiux", level: 85 },
  { name: "Atomic Design", category: "uiux", level: 90 },
  { name: "Responsive Design", category: "uiux", level: 92 },
  { name: "UI/UX Design", category: "uiux", level: 85 },
  { name: "SVG", category: "uiux", level: 80 },

  // Backend Technologies
  { name: "Node.js", category: "backend", level: 82 },
  { name: "GraphQL", category: "backend", level: 88 },
  { name: "REST API", category: "backend", level: 90 },
  { name: "Ruby on Rails", category: "backend", level: 75 },
  { name: "Express.js", category: "backend", level: 80 },
  { name: "Java", category: "backend", level: 70 },
  { name: "Java 8", category: "backend", level: 70 },
  { name: "PHP", category: "backend", level: 65 },
  { name: "JSP", category: "backend", level: 65 },

  // Database Technologies
  { name: "MongoDB", category: "database", level: 80 },
  { name: "Firebase", category: "database", level: 75 },

  // DevOps & Tools
  { name: "Git", category: "devops", level: 92 },
  { name: "Docker", category: "devops", level: 78 },
  { name: "Azure", category: "devops", level: 75 },
  { name: "Google Cloud", category: "devops", level: 75 },
  { name: "Heroku", category: "devops", level: 70 },
  { name: "Vercel", category: "devops", level: 85 },
  { name: "CI/CD", category: "devops", level: 80 },
  { name: "Webpack", category: "devops", level: 82 },
  { name: "Vite", category: "devops", level: 85 },
  { name: "Babel", category: "devops", level: 80 },
  { name: "Gulp", category: "devops", level: 75 },

  // Testing & Quality
  { name: "Jest", category: "testing", level: 88 },
  { name: "React Testing Library", category: "testing", level: 85 },
  { name: "Unit Testing", category: "testing", level: 88 },
  { name: "E2E Testing", category: "testing", level: 80 },
  { name: "TDD", category: "testing", level: 82 },
  { name: "Karma", category: "testing", level: 70 },

  // Data Visualization & Charts
  { name: "Highcharts", category: "dataviz", level: 85 },
  { name: "Chart.js", category: "dataviz", level: 80 },
  { name: "Canvas API", category: "dataviz", level: 75 },

  // CMS & Other Tools
  { name: "WordPress", category: "cms", level: 75 },
  { name: "Scrum", category: "methodology", level: 85 },
  { name: "Clean Code", category: "methodology", level: 90 },
];
