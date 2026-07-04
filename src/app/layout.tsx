import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CustomCursor } from "@/components/custom-cursor";
import { SocialSidebar } from "@/components/social-sidebar";
import { AmbientBackground } from "@/components/ambient-background";
import { LocomotiveScrollProvider } from "@/components/locomotive-scroll-provider";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Priyanshu Raj — Backend & Full-Stack Engineer",
  description: "Computer Science student at Parul University. Focused on backend engineering, Java DSA, and building real-world software applications.",
  authors: [{ name: "Priyanshu Raj" }],
  keywords: ["Priyanshu Raj", "Backend Engineer", "Software Developer", "Java DSA", "Parul University", "Full-Stack Developer", "Trilogy Interview Portfolio"],
  openGraph: {
    title: "Priyanshu Raj — Backend & Full-Stack Engineer",
    description: "Computer Science student at Parul University. Focused on backend engineering, Java DSA, and building real-world software applications.",
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyanshu Raj — Backend & Full-Stack Engineer",
    description: "Computer Science student at Parul University. Focused on backend engineering, Java DSA, and building real-world software applications."
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
    >
      <body className="bg-[#030305] text-zinc-100 min-h-screen flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
        <LocomotiveScrollProvider>
          <CustomCursor />
          <AmbientBackground />
          <SocialSidebar />
          <NavBar />
          <main className="flex-grow relative z-10">{children}</main>
          <Footer />
        </LocomotiveScrollProvider>
      </body>
    </html>
  );
}
