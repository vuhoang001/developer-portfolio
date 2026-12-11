import Link from "next/link";
import { profile, socialLinks, cvUrl } from "@/data/portfolio";

type NavItem = {
  id: string;
  label: string;
};

export default function Sidebar({ navItems }: { navItems: NavItem[] }) {
  return (
    <header className="flex flex-col justify-between py-16 px-6 md:px-12 lg:sticky lg:top-0 lg:h-screen lg:py-24 lg:px-16 lg:w-1/2">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-cream sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg font-medium text-terracotta">
          {profile.role}
        </p>
        <p className="mt-4 max-w-sm leading-relaxed text-cream-muted">
          {profile.summary}
        </p>

        {navItems.length > 1 && (
          <nav aria-label="Điều hướng theo mục" className="mt-12 hidden lg:block">
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-center gap-3 text-sm font-medium uppercase tracking-widest text-cream-muted transition-colors hover:text-cream focus-visible:text-cream motion-reduce:transition-none"
                  >
                    <span className="h-px w-6 bg-cream-muted transition-all group-hover:w-10 group-hover:bg-terracotta motion-reduce:transition-none" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {(socialLinks.length > 0 || cvUrl) && (
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 lg:mt-0">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                className="text-sm font-medium text-cream-muted transition-colors hover:text-terracotta focus-visible:text-terracotta motion-reduce:transition-none"
              >
                {link.label}
              </Link>
            </li>
          ))}
          {cvUrl && (
            <li>
              <Link
                href={cvUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="text-sm font-medium text-cream-muted transition-colors hover:text-terracotta focus-visible:text-terracotta motion-reduce:transition-none"
              >
                CV
              </Link>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
