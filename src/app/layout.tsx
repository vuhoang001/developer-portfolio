import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trần Vũ Hoàng — Backend Software Engineer",
  description:
    "Backend software engineer building multi-tenant auth, procurement workflows, and reliability patterns for enterprise systems.",
  openGraph: {
    title: "Trần Vũ Hoàng — Backend Software Engineer",
    description:
      "Backend software engineer building multi-tenant auth, procurement workflows, and reliability patterns for enterprise systems.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-cream">
        {children}
        {/* shortcut: year is fixed at build time (cacheComponents disallows new Date() at render), bump yearly */}
        <footer className="px-6 py-6 text-center text-xs text-cream-muted md:px-12 lg:px-16">
          © {2026} {profile.name}
        </footer>
      </body>
    </html>
  );
}
