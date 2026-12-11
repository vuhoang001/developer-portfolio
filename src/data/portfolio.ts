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

// Real company projects, written anonymized on purpose: no company name, internal
// product/system/server/host names, or partner system names. Private-repo work, so
// no public demoUrl/githubUrl for these entries.
export const projects: Project[] = [
  {
    name: "MCP Server Framework for an Internal Data Platform",
    problem:
      "Internal teams and an AI assistant needed a safe way to call into an on-premise enterprise data platform (ingest, pipelines, tables, SQL, reports) without risking destructive writes.",
    myRole:
      "Designed and built the entire MCP (Model Context Protocol) server framework solo: a tool registry generated from the platform's OpenAPI spec, a write-gate that blocks every write/delete action until explicitly approved, default-on output redaction, and a self-signed internal CA with TLS plus automatic rollback on bad config. Verified assumptions against the live system over VPN instead of guessing from docs, which caught an undocumented API parameter shape.",
    tech: ["Python", "FastAPI", "Model Context Protocol (MCP)", "TLS / internal CA", "pytest", "GitHub Actions"],
    result: "81 read tools registered across 26 tags; every architecture decision recorded as an ADR with Accepted/Superseded status.",
  },
  {
    name: "Healthcare Data Ingestion & Lakehouse Pipeline",
    problem:
      "A hospital data platform needed to ingest reporting data from external systems reliably and serve it to dashboards without duplicating data already held by a partner system.",
    myRole:
      "Owned the backend end-to-end: ingest API, raw-zone storage, Iceberg tables, and a query layer serving a FastAPI backend. Diagnosed and recovered from two real production incidents (a credential rotation that broke writes, and a storage bucket that was deleted without anyone noticing), and built a replacement authentication layer when an external dependency went down and I had no access to fix it directly.",
    tech: ["Python", "Apache Iceberg", "Trino", "MinIO (S3-compatible storage)", "FastAPI", "Kafka (prior iteration)"],
    result: "Pipeline runs in production; incident response and design trade-offs documented internally.",
  },
  {
    name: "AI Chat Assistant Embedded in a BI Platform",
    problem:
      "Non-technical users of an internal BI tool needed to create and edit charts and dashboards without writing SQL, without the AI being able to silently destroy existing work.",
    myRole:
      "Built the chat extension end-to-end: a LangGraph agent with human-in-the-loop confirmation before any destructive action, a dedicated MCP server with a second, independent write-gate, and compatibility fixes for a newer LLM backend (schema format, parallel tool calls, multi-turn state).",
    tech: ["Python", "LangChain / LangGraph", "Flask", "MCP", "Google Gemini API"],
    result: "Running in production; a secret-scan over its documentation site found 0 leaked credentials out of 24 known patterns checked.",
  },
  {
    name: "Enterprise BI Dashboards on a Lakehouse",
    problem:
      "Business and hospital stakeholders needed executive-level dashboards built directly on top of raw lakehouse data, without duplicating it into a separate warehouse.",
    myRole:
      "Built 17 dashboards (11 for one business line, 6 for hospital reporting) on an open-source BI tool connected straight to the lakehouse, and designed a small supporting database to fix a data-quality issue where inconsistent naming across roughly 50 sites was breaking validation rules.",
    tech: ["Apache Superset", "SQL", "PostgreSQL", "dbt-style modeling"],
    result: "Dashboards shipped and used for real reporting; all 16 required data-quality checks pass.",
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
