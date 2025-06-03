// components/organisms/SkillsSection.tsx
"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import SkillBadge from "@/components/molecules/SkillBadge";
import Typography from "@/components/atoms/Typography";

export default function SkillsSection() {
  const skillCategories = [
    {
      key: "frontend",
      label: "Frontend",
      color: "from-accent-blue to-blue-600",
    },
    {
      key: "backend",
      label: "Backend",
      color: "from-accent-green to-green-600",
    },
    {
      key: "tools",
      label: "Tools & DevOps",
      color: "from-accent-purple to-purple-600",
    },
    { key: "design", label: "Design", color: "from-pink-500 to-rose-600" },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Typography variant="h2" className="mb-4">
            Skills & Technologies
          </Typography>
          <Typography
            variant="body"
            className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400"
          >
            A comprehensive toolkit built through years of experience in modern
            web development.
          </Typography>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category) => {
            const categorySkills = skills.filter(
              (skill) => skill.category === category.key
            );

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
              >
                <div
                  className={`inline-flex px-3 py-1 rounded-full text-sm font-medium text-white bg-gradient-to-r ${category.color} mb-4`}
                >
                  {category.label}
                </div>

                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill, index) => (
                    <SkillBadge key={skill.name} skill={skill} index={index} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
