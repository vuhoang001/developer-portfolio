import Link from "next/link";
import { profile, skills, projects, experience, contact } from "@/data/portfolio";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="sticky top-0 -mx-6 mb-4 bg-charcoal/90 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-cream backdrop-blur sm:-mx-0 sm:bg-transparent sm:px-0 sm:py-0 lg:static lg:mb-4">
      {children}
    </h2>
  );
}

export function AboutSection() {
  return (
    <section id="about" aria-label="Giới thiệu" className="mb-16 scroll-mt-24">
      <SectionHeading>Giới thiệu</SectionHeading>
      <p className="leading-relaxed text-cream-muted">{profile.summary}</p>
    </section>
  );
}

export function SkillsSection() {
  if (skills.length === 0) return null;

  return (
    <section id="skills" aria-label="Kỹ năng" className="mb-16 scroll-mt-24">
      <SectionHeading>Kỹ năng</SectionHeading>
      <ul className="space-y-6">
        {skills.map((group) => (
          <li key={group.category}>
            <h3 className="text-sm font-medium text-cream">{group.category}</h3>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={`Kỹ năng thuộc nhóm ${group.category}`}>
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-terracotta/10 px-3 py-1 text-xs font-medium text-terracotta"
                >
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectsSection() {
  if (projects.length === 0) return null;

  return (
    <section id="projects" aria-label="Dự án nổi bật" className="mb-16 scroll-mt-24">
      <SectionHeading>Dự án nổi bật</SectionHeading>
      <ul className="space-y-10">
        {projects.map((project) => (
          <li
            key={project.name}
            className="rounded-lg border border-cream/10 bg-charcoal-soft p-5 transition-colors hover:border-terracotta/40 motion-reduce:transition-none"
          >
            <h3 className="text-lg font-semibold text-cream">{project.name}</h3>
            <p className="mt-2 text-sm text-cream-muted">
              <span className="font-medium text-cream">Bài toán: </span>
              {project.problem}
            </p>
            <p className="mt-2 text-sm text-cream-muted">
              <span className="font-medium text-cream">Phần tôi làm: </span>
              {project.myRole}
            </p>
            {project.result && (
              <p className="mt-2 text-sm text-cream-muted">
                <span className="font-medium text-cream">Kết quả: </span>
                {project.result}
              </p>
            )}
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Công nghệ sử dụng">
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
                    Xem demo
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
    </section>
  );
}

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section id="experience" aria-label="Kinh nghiệm" className="mb-16 scroll-mt-24">
      <SectionHeading>Kinh nghiệm</SectionHeading>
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
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Công nghệ sử dụng">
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
    <section id="contact" aria-label="Liên hệ" className="mb-16 scroll-mt-24">
      <SectionHeading>Liên hệ</SectionHeading>
      {contact.message && (
        <p className="leading-relaxed text-cream-muted">{contact.message}</p>
      )}
      {contact.email && (
        <Link
          href={`mailto:${contact.email}`}
          className="mt-4 inline-block font-medium text-cream underline-offset-4 hover:text-terracotta hover:underline focus-visible:underline"
        >
          {contact.email}
        </Link>
      )}
    </section>
  );
}
