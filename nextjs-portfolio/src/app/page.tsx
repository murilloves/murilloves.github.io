// app/page.tsx
import Header from "@/components/organisms/Header";
import GalaxyFront_HTML from "@/components/organisms/GalaxyFront_HTML";
import Hero from "@/components/organisms/Hero";
import ProjectsSection from "@/components/organisms/ProjectsSection";
import SkillsSection from "@/components/organisms/SkillsSection";
import ExperienceTimeline from "@/components/organisms/ExperienceTimeline";
import Footer from "@/components/organisms/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header />
      <GalaxyFront_HTML />
      <Hero />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceTimeline />
      <Footer />
    </main>
  );
}
