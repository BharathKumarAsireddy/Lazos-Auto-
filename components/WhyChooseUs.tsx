"use client";

import { motion } from "framer-motion";
import { Shield, Award, Zap, Star, Clock, Wrench } from "lucide-react";
import { FloatingPaths } from "@/components/ui/background-paths";

const features = [
  { icon: Award, title: "ASE Certified", desc: "Our mechanics hold ASE and Kohler Diesel certifications — guaranteeing expert-level service.", gradient: "from-blue-500 to-blue-600" },
  { icon: Star, title: "No Upselling", desc: "We only recommend what your vehicle actually needs. No pressure, no surprises on your bill.", gradient: "from-indigo-500 to-indigo-600" },
  { icon: Zap, title: "Same-Day Service", desc: "Most repairs are completed the same day you drop off — fast turnaround guaranteed.", gradient: "from-violet-500 to-indigo-600" },
  { icon: Shield, title: "1-Year Warranty", desc: "All parts and labor backed by a full 1-year warranty for your complete peace of mind.", gradient: "from-blue-600 to-indigo-500" },
  { icon: Clock, title: "Open 6 Days", desc: "Monday through Saturday, 8am–5pm. We work around your schedule so you're never stuck.", gradient: "from-indigo-600 to-violet-500" },
  { icon: Wrench, title: "All Makes & Models", desc: "Cars, trucks, SUVs — foreign and domestic. If it has an engine, we can fix it.", gradient: "from-violet-600 to-blue-500" },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-28 bg-[#0a0a0a] overflow-hidden">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute -bottom-40 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5"
          >
            <Star size={12} /> The Lazos Difference
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-5"
          >
            Why Choose{" "}
            <span style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Lazos?
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto text-lg"
          >
            We&apos;re not the cheapest, and we&apos;re not the flashiest — we&apos;re just the best.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc, gradient }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, rotateY: 3, rotateX: -3, boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}
              style={{ transformStyle: "preserve-3d", perspective: 800 }}
              className="relative bg-[#111] border border-white/8 rounded-2xl p-7 overflow-hidden group cursor-default"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/8 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative mb-5">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                >
                  <Icon size={26} className="text-white" />
                </motion.div>
                <div className={`absolute inset-0 w-14 h-14 bg-gradient-to-br ${gradient} rounded-2xl blur-lg opacity-25`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              <motion.div
                className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${gradient}`}
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
