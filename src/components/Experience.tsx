"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const experiences = [
  {
    company: "IVS Joint Stock Company",
    role: "AI / Robotics Engineer",
    period: "Feb 2024 — Present",
    current: true,
    description: "Utilized Edge AI and Robotics to architect production-ready industrial solutions. Designed decentralized AI architectures and physical AI systems using ROS2 and NVIDIA Jetson to optimize processing efficiency and operational accuracy for large-scale deployments.",
  },
  {
    company: "VSTECH Company",
    role: "AI Software Engineer",
    period: "Aug 2022 — Feb 2024",
    current: false,
    description: "Developed high-precision Computer Vision and OCV pipelines for manufacturing quality control. Optimized deep learning models for edge inference using ONNX and TensorRT to ensure robust performance and low-latency execution in demanding production environments.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto">
        <div className="text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Work <span className="gradient-text">Experience</span></h2>
        </div>

        <div className="">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="timeline-item"
            >
              <div className="timeline-dot"></div>

              <div className="flex flex-col gap-2 mb-6">
                <span className="text-sm font-bold font-mono text-primary uppercase tracking-widest">{exp.period}</span>
                <h3 className="text-3xl font-bold text-foreground tracking-tight">
                  {exp.role}
                </h3>
                <span className="text-xl font-medium text-primary/90">{exp.company}</span>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-8 text-justify opacity-80">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
