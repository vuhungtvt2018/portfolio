"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download, Mail } from "lucide-react";

// Custom SVG Icons for brands not in current lucide version
const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "History", href: "#history" },
  { name: "Projects", href: "#projects" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? "py-4 glass-strong shadow-2xl"
          : "py-6 bg-transparent"
        }`}
    >
      <div className="container mx-auto relative flex items-center justify-between h-20">
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-5xl font-black gradient-text tracking-tighter z-20"
        >
          dvh<span className="text-primary">.</span>
        </motion.a>

        <div className="hidden md:flex flex-1 justify-center items-center z-10">
          <div className="flex items-center gap-8 md:gap-12 pointer-events-auto">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group text-lg md:text-xl font-mono font-medium text-foreground-muted hover:text-primary transition-colors flex items-center"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-10 z-20">
          <div className="flex items-center gap-6 pr-6 border-r border-white/10">
            {[
              { icon: <GithubIcon />, href: "https://github.com/vuhung2016" },
              { icon: <LinkedinIcon />, href: "https://www.linkedin.com/in/vuhung2016" },
              { icon: <Mail size={20} />, href: "mailto:duongvuhung142@gmail.com" }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="text-foreground-muted hover:text-primary transition-all hover:-translate-y-1 transform"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>

          <motion.a
            href="/CV_DƯƠNG_VŨ_HƯNG.pdf"
            target="_blank"
            download
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 px-6 py-2 border border-primary text-primary text-sm font-mono font-medium rounded hover:bg-primary/10 transition-all"
          >
            <Download size={16} /> Resume
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-primary outline-none"
          >
            {isOpen ? <X size={36} /> : <Menu size={36} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass-strong border-t border-white/5 shadow-2xl md:hidden"
          >
            <div className="flex flex-col p-12 gap-10">
              {navLinks.map((link, i) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-mono font-bold text-foreground-muted hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="/CV_DƯƠNG_VŨ_HƯNG.pdf"
                target="_blank"
                download
                className="mt-4 px-10 py-6 border-2 border-primary text-primary text-center font-mono font-bold rounded bg-primary/5 text-xl flex items-center justify-center gap-4"
              >
                <Download size={24} /> Resume
              </a>

              <div className="flex justify-center gap-10 mt-10 pt-10 border-t border-white/10">
                {[
                  { icon: <GithubIcon size={32} />, href: "https://github.com/vuhung2016" },
                  { icon: <LinkedinIcon size={32} />, href: "https://www.linkedin.com/in/vuhung2016" },
                  { icon: <Mail size={32} />, href: "mailto:duongvuhung142@gmail.com" }
                ].map((social, i) => (
                  <a key={i} href={social.href} target="_blank" className="text-foreground-muted hover:text-primary transition-colors">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
