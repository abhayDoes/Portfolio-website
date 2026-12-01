import { type Service } from "@/types/portfolio-types";

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "AI, ML & Data Science",
    description:
      "Building intelligent scoring engines, GenAI workflows, and data analysis pipelines with Python.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "NumPy, Pandas, Scikit-Learn & SciPy",
      "Matplotlib for data visualization",
      "GenAI & Prompt Engineering",
      "Core ML Fundamentals",
    ],
    techs: [
      { name: "Python", icon: "python" },
      { name: "NumPy", icon: "numpy" },
      { name: "Pandas", icon: "pandas" },
      { name: "Scikit-Learn", icon: "scikit" },
      { name: "SciPy", icon: "scipy" },
      { name: "Matplotlib", icon: "matplotlib" },
      { name: "GenAI", icon: "genai" },
      { name: "Prompt Engineering", icon: "prompt" },
    ],
  },
  {
    id: 2,
    title: "Frontend & Mobile",
    description:
      "Crafting responsive web interfaces and cross-platform mobile apps with modern component architectures.",
    icon: "/assets/logos/react.svg",
    bullets: [
      "React.js & React Native",
      "TypeScript, JavaScript, HTML & CSS",
      "Expo & EAS Android APK builds",
      "State Management & UI Architecture",
    ],
    techs: [
      { name: "React.js", icon: "react" },
      { name: "React Native", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "Expo", icon: "expo" },
      { name: "EAS", icon: "eas" },
    ],
  },
  {
    id: 3,
    title: "Backend & Databases",
    description:
      "Designing RESTful APIs, relational schemas, and cloud-backed data layers that scale reliably.",
    icon: "/assets/logos/tailwindcss.svg",
    bullets: [
      "FastAPI, Node.js & Express",
      "RESTful API Design & Integration",
      "PostgreSQL, SQLite & MongoDB",
      "Supabase & Google Firebase",
    ],
    techs: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express" },
      { name: "REST APIs", icon: "api" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Supabase", icon: "supabase" },
      { name: "Firebase", icon: "firebase" },
      { name: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    id: 4,
    title: "Tools, DevOps & Core",
    description:
      "Shipping end-to-end products with media pipelines, version control, and cloud deployment platforms.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "FFmpeg video-processing pipelines",
      "AWS, Vercel & Render deployments",
      "Git / GitHub & Vite",
      "Debugging, Problem Solving & Schema Design",
    ],
    techs: [
      { name: "AWS", icon: "aws" },
      { name: "FFmpeg", icon: "ffmpeg" },
      { name: "Git / GitHub", icon: "git" },
      { name: "Vite", icon: "vite" },
      { name: "Vercel", icon: "vercel" },
      { name: "Render", icon: "render" },
      { name: "Schema Design", icon: "postgresql" },
      { name: "API Integration", icon: "api" },
    ],
  },
];
