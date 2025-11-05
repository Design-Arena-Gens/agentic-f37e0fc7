import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-f37e0fc7.vercel.app"),
  title: "Affiliate AI Studio",
  description:
    "Generate affiliate marketing scripts, captions, and campaign assets tailored for Instagram Reels, YouTube Shorts, and more.",
  openGraph: {
    title: "Affiliate AI Studio",
    description:
      "Launch high-converting affiliate campaigns with AI-crafted scripts, captions, hashtag packs, and product suggestions.",
    url: "https://agentic-f37e0fc7.vercel.app",
    siteName: "Affiliate AI Studio",
    images: [
      {
        url: "/og-banner.png",
        width: 1200,
        height: 630,
        alt: "Affiliate AI Studio Dashboard Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Affiliate AI Studio",
    description:
      "Generate scripts, hooks, captions, and CTA stacks to promote affiliate offers on Instagram and YouTube.",
    images: ["/og-banner.png"],
  },
  alternates: {
    canonical: "https://agentic-f37e0fc7.vercel.app",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="app-wrapper">{children}</div>
      </body>
    </html>
  );
}
