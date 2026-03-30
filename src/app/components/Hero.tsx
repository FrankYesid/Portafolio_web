import { Brain, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00FFFF]/5 via-transparent to-[#00FFFF]/10 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00FFFF]/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00FFFF]/10 rounded-full blur-[120px] animate-pulse [animation-delay:1s] pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-2 rounded-full border border-[#00FFFF]/30 bg-[#00FFFF]/5 backdrop-blur-sm"
              >
                <span className="text-[#00FFFF] text-sm tracking-wide">● AVAILABLE FOR COLLABORATION</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl lg:text-7xl font-bold leading-tight"
              >
                <span className="bg-gradient-to-r from-white via-white to-[#00FFFF] bg-clip-text text-transparent">
                  AI Solutions Engineer
                </span>
                <br />
                <span className="text-white/90">& Data-Driven Developer</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-white/60 leading-relaxed"
              >
                Architecting neural ecosystems and interactive educational platforms.
              </motion.p>
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={scrollToProjects}
              className="group relative px-8 py-4 bg-[#00FFFF]/10 hover:bg-[#00FFFF]/20 border border-[#00FFFF]/50 rounded-xl overflow-hidden transition-all duration-300 backdrop-blur-sm"
            >
              <span className="relative z-10 text-[#00FFFF] flex items-center gap-2">
                Explore Projects
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#00FFFF]/0 via-[#00FFFF]/20 to-[#00FFFF]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </motion.button>
          </motion.div>

          {/* Right: 3D Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-square">
              {/* Glassmorphism container for 3D placeholder */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 shadow-2xl p-8 flex items-center justify-center">
                <div className="relative">
                  {/* Animated brain/data sphere placeholder */}
                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="relative w-64 h-64"
                  >
                    <Brain className="w-full h-full text-[#00FFFF]/30" strokeWidth={0.5} />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00FFFF]/40 via-transparent to-[#00FFFF]/20 rounded-full blur-2xl" />
                  </motion.div>

                  {/* Orbiting particles */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        rotate: 360,
                      }}
                      transition={{
                        duration: 10 + i * 2,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i * 0.2,
                      }}
                      className="absolute inset-0"
                      style={{
                        transformOrigin: "center",
                      }}
                    >
                      <div
                        className="absolute w-2 h-2 bg-[#00FFFF] rounded-full shadow-[0_0_20px_rgba(0,255,255,0.8)]"
                        style={{
                          top: `${50 + 40 * Math.cos((i * Math.PI) / 4)}%`,
                          left: `${50 + 40 * Math.sin((i * Math.PI) / 4)}%`,
                        }}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Placeholder text */}
                <div className="absolute bottom-6 left-0 right-0 text-center">
                  <p className="text-[#00FFFF]/60 text-sm tracking-wider">
                    [ 3D INTERACTIVE BRAIN / DATA SPHERE ]
                  </p>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-[#00FFFF]/20 blur-3xl -z-10 animate-pulse" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
