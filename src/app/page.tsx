"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import HeroCollection from "@/components/hero-collection"
import RoomInspo from "@/components/RoomInspo"
import Craftsmanship from "@/components/Craftsmanship"
import ShopTheRoom from "@/components/ShopTheRoom"
import ProductCard from "@/components/ProductCard"
import { products, roomScenes } from "@/lib/data"

function SectionHeading({ label, title, className = "" }: { label: string; title: string; className?: string }) {
  return (
    <div className={className}>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-4"
      >
        {label}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight"
      >
        {title}
      </motion.h2>
    </div>
  )
}

export default function HomePage() {
  const [activeScene, setActiveScene] = useState(roomScenes[0])

  const featuredProducts = products.filter((p) => p.featured)
  const newArrivals = products.filter((p) => p.newArrival)

  return (
    <div className="overflow-hidden">
      <HeroCollection />

      {/* ==================== SHOP THE ROOM ==================== */}
      <section className="max-w-7xl mx-auto px-6 py-28 md:py-36 relative">
        <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-warm-sand/15 to-transparent" />
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-warm-sand/40" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-warm-sand/60">Interactive</span>
            </div>
            <SectionHeading label="Shop the Room" title="Curated Spaces" />
          </div>
          <div className="flex gap-2 mt-6 md:mt-0">
            {roomScenes.map((scene) => (
              <button
                key={scene.id}
                onClick={() => setActiveScene(scene)}
                className={`px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase border transition-all duration-300 ${
                  activeScene.id === scene.id
                    ? "bg-charcoal text-warm-white border-charcoal"
                    : "border-border-light text-charcoal/50 hover:border-charcoal/30 hover:text-charcoal"
                }`}
              >
                {scene.roomType}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeScene.id}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <ShopTheRoom image={activeScene.image} hotspots={activeScene.hotspots} roomName={activeScene.name} />
        </motion.div>
      </section>

      {/* ==================== NEW ARRIVALS ==================== */}
      <section className="bg-warm-sand/[0.015] py-28 md:py-36 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-warm-sand/20 to-transparent max-w-7xl mx-auto" />
        <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-14">
          <SectionHeading label="New In" title="New Arrivals" />
          <Link
            href="/shop"
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-charcoal/40 hover:text-charcoal transition-colors group"
          >
            <span className="relative">
              View All
              <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-charcoal/20 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
          {newArrivals.slice(0, 8).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 px-8 py-3 border border-border-light text-xs tracking-[0.2em] uppercase hover:border-charcoal/30 transition-colors"
          >
            View All New Arrivals
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
        </div>
      </section>

      <RoomInspo />

      {/* ==================== VALUES STRIP ==================== */}
      <section className="border-y border-border-subtle relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-px bg-warm-sand/40" />
        <div className="max-w-7xl mx-auto px-6 py-28 md:py-36">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { number: "200+", label: "Handcrafted Pieces" },
              { number: "4–6", label: "Week Lead Time" },
              { number: "100%", label: "Sustainable Materials" },
              { number: "Free", label: "White Glove Delivery" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center relative"
              >
                <span className="text-4xl md:text-5xl font-heading text-warm-sand/15 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
                  {stat.number.replace(/[+\-–]/g, "").trim() || "0"}
                </span>
                <p className="font-heading text-2xl md:text-3xl text-charcoal mb-1.5 relative">{stat.number}</p>
                <p className="text-[11px] tracking-[0.2em] uppercase text-charcoal/35 relative">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Craftsmanship />

      {/* ==================== FEATURED PRODUCTS ==================== */}
      <section className="max-w-7xl mx-auto px-6 py-28 md:py-36 relative">
        <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-warm-sand/15 to-transparent" />
        <SectionHeading label="Editor&apos;s Pick" title="Featured Pieces" className="mb-14" />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {featuredProducts.slice(0, 6).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="max-w-7xl mx-auto px-6 pb-28 md:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-charcoal rounded-sm overflow-hidden"
        >
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-64 h-64 border border-white/5 rounded-full" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 border border-white/5 rounded-full" />

          <div className="noise-overlay absolute inset-0 opacity-50" />
          <div className="japandi-pattern absolute inset-0 opacity-20" />

          <div className="relative z-10 py-20 md:py-28 px-8 text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs tracking-[0.25em] uppercase text-warm-sand/80 mb-5"
            >
              The Nook Difference
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-3xl md:text-5xl lg:text-6xl text-warm-white mb-4 leading-tight"
            >
              Quiet luxury for
              <br />
              your home
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm text-white/40 max-w-md mx-auto mb-10"
            >
              Every piece designed with intention. Every material chosen with care.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link
                href="/shop"
                className="group relative inline-flex items-center gap-3 px-12 py-4 bg-warm-white text-charcoal text-sm tracking-[0.15em] uppercase overflow-hidden transition-colors duration-300"
              >
                <span className="relative z-10">Explore Everything</span>
                <span className="relative z-10 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                <span className="absolute inset-0 bg-warm-sand translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
