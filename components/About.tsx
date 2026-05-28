"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { FloatingPaths } from "@/components/ui/background-paths";

const points = [
  "Family-owned and operated for decades",
  "Modern technology meets traditional values",
  "Trust, reliability, and quality craftsmanship",
  "Transparent communication — no surprises",
  "Foreign and domestic vehicles welcome",
  "1-year warranty on all parts and service",
];

const stats = [
  { value: "20+", label: "Years Experience" },
  { value: "5★", label: "Google Rating" },
  { value: "100%", label: "Free Estimates" },
  { value: "1 YR", label: "Parts Warranty" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-[#080808] overflow-hidden">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — 3D card */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative h-[420px] lg:h-[500px]" style={{ perspective: "1000px" }}>
              <motion.div
                animate={{ rotateY: [0, 3, 0], rotateX: [0, -2, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-600/10 rounded-3xl border border-blue-500/20 translate-x-4 translate-y-4"
                style={{ transformStyle: "preserve-3d" }}
              />
              <motion.div
                animate={{ rotateY: [0, -3, 0], rotateX: [0, 2, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#111] rounded-3xl border border-white/10 p-8 flex flex-col justify-between overflow-hidden"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-3xl" />
                <div>
                  <div className="text-6xl font-black text-blue-500/10 leading-none select-none mb-2">LAZOS</div>
                  <h3 className="text-2xl font-black text-white mb-2">About Our Shop</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    At Lazos Auto Repair, we believe every car owner deserves an honest mechanic
                    they can trust. We&apos;re not just fixing cars — we&apos;re building relationships that last.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-6">
                  {stats.map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="bg-white/5 rounded-2xl p-4 text-center border border-white/8"
                    >
                      <div className="text-2xl font-black text-blue-400">{s.value}</div>
                      <div className="text-xs text-gray-500 font-medium mt-0.5">{s.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6"
            >
              Our Story
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6 leading-tight">
              More Than Just{" "}
              <span style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                a Repair Shop
              </span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Lazos Auto Repair is a family-owned business that has been serving the Boynton Beach
              community with integrity and excellence. We combine state-of-the-art diagnostic
              equipment with old-school values — because your car deserves the best, and so do you.
            </p>
            <div className="space-y-3 mb-10">
              {points.map((p, i) => (
                <motion.div
                  key={p}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 bg-blue-500/15 border border-blue-500/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check size={12} className="text-blue-400" />
                  </div>
                  <span className="text-gray-300 text-sm font-medium">{p}</span>
                </motion.div>
              ))}
            </div>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(59,130,246,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-base px-8 py-4 rounded-full shadow-xl shadow-blue-500/25"
            >
              Contact Us
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
