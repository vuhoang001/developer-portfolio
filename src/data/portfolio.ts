// Content data for the portfolio. Replace placeholder projects/experience
// with real data before deploying. See README.md "What to edit in
// src/data/portfolio.ts" for details.

export type SocialLink = {
  label: string;
  url: string;
};

export type Project = {
  name: string;
  /** Problem the project solves. */
  problem: string;
  /** The part you directly worked on. */
  myRole: string;
  tech: string[];
  /** Outcome achieved — leave undefined if no metric yet. */
  result?: string;
  demoUrl?: string;
  githubUrl?: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  /** e.g. "2023 — Present" */
  period: string;
  description: string;
  tech?: string[];
};

export type Profile = {
  name: string;
  role: string;
  /** One-sentence tagline shown under the role in the left column. */
  summary: string;
  /** Longer bio for the About section. Falls back to summary if unset. */
  about?: string;
};

export type Contact = {
  email?: string;
  message?: string;
};

export const profile: Profile = {
  name: "Trần Vũ Hoàng",
  role: "Software Engineer",
  summary:
    "Software engineer focused on streaming data engineering and backend systems.",
  about:
    "I'm a software engineer focused on streaming data engineering and backend systems. I've independently designed and operated a real data pipeline for a healthcare platform (ingest → Iceberg → Trino), handled real production incidents, and built an MCP (Model Context Protocol) framework for AI agents with safety-by-default design. I also build small full-stack .NET/Vue products that are deployed and running. Currently deepening my Kafka/Flink skills.",
};

// Leave the array empty ([]) to hide this block entirely in the left column.
export const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/vuhoang001" },
];

// TODO: set to a real CV path (place the file in public/, see README).
// Leave empty ("") or remove this line to hide the CV link in the left column.
export const cvUrl: string = "";

// TODO: replace with your real projects. An empty array [] hides the "Featured Projects" section.
export const projects: Project[] = [
  {
    name: "Sample Project 1", // TODO: real project name
    problem: "Describe the problem or issue the project solves.", // TODO
    myRole: "Describe the part you directly worked on.", // TODO
    tech: ["Next.js", "TypeScript", "Tailwind CSS"], // TODO
    result: undefined, // TODO: fill in if available, e.g. "Cut page load time by 30%"
    demoUrl: undefined, // TODO: demo link if available
    githubUrl: undefined, // TODO: GitHub link if available
  },
];

// TODO: adjust if your real tech list differs. An empty array [] hides the "Skills" section.
export const skills: SkillGroup[] = [
  { category: "Languages", items: ["Python", "C#", "TypeScript", "JavaScript", "SQL"] },
  { category: "Data & Streaming", items: ["Apache Kafka", "Apache Flink", "Apache Spark", "Apache Iceberg", "Trino", "dbt", "Apache Airflow", "MinIO"] },
  { category: "Backend", items: ["FastAPI", "ASP.NET Core", "Clean Architecture / DDD", "gRPC", "RabbitMQ", "Entity Framework Core"] },
  { category: "Frontend", items: ["React / Next.js", "Vue 3", "Tailwind CSS"] },
  { category: "AI / Agent tooling", items: ["Model Context Protocol (MCP)", "LangChain / LangGraph"] },
  { category: "Database", items: ["PostgreSQL", "SQL Server", "MongoDB", "SQLite"] },
  { category: "DevOps & Infra", items: ["Docker", "GitHub Actions", "Nginx", "Terraform"] },
];

// TODO: replace with your real experience. An empty array [] hides the "Experience" section.
export const experience: ExperienceItem[] = [
  {
    role: "Sample Job Title", // TODO
    company: "Sample Company Name", // TODO
    period: "0000 — 0000", // TODO
    description: "Short description of your work and contributions here.", // TODO
    tech: ["TypeScript", "React"], // TODO
  },
];

export const contact: Contact = {
  email: "vuhoang250203@gmail.com",
  message: "Always open to chat about new projects or opportunities.",
};
