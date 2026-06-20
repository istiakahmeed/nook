"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Hotspot } from "@/lib/types"
import { getProductById } from "@/lib/data"

interface ShopTheRoomProps {
  image: string
  hotspots: Hotspot[]
  roomName: string
}

export default function ShopTheRoom({ image, hotspots, roomName }: ShopTheRoomProps) {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null)

  return (
    <div className="relative w-full overflow-hidden rounded-sm bg-border-light group">
      <div className="aspect-[16/10] md:aspect-[21/9] relative">
        <img
          src={image}
          alt={roomName}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

        <div className="absolute bottom-6 left-6 z-10">
          <p className="text-xs tracking-widest uppercase text-white/70 mb-1">Shop the Room</p>
          <h3 className="font-heading text-xl md:text-2xl text-white">{roomName}</h3>
        </div>

        {hotspots.map((hotspot) => (
          <div
            key={hotspot.productId}
            className="absolute z-20"
            style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
          >
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.15 }}
              onClick={() =>
                setActiveHotspot(activeHotspot === hotspot.productId ? null : hotspot.productId)
              }
              className="relative w-8 h-8 -translate-x-1/2 -translate-y-1/2"
            >
              <span className="absolute inset-0 rounded-full bg-white/40 animate-ping opacity-30" />
              <span className="absolute inset-1 rounded-full bg-white shadow-lg flex items-center justify-center backdrop-blur-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#2b2b2b">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </span>
            </motion.button>

            <AnimatePresence>
              {activeHotspot === hotspot.productId && (
                <HotspotCard productId={hotspot.productId} />
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}

function HotspotCard({ productId }: { productId: number }) {
  const product = getProductById(productId)
  if (!product) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="absolute left-1/2 -translate-x-1/2 mt-3 w-56 bg-warm-white rounded-sm shadow-xl border border-border-light overflow-hidden"
    >
      <div className="aspect-[4/3] bg-border-light relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <Link
          href={`/shop/${product.slug}`}
          className="font-heading text-sm hover:opacity-60 transition-opacity"
        >
          {product.name}
        </Link>
        <p className="text-xs text-charcoal/50 tracking-wider uppercase mt-0.5">{product.tagline}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-sm">${product.price.toLocaleString()}</span>
          <Link
            href={`/shop/${product.slug}`}
            className="text-[10px] tracking-widest uppercase px-3 py-1.5 bg-charcoal text-warm-white hover:bg-charcoal/90 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
