import { motion } from "motion/react";
import { Github, Linkedin, Code2 } from "lucide-react";

export default function ContactFooter() {
  return (
    <footer className="relative py-16 px-6 mt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#00FFFF]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Divider line */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#00FFFF]/30 to-transparent mb-12" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Logo/Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#00FFFF]/10 border border-[#00FFFF]/30 flex items-center justify-center">
              <Code2 className="w-5 h-5 text-[#00FFFF]" />
            </div>
            <div>
              <div className="font-semibold text-white">
                FrankYesid
              </div>
              <div className="text-sm text-white/60">
                AI Solutions Engineer
              </div>
            </div>
          </div>

          {/* Tagline */}
          <div className="text-center md:text-left">
            <p className="text-white/70 italic">
              "Connecting data, rules, and learning."
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <motion.a
              href="https://github.com/FrankYesid"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative w-12 h-12 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 flex items-center justify-center overflow-hidden"
            >
              <Github className="w-5 h-5 text-white/70 group-hover:text-[#00FFFF] transition-colors relative z-10" />
              <div className="absolute inset-0 bg-[#00FFFF]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/frank-yesid-zapata-casta%C3%B1o/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative w-12 h-12 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 flex items-center justify-center overflow-hidden"
            >
              <Linkedin className="w-5 h-5 text-white/70 group-hover:text-[#00FFFF] transition-colors relative z-10" />
              <div className="absolute inset-0 bg-[#00FFFF]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center text-sm text-white/40"
        >
          <p>
            © 2025 FrankYesid. Building the future with AI and
            data.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}