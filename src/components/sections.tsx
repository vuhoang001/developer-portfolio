import Link from "next/link";
import { profile, skills, projects, otherContributions, experience, contact } from "@/data/portfolio";
import Reveal from "@/components/Reveal";

const skillGroups: { label: string; items: string[] }[] = [
  { label: ".NET Backend", items: [".NET / C#", "Entity Framework Core", "Clean Architecture / DDD", "CQRS (MediatR)"] },
  { label: "Backend Patterns", items: ["Outbox pattern", "REST API", "Multi-tenant architecture", "Background jobs"] },
  { label: "Data & Infra", items: ["SQL (SQL Server / PostgreSQL)", "CI/CD (GitHub Actions)", "Docker"] },
  { label: "Python & AI Tooling", items: ["Python", "FastAPI", "Model Context Protocol (MCP)", "LangChain / LangGraph"] },
];

function renderBoldSegments(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-medium text-gray-900 dark:text-cream">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-900 dark:text-cream">
      {children}
    </h2>
  );
}

export function AboutSection() {
  return (
    <section id="about" aria-label="About" className="mb-16 scroll-mt-24">
      <Reveal>
        <SectionHeading>About</SectionHeading>
        <p className="leading-relaxed text-gray-600 dark:text-cream-muted">
          {profile.about ?? profile.summary}
        </p>
      </Reveal>
    </section>
  );
}

export function SkillsSection() {
  if (skills.length === 0) return null;

  return (
    <section id="skills" aria-label="Skills" className="mb-16 scroll-mt-24">
      <Reveal>
        <SectionHeading>Skills</SectionHeading>
        <div className="grid gap-3 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-cream/10 dark:bg-charcoal-soft"
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-cream-muted">
                {group.label}
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2" aria-label={group.label}>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-900 dark:border-cream/20 dark:text-cream"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function ProjectsSection() {
  if (projects.length === 0) return null;

  return (
    <section id="projects" aria-label="Featured Projects" className="mb-16 scroll-mt-24">
      <Reveal>
      <SectionHeading>Featured Projects</SectionHeading>
      <ul className="space-y-6">
        {projects.map((project) => (
          <li
            key={project.name}
            className="rounded-lg border border-gray-200 bg-gray-50 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-terracotta/40 hover:shadow-md dark:border-cream/10 dark:bg-charcoal-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-cream">
              {project.name}
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-cream-muted">
              <span className="font-medium text-gray-900 dark:text-cream">Problem: </span>
              {project.problem}
            </p>
            <div className="mt-2 text-sm text-gray-600 dark:text-cream-muted">
              <span className="font-medium text-gray-900 dark:text-cream">My role:</span>
              <ul className="mt-1 space-y-1">
                {project.myRole.map((bullet, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-terracotta">–</span>
                    <span>{renderBoldSegments(bullet)}</span>
                  </li>
                ))}
              </ul>
            </div>
            {project.result && (
              <p className="mt-2 text-sm text-gray-600 dark:text-cream-muted">
                <span className="font-medium text-gray-900 dark:text-cream">Result: </span>
                {project.result}
              </p>
            )}
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-terracotta/10 px-3 py-1 text-xs font-medium text-terracotta"
                >
                  {tech}
                </li>
              ))}
            </ul>
            {(project.demoUrl || project.githubUrl) && (
              <div className="mt-4 flex gap-4">
                {project.demoUrl && (
                  <Link
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm font-medium text-gray-900 underline-offset-4 hover:text-terracotta hover:underline focus-visible:underline dark:text-cream"
                  >
                    View demo
                  </Link>
                )}
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm font-medium text-gray-900 underline-offset-4 hover:text-terracotta hover:underline focus-visible:underline dark:text-cream"
                  >
                    GitHub
                  </Link>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
      {otherContributions.length > 0 && (
        <div className="mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-cream-muted">
            Other Contributions
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {otherContributions.map((item) => (
              <li
                key={item.name}
                className="rounded-lg border border-gray-200 bg-gray-50 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-terracotta/40 hover:shadow-md dark:border-cream/10 dark:bg-charcoal-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="text-sm font-medium text-gray-900 dark:text-cream">{item.name}</span>
                <p className="mt-1 text-sm text-gray-600 dark:text-cream-muted">{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      </Reveal>
    </section>
  );
}

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section id="experience" aria-label="Experience" className="mb-16 scroll-mt-24">
      <Reveal>
      <SectionHeading>Experience</SectionHeading>
      <ol className="space-y-8">
        {experience.map((item) => (
          <li key={`${item.company}-${item.role}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-gray-900 dark:text-cream">
                {item.role} · {item.company}
              </h3>
              <span className="text-sm text-gray-500 dark:text-cream-muted">{item.period}</span>
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-cream-muted">{item.description}</p>
            {item.tech && item.tech.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies used">
                {item.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-terracotta/10 px-3 py-1 text-xs font-medium text-terracotta"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      </Reveal>
    </section>
  );
}

export function ContactSection() {
  if (!contact.email && !contact.message) return null;

  return (
    <section id="contact" aria-label="Contact" className="mb-16 scroll-mt-24">
      <Reveal>
        <SectionHeading>Contact</SectionHeading>
        {contact.message && (
          <p className="leading-relaxed text-gray-600 dark:text-cream-muted">{contact.message}</p>
        )}
      </Reveal>
    </section>
  );
}
