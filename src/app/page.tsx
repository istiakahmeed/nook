"use client"

import { useState, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import ShopTheRoom from "@/components/ShopTheRoom"
import ProductCard from "@/components/ProductCard"
import { products, roomScenes, heroImage } from "@/lib/data"
import { getMaterialImage } from "@/lib/images"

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
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 1])
  const accentY = useTransform(scrollYProgress, [0, 1], [0, -40])

  const featuredProducts = products.filter((p) => p.featured)
  const newArrivals = products.filter((p) => p.newArrival)

  const fadeInUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  }

  return (
    <div className="overflow-hidden">
      {/* ==================== HERO ==================== */}
      <section ref={heroRef} className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
        {/* Background image with Parallax */}
        <motion.div style={{ scale: bgScale }} className="absolute inset-0 will-change-transform">
          <img
            src={heroImage}
            alt="Japandi-inspired interior"
            className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/25" />
        </motion.div>

        {/* Subtle decorative elements */}
        <motion.div
          style={{ y: accentY }}
          className="absolute top-1/4 right-[10%] w-80 h-80 border border-white/6 rounded-full opacity-30"
        />
        <motion.div
          style={{ y: accentY }}
          className="absolute top-[30%] right-[15%] w-48 h-48 border border-white/5 rounded-full opacity-20"
        />
        <div className="absolute top-1/3 right-[20%] w-px h-56 bg-gradient-to-b from-white/8 to-transparent" />
        <div className="absolute bottom-1/4 left-[8%] w-px h-40 bg-gradient-to-b from-transparent via-white/6 to-transparent" />

        {/* Noise overlay */}
        <div className="noise-overlay absolute inset-0" />

        {/* Subtle Japandi pattern */}
        <div className="absolute inset-0 japandi-pattern opacity-25" />

        {/* Scroll-triggered exit overlay */}
        <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-warm-white z-10 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-warm-sand/90 mb-6">
                <span className="w-8 h-px bg-warm-sand/60" />
                Japandi-Inspired Living
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="max-w-4xl"
            >
              <span className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.92] text-white block">
                Furniture
                <br />
                <span className="text-warm-sand relative inline-block">
                  that breathes
                  <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, delay: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                      d="M1 5.5C50 2 100 8 150 4.5C175 2.5 190 4 199 5"
                      stroke="rgba(201, 179, 150, 0.4)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-sm md:text-base text-white/60 leading-relaxed max-w-lg mt-6 mb-10"
            >
              Where Japanese minimalism meets Scandinavian warmth. Each piece is a study in balance, 
              crafted for those who find beauty in simplicity.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/shop"
                className="group relative px-8 py-3.5 bg-warm-white text-charcoal text-sm tracking-[0.15em] uppercase overflow-hidden transition-colors duration-300"
              >
                <span className="relative z-10">Shop Collection</span>
                <span className="absolute inset-0 bg-warm-sand translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </Link>
              <Link
                href="/rooms/living-room"
                className="group relative px-8 py-3.5 text-sm tracking-[0.15em] uppercase border border-white/20 transition-colors duration-300"
              >
                <span className="relative z-10 text-white/80 group-hover:text-white">Explore Rooms</span>
                <span className="absolute inset-0 bg-white/6 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex flex-wrap items-center gap-6 mt-16"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full border-2 border-black/40 bg-white/10 backdrop-blur-sm"
                    />
                  ))}
                </div>
                <span className="text-[11px] tracking-wider text-white/35">
                  2,000+ happy homes
                </span>
              </div>
              <span className="hidden sm:inline-block w-px h-4 bg-white/10" />
              <span className="text-[11px] tracking-wider text-white/35">
                Free shipping on orders over $500
              </span>
              <span className="hidden sm:inline-block w-px h-4 bg-white/10" />
              <span className="text-[11px] tracking-wider text-white/35">
                White glove delivery
              </span>
            </motion.div>
          </div>
        </div>

        {/* Modern scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-white/25">Scroll</span>
          <div className="relative w-[1px] h-10 overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
              className="w-full h-full bg-gradient-to-b from-transparent via-white/40 to-transparent"
            />
          </div>
        </motion.div>
      </section>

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

      {/* ==================== ROOM INSPO — HORIZONTAL SCROLL ==================== */}
      <section className="py-28 md:py-36 bg-warm-sand/[0.02] relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-warm-sand/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-warm-sand/20 to-transparent" />
        <div className="px-6 mb-14 max-w-7xl mx-auto">
          <SectionHeading label="Inspiration" title="Room Inspiration" />
        </div>

        <div className="flex gap-6 overflow-x-auto px-6 pb-8 snap-x snap-mandatory scrollbar-none">
          {roomScenes.map((scene, i) => (
            <Link
              key={scene.id}
              href={`/rooms/${scene.roomType.toLowerCase().replace(/\s+/g, "-")}`}
              className="snap-start flex-shrink-0 w-[85vw] md:w-[55vw] lg:w-[42vw] group"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-[16/9] rounded-sm relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-charcoal/5" />
                <img
                  src={scene.image}
                  alt={scene.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
                <div className="absolute inset-0 noise-overlay opacity-30" />

                {/* Hover indicator */}
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                  <h3 className="font-heading text-xl md:text-2xl text-white mb-1.5">{scene.name}</h3>
                  <div className="flex items-center gap-2.5 text-xs text-white/50 tracking-wider uppercase">
                    <span>{scene.hotspots.length} products</span>
                    <span className="w-1 h-1 rounded-full bg-white/30" />
                    <span>Shop the Room</span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Snap indicator dots */}
        <div className="flex items-center justify-center gap-2 mt-2">
          {roomScenes.map((_, i) => (
            <span
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                i === 0 ? "bg-charcoal/40 w-3" : "bg-charcoal/12"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ==================== VALUES STRIP ==================== */}
      <section className="border-y border-border-subtle relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-px bg-warm-sand/40" />
        <div className="max-w-7xl mx-auto px-6 py-16">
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

      {/* ==================== MATERIAL HIGHLIGHT ==================== */}
      <section className="max-w-7xl mx-auto px-6 py-28 md:py-36 relative">
        <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-warm-sand/15 to-transparent" />
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <SectionHeading label="Craftsmanship" title="Materials that tell a story" />
            <p className="text-sm text-charcoal/60 leading-relaxed mt-6 mb-10 max-w-md">
              From hand-selected white oak to Japanese washi paper, every material in our collection
              is chosen for its beauty, durability, and the quiet story it carries.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Solid Oak", desc: "Sustainably sourced from Japan" },
                { label: "Linen Blend", desc: "Premium European flax" },
                { label: "Stoneware", desc: "Hand-thrown in Tokoname" },
                { label: "Bouclé", desc: "Plush textured weave" },
              ].map((mat) => (
                <motion.div
                  key={mat.label}
                  whileHover={{ y: -2 }}
                  className="border border-border-light p-5 rounded-sm hover:border-warm-sand/30 hover:shadow-soft transition-all duration-300 cursor-default"
                >
                  <p className="font-heading text-sm mb-1">{mat.label}</p>
                  <p className="text-[11px] text-charcoal/40 tracking-wider uppercase">{mat.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="aspect-[4/5] rounded-sm relative overflow-hidden group"
          >
            <img
              src={getMaterialImage()}
              alt="Craftsmanship detail"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-xs text-white/50 tracking-wider uppercase">Traditional Craft</p>
            </div>
          </motion.div>
        </div>
      </section>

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
