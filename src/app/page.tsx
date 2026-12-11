import Sidebar from "@/components/Sidebar";
import {
  AboutSection,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  ContactSection,
} from "@/components/sections";
import { skills, projects, experience, contact } from "@/data/portfolio";

const navItems = [
  { id: "about", label: "About" },
  ...(skills.length > 0 ? [{ id: "skills", label: "Skills" }] : []),
  ...(projects.length > 0 ? [{ id: "projects", label: "Projects" }] : []),
  ...(experience.length > 0 ? [{ id: "experience", label: "Experience" }] : []),
  ...(contact.email || contact.message
    ? [{ id: "contact", label: "Contact" }]
    : []),
];

export default function Home() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col lg:flex-row">
      {navItems.length > 1 && (
        <nav
          aria-label="Section navigation"
          className="sticky top-0 z-10 flex gap-6 overflow-x-auto border-b border-cream/10 bg-charcoal/95 px-6 py-3 backdrop-blur lg:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap text-xs font-medium uppercase tracking-widest text-cream-muted transition-colors hover:text-cream motion-reduce:transition-none"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
      <Sidebar navItems={navItems} />
      <main className="flex-1 px-6 py-16 md:px-12 lg:w-1/2 lg:py-24 lg:pr-16">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
    </div>
  );
}
