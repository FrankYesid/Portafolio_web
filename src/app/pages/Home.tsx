import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Hero from "../components/Hero";
import SkillsBentoGrid from "../components/SkillsBentoGrid";
import ProjectShowcase from "../components/ProjectShowcase";
import ContactFooter from "../components/ContactFooter";

export default function Home() {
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
              to="/lab"
              className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00FFFF]/10 hover:bg-[#00FFFF]/20 border border-[#00FFFF]/30 transition-colors"
            >
              <span className="text-[#00FFFF] text-sm">Engineering Lab</span>
              <ArrowRight className="w-4 h-4 text-[#00FFFF] group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </nav>

      {/* Main content */}
      <main className="pt-20">
        <Hero />
        <SkillsBentoGrid />
        <ProjectShowcase />
        <ContactFooter />
      </main>
    </div>
  );
}
