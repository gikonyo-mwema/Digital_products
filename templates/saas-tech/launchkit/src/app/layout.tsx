import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { buildMetadata } from "@dp/utils";
import { siteConfig } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--dp-font-sans",
  display: "swap",
});

export const metadata: Metadata = buildMetadata({
  siteName: siteConfig.name,
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  url: siteConfig.seo.url,
});

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('dp-theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
