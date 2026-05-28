"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Cecilia Claverie",
    badge: "Local Guide · 21 reviews",
    text: "A friend referred me to this shop when my engine light came up. So easy to make an appointment and to get my car inspected and serviced. Everyone is very knowledgeable, efficient and friendly. So happy to have a car shop I can trust!",
    stars: 5,
    initial: "C",
  },
  {
    name: "Daymarelis Gomez",
    badge: "2 reviews",
    text: "When it comes to mechanics — let's be real, it's HARD TO FIND ONE that's honest and takes its time to give you a right honest diagnosis. I finally found one. Lazos Auto Repair — I had an amazing experience!",
    stars: 5,
    initial: "D",
  },
  {
    name: "L-Marie Rodriguez",
    badge: "11 reviews",
    text: "I've been having a leak in my car for over 7 months and my mechanic I've used for years could not fix it. Brought my car to Lazos and he fixed my car in one day. I am so grateful and happy I found him!!",
    stars: 5,
    initial: "L",
  },
  {
    name: "Dayanelys M Gomez",
    badge: "3 reviews",
    text: "Lazo's Auto Repair — Excellent mechanics! Definitely the nicest auto shop I've ever been to. Honest, efficient, and best service always.",
    stars: 5,
    initial: "D",
  },
  {
    name: "Khai Roberts",
    badge: "Local Guide · 15 reviews",
    text: "My family has been going here since the original location and has fixed all of our BMWs and Fords over the years. Lazo finds out what is wrong and does not try to upsell on unnecessary repairs.",
    stars: 5,
    initial: "K",
  },
  {
    name: "S R",
    badge: "4 reviews",
    text: "LAZZO is one of a kind. A mechanic you can trust. Fair and honest work always. 10 stars.",
    stars: 5,
    initial: "S",
  },
  {
    name: "Dash Burgess",
    badge: "Local Guide · 122 reviews",
    text: "As good as it gets truly. Accommodating and incredibly helpful if in a bind.",
    stars: 5,
    initial: "D",
  },
  {
    name: "RACHOO",
    badge: "Local Guide · 176 reviews",
    text: "THANK YOU LAZOS for HONEST WORK!",
    stars: 5,
    initial: "R",
  },
  {
    name: "BIGJOE GOOMBA",
    badge: "5 reviews",
    text: "Lazo is very honest & reliable. A real auto shop that I trust. ⭐⭐⭐⭐⭐",
    stars: 5,
    initial: "B",
  },
  {
    name: "James Mcspedon",
    badge: "Local Guide · 26 reviews",
    text: "Great work on the company vehicles. Fast and efficient.",
    stars: 5,
    initial: "J",
  },
  {
    name: "Roach Factory",
    badge: "Local Guide · 223 reviews",
    text: "Fixed our car several times. Very reliable!",
    stars: 5,
    initial: "R",
  },
  {
    name: "Lew Osterman",
    badge: "Local Guide · 50 reviews",
    text: "Great price. Excellent mechanic, very helpful and honest.",
    stars: 5,
    initial: "L",
  },
  {
    name: "Edris Malvoisin",
    badge: "8 reviews",
    text: "Good people and best service.",
    stars: 5,
    initial: "E",
  },
  {
    name: "Mark Joseph",
    badge: "Local Guide · 10 reviews",
    text: "Amazing. Great work.",
    stars: 5,
    initial: "M",
  },
  {
    name: "Luis Daniel Torres Hernández",
    badge: "10 reviews",
    text: "The expert on drilling machinery and an excellent mechanic — very professional and always providing the best service to their clients.",
    stars: 5,
    initial: "L",
  },
];

const CARD_WIDTH = 336; // w-80 (320px) + gap (16px)
const SPEED = 0.6;      // pixels per frame

function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <div
      className="relative flex-shrink-0 bg-[#111] border border-white/8 rounded-2xl p-6 hover:border-blue-500/30 transition-colors duration-300"
      style={{ width: 320, marginRight: 16 }}
    >
      <div className="absolute top-4 right-5 text-6xl text-blue-500/8 font-black leading-none select-none">"</div>
      <div className="flex gap-1 mb-3">
        {Array.from({ length: review.stars }).map((_, i) => (
          <Star key={i} size={13} className="text-blue-400 fill-blue-400" />
        ))}
      </div>
      <p className="text-gray-300 text-sm leading-relaxed mb-5 italic line-clamp-4">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-black text-xs shadow-lg shadow-blue-500/20 flex-shrink-0">
          {review.initial}
        </div>
        <div className="min-w-0">
          <div className="text-white font-semibold text-sm truncate">{review.name}</div>
          <div className="text-gray-600 text-xs truncate">{review.badge}</div>
        </div>
      </div>
    </div>
  );
}

function InfiniteMarquee() {
  const x = useMotionValue(0);
  const paused = useRef(false);
  const totalWidth = reviews.length * CARD_WIDTH;

  useAnimationFrame(() => {
    if (paused.current) return;
    const current = x.get();
    const next = current - SPEED;
    // When we've scrolled one full set, reset seamlessly
    x.set(next <= -totalWidth ? 0 : next);
  });

  const doubled = [...reviews, ...reviews];

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
    >
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

      <motion.div
        style={{ x, display: "flex", width: doubled.length * CARD_WIDTH }}
      >
        {doubled.map((review, i) => (
          <ReviewCard key={i} review={review} />
        ))}
      </motion.div>
    </div>
  );
}

export default function HomeTestimonials() {
  return (
    <section className="relative py-24 bg-[#080808] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-500/4 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-5"
        >
          <Star size={12} /> Google Reviews
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4"
        >
          What Our{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #3b82f6, #6366f1)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Customers Say
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg max-w-xl mx-auto"
        >
          Don&apos;t take our word for it — here&apos;s what real Boynton Beach drivers have to say.
        </motion.p>
      </div>

      <InfiniteMarquee />

      {/* Google link */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-center mt-12"
      >
        <a
          href="https://www.google.com/maps?cid=8040720014766001698"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-white/15 hover:border-blue-500/40 text-gray-400 hover:text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300"
        >
          <Star size={13} className="text-blue-400 fill-blue-400" />
          See all reviews on Google
        </a>
      </motion.div>
    </section>
  );
}
