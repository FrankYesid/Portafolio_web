import { motion } from "motion/react";
import { ExternalLink, Sparkles } from "lucide-react";

const projects = [
  {
    title: "AI Fundamentals",
    description: "Comprehensive guide to artificial intelligence fundamentals and automation",
    url: "https://pagina-ia-automatizaci-n.vercel.app/",
    color: "from-[#00FFFF]/20 to-cyan-500/10",
  },
  {
    title: "Python Beginnings",
    description: "Interactive platform for learning Python programming from scratch",
    url: "https://pagina-inicios-python.vercel.app/",
    color: "from-[#00FFFF]/15 to-blue-500/10",
  },
  {
    title: "ML Specialist Portal",
    description: "Deep dive into machine learning concepts and practical applications",
    url: "https://pagina-ml.vercel.app/",
    color: "from-[#00FFFF]/20 to-teal-500/10",
  },
  {
    title: "Git & GitHub Mastery",
    description: "Complete guide to version control and collaborative development",
    url: "https://pagina-git-github-completa.vercel.app/",
    color: "from-[#00FFFF]/15 to-emerald-500/10",
  },
];

export default function ProjectShowcase() {
  return (
    <section id="projects" className="py-20 px-6 relative">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00FFFF]/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00FFFF]/30 bg-[#00FFFF]/5 backdrop-blur-sm mb-4">
            <Sparkles className="w-4 h-4 text-[#00FFFF]" />
            <span className="text-[#00FFFF] text-sm tracking-wide">LIVE DEPLOYMENTS</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-[#00FFFF] bg-clip-text text-transparent">
              Live Interactive Ecosystem
            </span>
          </h2>
          <p className="text-white/60">Educational platforms built and deployed on Vercel</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative block"
            >
              {/* Glassmorphism card */}
              <div className={`relative h-full rounded-2xl bg-gradient-to-br ${project.color} backdrop-blur-xl border border-white/10 p-8 overflow-hidden transition-all duration-300`}>
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.1),transparent_50%)]" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#00FFFF]/10 border border-[#00FFFF]/30 flex items-center justify-center group-hover:border-[#00FFFF]/60 transition-colors">
                      <ExternalLink className="w-6 h-6 text-[#00FFFF]" />
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-[#00FFFF] animate-pulse shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
                      <span className="text-xs text-[#00FFFF]">LIVE</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-[#00FFFF] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-white/60 group-hover:text-white/80 transition-colors leading-relaxed">
                    {project.description}
                  </p>

                  {/* Arrow indicator */}
                  <div className="mt-6 flex items-center gap-2 text-[#00FFFF] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm">Visit platform</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#00FFFF]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-2xl" />

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FFFF]/20 rounded-full blur-3xl group-hover:bg-[#00FFFF]/30 transition-colors -z-10" />
              </div>

              {/* External glow */}
              <div className="absolute inset-0 bg-[#00FFFF]/10 blur-2xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
