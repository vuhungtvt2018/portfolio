"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Download } from "lucide-react";

const roles = ["Computer Vision", "Machine Learning", "Edge AI Specialist", "Robotics"];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "99.98%", label: "Peak Accuracy" },
  { value: "40%", label: "Faster Inspection" },
  { value: "10K+", label: "Products Tested" },
];

export default function Hero() {
  return (
    <section className="relative pt-20 pb-40 overflow-hidden">
      {/* Background Decorative elements */}
      <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-5%] w-[700px] h-[700px] bg-secondary/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto relative z-10 flex justify-center">
        <div className="w-full max-w-5xl text-center flex flex-col items-center gap-6 md:gap-8">
          {/* Subheader Alignment */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex w-full items-center justify-start gap-8"
          >
            <div className="w-16 h-[2px] bg-primary/100 shrink-0"></div>
            <span className="inline-block font-mono text-primary tracking-[0.2em] text-sm md:text-base ml-2">
              HI THERE, I&apos;M
            </span>
          </motion.div>

          {/* Name - Elegant, artistic styling */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.1] tracking-tight"
          >
            DUONG VU <span className="gradient-text font-normal">HUNG</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full flex flex-col items-center gap-2 md:gap-2"
          >
            {/* Roles */}
            <div className="flex flex-wrap justify-center gap-6">
              {roles.map((role) => (
                <span key={role} className="px-16 py-4 md:px-4 md:py-3 text-lg md:text-2xl font-mono font-medium border border-primary/30 rounded-full bg-primary/5 text-primary whitespace-nowrap">
                  {role}
                </span>
              ))}
            </div>

          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 backdrop-blur-md w-full"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="group">
                <div className="text-3xl md:text-4xl font-medium text-primary mb-3 group-hover:text-white transition-colors">
                  {stat.value}
                </div>
                <div className="text-sm uppercase tracking-wider text-gray-200 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
