import { motion } from "motion/react";
import { Github, FileCode2, Package, Rocket } from "lucide-react";

const documentation = {
  mlops: [
    {
      title: "MLflow Lifecycle",
      url: "https://github.com/FrankYesid/Guia_mlflow",
      description: "Complete guide to MLflow for experiment tracking and model management",
      icon: Rocket,
    },
    {
      title: "Docker Containerization",
      url: "https://github.com/FrankYesid/Guia_docker",
      description: "Comprehensive Docker guide for containerized deployments",
      icon: Package,
    },
    {
      title: "FastAPI Backend",
      url: "https://github.com/FrankYesid/Guia_FastAPI",
      description: "Building high-performance APIs with FastAPI",
      icon: FileCode2,
    },
    {
      title: "UV Environment Manager",
      url: "https://github.com/FrankYesid/Guia_uso_uv",
      description: "Modern Python package and environment management",
      icon: Package,
    },
    {
      title: "Advanced ML Page",
      url: "https://github.com/FrankYesid/Pagina_ML",
      description: "Interactive machine learning educational platform",
      icon: Rocket,
    },
  ],
  research: [
    {
      title: "Sliding Project v2",
      url: "https://github.com/FrankYesid/Proyecto_deslizamiento_v2",
      description: "Data-driven analysis and pattern detection system",
    },
    {
      title: "Learning Roadmap 2025",
      url: "https://github.com/FrankYesid/Ruta_aprendizaje_2025",
      description: "Strategic learning path for AI and software engineering",
    },
  ],
};

export default function Documentation() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* MLOps & Backend Documentation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-3">
              <span className="bg-gradient-to-r from-white to-[#00FFFF] bg-clip-text text-transparent">
                MLOps & Backend Documentation
              </span>
            </h2>
            <p className="text-white/60">Comprehensive guides and repositories for production systems</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documentation.mlops.map((doc, index) => (
              <motion.a
                key={doc.title}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative"
              >
                <div className="relative h-full rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 p-6 overflow-hidden">
                  {/* Icon */}
                  <div className="mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#00FFFF]/10 border border-[#00FFFF]/30 flex items-center justify-center group-hover:border-[#00FFFF]/60 transition-colors">
                      <doc.icon className="w-5 h-5 text-[#00FFFF]" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-white mb-2 group-hover:text-[#00FFFF] transition-colors">
                    {doc.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-white/60 group-hover:text-white/80 transition-colors mb-4">
                    {doc.description}
                  </p>

                  {/* GitHub indicator */}
                  <div className="flex items-center gap-2 text-xs text-[#00FFFF]/70">
                    <Github className="w-3 h-3" />
                    <span>GitHub Repository</span>
                  </div>

                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00FFFF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-xl" />
                </div>

                {/* External glow */}
                <div className="absolute inset-0 bg-[#00FFFF]/10 blur-xl rounded-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Experimental Research & Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-3">
              <span className="bg-gradient-to-r from-white to-[#00FFFF] bg-clip-text text-transparent">
                Experimental Research & Vision
              </span>
            </h2>
            <p className="text-white/60">Innovative projects and future learning pathways</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {documentation.research.map((research, index) => (
              <motion.a
                key={research.title}
                href={research.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl bg-gradient-to-br from-[#00FFFF]/10 to-[#00FFFF]/5 backdrop-blur-xl border border-white/10 p-8 overflow-hidden">
                  {/* Animated grid background */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <Github className="w-8 h-8 text-[#00FFFF]" />
                      <div className="px-3 py-1 rounded-full bg-[#00FFFF]/10 border border-[#00FFFF]/30 text-xs text-[#00FFFF]">
                        Research
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#00FFFF] transition-colors">
                      {research.title}
                    </h3>

                    <p className="text-white/60 group-hover:text-white/80 transition-colors">
                      {research.description}
                    </p>
                  </div>

                  {/* Corner accent */}
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#00FFFF]/20 rounded-full blur-3xl group-hover:bg-[#00FFFF]/30 transition-colors" />
                </div>

                {/* External glow */}
                <div className="absolute inset-0 bg-[#00FFFF]/10 blur-2xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
