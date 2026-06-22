"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { products } from "@/lib/data"

interface CategoryGroup {
  name: string
  slug: string
  image: string
  count: number
}

const categories: CategoryGroup[] = [
  { name: "Seating", slug: "seating", image: products.find((p) => p.category === "Seating")?.images[0] || "", count: products.filter((p) => p.category === "Seating").length },
  { name: "Tables", slug: "tables", image: products.find((p) => p.category === "Tables")?.images[0] || "", count: products.filter((p) => p.category === "Tables").length },
  { name: "Lighting", slug: "lighting", image: products.find((p) => p.category === "Lighting")?.images[0] || "", count: products.filter((p) => p.category === "Lighting").length },
  { name: "Storage", slug: "storage", image: products.find((p) => p.category === "Storage")?.images[0] || "", count: products.filter((p) => p.category === "Storage").length },
  { name: "Bedroom", slug: "bedroom", image: products.find((p) => p.category === "Bedroom")?.images[0] || "", count: products.filter((p) => p.category === "Bedroom").length },
  { name: "Decor", slug: "decor", image: products.find((p) => p.category === "Decor")?.images[0] || "", count: products.filter((p) => p.category === "Decor").length },
]

export default function HeroCategories() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -40])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-warm-white pt-24 pb-16">
      <motion.div style={{ opacity, y }} className="w-full">
        <div className="max-w-7xl mx-auto px-6 mb-8 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <span className="inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-4">
              <span className="w-8 h-px bg-warm-sand/60" />
              Collections
            </span>
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.92] max-w-2xl"
            >
              Discover our
              <br />
              <span className="text-warm-sand">world</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-sm text-charcoal/50 max-w-xs md:text-right"
            >
              Browse by category — each piece thoughtfully designed for the way you live.
            </motion.p>
          </div>
        </div>

        {/* Category grid */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.06 }}
              >
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="group block relative aspect-[3/4] rounded-sm overflow-hidden bg-warm-sand/5"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="noise-overlay absolute inset-0 opacity-20" />

                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                    <h3 className="font-heading text-sm md:text-base text-white mb-0.5">{cat.name}</h3>
                    <p className="text-[10px] tracking-wider text-white/50 uppercase">{cat.count} pieces</p>
                  </div>

                  {/* Hover indicator */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="max-w-7xl mx-auto px-6 mt-8 md:mt-10"
        >
          <div className="flex items-center justify-between pt-6 border-t border-border-subtle">
            <div className="flex items-center gap-4 text-[11px] tracking-wider text-charcoal/35">
              <span>Free shipping over $500</span>
              <span className="w-px h-3 bg-border-light" />
              <span>White glove delivery</span>
              <span className="w-px h-3 bg-border-light" />
              <span>Sustainable materials</span>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-charcoal/40 hover:text-charcoal transition-colors"
            >
              View All
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-charcoal/20">Scroll</span>
        <div className="relative w-[1px] h-8 overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
            className="w-full h-full bg-gradient-to-b from-transparent via-charcoal/20 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
