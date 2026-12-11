import Header from "@/components/Header";
import Hero from "@/components/Hero";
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
    <>
      <Header navItems={navItems} />
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
