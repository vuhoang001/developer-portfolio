import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/Footer";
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-gray-900 dark:bg-charcoal dark:text-cream">
        <ThemeProvider attribute="class" defaultTheme="dark">
          <div className="flex min-h-screen flex-col justify-between p-8 pt-6 md:pt-8">
            <main className="mx-auto w-full max-w-2xl">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
