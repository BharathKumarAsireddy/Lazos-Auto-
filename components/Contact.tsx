"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { FloatingPaths } from "@/components/ui/background-paths";

const hours = [
  { day: "Monday – Saturday", time: "8:00 AM – 5:00 PM" },
  { day: "Sunday", time: "Closed" },
];

const contactItems = [
  { icon: Phone, label: "Phone", value: "(561) 350-1956", href: "tel:5613501956" },
  { icon: Mail, label: "Email", value: "lazosautos@outlook.com", href: "mailto:lazosautos@outlook.com" },
  { icon: MapPin, label: "Address", value: "633 Industrial Avenue\nBoynton Beach, FL 33426", href: "https://maps.google.com/?q=633+Industrial+Avenue+Boynton+Beach+FL+33426" },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 bg-[#0a0a0a] overflow-hidden">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-indigo-500/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5"
          >
            <Phone size={12} /> Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-5"
          >
            Visit Us or{" "}
            <span style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Call Today
            </span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <div className="space-y-5">
            {contactItems.map(({ icon: Icon, label, value, href }, i) => (
              <motion.a
                key={label}
                href={href}
                target={label === "Address" ? "_blank" : undefined}
                rel={label === "Address" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 6, boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}
                className="flex items-start gap-5 bg-[#111] border border-white/8 rounded-2xl p-6 group block"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform">
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-1">{label}</div>
                  <div className="text-white font-semibold whitespace-pre-line text-sm leading-relaxed">{value}</div>
                </div>
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="bg-[#111] border border-white/8 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <Clock size={20} className="text-white" />
                </div>
                <div className="text-blue-400 text-xs font-bold tracking-widest uppercase">Hours of Operation</div>
              </div>
              {hours.map(({ day, time }) => (
                <div key={day} className="flex justify-between items-center py-2.5 border-b border-white/5 last:border-0">
                  <span className="text-gray-300 font-medium text-sm">{day}</span>
                  <span className={`font-bold text-sm ${time === "Closed" ? "text-red-400" : "text-blue-400"}`}>{time}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* CTA + Map */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 40, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 overflow-hidden text-center"
            >
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)" }} />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-black/10 rounded-full" />
              <div className="relative z-10">
                <p className="text-white/80 text-sm font-medium mb-2 uppercase tracking-wider">Ready to book?</p>
                <h3 className="text-white text-3xl font-black mb-3">Get a Free Estimate</h3>
                <p className="text-white/70 text-sm mb-6">Call us or drop by — we offer free estimates on all parts and service, no obligation.</p>
                <motion.a
                  href="tel:5613501956"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,0,0,0.5)" }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-3 bg-white text-blue-700 font-black text-lg px-8 py-4 rounded-full shadow-xl"
                >
                  <Phone size={20} />
                  (561) 350-1956
                </motion.a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl overflow-hidden border border-white/10 h-64"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3565.0!2d-80.0789!3d26.5203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s633+Industrial+Ave%2C+Boynton+Beach%2C+FL+33426!5e0!3m2!1sen!2sus!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lazos Auto Repair location"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
