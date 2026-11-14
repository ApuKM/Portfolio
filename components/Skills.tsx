"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { LayoutTemplate, Server, Sparkles } from "lucide-react";
import { TiltCard } from "@/components/motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: LayoutTemplate,
      skills: [
        { name: "React.js & Next.js", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Zustand", level: 80 },
        { name: "HeroUI / ShadcnUI", level: 80 },
      ],
    },
    {
      title: "Backend & Database",
      icon: Server,
      skills: [
        { name: "Node.js & Express", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "Prisma ORM", level: 85 },
        { name: "Zod", level: 90 },
        { name: "Better Auth", level: 90 },
      ],
    },
    {
      title: "Tools & Workflows",
      icon: Sparkles,
      skills: [
        { name: "Agentic AI", level: 95 },
        { name: "Vibe Coding", level: 90 },
        { name: "Git & Version Control", level: 95 },
        { name: "Vercel & Render", level: 80 },
        { name: "LeetCode", level: 65 },
      ],
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="skills"
      className="w-full bg-surface py-20 border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2 text-foreground">
            Technical <span className="text-accent">Skills</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1.5 bg-primary rounded-full mx-auto md:mx-0"
          />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;

            return (
              <motion.div key={idx} variants={cardVariants} className="h-full">
                <TiltCard maxTilt={6} glareEffect glareOpacity={0.08} className="h-full">
                  <div className="h-full bg-background border border-border rounded-2xl p-8 shadow-sm transition-[border-color,box-shadow] duration-300 hover:shadow-xl hover:border-primary/40 flex flex-col">
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border">
                      <div className="p-3 bg-primary/10 rounded-xl text-primary">
                        <Icon size={24} strokeWidth={2} />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">
                        {category.title}
                      </h3>
                    </div>

                    {/* Skill Bars */}
                    <div className="space-y-6 flex-1">
                      {category.skills.map((skill, skillIdx) => (
                        <div key={skillIdx}>
                          {/* Skill Info */}
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-semibold text-foreground-muted">
                              {skill.name}
                            </span>
                            <span className="text-xs font-bold text-foreground-subtle">
                              {skill.level}%
                            </span>
                          </div>

                          {/* Graphical Progress Bar Track */}
                          <div className="w-full h-2.5 bg-surface-secondary rounded-full overflow-hidden border border-border/50">
                            {/* Animated Fill with Gradient */}
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 1.1,
                                ease: [0.22, 1, 0.36, 1],
                                delay: 0.2 + skillIdx * 0.08,
                              }}
                              className="h-full rounded-full bg-gradient-to-r from-primary via-teal-500 to-accent relative overflow-hidden"
                            >
                              {/* Moving Shimmer Highlight */}
                              <motion.div
                                animate={{ x: ["-100%", "200%"] }}
                                transition={{
                                  duration: 2.5,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                  repeatDelay: 1,
                                }}
                                className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                              />
                            </motion.div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
