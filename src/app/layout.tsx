import type { Metadata } from "next";
import { NavBar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://personal-portfolio-eight-red-13.vercel.app"),
  title: "Priyanshu Raj | Software Engineer & Backend Architect",
  description:
    "Priyanshu Raj is a Computer Science undergraduate at Parul University building backend systems, AI applications, and full-stack products.",
  authors: [{ name: "Priyanshu Raj" }],
  openGraph: {
    title: "Priyanshu Raj | Software Engineer & Backend Architect",
    description: "Selected projects, live coding metrics, and interactive portfolio.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyanshu Raj | Software Engineer & Backend Architect",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ScrollProgress />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <NavBar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
