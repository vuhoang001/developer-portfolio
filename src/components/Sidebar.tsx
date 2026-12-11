import Link from "next/link";
import { profile, socialLinks, cvUrl, contact } from "@/data/portfolio";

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
          <nav aria-label="Section navigation" className="mt-12 hidden lg:block">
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

      {(socialLinks.length > 0 || cvUrl || contact.email) && (
        <div className="mt-12 flex flex-wrap items-center gap-4 lg:mt-0">
          {contact.email && (
            <Link
              href={`mailto:${contact.email}`}
              className="inline-flex items-center rounded-full bg-terracotta px-4 py-2 text-base font-semibold text-charcoal underline-offset-4 transition-colors hover:bg-terracotta/90 hover:underline focus-visible:underline motion-reduce:transition-none"
            >
              Email
            </Link>
          )}
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-base font-medium text-cream underline-offset-4 transition-colors hover:text-terracotta hover:underline focus-visible:text-terracotta focus-visible:underline motion-reduce:transition-none"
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
                  className="text-base font-medium text-cream underline-offset-4 transition-colors hover:text-terracotta hover:underline focus-visible:text-terracotta focus-visible:underline motion-reduce:transition-none"
                >
                  CV
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
