"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Bot,
  Layers,
  Code2,
  Database,
  Brain
} from "lucide-react";

const skillCategories = [
  {
    title: "AI / Machine Learning",
    icon: <Brain size={20} className="text-primary" />,
    skills: ["OCR / OCV", "Object Detection", "Segmentation", "Tracking", "Anomaly Detection"],
  },
  {
    title: "Edge / Deployment",
    icon: <Cpu size={20} className="text-secondary" />,
    skills: ["NVIDIA Jetson", "ONNX Runtime", "TensorRT", "FFmpeg", "Raspberry Pi", "OpenVINO"],
  },
  {
    title: "Robotics & 3D Vision",
    icon: <Bot size={20} className="text-accent" />,
    skills: ["ROS2", "Point Cloud", "3D Perception", "CUDA"],
  },
  {
    title: "Backend / Systems",
    icon: <Database size={20} className="text-primary" />,
    skills: ["FastAPI", "PostgreSQL", "PgVector", "WebSocket"],
  },
  {
    title: "Programming & Tools",
    icon: <Code2 size={20} className="text-accent" />,
    skills: ["Python", "C++", "C", "PyTorch", "Docker", "Linux"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 md:py-48">
      <div className="container mx-auto">
        <div className="text-left mb-16 mt-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Skills & <span className="gradient-text">Technologies</span></h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass p-8 rounded-xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded bg-white/5 border border-white/10">
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold uppercase tracking-widest">{cat.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text- font-mono px-4 py-2 rounded bg-navy-light border border-white/5 text-foreground-muted hover:text-primary hover:border-primary/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
