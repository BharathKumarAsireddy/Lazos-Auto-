"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Wrench, Users, Star, Phone } from "lucide-react";
import { FloatingPaths } from "@/components/ui/background-paths";

const cards = [
  {
    icon: Users,
    label: "About Us",
    href: "/about",
    desc: "Family-owned for decades. Built on trust, transparency, and decades of experience.",
    gradient: "from-blue-500 to-blue-600",
    glow: "rgba(59,130,246,0.3)",
  },
  {
    icon: Wrench,
    label: "Our Services",
    href: "/services",
    desc: "Oil changes to diesel engine overhauls — all makes and models, backed by a 1-year warranty.",
    gradient: "from-indigo-500 to-indigo-600",
    glow: "rgba(99,102,241,0.3)",
  },
  {
    icon: Star,
    label: "Testimonials",
    href: "/testimonials",
    desc: "Don't take our word for it — read what real Boynton Beach drivers have to say.",
    gradient: "from-violet-500 to-indigo-600",
    glow: "rgba(139,92,246,0.3)",
  },
  {
    icon: Phone,
    label: "Contact Us",
    href: "/contact",
    desc: "Ready to book? Call us or drop by — free estimates on all parts and service.",
    gradient: "from-blue-600 to-indigo-500",
    glow: "rgba(59,130,246,0.3)",
  },
];

const stats = [
  { value: "20+", label: "Years Serving Boynton Beach" },
  { value: "5★", label: "Average Google Rating" },
  { value: "100%", label: "Free Estimates" },
  { value: "ASE", label: "Certified Mechanics" },
];

export default function HomeTeaser() {
  return (
    <section className="relative py-24 bg-[#080808] overflow-hidden">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-blue-500/4 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 p-6 bg-white/3 border border-white/8 rounded-2xl backdrop-blur-sm"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center py-2"
            >
              <div
                className="text-3xl font-black mb-1"
                style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
              >
                {s.value}
              </div>
              <div className="text-gray-500 text-xs font-medium">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Section heading */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5"
          >
            Explore the Shop
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white tracking-tight"
          >
            Everything You Need to{" "}
            <span
              style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
            >
              Know
            </span>
          </motion.h2>
        </div>

        {/* Nav cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map(({ icon: Icon, label, href, desc, gradient, glow }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, boxShadow: `0 30px 60px ${glow}` }}
              style={{ transformStyle: "preserve-3d", perspective: 800 }}
            >
              <Link
                href={href}
                className="block bg-[#111] border border-white/8 rounded-2xl p-7 group h-full"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 8 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center mb-5 shadow-lg`}
                  style={{ boxShadow: `0 8px 24px ${glow}` }}
                >
                  <Icon size={26} className="text-white" />
                </motion.div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">{label}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{desc}</p>
                <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold">
                  Learn more
                  <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                    <ArrowRight size={15} />
                  </motion.span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-gray-500 text-sm mb-5">633 Industrial Ave, Boynton Beach, FL · Mon–Sat 8am–5pm</p>
          <motion.a
            href="tel:5613501956"
            whileHover={{ scale: 1.06, boxShadow: "0 0 50px rgba(59,130,246,0.45)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg px-10 py-4 rounded-full shadow-xl shadow-blue-500/25"
          >
            <Phone size={20} />
            Call (561) 350-1956
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
