"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award, Calendar } from "lucide-react";

const education = [
  {
    degree: "M.Sc. Computer Science Engineering",
    institution: "Ho Chi Minh University of Technology",
    period: "2024 — Present",
  },
  {
    degree: "Data Science & Artificial Intelligence",
    institution: "AI Vietnam",
    period: "2023 — 2024",
  },
  {
    degree: "B.Eng. Automation & Control Engineering",
    institution: "Ho Chi Minh University of Technology",
    period: "2018 — 2023",
  },
];

const publications = [
  {
    title: "AADI: Anomaly-aware scouting strategy for reducing memory footprint",
    venue: "CSoNet 2026",
    year: "2026",
    type: "Conference Paper",
    description: "Novel anomaly-aware strategy that reduces memory footprint in AI systems.",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-32">
      <div className="container mx-auto">
        <div className="text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Education & <span className="gradient-text">Publications</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Education - Unified Timeline */}
          <div className="space-y-10">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-primary" size={28} />
              <h3 className="text-2xl font-bold uppercase tracking-widest text-foreground/90">Education</h3>
            </div>
            
            <div className="space-y-0">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-12 pb-12 border-l-2 border-primary/20 last:border-transparent last:pb-0"
                >
                  {/* Timeline dot fixed alignment */}
                  <div className="absolute left-[-7px] top-[6px] w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(100,255,218,0.5)]"></div>
                  
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-mono text-primary mb-1">{edu.period}</span>
                    <h4 className="text-xl font-bold text-foreground leading-snug">{edu.degree}</h4>
                    <p className="text-foreground-muted text-lg">{edu.institution}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Publications & Certs Side */}
          <div className="space-y-16">
             {/* Publications */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <BookOpen className="text-secondary" size={28} />
                <h3 className="text-2xl font-bold uppercase tracking-widest text-foreground/90">Publications</h3>
              </div>
              
              {publications.map((pub, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="glass p-8 rounded-xl border-secondary/10"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono px-2 py-1 bg-secondary/10 text-secondary rounded border border-secondary/20">
                      {pub.type}
                    </span>
                    <span className="text-sm font-mono text-foreground-muted">{pub.year}</span>
                  </div>
                  <h4 className="text-xl font-bold mb-3 leading-tight">{pub.title}</h4>
                  <p className="text-secondary text-lg font-medium mb-4 italic">{pub.venue}</p>
                  <p className="text-foreground-muted text-lg leading-relaxed">{pub.description}</p>
                </motion.div>
              ))}
            </div>

            {/* TOEIC Cert - More visible */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Award className="text-accent" size={28} />
                <h3 className="text-2xl font-bold uppercase tracking-widest text-foreground/90">Certifications</h3>
              </div>
              <div className="glass p-8 rounded-xl border-accent/10 flex items-center justify-between">
                <div>
                  <h4 className="text-xl font-bold text-foreground mb-1">TOEIC 750</h4>
                  <p className="text-lg text-foreground-muted">Educational Testing Service (ETS)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
