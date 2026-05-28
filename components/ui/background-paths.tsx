"use client";

import { motion } from "framer-motion";

export function FloatingPaths({ position: _ }: { position: number }) {
  return null;
}

export function BackgroundPaths({
  title = "Background Paths",
  subtitle,
  ctaText,
  ctaHref,
}: {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
}) {
  const words = title.split(" ");

  return (
    <div className="relative min-h-[70vh] w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Animated paths */}
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      {/* Glow blob */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/8 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-indigo-600/6 rounded-full blur-[120px]" />
      </div>

      {/* Top gradient fade from navbar */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black to-transparent pointer-events-none" />
      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="max-w-5xl mx-auto"
        >
          {/* Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-8"
          >
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
            Lazos Auto Repair
          </motion.div>

          {/* Animated word-by-letter title */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black mb-8 tracking-tighter leading-none">
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-4 last:mr-0">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: wordIndex * 0.12 + letterIndex * 0.035,
                      type: "spring",
                      stiffness: 140,
                      damping: 22,
                    }}
                    className="inline-block text-transparent bg-clip-text"
                    style={{
                      backgroundImage: "linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.75) 100%)",
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}

          {/* CTA button */}
          {ctaText && ctaHref && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="inline-block group relative bg-gradient-to-b from-blue-500/20 to-indigo-500/10 p-px rounded-2xl backdrop-blur-lg overflow-hidden shadow-lg hover:shadow-blue-500/20 transition-shadow duration-300"
            >
              <motion.a
                href={ctaHref}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 rounded-[1.15rem] px-8 py-4 text-base font-bold backdrop-blur-md bg-black/80 hover:bg-black/90 text-white transition-all duration-300 border border-blue-500/15"
              >
                <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                  {ctaText}
                </span>
                <motion.span
                  className="opacity-70 group-hover:opacity-100"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </motion.a>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
