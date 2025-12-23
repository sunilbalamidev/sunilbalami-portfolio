import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },

  metadataBase: new URL("https://sunilbalami-portfolio.vercel.app/"),
  title: {
    default:
      "Sunil Balami — Application Integration & Automation Engineer • Sydney",
    template: "%s — Sunil Balami",
  },
  description:
    "Application Integration & Automation Engineer building AI-powered workflows and fast full-stack web products. React, Next.js, Node.js, SaaS integrations, GPT apps.",
  openGraph: {
    type: "website",
    title:
      "Sunil Balami — Application Integration & Automation Engineer • Sydney",
    description:
      "AI automation, integrations, and full-stack products. Case studies + grounded ‘Ask my portfolio’ demo.",
    url: "https://sunilbalami-portfolio.vercel.app/",
    siteName: "Sunil Balami",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sunil Balami — Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sunil Balami — Application Integration & Automation Engineer • Sydney",
    description:
      "AI automation, integrations, and full-stack products. Case studies + grounded demo.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
