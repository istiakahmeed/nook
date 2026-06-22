"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { products } from "@/lib/data"
import { getHeroImage } from "@/lib/images"

const collections = [
  {
    id: "summer-refuge",
    label: "Summer 2025",
    name: "Summer Refuge",
    description: "Light, airy pieces bathed in warm neutral tones. A curated edit for the season of long days and open windows.",
    image: getHeroImage(),
    slug: "/shop?collection=summer",
    products: products.filter((p) => p.newArrival).slice(0, 3),
  },
  {
    id: "wabi-sabi",
    label: "The Art of Imperfection",
    name: "Wabi-Sabi",
    description: "Celebrating the beauty in imperfection — hand-thrown ceramics, raw textures, and organic forms.",
    image: products.find((p) => p.category === "Decor")?.images[0] || getHeroImage(),
    slug: "/shop?material=stoneware&category=Decor",
    products: products.filter((p) => p.material.toLowerCase().includes("ceramic") || p.material.toLowerCase().includes("stoneware")).slice(0, 3),
  },
  {
    id: "nordic-calm",
    label: "Scandinavian Edit",
    name: "Nordic Calm",
    description: "Clean lines meets hygge. Our Scandinavian-inspired pieces bring warmth and simplicity to every corner.",
    image: products.find((p) => p.category === "Seating")?.images[0] || getHeroImage(),
    slug: "/shop?room=living-room",
    products: products.filter((p) => p.featured).slice(4, 7),
  },
]

const easeOut = [0.25, 0.1, 0.25, 1] as const

export default function HeroCollection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const collection = collections[active]
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback((i: number) => {
    setActive(i)
  }, [])

  useEffect(() => {
    if (paused) return
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % collections.length)
    }, 5000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [paused])

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-charcoal"
    >
      {/* Background image layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={collection.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="absolute inset-0"
        >
          <img
            src={collection.image}
            alt={collection.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        </motion.div>
      </AnimatePresence>

      <div className="noise-overlay absolute inset-0 opacity-[0.3]" />

      {/* Decorative elements */}
      <div className="absolute top-1/2 right-[6%] -translate-y-1/2 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] border border-white/[0.04] rounded-full pointer-events-none" />
      <div className="absolute top-[20%] right-[12%] w-1.5 h-1.5 bg-warm-sand/30 rounded-full pointer-events-none" />
      <div className="absolute top-[65%] right-[18%] w-2 h-2 border border-white/10 rounded-full pointer-events-none" />
      <div className="absolute bottom-[25%] left-[5%] w-px h-16 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
          {/* Left: Collection info */}
          <div className="max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: easeOut }}
              >
                <span className="inline-flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-warm-sand/70 mb-5">
                  <span className="w-8 h-px bg-warm-sand/50" />
                  {collection.label}
                </span>

                <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.92] text-white mb-4">
                  {collection.name}
                </h1>

                <p className="text-sm sm:text-base text-white/45 leading-relaxed max-w-md mb-8">
                  {collection.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href={collection.slug}
                    className="group relative px-9 py-3.5 bg-warm-white text-charcoal text-sm tracking-[0.15em] uppercase overflow-hidden"
                  >
                    <span className="relative z-10">Shop the Collection</span>
                    <span className="absolute inset-0 bg-warm-sand translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  </Link>
                  <Link
                    href="/shop"
                    className="group relative px-9 py-3.5 text-sm tracking-[0.15em] uppercase border border-white/15 text-white/70 overflow-hidden"
                  >
                    <span className="relative z-10 group-hover:text-white transition-colors">View All</span>
                    <span className="absolute inset-0 bg-white/6 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Product preview cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`products-${collection.id}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5, delay: 0.15, ease: easeOut }}
              className="flex gap-4 lg:gap-5"
            >
              {collection.products.map((p, i) => (
                <Link
                  key={p.id}
                  href={`/shop/${p.slug}`}
                  className="group w-28 sm:w-32 lg:w-48 xl:w-56"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease: easeOut }}
                    className="relative rounded-sm overflow-hidden bg-white/5"
                  >
                    <div className="aspect-[3/4] relative">
                      <img
                        src={p.images[0] || ""}
                        alt={p.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      {p.newArrival && (
                        <span className="absolute top-2 left-2 text-[9px] tracking-[0.15em] uppercase bg-warm-sand text-charcoal px-2 py-0.5 rounded-[1px]">
                          New
                        </span>
                      )}
                    </div>

                    {/* Product info footer */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 lg:p-4">
                      <p className="text-xs lg:text-sm font-heading text-white truncate leading-tight">
                        {p.name}
                      </p>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-[11px] lg:text-xs text-white/50">
                          ${p.price?.toLocaleString()}
                        </p>
                        <span className="text-[8px] lg:text-[10px] tracking-[0.15em] uppercase text-white/30 group-hover:text-warm-sand transition-colors">
                          Shop
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Collection navigation */}
        <div className="flex items-center gap-10 mt-16 lg:mt-20">
          {collections.map((c, i) => (
            <button
              key={c.id}
              onClick={() => goTo(i)}
              className="group text-left"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`block transition-all duration-500 ${
                    i === active
                      ? "w-12 h-[2px] bg-warm-sand"
                      : "w-6 h-[1px] bg-white/15 group-hover:w-8 group-hover:bg-white/30"
                  }`}
                />
                <span
                  className={`text-[11px] tracking-[0.2em] uppercase transition-all duration-300 ${
                    i === active ? "text-warm-sand" : "text-white/25 group-hover:text-white/50"
                  }`}
                >
                  {c.name}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/20">Scroll</span>
        <div className="relative w-[1px] h-10 overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
            className="w-full h-full bg-gradient-to-b from-transparent via-warm-sand/30 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
