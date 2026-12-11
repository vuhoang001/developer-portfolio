import { profile } from "@/data/portfolio";
import ThemeToggle from "@/components/ThemeToggle";

type NavItem = {
  id: string;
  label: string;
};

export default function Header({ navItems }: { navItems: NavItem[] }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 py-6">
      <span className="text-sm font-medium text-gray-900 dark:text-cream">
        {profile.name}
      </span>
      <nav
        aria-label="Section navigation"
        className="flex flex-wrap items-center gap-4"
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="text-sm font-medium text-gray-500 transition-colors hover:text-terracotta focus-visible:text-terracotta dark:text-cream-muted motion-reduce:transition-none"
          >
            {item.label}
          </a>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
