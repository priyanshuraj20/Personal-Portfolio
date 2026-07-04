import { getStats } from "@/lib/stats";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { TechStack } from "@/components/sections/techstack";
import { Profiles } from "@/components/sections/profiles";
import { Achievements } from "@/components/sections/achievements";
import { Contact } from "@/components/sections/contact";

// Enable ISR (Incremental Static Regeneration) for the home page.
// The page will rebuild in the background at most once every hour.
export const revalidate = 3600;

export default async function Home() {
  const stats = await getStats();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <Hero leetcodeSolved={stats.leetcode.solved} />

      {/* About Section */}
      <About />

      {/* Projects Section */}
      <Projects />

      {/* Tech Stack Section */}
      <TechStack />

      {/* Profiles Section */}
      <Profiles stats={stats} />

      {/* Achievements Section */}
      <Achievements />

      {/* Contact & Resume Section */}
      <Contact />
    </div>
  );
}
