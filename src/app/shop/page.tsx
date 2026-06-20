"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import ProductCard from "@/components/ProductCard"
import FilterSidebar from "@/components/FilterSidebar"
import { products, roomTypes, materials, colors } from "@/lib/data"

export default function ShopPage() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000])
  const [sortBy, setSortBy] = useState<string>("featured")

  const maxPrice = Math.max(...products.map((p) => p.price))

  const filtered = useMemo(() => {
    let result = [...products]

    if (selectedRoom) {
      result = result.filter((p) =>
        p.roomType.some((r) => r.toLowerCase() === selectedRoom.toLowerCase())
      )
    }
    if (selectedMaterial) {
      result = result.filter((p) =>
        p.material.toLowerCase().includes(selectedMaterial.toLowerCase())
      )
    }
    if (selectedColor) {
      result = result.filter((p) => p.color === selectedColor)
    }
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "newest":
        result.sort((a, b) => (a.newArrival === b.newArrival ? 0 : a.newArrival ? -1 : 1))
        break
      default:
        result.sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1))
    }

    return result
  }, [selectedRoom, selectedMaterial, selectedColor, priceRange, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <p className="text-xs tracking-widest uppercase text-warm-sand mb-2">Collection</p>
        <h1 className="font-heading text-4xl md:text-5xl">All Products</h1>
        <p className="text-sm text-charcoal/60 mt-3 max-w-md">
          {filtered.length} pieces — each one a study in balance and quiet luxury.
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10">
        <FilterSidebar
          products={products}
          selectedRoom={selectedRoom}
          setSelectedRoom={setSelectedRoom}
          selectedMaterial={selectedMaterial}
          setSelectedMaterial={setSelectedMaterial}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          roomTypes={roomTypes}
          materials={materials}
          colors={colors}
          maxPrice={maxPrice}
        />

        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <p className="text-xs text-charcoal/50 tracking-wider uppercase">
              {filtered.length} products
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs tracking-widest uppercase bg-transparent border border-border-light px-3 py-2 rounded-none focus:outline-none focus:border-charcoal/30"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-charcoal/40 text-sm tracking-wider uppercase">No products match your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
