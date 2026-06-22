"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { roomScenes, getProductById } from "@/lib/data"

export default function RoomInspo() {
  const [activeRoom, setActiveRoom] = useState(0)
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const scene = roomScenes[activeRoom]
  const roomProducts = scene.hotspots
    .map((h) => getProductById(h.productId))
    .filter(Boolean)

  return (
    <section className="py-28 md:py-36 bg-warm-white relative">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-4"
            >
              Inspiration
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight"
            >
              Step Inside
            </motion.h2>
          </div>

          {/* Room tabs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex gap-1.5 bg-warm-sand/8 p-1 rounded-sm"
          >
            {roomScenes.map((r, i) => (
              <button
                key={r.id}
                onClick={() => setActiveRoom(i)}
                className={`px-4 py-2 text-[11px] tracking-[0.2em] uppercase transition-all duration-300 rounded-[2px] ${
                  i === activeRoom
                    ? "bg-charcoal text-warm-white shadow-sm"
                    : "text-charcoal/40 hover:text-charcoal/70"
                }`}
              >
                {r.roomType}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Room showcase */}
      <div className="max-w-7xl mx-auto px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-sm overflow-hidden bg-border-light"
          >
            <div className="aspect-[16/9] md:aspect-[21/9] relative">
              {/* Room image */}
              <motion.img
                key={`img-${scene.id}`}
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8 }}
                src={scene.image}
                alt={scene.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/5" />
              <div className="noise-overlay absolute inset-0 opacity-20" />

              {/* Product hotspots */}
              {scene.hotspots.map((hotspot, idx) => {
                const product = getProductById(hotspot.productId)
                if (!product) return null
                const isHovered = hoveredProduct === hotspot.productId

                return (
                  <div
                    key={hotspot.productId}
                    className="absolute z-10"
                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  >
                    <Link
                      href={`/shop/${product.slug}`}
                      className="block group"
                      onMouseEnter={() => setHoveredProduct(hotspot.productId)}
                      onMouseLeave={() => setHoveredProduct(null)}
                    >
                      {/* Hotspot dot */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + idx * 0.08 }}
                        className="-translate-x-1/2 -translate-y-1/2 relative cursor-pointer"
                      >
                        <motion.span
                          animate={{
                            scale: isHovered ? 1.3 : 1,
                          }}
                          className="block w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border-2 border-white flex items-center justify-center"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="#2b2b2b"
                            className="w-2.5 h-2.5 md:w-3 md:h-3"
                          >
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                          </svg>
                        </motion.span>

                        {/* Pulsing ring */}
                        <motion.span
                          initial={{ scale: 1, opacity: 0.5 }}
                          animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                          className="absolute inset-0 rounded-full bg-white/30"
                        />

                        {/* Label */}
                        <AnimatePresence>
                          {isHovered && (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.2 }}
                              className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-48 sm:w-56 pointer-events-none"
                            >
                              <div className="bg-warm-white rounded-sm shadow-xl border border-border-light overflow-hidden">
                                <div className="aspect-[4/3] relative bg-border-light">
                                  <img
                                    src={product.images[0]}
                                    alt={product.name}
                                    className="absolute inset-0 w-full h-full object-cover"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                                </div>
                                <div className="p-3 md:p-4">
                                  <p className="font-heading text-sm md:text-base leading-tight">
                                    {product.name}
                                  </p>
                                  <p className="text-[10px] md:text-xs text-charcoal/40 tracking-wider uppercase mt-0.5">
                                    {product.tagline}
                                  </p>
                                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-border-subtle">
                                    <span className="text-sm md:text-base font-medium">
                                      ${product.price.toLocaleString()}
                                    </span>
                                    <span className="text-[9px] md:text-[10px] tracking-[0.15em] uppercase text-charcoal/40 group-hover:text-charcoal transition-colors">
                                      View Details →
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </Link>
                  </div>
                )
              })}

              {/* Room info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <motion.div
                  key={`info-${scene.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <p className="text-[10px] tracking-[0.3em] uppercase text-white/50 mb-1.5">
                    {scene.hotspots.length} pieces in this room
                  </p>
                  <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl text-white">
                    {scene.name}
                  </h3>
                </motion.div>
              </div>
            </div>

            {/* Quick product strip below room */}
            <motion.div
              key={`strip-${scene.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3 px-4 md:px-6 py-4 bg-warm-white border-t border-border-subtle overflow-x-auto scrollbar-none"
            >
              <span className="text-[10px] tracking-[0.2em] uppercase text-charcoal/30 shrink-0">
                Shop this room:
              </span>
              {roomProducts.map((p) => (
                <Link
                  key={p!.id}
                  href={`/shop/${p!.slug}`}
                  className="flex items-center gap-2 shrink-0 px-3 py-1.5 rounded-sm border border-border-light hover:border-charcoal/20 hover:bg-warm-sand/5 transition-all group"
                >
                  <div className="w-8 h-8 rounded-[2px] overflow-hidden bg-border-light shrink-0">
                    <img src={p!.images[0]} alt={p!.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-heading leading-tight">{p!.name}</p>
                    <p className="text-[10px] text-charcoal/40">${p!.price.toLocaleString()}</p>
                  </div>
                </Link>
              ))}
              <Link
                href={`/rooms/${scene.roomType.toLowerCase().replace(/\s+/g, "-")}`}
                className="flex items-center gap-1 shrink-0 px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase text-charcoal/30 hover:text-charcoal/60 transition-colors"
              >
                View All →
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress indicator */}
      <div className="max-w-7xl mx-auto px-6 mt-6">
        <div className="flex items-center justify-center gap-2">
          {roomScenes.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveRoom(i)}
              className={`block transition-all duration-500 cursor-pointer ${
                i === activeRoom
                  ? "w-10 h-[2px] bg-charcoal"
                  : "w-4 h-[1px] bg-charcoal/12 hover:bg-charcoal/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
