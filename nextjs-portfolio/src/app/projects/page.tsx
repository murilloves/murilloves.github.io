// src/app/projects/page.tsx
import React from "react";
import Typography from "@/components/atoms/Typography";
import ProjectsSection from "@/components/organisms/ProjectsSection"; // Assuming you want to reuse this section

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Optional: Add a specific header for the projects page */}
        <div className="text-center mb-12">
          <Typography variant="h1" className="mb-4">
            My Projects
          </Typography>
          <Typography
            variant="body"
            className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Explore the projects I&apos;ve built, showcasing my skills and
            passion for frontend development.
          </Typography>
        </div>

        {/* You can reuse the ProjectsSection organism here */}
        <ProjectsSection />
      </div>
    </main>
  );
}
