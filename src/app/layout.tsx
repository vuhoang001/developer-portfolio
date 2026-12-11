import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// TODO: thay title/description/OG bằng nội dung thật trước khi deploy.
export const metadata: Metadata = {
  title: "Tên của bạn — Portfolio",
  description: "Một câu mô tả ngắn về bạn và điều bạn đang theo đuổi.",
  openGraph: {
    title: "Tên của bạn — Portfolio",
    description: "Một câu mô tả ngắn về bạn và điều bạn đang theo đuổi.",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-cream">
        {children}
      </body>
    </html>
  );
}
