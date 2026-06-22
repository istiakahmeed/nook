"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { products } from "@/lib/data"

const featured = products.filter((p) => p.featured)

const easeOut = [0.25, 0.1, 0.25, 1] as const

const fadeSlideUp = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
}

const fadeSlideRight = {
  initial: { opacity: 0, x: 20 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
}

export default function HeroPremium() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.7], [0, 1])

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-charcoal">
      {/* Background */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 scale-110">
        <img
          src={products.find((p) => p.category === "Seating")?.images[0] || ""}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20" />
      </motion.div>

      <div className="noise-overlay absolute inset-0 opacity-[0.3]" />
      <div className="absolute inset-0 japandi-pattern opacity-[0.08]" />

      {/* Scroll exit overlay */}
      <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-warm-white z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="flex items-center gap-12 lg:gap-16 xl:gap-24">
          {/* ===== LEFT: Glass card with brand message ===== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="w-full lg:max-w-lg"
          >
            <div className="relative">
              {/* Glass backdrop */}
              <div className="absolute -inset-6 rounded-sm bg-white/[0.04] backdrop-blur-[2px]" />
              <div className="relative">
                <motion.div variants={fadeSlideUp} className="flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-warm-sand/70 mb-5">
                  <span className="w-8 h-px bg-warm-sand/50" />
                  Japandi-Inspired Living
                </motion.div>

                <motion.h1 variants={fadeSlideUp} className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] text-white mb-5">
                  Furniture
                  <br />
                  <span className="text-warm-sand">that breathes</span>
                </motion.h1>

                <motion.p variants={fadeSlideUp} className="text-sm sm:text-base text-white/45 leading-relaxed max-w-sm mb-8">
                  Where Japanese minimalism meets Scandinavian warmth. Each piece is a study in balance, crafted for those who find beauty in simplicity.
                </motion.p>

                <motion.div variants={fadeSlideUp} className="flex flex-wrap gap-3 mb-10">
                  <Link
                    href="/shop"
                    className="group relative px-8 py-3.5 bg-warm-white text-charcoal text-sm tracking-[0.15em] uppercase overflow-hidden"
                  >
                    <span className="relative z-10">Shop Collection</span>
                    <span className="absolute inset-0 bg-warm-sand translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  </Link>
                  <Link
                    href="/rooms/living-room"
                    className="group relative px-8 py-3.5 text-sm tracking-[0.15em] uppercase border border-white/15 text-white/70 overflow-hidden"
                  >
                    <span className="relative z-10 group-hover:text-white transition-colors">Explore Rooms</span>
                    <span className="absolute inset-0 bg-white/6 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </motion.div>

                <motion.div variants={fadeSlideRight} className="flex flex-wrap gap-2">
                  {["Living Room", "Bedroom", "Dining", "Lighting", "Decor"].map((cat) => (
                    <Link
                      key={cat}
                      href={`/shop?room=${cat.toLowerCase().replace(/\s+/g, "-")}`}
                      className="px-3.5 py-2 text-[10px] tracking-[0.2em] uppercase border border-white/10 text-white/35 hover:text-white/70 hover:border-white/25 rounded-full transition-all"
                    >
                      {cat}
                    </Link>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* ===== RIGHT: Floating product cards ===== */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex flex-1 items-center justify-center gap-4 xl:gap-5"
          >
            {featured.slice(0, 3).map((p, i) => {
              const offsets = ["translate-y-8", "-translate-y-4", "translate-y-12"]
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.12 }}
                  className={`relative flex-1 max-w-[220px] ${offsets[i]}`}
                >
                  <Link
                    href={`/shop/${p.slug}`}
                    className="group block"
                  >
                    <div className="relative rounded-sm overflow-hidden bg-white/5">
                      <div className="aspect-[3/4] relative">
                        <img
                          src={p.images[0] || ""}
                          alt={p.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </div>

                      {/* Card footer */}
                      <div className="relative bg-white/[0.06] backdrop-blur-xl border-t border-white/10 px-4 py-3">
                        <p className="font-heading text-sm text-white truncate">{p.name}</p>
                        <div className="flex items-center justify-between mt-0.5">
                          <p className="text-xs text-white/50">${p.price?.toLocaleString()}</p>
                          <span className="text-[9px] tracking-[0.15em] uppercase text-white/30 group-hover:text-warm-sand transition-colors">
                            Shop
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* Decorative ring */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] border border-white/[0.04] rounded-full pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-20"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/15">Scroll</span>
        <div className="relative w-[1px] h-8 overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
            className="w-full h-full bg-gradient-to-b from-transparent via-white/20 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
