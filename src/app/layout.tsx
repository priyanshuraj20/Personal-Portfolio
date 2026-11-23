import type { Metadata } from "next";
import { NavBar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { IntroSplash } from "@/components/intro-splash";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://personal-portfolio-eight-red-13.vercel.app"),
  title: "Priyanshu Raj | Software Engineer",
  description: "Priyanshu Raj is a Computer Science undergraduate at Parul University building backend systems and full-stack applications.",
  authors: [{ name: "Priyanshu Raj" }],
  openGraph: {
    title: "Priyanshu Raj | Software Engineer",
    description: "Selected projects, experience, and coding profiles.",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Priyanshu Raj | Software Engineer" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <IntroSplash />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <NavBar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
