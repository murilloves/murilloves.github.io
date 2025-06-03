// components/organisms/Footer.tsx
"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import Typography from "@/components/atoms/Typography";
// import { cn } from "@/lib/utils";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: "https://github.com/murilloves", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/murillo-vieira",
      label: "LinkedIn",
    },
    { icon: Mail, href: "mailto:murillov.dev@gmail.com", label: "Email" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-8">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-gray-600 hover:text-accent-blue dark:text-gray-400 dark:hover:text-accent-blue transition-colors duration-200"
              aria-label={label}
            >
              <Icon className="w-6 h-6" />
            </motion.a>
          ))}
        </div>

        {/* Copyright and Build Info */}
        <Typography variant="caption" className="mb-2">
          © {currentYear} Murillo. All rights reserved.
        </Typography>
        <Typography
          variant="caption"
          className="text-gray-500 dark:text-gray-500"
        >
          Built with <span className="text-accent-blue">Next.js 14</span>,{" "}
          <span className="text-accent-blue">Tailwind CSS</span>, and{" "}
          <span className="text-accent-blue">Framer Motion</span>.
        </Typography>
      </div>
    </motion.footer>
  );
}
