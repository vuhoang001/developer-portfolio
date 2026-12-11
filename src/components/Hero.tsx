import Link from "next/link";
import { profile, socialLinks, cvUrl, contact } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="mb-16">
      <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-cream sm:text-3xl">
        {profile.name}
      </h1>
      <p className="mt-1 text-base font-medium text-terracotta">
        {profile.role}
      </p>
      <p className="mt-4 leading-relaxed text-gray-600 dark:text-cream-muted">
        {profile.summary}
      </p>

      {(profile.yearsExperience || profile.location || profile.availability) && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Quick facts">
          {profile.yearsExperience && (
            <li className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 dark:border-cream/10 dark:bg-charcoal-soft dark:text-cream-muted">
              {profile.yearsExperience}+ years experience
            </li>
          )}
          {profile.location && (
            <li className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 dark:border-cream/10 dark:bg-charcoal-soft dark:text-cream-muted">
              {profile.location}
            </li>
          )}
          {profile.availability && (
            <li className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 dark:border-cream/10 dark:bg-charcoal-soft dark:text-cream-muted">
              {profile.availability}
            </li>
          )}
        </ul>
      )}

      {(socialLinks.length > 0 || cvUrl || contact.email) && (
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {contact.email && (
            <Link
              href={`mailto:${contact.email}`}
              className="inline-flex items-center rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-charcoal underline-offset-4 transition-colors hover:bg-terracotta/90 hover:underline focus-visible:underline motion-reduce:transition-none"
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
                  className="text-sm font-medium text-gray-900 underline-offset-4 transition-colors hover:text-terracotta hover:underline focus-visible:text-terracotta focus-visible:underline dark:text-cream motion-reduce:transition-none"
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
                  className="text-sm font-medium text-gray-900 underline-offset-4 transition-colors hover:text-terracotta hover:underline focus-visible:text-terracotta focus-visible:underline dark:text-cream motion-reduce:transition-none"
                >
                  CV
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </section>
  );
}
