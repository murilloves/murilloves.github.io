// components/molecules/ProjectCard.tsx
"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Play } from "lucide-react";
import { Project } from "@/types";
import Badge from "@/components/atoms/Badge";
import Button from "@/components/atoms/Button";
import Image from "next/image";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-800"
    >
      {/* Project Image/Video Preview */}
      <div className="relative h-48 bg-gradient-to-br from-accent-blue/10 to-accent-purple/10 overflow-hidden">
        {project.imageUrl ? (
          <Image
            width={100}
            height={100}
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-16 h-16 bg-accent-blue/20 rounded-full flex items-center justify-center">
              <Play className="w-8 h-8 text-accent-blue" />
            </div>
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 group-hover:text-accent-blue transition-colors">
            {project.title}
          </h3>
          {project.featured && (
            <Badge variant="default" className="animate-glow">
              Featured
            </Badge>
          )}
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
          {project.technologies.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{project.technologies.length - 3}
            </Badge>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              className="border flex items-center justify-center rounded-md flex-[4] font-bold"
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              More
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              className="border flex items-center justify-center rounded-md flex-1 font-bold"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
