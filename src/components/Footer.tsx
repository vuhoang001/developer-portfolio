import Link from "next/link";
import { socialLinks, contact } from "@/data/portfolio";

export default function Footer() {
  const links = [
    ...(contact.email
      ? [{ label: "Email", url: `mailto:${contact.email}` }]
      : []),
    ...socialLinks,
  ];

  if (links.length === 0) return null;

  return (
    <footer className="mt-12 text-center">
      <div className="flex justify-center space-x-4 tracking-tight">
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.url}
            target={link.url.startsWith("mailto:") ? undefined : "_blank"}
            rel={link.url.startsWith("mailto:") ? undefined : "noreferrer noopener"}
            className="text-gray-400 transition-colors hover:text-terracotta focus-visible:text-terracotta dark:text-cream-muted motion-reduce:transition-none"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
