"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { products } from "@/lib/data"

const featured = products.filter((p) => p.featured)

export default function HeroSplit() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.4], [0, -30])

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden bg-warm-white">
      {/* ===== LEFT: Content Panel ===== */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 w-full lg:w-1/2 flex items-center px-6 lg:px-14 xl:px-20 pt-32 pb-16 lg:py-0"
      >
        <div className="max-w-lg w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <span className="inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-6">
              <span className="w-8 h-px bg-warm-sand/60" />
              New Collection
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl leading-[0.92] mb-6"
          >
            Furniture
            <br />
            <span className="text-warm-sand">that breathes</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-sm text-charcoal/55 leading-relaxed mb-8 max-w-sm"
          >
            Where Japanese minimalism meets Scandinavian warmth.
            Curated pieces for the mindful home.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <Link
              href="/shop"
              className="group relative px-8 py-3.5 bg-charcoal text-warm-white text-sm tracking-[0.15em] uppercase overflow-hidden"
            >
              <span className="relative z-10">Shop All</span>
              <span className="absolute inset-0 bg-warm-sand translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </Link>
            <Link
              href="/rooms/living-room"
              className="px-8 py-3.5 border border-border-light text-sm tracking-[0.15em] uppercase text-charcoal/60 hover:text-charcoal hover:border-charcoal/30 transition-colors"
            >
              Explore Rooms
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex flex-wrap gap-2"
          >
            {["Living Room", "Bedroom", "Dining", "Lighting", "Decor"].map((cat) => (
              <Link
                key={cat}
                href={`/shop?room=${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-3.5 py-2 text-[10px] tracking-[0.2em] uppercase bg-warm-sand/8 text-charcoal/45 hover:bg-warm-sand/20 hover:text-charcoal/70 rounded-full transition-colors"
              >
                {cat}
              </Link>
            ))}
          </motion.div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="flex items-center gap-5 mt-12 pt-8 border-t border-border-subtle"
          >
            <div className="flex -space-x-1.5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-6 h-6 rounded-full border-2 border-warm-white bg-charcoal/8" />
              ))}
            </div>
            <span className="text-[11px] tracking-wider text-charcoal/35">2,000+ happy homes</span>
            <span className="w-px h-3 bg-border-light" />
            <span className="text-[11px] tracking-wider text-charcoal/35">Free shipping $500+</span>
          </motion.div>
        </div>
      </motion.div>

      {/* ===== RIGHT: Product Showcase ===== */}
      <div className="relative w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen bg-warm-sand/5 overflow-hidden">
        <div className="absolute inset-0 japandi-pattern opacity-20" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute inset-0 p-4 lg:p-6 xl:p-8 grid grid-cols-4 lg:grid-cols-2 gap-3 lg:gap-4 auto-rows-[120px] lg:auto-rows-[160px] xl:auto-rows-[200px]"
        >
          {/* Hero product — spans 2x2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="col-span-2 row-span-2 relative rounded-sm overflow-hidden group cursor-pointer"
          >
            <img
              src={featured[0]?.images[0] || ""}
              alt={featured[0]?.name || ""}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
            <div className="absolute bottom-3 left-3 lg:bottom-4 lg:left-4 text-warm-white">
              <p className="font-heading text-sm lg:text-base">{featured[0]?.name}</p>
              <p className="text-xs text-white/60">${featured[0]?.price?.toLocaleString()}</p>
            </div>
            {/* Quick shop */}
            <div className="absolute top-3 right-3 lg:top-4 lg:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-[9px] tracking-[0.2em] uppercase bg-white/15 backdrop-blur-sm text-white px-3 py-1.5 rounded-full">
                Quick Shop
              </span>
            </div>
          </motion.div>

          {/* Smaller product cards */}
          {featured.slice(1, 5).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
              className="relative rounded-sm overflow-hidden group cursor-pointer col-span-2 lg:col-span-1"
            >
              <img
                src={p.images[0] || ""}
                alt={p.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 lg:bottom-3 lg:left-3 text-warm-white">
                <p className="font-heading text-xs lg:text-sm">{p.name}</p>
                <p className="text-[10px] lg:text-xs text-white/60">${p.price?.toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating price tags */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="absolute top-8 right-8 hidden lg:block"
        >
          <div className="bg-warm-white/90 backdrop-blur-sm px-4 py-2 rounded-sm shadow-soft">
            <p className="text-[10px] tracking-[0.2em] uppercase text-charcoal/40">Starting from</p>
            <p className="font-heading text-xl text-charcoal">${Math.min(...featured.map((p) => p.price)).toLocaleString()}</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-charcoal/20">Scroll</span>
        <div className="relative w-[1px] h-8 overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
            className="w-full h-full bg-gradient-to-b from-transparent via-charcoal/25 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
