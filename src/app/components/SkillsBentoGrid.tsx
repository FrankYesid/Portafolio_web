import { motion } from "motion/react";
import { Database, Code2, Palette } from "lucide-react";

const skills = [
  {
    title: "IA & Data",
    icon: Database,
    items: ["Machine Learning", "Deep Learning", "Pattern Analysis"],
    gradient: "from-[#00FFFF]/20 to-[#00FFFF]/5",
  },
  {
    title: "Infrastructure",
    icon: Code2,
    items: ["Python", "FastAPI", "Docker", "MLflow", "UV"],
    gradient: "from-[#00FFFF]/15 to-[#00FFFF]/5",
  },
  {
    title: "Frontend",
    icon: Palette,
    items: ["Responsive Web Design", "Pedagogical UX", "Vercel Deployments"],
    gradient: "from-[#00FFFF]/20 to-[#00FFFF]/5",
  },
];

export default function SkillsBentoGrid() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-[#00FFFF] bg-clip-text text-transparent">
              Technical Stack
            </span>
          </h2>
          <p className="text-white/60">Building intelligent systems with modern technologies</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative"
            >
              {/* Glassmorphism card */}
              <div className={`relative h-full rounded-2xl bg-gradient-to-br ${skill.gradient} backdrop-blur-xl border border-white/10 p-8 overflow-hidden`}>
                {/* Icon */}
                <div className="mb-6 relative">
                  <div className="w-14 h-14 rounded-xl bg-[#00FFFF]/10 border border-[#00FFFF]/30 flex items-center justify-center group-hover:border-[#00FFFF]/60 transition-colors">
                    <skill.icon className="w-7 h-7 text-[#00FFFF]" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-20 h-20 bg-[#00FFFF]/20 rounded-full blur-2xl group-hover:bg-[#00FFFF]/30 transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-4">{skill.title}</h3>

                {/* Items list */}
                <ul className="space-y-3">
                  {skill.items.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      className="flex items-start gap-2 text-white/70 group-hover:text-white/90 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00FFFF] mt-2 flex-shrink-0 shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#00FFFF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-2xl" />
              </div>

              {/* External glow */}
              <div className="absolute inset-0 bg-[#00FFFF]/10 blur-2xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
