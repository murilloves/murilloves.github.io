// components/organisms/ExperienceTimeline.tsx
"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { experiences } from "@/lib/data";
import Typography from "@/components/atoms/Typography";
import Badge from "@/components/atoms/Badge";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Typography variant="h2" className="mb-4">
            Professional Experience
          </Typography>
          <Typography
            variant="body"
            className="text-gray-600 dark:text-gray-400"
          >
            My journey as a frontend engineer, building impactful solutions
            across different domains.
          </Typography>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-blue to-accent-purple" />

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative flex items-start mb-12 last:mb-0"
            >
              {/* Timeline Dot */}
              <div
                className={`flex-shrink-0 w-4 h-4 rounded-full border-4 border-white dark:border-gray-900 z-10 ${
                  experience.current
                    ? "bg-accent-blue shadow-lg shadow-accent-blue/30"
                    : "bg-gray-400"
                }`}
              />

              {/* Content */}
              <div className="ml-8 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Typography variant="h4" className="mb-1">
                      {experience.position}
                    </Typography>
                    <Typography
                      variant="body"
                      className="font-semibold text-accent-blue mb-2"
                    >
                      {experience.company}
                    </Typography>
                  </div>

                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="w-4 h-4 mr-1" />
                    {experience.period}
                  </div>
                </div>

                <ul className="space-y-2 mb-4">
                  {experience.description.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-gray-600 dark:text-gray-400 flex items-start"
                    >
                      <span className="w-1.5 h-1.5 bg-accent-blue rounded-full mt-2 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
