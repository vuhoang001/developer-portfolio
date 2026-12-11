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
  /** The part you directly worked on, as bullet points. Wrap a phrase in **bold** to emphasize it. */
  myRole: string[];
  tech: string[];
  /** Outcome achieved — leave undefined if no metric yet. */
  result?: string;
  demoUrl?: string;
  githubUrl?: string;
};

export type OtherContribution = {
  name: string;
  note: string;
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
  location?: string;
  yearsExperience?: number;
  availability?: string;
};

export type Contact = {
  email?: string;
  message?: string;
};

export const profile: Profile = {
  name: "Trần Vũ Hoàng",
  role: "Software Engineer",
  summary:
    "I build backend systems that run in production every day — multi-tenant auth, procurement workflows, and reliability patterns for enterprise platforms.",
  about:
    "I'm a backend software engineer who builds internal enterprise systems: authentication services, procurement and order workflows, and reliability patterns (outbox, unit of work) for production systems. I also design and build tooling for AI agents (Model Context Protocol servers with safety-by-default guarantees), and I'm familiar with data pipeline technologies such as Kafka, Flink, Spark, and Iceberg.",
  location: "Hanoi, Vietnam (GMT+7)",
  yearsExperience: 2,
  availability: "Full-time (currently employed) · Open to freelance work",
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
    myRole: [
      "**Built and maintained** the service, adding a tenant-aware permission model on top of the existing auth logic.",
      "Set up a dedicated CI/CD pipeline for the service.",
      "Later **upgraded the whole service** to a newer .NET runtime.",
    ],
    tech: [".NET", "C#", "CI/CD", "Multi-tenant architecture"],
    result: "Runs as the standalone auth layer for an internal enterprise platform.",
  },
  {
    name: "Purchase Order Approval & Sync System",
    problem:
      "A procurement workflow needed purchase requests to move through multi-level approval and stay in sync with an external ordering system, with enough visibility to debug sync failures without guessing.",
    myRole: [
      "**Built most of the system end-to-end**, including the multi-level approval flow.",
      "Built a background job syncing purchase orders against an external ordering system, with structured error logging on every failed attempt.",
      "Added field mapping (plant, total amount) between the two systems and contract-based API authorization so only approved callers could trigger specific actions.",
    ],
    tech: [".NET", "C#", "Entity Framework", "Background jobs", "REST API"],
    result: "Runs as the system of record for purchase requests and orders in daily internal use.",
  },
  {
    name: "Reliability Patterns for an Asset Management Service",
    problem:
      "A team-owned enterprise asset management service needed reliable event delivery and a cleaner data-access layer.",
    myRole: [
      "Implemented the **Outbox pattern** for reliable domain-event publishing with retry.",
      "Built a custom Unit of Work, replacing a simpler repository pattern.",
      "Added centralized logging; **patterns adopted into the shared service codebase**.",
    ],
    tech: [".NET 8", "Clean Architecture", "CQRS (MediatR)", "Outbox pattern", "Entity Framework Core"],
    result: "Patterns adopted into the shared service codebase.",
  },
];

export const otherContributions: OtherContribution[] = [
  {
    name: "Point-of-Sale Payment & Checkout Contribution",
    note: "Backend changes to the payment/checkout path of a .NET microservices point-of-sale platform, as part of a small team.",
  },
  {
    name: "Currency & Exchange Rate Module",
    note: "Designed and built the currency and exchange-rate module from scratch for a second country's point-of-sale deployment.",
  },
  {
    name: "Payment Flow Fix for an Approval Platform",
    note: "Fixed a cancel-and-repay logic bug and a payment amount calculation on an internal purchase-approval platform.",
  },
];

// TODO: adjust if your real tech list differs. An empty array [] hides the "Skills" section.
export const skills: string[] = [
  ".NET / C#",
  "Entity Framework Core",
  "Clean Architecture / DDD",
  "CQRS (MediatR)",
  "Outbox pattern",
  "REST API",
  "Multi-tenant architecture",
  "Background jobs",
  "SQL (SQL Server / PostgreSQL)",
  "CI/CD (GitHub Actions)",
  "Docker",
  "Python",
  "FastAPI",
  "Model Context Protocol (MCP)",
  "LangChain / LangGraph",
];

// An empty array [] hides the "Experience" section.
export const experience: ExperienceItem[] = [];

export const contact: Contact = {
  email: "vuhoang250203@gmail.com",
  message: "Always open to chat about new projects or opportunities.",
};
