"use client";

import { motion } from "framer-motion";
import { ExternalLink, Eye, Cpu, Bot, Camera, Layers } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    image: "/projects/inspection.png",
    icon: <Eye className="w-6 h-6" />,
    title: "Smart Visual Inspection System",
    category: "Industrial AI",
    description:
      "Production-grade defect detection system for manufacturing lines using decentralized edge AI architecture. Multi-stage pipelines for classification, anomaly detection, and product standardization.",
    achievements: ["40% faster inspection", "99% accuracy", "10,000+ products"],
    tags: ["Computer Vision", "ONNX", "Edge AI", "Tiling Pipeline"],
    gradient: "from-primary/20 to-transparent",
    borderColor: "border-primary/20",
    accentColor: "text-primary",
  },
  {
    image: "/projects/robot.png",
    icon: <Bot className="w-6 h-6" />,
    title: "Reception Robot (Physical AI)",
    category: "Robotics",
    description:
      "Full-featured edge AI robot on NVIDIA Jetson Orin with face recognition, 3D perception via NUWA-HP60C depth camera, ROS2 navigation, and autonomous obstacle avoidance.",
    achievements: ["Real-time face recognition", "3D obstacle avoidance", "Autonomous navigation"],
    tags: ["ROS2", "NVIDIA Jetson", "PyTorch", "CUDA"],
    gradient: "from-secondary/20 to-transparent",
    borderColor: "border-secondary/20",
    accentColor: "text-secondary",
  },
  {
    image: "/projects/attendance.png",
    icon: <Camera className="w-6 h-6" />,
    title: "AI Camera Attendance System",
    category: "Edge AI",
    description:
      "Local-first edge AI attendance system processing 4MP streams at 10 FPS. End-to-end pipeline using FFmpeg, YuNet, ArcFace, PgVector & DeepSORT.",
    achievements: ["10 FPS @ 4MP", "95% recognition rate", "Production deployed"],
    tags: ["ArcFace", "DeepSORT", "PgVector", "WebSocket"],
    gradient: "from-accent/20 to-transparent",
    borderColor: "border-accent/20",
    accentColor: "text-accent",
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "OCV Production System",
    category: "Quality Control",
    description:
      "Optical Character Verification system using ResNet50 & YOLOv5 with OpenVINO optimization. Deployed on 3 production lines achieving near-perfect accuracy.",
    achievements: ["99.98% accuracy", "20% faster inspection", "3 production lines"],
    tags: ["ResNet50", "YOLOv5", "OpenVINO", "Production"],
    gradient: "from-primary/10 to-transparent",
    borderColor: "border-primary/20",
    accentColor: "text-primary",
  },
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Multi-stage Vision Inspection",
    category: "Industrial AI",
    description:
      "Advanced defect detection pipeline using ResNet50, DRAEM, Mask-RCNN, NCC template matching, and SinGAN. Deployed with ONNX for low-latency edge inference.",
    achievements: ["97% defect accuracy", "15% faster inspection", "Edge optimized"],
    tags: ["DRAEM", "Mask-RCNN", "SinGAN", "ONNX"],
    gradient: "from-secondary/10 to-transparent",
    borderColor: "border-secondary/20",
    accentColor: "text-secondary",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Local AI Agent & RAG System",
    category: "LLM / AI Agent",
    description:
      "Privacy-first local AI agent using LangChain, Ollama, PostgreSQL with PgVector for semantic search. Fully offline Retrieval-Augmented Generation system.",
    achievements: ["100% local & private", "Semantic search", "RAG pipeline"],
    tags: ["LangChain", "Ollama", "PostgreSQL", "PgVector"],
    gradient: "from-accent/10 to-transparent",
    borderColor: "border-accent/20",
    accentColor: "text-accent",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass rounded-2xl overflow-hidden card-hover border ${proj.borderColor} group flex flex-col h-full`}
            >
              {/* Project Image */}
              {proj.image ? (
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${proj.gradient} opacity-60`}></div>
                </div>
              ) : (
                <div className={`h-12 w-full bg-gradient-to-br ${proj.gradient} opacity-30`}></div>
              )}

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2.5 rounded-xl bg-white/5 ${proj.accentColor}`}>
                    {proj.icon}
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 border border-white/10 ${proj.accentColor}`}
                  >
                    {proj.category}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {proj.title}
                </h3>
                
                <p className="text-foreground-muted text-lg leading-relaxed mb-6 line-clamp-3">
                  {proj.description}
                </p>

                <div className="mt-auto space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {proj.achievements.map((ach) => (
                      <span
                        key={ach}
                        className={`text-xs font-bold px-3 py-1.5 rounded bg-white/5 ${proj.accentColor} border border-white/5`}
                      >
                        ✓ {ach}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono text-foreground-muted/60"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
