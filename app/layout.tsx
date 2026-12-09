import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/Providers";
import SceneLoader from "@/components/three/SceneLoader";
import Preloader from "@/components/ui/Preloader";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/ui/Navbar";
import { site } from "@/lib/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--f-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title} in Nigeria`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: `${site.name} Portfolio`,
    title: `${site.name} | ${site.title}`,
    description: site.description,
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.title}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eceef5" },
    { media: "(prefers-color-scheme: dark)", color: "#080c24" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: site.name,
      jobTitle: site.title,
      url: site.url,
      email: site.email,
      description: site.description,
      knowsAbout: ["Web development", "Frontend development", "MERN stack", "Next.js", "React", "Node.js", "Three.js", "GSAP"],
      sameAs: [site.links.github, site.links.linkedin, site.links.x].filter(Boolean),
    },
    { "@type": "WebSite", name: `${site.name} Portfolio`, url: site.url },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>
          <SceneLoader />
          <Preloader />
          <Cursor />
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
