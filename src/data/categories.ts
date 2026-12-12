import {
  Atom,
  Braces,
  Cloud,
  Database,
  FileCode,
  FileType,
  GitBranch,
  GitFork,
  Layers,
  Palette,
  PenTool,
  Pyramid,
  Server,
  SquareCode,
  TableProperties,
  Triangle,
  Webhook,
  Wind,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

type Technology = {
  name: string;
  icon: LucideIcon;
  color: string;
  labelKey?: "rest";
};

export const categories = [
  {
    key: "frontend",
    technologies: [
      { name: "HTML", icon: FileCode, color: "#FF896E" },
      { name: "CSS", icon: Palette, color: "#74AFFF" },
      { name: "JavaScript", icon: Braces, color: "#F7DF1E" },
      { name: "TypeScript", icon: FileType, color: "#79B8F9" },
      { name: "React", icon: Atom, color: "#61DAFB" },
      { name: "Next.js", icon: Layers, color: "#F7F4EC" },
      { name: "Tailwind CSS", icon: Wind, color: "#38BDF8" },
    ],
  },
  {
    key: "backend",
    technologies: [
      { name: "Node.js", icon: Server, color: "#8CCF65" },
      { name: "API REST", labelKey: "rest", icon: Webhook, color: "#C4B5FD" },
      { name: "Supabase", icon: Zap, color: "#3ECF8E" },
    ],
  },
  {
    key: "databases",
    technologies: [
      { name: "PostgreSQL", icon: Database, color: "#86B7E5" },
      { name: "SQL", icon: TableProperties, color: "#FFD27A" },
      { name: "Prisma", icon: Pyramid, color: "#B2E4D9" },
    ],
  },
  {
    key: "cloud",
    technologies: [
      { name: "Azure", icon: Cloud, color: "#62B5FF" },
      { name: "Vercel", icon: Triangle, color: "#F7F4EC" },
    ],
  },
  {
    key: "tools",
    technologies: [
      { name: "Git", icon: GitBranch, color: "#FF826E" },
      { name: "GitHub", icon: GitFork, color: "#E6EDF3" },
      { name: "VS Code", icon: SquareCode, color: "#64BEFF" },
      { name: "Figma", icon: PenTool, color: "#CCA0FF" },
      { name: "Draw.io", icon: Workflow, color: "#FFB954" },
    ],
  },
] satisfies { key: string; technologies: Technology[] }[];

const projectTechnologies: Technology[] = [
  { name: "NestJS", icon: Layers, color: "#FF7897" },
];

export const technologiesByName = new Map(
  [...categories.flatMap(({ technologies }) => technologies), ...projectTechnologies]
    .map((technology) => [technology.name, technology]),
);
