// components/organisms/ProjectsSection.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProjectCategory } from "@/types";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/molecules/ProjectCard";
import Button from "@/components/atoms/Button";
import Typography from "@/components/atoms/Typography";

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | "all">(
    "all"
  );

  const categories = [
    { key: "all", label: "All Projects" },
    { key: "web", label: "Web Apps" },
    { key: "fullstack", label: "Full Stack" },
    { key: "mobile", label: "Mobile" },
    { key: "open-source", label: "Open Source" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Typography variant="h2" className="mb-4 text-gray-800">
            Featured Projects
          </Typography>
          <Typography
            variant="body"
            className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400"
          >
            A selection of projects that showcase my expertise in modern web
            development, from concept to deployment.
          </Typography>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map(({ key, label }) => (
            <Button
              key={key}
              variant={activeFilter === key ? "primary" : "ghost"}
              size="sm"
              onClick={() => setActiveFilter(key as ProjectCategory | "all")}
              className="mb-2"
            >
              {label}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <Typography
              variant="body"
              className="text-gray-500 dark:text-gray-400"
            >
              No projects found for this category.
            </Typography>
          </div>
        )}
      </div>
    </section>
  );
}
