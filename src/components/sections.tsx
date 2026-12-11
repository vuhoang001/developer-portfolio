import Link from "next/link";
import { profile, skills, projects, otherContributions, experience, contact } from "@/data/portfolio";
import CopyEmailButton from "@/components/CopyEmailButton";

function renderBoldSegments(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-medium text-cream">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="sticky top-0 -mx-6 mb-4 bg-charcoal/90 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-cream backdrop-blur sm:-mx-0 sm:bg-transparent sm:px-0 sm:py-0 lg:static lg:mb-4">
      {children}
    </h2>
  );
}

export function AboutSection() {
  return (
    <section id="about" aria-label="About" className="mb-16 scroll-mt-24">
      <SectionHeading>About</SectionHeading>
      <p className="leading-relaxed text-cream-muted">{profile.about ?? profile.summary}</p>
    </section>
  );
}

export function SkillsSection() {
  if (skills.length === 0) return null;

  return (
    <section id="skills" aria-label="Skills" className="mb-16 scroll-mt-24">
      <SectionHeading>Skills</SectionHeading>
      <ul className="flex flex-wrap gap-2" aria-label="Skills">
        {skills.map((item) => (
          <li
            key={item}
            className="rounded-full border border-cream/20 px-3 py-1.5 text-sm font-medium text-cream"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectsSection() {
  if (projects.length === 0) return null;

  return (
    <section id="projects" aria-label="Featured Projects" className="mb-16 scroll-mt-24">
      <SectionHeading>Featured Projects</SectionHeading>
      <ul className="space-y-10">
        {projects.map((project) => (
          <li
            key={project.name}
            className="rounded-lg border border-cream/10 bg-charcoal-soft p-5 transition-colors hover:border-terracotta/40 motion-reduce:transition-none"
          >
            <h3 className="text-lg font-semibold text-cream">{project.name}</h3>
            <p className="mt-2 text-sm text-cream-muted">
              <span className="font-medium text-cream">Problem: </span>
              {project.problem}
            </p>
            <div className="mt-2 text-sm text-cream-muted">
              <span className="font-medium text-cream">My role:</span>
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
              <p className="mt-2 text-sm text-cream-muted">
                <span className="font-medium text-cream">Result: </span>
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
                    className="text-sm font-medium text-cream underline-offset-4 hover:text-terracotta hover:underline focus-visible:underline"
                  >
                    View demo
                  </Link>
                )}
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm font-medium text-cream underline-offset-4 hover:text-terracotta hover:underline focus-visible:underline"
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
          <h3 className="text-sm font-semibold uppercase tracking-widest text-cream-muted">
            Other Contributions
          </h3>
          <ul className="mt-4 space-y-2">
            {otherContributions.map((item) => (
              <li key={item.name} className="text-sm text-cream-muted">
                <span className="font-medium text-cream">{item.name}:</span> {item.note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section id="experience" aria-label="Experience" className="mb-16 scroll-mt-24">
      <SectionHeading>Experience</SectionHeading>
      <ol className="space-y-8">
        {experience.map((item) => (
          <li key={`${item.company}-${item.role}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-cream">
                {item.role} · {item.company}
              </h3>
              <span className="text-sm text-cream-muted">{item.period}</span>
            </div>
            <p className="mt-2 text-sm text-cream-muted">{item.description}</p>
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
    </section>
  );
}

export function ContactSection() {
  if (!contact.email && !contact.message) return null;

  return (
    <section id="contact" aria-label="Contact" className="mb-16 scroll-mt-24">
      <SectionHeading>Contact</SectionHeading>
      {contact.message && (
        <p className="leading-relaxed text-cream-muted">{contact.message}</p>
      )}
      {contact.email && (
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Link
            href={`mailto:${contact.email}`}
            className="inline-flex items-center rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-terracotta/90 motion-reduce:transition-none"
          >
            Email me
          </Link>
          <CopyEmailButton email={contact.email} />
        </div>
      )}
    </section>
  );
}
