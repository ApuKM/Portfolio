"use client";

import React from "react";
import NextLink from "next/link";
import { Mail, Heart } from "lucide-react";
import { DiGithub } from "react-icons/di";
import { FiFacebook, FiLinkedin } from "react-icons/fi";
import { InteractiveGlowBackground, MagneticButton } from "@/components/motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "GitHub", icon: DiGithub, url: "https://github.com/ApuKM" },
    { name: "LinkedIn", icon: FiLinkedin, url: "https://www.linkedin.com/in/apu-kumar" },
    { name: "Facebook", icon: FiFacebook, url: "https://www.facebook.com/Apukm180" },
  ];

  return (
    <footer className="w-full relative overflow-hidden bg-foreground text-surface">
      <InteractiveGlowBackground
        glowRadius={380}
        glowColor="rgba(56, 189, 248, 0.12)"
        secondaryGlowColor="rgba(37, 99, 235, 0.08)"
        showGrid={false}
        className="py-14 border-t border-border/10"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <NextLink
              href="/"
              className="text-2xl font-extrabold tracking-widest text-surface hover:text-accent transition-colors"
            >
              APU KUMAR
            </NextLink>
            <p className="text-foreground-subtle text-sm">
              © {currentYear} Apu Kumar. All rights reserved.
            </p>
          </div>

          {/* Built With */}
          <div className="flex items-center gap-1.5 text-sm text-foreground-subtle font-medium">
            Crafted with <Heart size={14} className="text-primary fill-primary animate-pulse" /> using Next.js & Framer Motion
          </div>

          {/* Magnetic Social Icons & Email */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <MagneticButton
                  key={social.name}
                  href={social.url}
                  external
                  variant="outline"
                  glowColor="#38bdf8"
                  innerClassName="!p-3 !rounded-full !bg-surface/5 hover:!bg-primary hover:!text-primary-foreground"
                >
                  <Icon size={18} strokeWidth={2} />
                </MagneticButton>
              );
            })}

            <MagneticButton
              href="https://mail.google.com/mail/?view=cm&fs=1&to=apukumar180@gmail.com"
              external
              variant="outline"
              glowColor="#38bdf8"
              innerClassName="!p-3 !rounded-full !bg-surface/5 hover:!bg-primary hover:!text-primary-foreground"
            >
              <Mail size={18} strokeWidth={2} />
            </MagneticButton>
          </div>
        </div>
      </InteractiveGlowBackground>
    </footer>
  );
}
