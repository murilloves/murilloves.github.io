// components/molecules/SkillBadge.tsx
"use client";

import { motion } from "framer-motion";
import { Skill } from "@/types";
import Badge from "@/components/atoms/Badge";

interface SkillBadgeProps {
  skill: Skill;
  index: number;
}

export default function SkillBadge({ skill, index }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.05 }}
      className="relative group"
    >
      <Badge
        variant="secondary"
        className="cursor-pointer hover:bg-accent-blue hover:text-white transition-colors duration-200 relative overflow-hidden"
      >
        {skill.name}

        {/* Skill level indicator */}
        <div
          className="absolute bottom-0 left-0 h-0.5 bg-accent-blue transition-all duration-300 group-hover:bg-white"
          style={{ width: `${skill.level}%` }}
        />
      </Badge>

      {/* Tooltip */}
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        {skill.level}%
      </div>
    </motion.div>
  );
}
