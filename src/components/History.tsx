"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, GraduationCap, Briefcase, BookOpen, Award } from "lucide-react";

const experiences = [
  {
    company: "IVS Joint Stock Company",
    role: "AI / Robotics Engineer",
    period: "Feb 2024 — Present",
    description: "Utilized Edge AI and Robotics to architect production-ready industrial solutions. Designed decentralized AI architectures and physical AI systems using ROS2 and NVIDIA Jetson to optimize processing efficiency and operational accuracy for large-scale deployments.",
  },
  {
    company: "VSTECH Company",
    role: "AI Software Engineer",
    period: "Aug 2022 — Feb 2024",
    description: "Developed high-precision Computer Vision and OCV pipelines for manufacturing quality control. Optimized deep learning models for edge inference using ONNX and TensorRT to ensure robust performance and low-latency execution in demanding production environments.",
  },
];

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

export default function History() {
  const [activeTab, setActiveTab] = useState<"work" | "education">("work");

  return (
    <section id="history" className="py-32 md:py-48">
      <div className="container mx-auto">
        <div className="flex flex-col items-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">
            Work & <span className="gradient-text">Education</span>
          </h2>
          
          {/* Tab Switcher - Perfect Alignment with layoutId */}
          <div className="relative flex p-1.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full w-fit mx-auto shadow-2xl">
            <button
              onClick={() => setActiveTab("work")}
              className={`relative px-10 py-3 rounded-full text-sm font-bold tracking-widest transition-colors duration-500 z-10 ${
                activeTab === "work" ? "text-navy-dark" : "text-foreground-muted hover:text-foreground"
              }`}
            >
              {activeTab === "work" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/30"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-20">WORK</span>
            </button>
            
            <button
              onClick={() => setActiveTab("education")}
              className={`relative px-10 py-3 rounded-full text-sm font-bold tracking-widest transition-colors duration-500 z-10 ${
                activeTab === "education" ? "text-navy-dark" : "text-foreground-muted hover:text-foreground"
              }`}
            >
              {activeTab === "education" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary rounded-full shadow-lg shadow-primary/30"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-20">EDUCATION</span>
            </button>
          </div>
        </div>

        <div className="w-full space-y-12">
          <AnimatePresence mode="wait">
            {activeTab === "work" ? (
              <motion.div
                key="work"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-10"
              >
                {experiences.map((exp, i) => (
                  <div key={i} className="glass p-8 md:p-12 rounded-2xl border border-white/10 hover:border-primary/30 transition-all duration-500 shadow-2xl group">
                    <div className="flex flex-col gap-6">
                      {/* Card Header */}
                      <div className="flex items-center justify-between">
                         <span className="text-sm font-bold font-mono text-primary uppercase tracking-widest flex items-center gap-2">
                           <Calendar size={18} className="opacity-70" /> {exp.period}
                         </span>
                      </div>

                      {/* Title & Company */}
                      <div>
                        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <span className="text-xl font-medium text-primary/90">{exp.company}</span>
                      </div>

                      {/* Divider */}
                      <div className="w-full h-px bg-white/10"></div>

                      {/* Description */}
                      <p className="text-gray-300 text-xl leading-relaxed text-justify opacity-80">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="education"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-10"
              >
                <div className="grid grid-cols-1 gap-10">
                  <div className="space-y-10">
                    {education.map((edu, i) => (
                      <div key={i} className="glass p-8 md:p-12 rounded-2xl border border-white/10 hover:border-primary/30 transition-all duration-500 shadow-2xl">
                        <div className="flex flex-col gap-4">
                          <span className="text-sm font-bold font-mono text-primary uppercase tracking-widest flex items-center gap-2">
                            <Calendar size={18} className="opacity-70" /> {edu.period}
                          </span>
                          <h4 className="text-3xl font-bold text-foreground">{edu.degree}</h4>
                          <p className="text-primary/90 text-2xl font-medium">{edu.institution}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-24 border-t border-white/10">
                     <div className="flex items-center gap-4 mb-12">
                        <div className="p-3 rounded-xl bg-secondary/10">
                           <BookOpen className="text-secondary" size={32} />
                        </div>
                        <h3 className="text-3xl font-bold uppercase tracking-widest text-foreground">Publications</h3>
                     </div>
                     <div className="space-y-8">
                       {publications.map((pub, i) => (
                          <div key={i} className="glass p-8 md:p-12 rounded-2xl border border-secondary/20 shadow-2xl hover:border-secondary/40 transition-all duration-500">
                             <div className="flex justify-between items-start mb-8">
                                <span className="text-xs font-mono px-4 py-2 bg-secondary/10 text-secondary rounded-full border border-secondary/20 font-bold">
                                   {pub.type}
                                </span>
                                <span className="text-sm font-mono text-foreground-muted font-bold">{pub.year}</span>
                             </div>
                             <h4 className="text-2xl md:text-3xl font-bold mb-4 leading-tight tracking-tight">{pub.title}</h4>
                             <p className="text-secondary text-xl font-semibold mb-6 italic">{pub.venue}</p>
                             <p className="text-foreground-muted text-xl leading-relaxed text-justify">{pub.description}</p>
                          </div>
                       ))}
                     </div>
                  </div>

                  <div className="pt-24 border-t border-white/10">
                    <div className="flex items-center gap-4 mb-12">
                      <div className="p-3 rounded-xl bg-accent/10">
                         <Award className="text-accent" size={32} />
                      </div>
                      <h3 className="text-3xl font-bold uppercase tracking-widest text-foreground">Certifications</h3>
                    </div>
                    <div className="glass p-10 rounded-2xl border border-accent/20 flex items-center justify-between shadow-2xl hover:border-accent/40 transition-all duration-500">
                      <div>
                        <h4 className="text-3xl font-bold text-foreground mb-2">TOEIC 750</h4>
                        <p className="text-xl text-foreground-muted font-medium">Educational Testing Service (ETS)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
