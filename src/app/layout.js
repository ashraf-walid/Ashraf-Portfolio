import "./globals.css";
import SideMenu from "../components/SideMenu";
import ScrollToTop from "../components/scroll";
import ClientWrapper from "@/components/ClientWrapper";

export const metadata = {
  metadataBase: new URL("https://ashraf-portfolio-seven.vercel.app/"),
  title: "Ashraf Elgezery | Full-Stack Developer — Financial & Operational Systems",
  description:
    "Full-Stack Developer building Arabic RTL financial and operational systems with Next.js, React, and TypeScript: client accounts, invoicing, balances, role-based permissions, and offline-first PWAs.",
  keywords: [
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Financial Systems",
    "ERP",
    "Arabic RTL",
    "Offline-First PWA",
    "MongoDB",
    "Portfolio",
  ],
  openGraph: {
    title: "Ashraf Elgezery | Full-Stack Developer — Financial & Operational Systems",
    description:
      "Arabic RTL financial and operational systems with Next.js, React, and TypeScript — client accounts, invoicing, balances, and offline-first workflows.",
    url: "https://ashraf-portfolio-seven.vercel.app/",
    siteName: "Ashraf Elgezery Portfolio",
    images: [
      {
        url: "/profile/profile-2.jpg",
        width: 1200,
        height: 630,
        alt: "Ashraf Elgezery profile photo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashraf Elgezery | Full-Stack Developer — Financial & Operational Systems",
    description:
      "Arabic RTL financial and operational systems with Next.js, React, and TypeScript — client accounts, invoicing, balances, and offline-first workflows.",
    images: ["/profile/profile-2.jpg"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon_io/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon_io/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon_io/favicon-16x16.png" />
        <link rel="icon" href="/favicon_io/favicon.ico" />
        
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ashraf Elgezery",
              jobTitle: "Full-Stack Developer",
              url: "https://ashraf-portfolio-seven.vercel.app/",
              sameAs: [
                "https://github.com/ashraf-walid",
                "https://www.linkedin.com/in/%D9%90ashrafelgezery",
              ],
            }),
          }}
        />
      </head>

      <body className="bg-background text-white flex">
        <ClientWrapper>
          {/* Sidebar */}
          <SideMenu />
          {/* Main Content */}
          <main className="flex-1 p-2 sm:p-4 md:p-6">{children}</main>
          <ScrollToTop />
        </ClientWrapper>
      </body>
    </html>
  );
}
