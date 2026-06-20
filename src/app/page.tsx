"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import ShopTheRoom from "@/components/ShopTheRoom"
import ProductCard from "@/components/ProductCard"
import { products, roomScenes, heroImage } from "@/lib/data"
import { getMaterialImage } from "@/lib/images"

export default function HomePage() {
  const [activeScene, setActiveScene] = useState(roomScenes[0])
  const { scrollY } = useScroll()
  const heroParallax = useTransform(scrollY, [0, 600], [0, 120])
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.4])

  const featuredProducts = products.filter((p) => p.featured)
  const newArrivals = products.filter((p) => p.newArrival)

  return (
    <div className="overflow-hidden">
      {/* Full-Viewport Hero with Parallax */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <motion.div
          style={{ y: heroParallax, opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <img
            src={heroImage}
            alt="Japandi-inspired interior"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-transparent" />
          <div className="noise-overlay absolute inset-0" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-2xl"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-5"
            >
              Japandi-Inspired Living
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="font-heading text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-white mb-6"
            >
              Furniture that
              <br />
              <span className="text-warm-sand">breathes</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-sm md:text-base text-white/70 leading-relaxed max-w-lg mb-10"
            >
              Where Japanese minimalism meets Scandinavian warmth. Each piece is a study in balance, crafted for those who find beauty in simplicity.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/shop"
                className="px-8 py-3.5 bg-warm-white text-charcoal text-sm tracking-[0.15em] uppercase hover:bg-warm-sand transition-colors duration-300"
              >
                Shop Collection
              </Link>
              <Link
                href="/rooms/living-room"
                className="px-8 py-3.5 border border-white/30 text-white text-sm tracking-[0.15em] uppercase hover:border-white/60 transition-colors duration-300"
              >
                Explore Rooms
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-8 bg-white/30"
          />
        </motion.div>
      </section>

      {/* Shop the Room */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-3">Shop the Room</p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl">Curated Spaces</h2>
            <p className="text-sm text-charcoal/50 mt-3 max-w-md">
              Click the pins to discover products within each room.
            </p>
          </div>
          <div className="flex gap-2 mt-6 md:mt-0">
            {roomScenes.map((scene) => (
              <button
                key={scene.id}
                onClick={() => setActiveScene(scene)}
                className={`px-5 py-2.5 text-xs tracking-[0.2em] uppercase border transition-all duration-300 ${
                  activeScene.id === scene.id
                    ? "bg-charcoal text-warm-white border-charcoal"
                    : "border-border-light text-charcoal/50 hover:border-charcoal/30 hover:text-charcoal"
                }`}
              >
                {scene.roomType}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          key={activeScene.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <ShopTheRoom
            image={activeScene.image}
            hotspots={activeScene.hotspots}
            roomName={activeScene.name}
          />
        </motion.div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-3">New In</p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl">New Arrivals</h2>
          </div>
          <Link
            href="/shop"
            className="hidden md:inline-block text-xs tracking-[0.2em] uppercase text-charcoal/50 hover:text-charcoal transition-colors border-b border-transparent hover:border-charcoal/30 pb-0.5"
          >
            View All &rarr;
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {newArrivals.slice(0, 8).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/shop"
            className="inline-block px-8 py-3 border border-border-light text-xs tracking-[0.2em] uppercase hover:border-charcoal/30 transition-colors"
          >
            View All New Arrivals
          </Link>
        </div>
      </section>

      {/* Room Inspo — Horizontal Scroll */}
      <section className="py-28 overflow-hidden bg-charcoal/02">
        <div className="px-6 mb-12 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-3">Inspiration</p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl">Room Inspiration</h2>
          </motion.div>
        </div>

        <div className="flex gap-6 overflow-x-auto px-6 pb-8 snap-x snap-mandatory scrollbar-none">
          {roomScenes.map((scene, i) => (
            <Link
              key={scene.id}
              href={`/rooms/${scene.roomType.toLowerCase().replace(/\s+/g, "-")}`}
              className="snap-start flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-[45vw] group"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-[16/10] rounded-sm relative overflow-hidden"
              >
                <img
                  src={scene.image}
                  alt={scene.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-heading text-2xl text-white mb-1">{scene.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-white/60 tracking-wider uppercase">
                    <span>{scene.hotspots.length} products</span>
                    <span className="w-1 h-1 rounded-full bg-white/40" />
                    <span>Shop the Room</span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Material Highlight */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-3">Craftsmanship</p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
              Materials that
              <br />
              <span className="text-warm-sand">tell a story</span>
            </h2>
            <p className="text-sm text-charcoal/60 leading-relaxed mb-10 max-w-md">
              From hand-selected white oak to Japanese washi paper, every material in our collection
              is chosen for its beauty, durability, and the quiet story it carries.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Solid Oak", desc: "Sustainably sourced" },
                { label: "Linen Blend", desc: "European flax" },
                { label: "Stoneware", desc: "Hand-thrown in Japan" },
                { label: "Bouclé", desc: "Plush texture" },
              ].map((mat) => (
                <div key={mat.label} className="border border-border-light p-5 rounded-sm hover:border-warm-sand/30 transition-colors duration-300">
                  <p className="font-heading text-sm mb-1">{mat.label}</p>
                  <p className="text-xs text-charcoal/40 tracking-wider uppercase">{mat.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="aspect-[4/5] rounded-sm relative overflow-hidden"
          >
            <img
              src={getMaterialImage()}
              alt="Craftsmanship detail"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-3">Editor&apos;s Pick</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl">Featured Pieces</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {featuredProducts.slice(0, 6).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Values Strip */}
      <section className="border-y border-border-light">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { number: "200+", label: "Handcrafted Pieces" },
              { number: "4-6", label: "Week Lead Time" },
              { number: "100%", label: "Sustainable Materials" },
              { number: "Free", label: "White Glove Delivery" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-2xl md:text-3xl text-charcoal mb-1">{stat.number}</p>
                <p className="text-xs tracking-[0.15em] uppercase text-charcoal/40">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-charcoal rounded-sm overflow-hidden"
        >
          <div className="noise-overlay absolute inset-0" />
          <div className="relative z-10 p-16 md:p-24 text-center">
            <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-4">The Nook Difference</p>
            <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl text-warm-white mb-4 leading-tight">
              Quiet luxury for
              <br />
              your home
            </h2>
            <p className="text-sm text-white/50 max-w-md mx-auto mb-10">
              Every piece designed with intention. Every material chosen with care.
            </p>
            <Link
              href="/shop"
              className="inline-block px-12 py-4 bg-warm-white text-charcoal text-sm tracking-[0.15em] uppercase hover:bg-warm-sand transition-colors duration-300"
            >
              Explore Everything
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
