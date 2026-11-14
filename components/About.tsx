"use client";

import { motion, Variants } from "framer-motion";
import { Code2, Heart, User, Send } from "lucide-react";
import { BsFacebook, BsGithub, BsLinkedin } from "react-icons/bs";
import { TiltCard } from "@/components/motion";

export default function About() {
  const socialLinks = [
    { name: "GitHub", icon: BsGithub, url: "https://github.com/ApuKM" },
    {
      name: "LinkedIn",
      icon: BsLinkedin,
      url: "https://www.linkedin.com/in/apu-kumar",
    },
    {
      name: "Facebook",
      icon: BsFacebook,
      url: "https://www.facebook.com/Apukm180",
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

  const itemLeftVariants: Variants = {
    hidden: { opacity: 0, x: -24, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const narrativeBlocks = [
    {
      icon: User,
      title: "My Journey",
      content:
        "My journey into software engineering started out of pure curiosity. I was always fascinated by how the digital world operates under the hood, which drove me to write my first lines of code. What began as a hobby quickly turned into a passion for building systems that solve real-world problems. Over the years, I have honed my skills across the stack to bridge the gap between complex logic and seamless user experiences.",
    },
    {
      icon: Code2,
      title: "What I Do",
      content:
        "As a Full Stack Developer, I thrive on the challenge of building scalable, high-performance web applications. I absolutely love working with modern technologies like React, Next.js, and Node.js. Whether it's architecting a robust database schema or crafting pixel-perfect, responsive UI, I am driven by writing clean, maintainable code. Recently, I've also been embracing Agentic AI workflows to build faster and smarter.",
    },
    {
      icon: Heart,
      title: "Beyond the Code",
      content:
        "I believe that a well-rounded developer needs time away from the screen. When I am not debugging or pushing commits, you will usually find me out on the field playing cricket—a sport that has taught me a lot about teamwork and strategy. I am also an avid reader, constantly exploring books that broaden my perspective on both technology and life.",
    },
  ];

  return (
    <section
      id="about"
      className="w-full bg-background py-20 border-b border-border text-foreground overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            About <span className="text-accent">Me</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1.5 bg-primary rounded-full"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Left Column: The Narrative (Spans 2 columns) */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {narrativeBlocks.map((block, idx) => {
              const Icon = block.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemLeftVariants}
                  className="group rounded-2xl border border-border bg-surface p-6 sm:p-8 transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-md"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                      <Icon size={22} strokeWidth={2} />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                      {block.title}
                    </h3>
                  </div>
                  <p className="text-foreground-muted leading-relaxed text-base sm:text-lg">
                    {block.content}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right Column: Interactive Profile Card & Social Links */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard maxTilt={6} glareEffect glareOpacity={0.08} className="h-full">
              <div className="bg-surface border border-border rounded-2xl p-8 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-primary/50 hover:shadow-xl">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Connect With Me
                </h3>

                <p className="text-foreground-subtle mb-8 leading-relaxed">
                  I&apos;m always open to discussing web development, new project
                  opportunities, or just having a chat about tech and cricket!
                </p>

                {/* Social Buttons Grid */}
                <div className="grid grid-cols-2 gap-3.5 mb-8">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        whileHover={{ y: -3, scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center justify-center gap-2.5 bg-surface-secondary border border-border hover:border-primary p-4 rounded-xl transition-colors duration-200"
                      >
                        <div className="text-foreground-subtle group-hover:text-primary transition-colors duration-200">
                          <Icon size={26} />
                        </div>
                        <span className="text-xs font-semibold text-foreground-muted group-hover:text-foreground">
                          {social.name}
                        </span>
                      </motion.a>
                    );
                  })}
                </div>

                {/* Quick Contact Action */}
                <div className="pt-6 border-t border-border text-center">
                  <p className="text-xs font-medium text-foreground-subtle mb-3">
                    Prefer direct email?
                  </p>
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=apukumar180@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full text-center bg-primary text-primary-foreground font-semibold py-3 rounded-xl shadow-md shadow-primary/20 hover:bg-primary-hover transition-colors"
                  >
                    <Send size={16} />
                    <span>Say Hello</span>
                  </motion.a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
