"use client"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { products } from "@/lib/data"

const featured = products.filter((p) => p.featured && p.inStock)

export default function HeroProduct() {
  const [activeIdx, setActiveIdx] = useState(0)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 1])

  const current = featured[activeIdx]

  return (
    <section ref={ref} className="relative h-screen min-h-[680px] flex items-center overflow-hidden bg-charcoal">
      {/* Background image with Parallax */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current?.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={current?.images[0] || ""}
            alt={current?.name || ""}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />
        </motion.div>
      </AnimatePresence>

      <div className="noise-overlay absolute inset-0 opacity-40" />
      <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-warm-white z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          {/* Left: Product info */}
          <div className="max-w-xl">
            <motion.div
              key={`label-${current?.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <span className="inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-warm-sand/80 mb-4">
                <span className="w-8 h-px bg-warm-sand/50" />
                Featured Piece
              </span>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current?.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] text-white mb-4">
                  {current?.name}
                </h1>
                <p className="font-heading text-warm-sand text-lg md:text-xl mb-3">
                  ${current?.price?.toLocaleString()}
                </p>
                <p className="text-sm text-white/50 leading-relaxed max-w-md mb-8">
                  {current?.tagline}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/shop/${current?.slug}`}
                    className="group relative px-8 py-3.5 bg-warm-white text-charcoal text-sm tracking-[0.15em] uppercase overflow-hidden"
                  >
                    <span className="relative z-10">View Details</span>
                    <span className="absolute inset-0 bg-warm-sand translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  </Link>
                  <Link
                    href="/shop"
                    className="px-8 py-3.5 text-sm tracking-[0.15em] uppercase border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-colors"
                  >
                    Shop All
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Product thumbnails / carousel controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex lg:flex-col gap-2"
          >
            {featured.slice(0, 5).map((p, i) => (
              <button
                key={p.id}
                onClick={() => setActiveIdx(i)}
                className={`group relative w-16 h-16 lg:w-20 lg:h-20 rounded-sm overflow-hidden border-2 transition-all duration-300 ${
                  i === activeIdx
                    ? "border-warm-sand shadow-soft"
                    : "border-transparent opacity-50 hover:opacity-80"
                }`}
              >
                <img
                  src={p.images[0] || ""}
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Product navigation arrows */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-2">
        <button
          onClick={() => setActiveIdx((i) => (i - 1 + featured.length) % featured.length)}
          className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
        <button
          onClick={() => setActiveIdx((i) => (i + 1) % featured.length)}
          className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {/* Progress dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {featured.slice(0, 5).map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIdx(i)}
            className={`transition-all duration-300 ${
              i === activeIdx
                ? "w-6 h-[2px] bg-warm-sand"
                : "w-2 h-[2px] bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/20 ml-4">Scroll</span>
      </div>
    </section>
  )
}
