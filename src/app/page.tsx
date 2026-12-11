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
  { id: "about", label: "Giới thiệu" },
  ...(skills.length > 0 ? [{ id: "skills", label: "Kỹ năng" }] : []),
  ...(projects.length > 0 ? [{ id: "projects", label: "Dự án" }] : []),
  ...(experience.length > 0 ? [{ id: "experience", label: "Kinh nghiệm" }] : []),
  ...(contact.email || contact.message
    ? [{ id: "contact", label: "Liên hệ" }]
    : []),
];

export default function Home() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col lg:flex-row">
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
