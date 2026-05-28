"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star } from "lucide-react";
import { FloatingPaths } from "@/components/ui/background-paths";

const reviews = [
  { name: "Daymarelis Gomez", text: "When it comes to mechanics...I finally found one — Lazos Auto Repair. He took his time and it was minor. Someone else would have just tried to trick me.", stars: 5, initial: "D" },
  { name: "L-Marie Rodriguez", text: "I've been having a leak for over 7 months. I brought my car to Lazos and he fixed it in one day. I couldn't believe it after all that time!", stars: 5, initial: "L" },
  { name: "Dayanelys M. Gomez", text: "Excellent mechanics! Definitely the nicest auto shop I've ever been to. Honest, efficient, and best service always.", stars: 5, initial: "D" },
  { name: "Khai Roberts", text: "My family has been going here for years. He's fixed all of our BMWs and Fords and does not try to upsell us. Genuinely the most honest mechanic I've met.", stars: 5, initial: "K" },
];

function ReviewCard({ review, index }: { review: typeof reviews[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, rotateY: 4, boxShadow: "0 30px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(59,130,246,0.2)" }}
      style={{ transformStyle: "preserve-3d", perspective: 800 }}
      className="relative bg-gradient-to-br from-[#161616] to-[#111] border border-white/8 rounded-2xl p-7 group"
    >
      <div className="absolute top-5 right-7 text-7xl text-blue-500/8 font-black leading-none select-none">"</div>
      <div className="flex gap-1 mb-5">
        {[...Array(review.stars)].map((_, i) => (
          <motion.div key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.12 + i * 0.05, type: "spring", stiffness: 400 }}>
            <Star size={16} className="text-blue-400 fill-blue-400" />
          </motion.div>
        ))}
      </div>
      <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">"{review.text}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-black text-sm shadow-lg shadow-blue-500/25">
          {review.initial}
        </div>
        <div>
          <div className="text-white font-semibold text-sm">{review.name}</div>
          <div className="text-blue-400 text-xs font-medium">Verified Customer</div>
        </div>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-b-2xl"
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="testimonials" ref={ref} className="relative py-28 bg-[#080808] overflow-hidden">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-blue-500/4 rounded-full blur-[180px]" />
      </motion.div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5"
          >
            <Star size={12} /> Real Reviews
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-5"
          >
            What Our{" "}
            <span style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Customers Say
            </span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-gray-400 text-lg max-w-xl mx-auto">
            Don&apos;t take our word for it — here&apos;s what real Boynton Beach drivers have to say.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r, i) => <ReviewCard key={r.name} review={r} index={i} />)}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }} className="text-center mt-12">
          <p className="text-gray-500 text-sm mb-4">See all our reviews on Google</p>
          <motion.a
            href="https://www.google.com/maps/search/Lazos+Auto+Repair+Boynton+Beach"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, borderColor: "rgba(59,130,246,0.6)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 border border-white/15 text-gray-300 hover:text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
          >
            <Star size={14} className="text-blue-400 fill-blue-400" />
            View on Google Maps
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
