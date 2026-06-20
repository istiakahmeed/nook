"use client"

import { use } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import ShopTheRoom from "@/components/ShopTheRoom"
import ProductCard from "@/components/ProductCard"
import { roomScenes, getProductsByRoom } from "@/lib/data"
import { getRoomSceneImage } from "@/lib/images"

export default function RoomPage({ params }: { params: Promise<{ room: string }> }) {
  const { room } = use(params)
  const roomName = room.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())

  const scene = roomScenes.find(
    (s) => s.roomType.toLowerCase().replace(/\s+/g, "-") === room
  )
  const roomProducts = getProductsByRoom(roomName)

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] flex items-end pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={getRoomSceneImage(roomName)}
            alt={roomName}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
          <div className="absolute inset-0 noise-overlay" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-4">Room Inspiration</p>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white leading-tight">{roomName}</h1>
            <p className="text-sm text-white/60 mt-4 max-w-md">
              Discover our curated selection for the {roomName.toLowerCase()}.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Shop the Room */}
      {scene && (
        <section className="max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-3">Shop the Room</p>
            <h2 className="font-heading text-3xl md:text-4xl">{scene.name}</h2>
          </motion.div>
          <ShopTheRoom image={scene.image} hotspots={scene.hotspots} roomName={scene.name} />
        </section>
      )}

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-3">Collection</p>
          <h2 className="font-heading text-3xl md:text-4xl">All {roomName} Pieces</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {roomProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
        {roomProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-charcoal/40 text-sm tracking-wider uppercase mb-6">No products found for this room</p>
            <Link href="/shop" className="inline-block px-8 py-3 bg-charcoal text-warm-white text-sm tracking-widest uppercase hover:bg-charcoal/90 transition-colors">
              Browse All
            </Link>
          </div>
        )}
      </section>

      {/* Other Rooms */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border-light">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl mb-8">Explore Other Rooms</h2>
          <div className="flex flex-wrap gap-3">
            {roomScenes
              .filter((s) => s.roomType.toLowerCase().replace(/\s+/g, "-") !== room)
              .map((s) => (
                <Link
                  key={s.id}
                  href={`/rooms/${s.roomType.toLowerCase().replace(/\s+/g, "-")}`}
                  className="px-6 py-3 border border-border-light text-sm tracking-widest uppercase hover:border-charcoal/30 hover:bg-charcoal/5 transition-all duration-200"
                >
                  {s.roomType}
                </Link>
              ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
