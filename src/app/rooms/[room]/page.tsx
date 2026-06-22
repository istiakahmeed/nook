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
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[65vh] md:h-[70vh] flex items-end pb-16 px-6 overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
        >
          <img
            src={getRoomSceneImage(roomName)}
            alt={roomName}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-warm-sand/90 mb-4">Room Inspiration</p>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white leading-tight">{roomName}</h1>
            <p className="text-sm text-white/50 mt-4 max-w-md leading-relaxed">
              Discover our curated selection for the {roomName.toLowerCase()}.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Shop the Room */}
      {scene && (
        <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="mb-10"
          >
            <p className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-3">Shop the Room</p>
            <h2 className="font-heading text-3xl md:text-4xl">{scene.name}</h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.1 }}
          >
            <ShopTheRoom image={scene.image} hotspots={scene.hotspots} roomName={scene.name} />
          </motion.div>
        </section>
      )}

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mb-12"
        >
          <p className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-3">Collection</p>
          <h2 className="font-heading text-3xl md:text-4xl">All {roomName} Pieces</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {roomProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
        {roomProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-charcoal/40 text-sm tracking-wider uppercase mb-6">No products found for this room</p>
            <Link href="/shop" className="inline-block px-8 py-3 bg-charcoal text-warm-white text-sm tracking-widest uppercase hover:bg-charcoal/90 transition-colors rounded-sm">
              Browse All
            </Link>
          </div>
        )}
      </section>

      {/* Other Rooms */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border-subtle">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-3">Explore More</p>
              <h2 className="font-heading text-2xl md:text-3xl">Other Rooms</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {roomScenes
              .filter((s) => s.roomType.toLowerCase().replace(/\s+/g, "-") !== room)
              .map((s) => (
                <Link
                  key={s.id}
                  href={`/rooms/${s.roomType.toLowerCase().replace(/\s+/g, "-")}`}
                  className="group block"
                >
                  <div className="aspect-[16/10] rounded-sm relative overflow-hidden bg-border-light">
                    <img
                      src={s.image}
                      alt={s.roomType}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="font-heading text-lg text-white">{s.roomType}</h3>
                      <p className="text-[10px] text-white/50 tracking-wider uppercase mt-0.5">{s.hotspots.length} products</p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
