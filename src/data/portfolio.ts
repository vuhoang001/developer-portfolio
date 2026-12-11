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
    "Backend software engineer building internal enterprise systems and AI agent tooling.",
  about:
    "I'm a backend software engineer who builds internal enterprise systems: authentication services, procurement and order workflows, and reliability patterns (outbox, unit of work) for production systems. I also design and build tooling for AI agents (Model Context Protocol servers with safety-by-default guarantees), and I'm familiar with data pipeline technologies such as Kafka, Flink, Spark, and Iceberg.",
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
    name: "Multi-Tenant Authentication Service",
    problem:
      "An internal enterprise system needed a standalone authentication and authorization service that supported multiple tenants, with its own CI/CD pipeline.",
    myRole:
      "Built and maintained the service: added a tenant-aware permission model on top of the existing auth logic, set up a dedicated CI/CD pipeline, and later upgraded the whole service to a newer .NET runtime.",
    tech: [".NET", "C#", "CI/CD", "Multi-tenant architecture"],
    result: "Runs as the standalone auth layer for an internal enterprise platform.",
  },
  {
    name: "Purchase Order Approval & Sync System",
    problem:
      "A procurement workflow needed purchase requests to move through multi-level approval and stay in sync with an external ordering system, with enough visibility to debug sync failures without guessing.",
    myRole:
      "Built most of the system end-to-end: the multi-level approval flow, a background job syncing purchase orders against an external ordering system with structured error logging on every failed attempt, field mapping (plant, total amount) between the two systems, and contract-based API authorization so only approved callers could trigger specific actions.",
    tech: [".NET", "C#", "Entity Framework", "Background jobs", "REST API"],
    result: "Runs as the system of record for purchase requests and orders in daily internal use.",
  },
  {
    name: "Reliability Patterns for an Asset Management Service",
    problem:
      "A team-owned enterprise asset management service needed reliable event delivery and a cleaner data-access layer.",
    myRole:
      "Contributed to a small team: implemented the Outbox pattern for reliable domain-event publishing with retry, a custom Unit of Work replacing a simpler repository pattern, and centralized logging.",
    tech: [".NET 8", "Clean Architecture", "CQRS (MediatR)", "Outbox pattern", "Entity Framework Core"],
    result: "Patterns adopted into the shared service codebase.",
  },
  {
    name: "Point-of-Sale Payment & Checkout Contribution",
    problem:
      "A multi-service point-of-sale platform needed backend changes to its payment and checkout flow, built by a small team.",
    myRole:
      "Contributed backend changes to the payment/checkout path as part of a small team working on a larger .NET microservices point-of-sale platform built around an API gateway and a message queue.",
    tech: [".NET", "C#", "Microservices", "Message queue"],
    result: "Changes merged into the shared point-of-sale codebase.",
  },
  {
    name: "Currency & Exchange Rate Module",
    problem:
      "A point-of-sale deployment for a second country needed its own currency and exchange-rate handling, with clear, localized error codes.",
    myRole:
      "Designed and implemented the currency and exchange-rate module from scratch, including dedicated error codes for currency-related failures.",
    tech: [".NET", "C#", "Entity Framework"],
    result: "Merged and in use in that country's point-of-sale deployment.",
  },
  {
    name: "Payment Flow Fix for an Approval Platform",
    problem:
      "An internal purchase-approval platform's cancel-and-repay flow through a third-party payment gateway had a logic bug, and the amount calculation for one payment method needed a fix.",
    myRole:
      "Fixed the cancel-and-repay logic, corrected the amount calculation for that payment method, added async handling for a payment-method lookup, and rewrote the related test cases. A small, scoped contribution to a platform mainly maintained by other engineers.",
    tech: [".NET", "C#", "Payment gateway integration"],
    result: "Fix merged into the shared platform.",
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
