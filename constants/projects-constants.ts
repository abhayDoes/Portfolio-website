import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Launchpad",
    category: "Career Tools · Full-Stack",
    description:
      "Internship discovery & application tracker for Indian tech roles with a 6-stage Kanban pipeline and interactive 3D Pipeline Radar.",
    subDescription: [
      "Browse open engineering, product, and design internships across India with city and company size filters.",
      "Track applications across 6 pipeline stages (Saved, Applied, OA, Phone, Onsite, Offer) on a Kanban board.",
      "Interactive 3D Pipeline Radar and automated 12-hour role syncing alongside hiring team reviews.",
    ],
    href: "https://launchpad-indol-three.vercel.app/",
    logo: "",
    image: "/projects/launchpad.png",
    accent: "from-mint/40 to-royal/10",
    tags: [
      { id: 1, name: "React.js", path: "/assets/logos/react.svg" },
      { id: 2, name: "Node.js", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "REST API", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "MongoDB", path: "/assets/logos/javascript.svg" },
      { id: 5, name: "Relational DB", path: "/assets/logos/javascript.svg" },
      { id: 6, name: "AWS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 2,
    title: "Saakh",
    category: "AI · FinTech",
    description:
      "AI-powered financial health score and credit assessment platform for small businesses.",
    subDescription: [
      "Built an AI-powered platform for financial health and credit assessment.",
      "Delivered personalized insights and recommendations to help small businesses improve financial health.",
      "Built an automated scoring engine analyzing multi-variable SMB cash flow metrics using Pandas and Scikit-Learn to evaluate risk categories.",
    ],
    href: "https://saakh.vercel.app/",
    logo: "",
    image: "/projects/saakh.png",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Pandas", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Scikit-Learn", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "React.js", path: "/assets/logos/react.svg" },
    ],
  },
  {
    id: 3,
    title: "AI Video Editor",
    category: "Creator Tools · In Progress",
    description:
      "Creator-focused short-form video editor with AI-assisted editing workflows and an FFmpeg processing pipeline.",
    subDescription: [
      "Developing a creator-focused, short-form video editor with AI-assisted editing workflows for creators new to video editing.",
      "Building the video-processing pipeline with FFmpeg to handle trimming, merging, scaling, and speed adjustment.",
      "Designing a fast, intuitive workflow that takes raw clips to ready-to-post short-form edits.",
    ],
    href: "http://ec2-13-232-39-191.ap-south-1.compute.amazonaws.com/",
    logo: "",
    image: "/projects/ai-video-editor.png",
    accent: "from-fuchsia/40 to-royal/10",
    tags: [
      { id: 1, name: "FFmpeg", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Python", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "FastAPI", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "GenAI", path: "/assets/logos/react.svg" },
    ],
  },
  {
    id: 4,
    title: "Habit Streak Coach",
    category: "Mobile · Backend",
    description:
      "Cross-platform habit-tracking mobile app with custom REST APIs, PostgreSQL models, and Firebase authentication.",
    subDescription: [
      "Built backend routes and managed REST APIs, including integration with external APIs.",
      "Designed database models in PostgreSQL and implemented data storage and authentication with Google Firebase.",
      "Built and shipped an Android APK using the Expo toolkit.",
    ],
    href: "",
    logo: "",
    image: "",
    accent: "from-royal/40 to-lavender/10",
    tags: [
      { id: 1, name: "React Native", path: "/assets/logos/react.svg" },
      { id: 2, name: "Expo", path: "/assets/logos/react.svg" },
      { id: 3, name: "PostgreSQL", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Firebase", path: "/assets/logos/javascript.svg" },
    ],
  },
];

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };

export const PREVIEW_WINDOW = 1;
