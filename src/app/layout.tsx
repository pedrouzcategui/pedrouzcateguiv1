import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import "prismjs/themes/prism-okaidia.min.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
});

const siteUrl = "https://pedrouzcategui.com";
const siteName = "Pedro Uzcátegui";
const siteDescription =
  "Pedro Uzcátegui is a Forward Deployed Engineer sharing projects, workflows, and practical guides on AI-powered automation.";

const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteName,
  url: siteUrl,
  jobTitle: "Forward Deployed Engineer",
  sameAs: [
    "https://www.linkedin.com/in/pedro-uzcategui",
    "https://github.com/pedrouzcategui",
    "https://x.com/pedrouzcategui",
  ],
};

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  inLanguage: "en",
  author: {
    "@type": "Person",
    name: siteName,
    url: siteUrl,
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pedro Uzcátegui | Forward Deployed Engineer",
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  keywords: [
    "Pedro Uzcátegui",
    "AI Engineer",
    "Automation Engineer",
    "n8n Workflows",
    "Programming Challenges",
    "Software Projects",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: "Pedro Uzcátegui | Forward Deployed Engineer",
    description: siteDescription,
    images: [
      {
        url: "/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Pedro Uzcátegui - Portfolio and resources",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pedro Uzcátegui | Forward Deployed Engineer",
    description: siteDescription,
    images: ["/og-home.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `(() => {try {const stored = localStorage.getItem("theme");const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;const theme = stored === "light" || stored === "dark" ? stored : (prefersDark ? "dark" : "light");document.documentElement.setAttribute("data-theme", theme);} catch (_) {}})();`,
          }}
        />
        <Script
          id="person-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personStructuredData),
          }}
        />
        <Script
          id="website-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteStructuredData),
          }}
        />
        <GoogleTagManager gtmId="GTM-N9GLCL26" />
      </head>
      <body className={`${spaceGrotesk.className} antialiased`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N9GLCL26"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <div className="site-shell min-h-screen h-full bg-primary">
          <Navbar />
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
