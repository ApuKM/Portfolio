"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-foreground/95 backdrop-blur-md text-surface border-b border-foreground-muted/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <div className="text-xl font-extrabold tracking-wider z-50">
          <AnchorLink
            href="#hero"
            className="text-surface hover:text-accent transition-colors duration-200"
          >
            APU KUMAR
          </AnchorLink>
        </div>

        {/* Desktop Nav with interactive hover pill */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => (
            <AnchorLink
              key={link.name}
              href={link.href}
              className="relative text-surface/80 hover:text-white transition-colors duration-200 py-1 px-2.5 rounded-lg hover:bg-surface/5 group"
            >
              <span>{link.name}</span>
              <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full" />
            </AnchorLink>
          ))}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          className="md:hidden text-surface hover:text-accent transition-colors z-50 p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      <motion.div
        initial={false}
        animate={
          isOpen
            ? { height: "auto", opacity: 1, display: "block" }
            : { height: 0, opacity: 0, transitionEnd: { display: "none" } }
        }
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="md:hidden absolute top-16 left-0 w-full bg-foreground border-b border-foreground-muted/20 shadow-2xl overflow-hidden"
      >
        <nav className="flex flex-col items-center py-6 space-y-4">
          {navLinks.map((link) => (
            <AnchorLink
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-surface/85 hover:text-accent font-medium text-base w-full text-center py-2 transition-colors"
            >
              {link.name}
            </AnchorLink>
          ))}
        </nav>
      </motion.div>
    </header>
  );
}
