import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, FlaskConical } from "lucide-react";
import Documentation from "../components/Documentation";
import ContactFooter from "../components/ContactFooter";

export default function EngineeringLab() {
  return (
    <div className="min-h-screen bg-[#030213] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#030213]/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-[#00FFFF]/10 border border-[#00FFFF]/30 flex items-center justify-center">
              <span className="text-[#00FFFF] font-bold text-sm">FY</span>
            </div>
            <span className="font-semibold">FrankYesid</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link
              to="/"
              className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00FFFF]/10 hover:bg-[#00FFFF]/20 border border-[#00FFFF]/30 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#00FFFF] group-hover:-translate-x-1 transition-transform" />
              <span className="text-[#00FFFF] text-sm">Back to Home</span>
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00FFFF]/5 via-transparent to-[#00FFFF]/10 pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#00FFFF]/10 rounded-full blur-[120px] animate-pulse pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[#00FFFF]/10 border border-[#00FFFF]/30 flex items-center justify-center backdrop-blur-sm">
                <FlaskConical className="w-8 h-8 text-[#00FFFF]" />
              </div>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-[#00FFFF] to-white bg-clip-text text-transparent">
                Engineering Lab
              </span>
            </h1>

            <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              Deep technical documentation, experimental research, and the infrastructure behind intelligent systems.
            </p>
          </motion.div>

          {/* Decorative elements */}
          <div className="flex items-center justify-center gap-4 mt-12">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                className="w-2 h-2 rounded-full bg-[#00FFFF] shadow-[0_0_10px_rgba(0,255,255,0.8)]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <main>
        <Documentation />
        <ContactFooter />
      </main>
    </div>
  );
}
