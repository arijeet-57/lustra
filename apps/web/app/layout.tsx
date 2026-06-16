import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { MetallicScene } from "@/components/MetallicScene";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Lustra — Premium Frontend Designs",
    template: "%s | Lustra",
  },
  description:
    "Browse, purchase, and download premium UI templates, dashboards, and interactive experiences crafted for modern web apps.",
  keywords: ["UI templates", "frontend designs", "dashboard templates", "Next.js templates"],
  authors: [{ name: "Lustra" }],
  openGraph: {
    type: "website",
    siteName: "Lustra",
    title: "Lustra — Premium Frontend Designs",
    description: "Browse, purchase, and download premium UI templates.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lustra",
    description: "Premium frontend designs and templates.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <body>
        <MetallicScene />
        {children}
      </body>
    </html>
  );
}
