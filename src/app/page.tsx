import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import History from "@/components/History";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div className="h-20"></div> {/* Spacer để đẩy nội dung xuống dưới Navbar fixed */}

      <div className="flex flex-col gap-0 mb-48"> 
        <Hero />

        {/* About Section */}
        <section id="about" className="py-3 border-t border-white/5">
          <div className="container mx-auto">
            <div className="text-left mb-4">
              <h2 className="text-3xl md:text-5xl font-bold mb-2">
                About <span className="gradient-text">Me</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-12 text-foreground-muted text-xl leading-relaxed">
                <div className="space-y-6 text-justify">
                  <p>
                    AI Engineer specializing in {" "}
                    <span className="text-foreground font-bold">Computer Vision, Edge AI, Machine Learning and Robotics integration</span> for Industrial Automation. Focused on building production-ready AI systems with high accuracy, efficient <span className="text-foreground font-bold">edge deployment</span>, and memory-optimized deep learning architectures. Currently pursuing an <span className="text-foreground font-bold">M.Sc. in Computer Science</span> with a research focus on memory-efficient AI systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="py-3 border-t border-white/5">
           <Skills />
        </div>

        <div className="py-3 border-t border-white/5">
           <History />
        </div>

        <div className="py-3 border-t border-white/5">
           <Projects />
        </div>

        <footer className="py-12 border-t border-white/5 text-center font-mono text-[20px] text-foreground-muted tracking-widest">
          <p>© {new Date().getFullYear()} DUONG VU HUNG</p>
        </footer>
      </div>

    </main>
  );
}
