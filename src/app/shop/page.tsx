"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import ProductCard from "@/components/ProductCard"
import FilterSidebar from "@/components/FilterSidebar"
import { products, roomTypes, materials, colors } from "@/lib/data"

export default function ShopPage() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000])
  const [sortBy, setSortBy] = useState<string>("featured")
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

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
    <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 md:pb-16">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="mb-12"
      >
        <p className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-3">Collection</p>
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl">All Products</h1>
        <p className="text-sm text-charcoal/50 mt-4 max-w-md leading-relaxed">
          {filtered.length} piece{filtered.length !== 1 ? "s" : ""} — each one a study in balance and quiet luxury.
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <FilterSidebar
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
        </div>

        {/* Mobile filter toggle */}
        <div className="lg:hidden flex items-center justify-between mb-2">
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-charcoal/60 hover:text-charcoal transition-colors group"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="transition-transform duration-200 group-hover:rotate-90">
              <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="20" y2="12" /><line x1="12" y1="18" x2="20" y2="18" />
            </svg>
            Filters{filtered.length < products.length && <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-charcoal/10 text-[9px] font-medium text-charcoal/60">{products.length - filtered.length}</span>}
          </button>
          <p className="text-[11px] text-charcoal/40 tracking-wider">
            <span className="text-charcoal/70 font-medium">{filtered.length}</span> / {products.length}
          </p>
        </div>

        {/* Mobile filters panel */}
        <AnimatePresence>
          {mobileFiltersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:hidden overflow-hidden border border-border-light rounded-sm p-6 -mt-2 mb-4"
            >
            <FilterSidebar
              selectedRoom={selectedRoom}
              setSelectedRoom={(v) => { setSelectedRoom(v); setMobileFiltersOpen(false) }}
              selectedMaterial={selectedMaterial}
              setSelectedMaterial={(v) => { setSelectedMaterial(v); setMobileFiltersOpen(false) }}
              selectedColor={selectedColor}
              setSelectedColor={(v) => { setSelectedColor(v); setMobileFiltersOpen(false) }}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              roomTypes={roomTypes}
              materials={materials}
              colors={colors}
              maxPrice={maxPrice}
            />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product grid */}
        <div className="flex-1 min-w-0">
          {/* Sort bar */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-border-subtle">
            <p className="text-xs text-charcoal/40 tracking-wider uppercase">
              <span className="text-charcoal/70 font-medium">{filtered.length}</span> product{filtered.length !== 1 ? "s" : ""}
            </p>
            <div className="flex items-center gap-3">
              <label className="text-[11px] tracking-[0.15em] uppercase text-charcoal/40 hidden sm:block">Sort</label>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs tracking-wider uppercase bg-warm-white border border-border-light px-3 py-2 pr-8 rounded-sm focus:outline-none focus:border-charcoal/30 transition-colors cursor-pointer appearance-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#2b2b2b" strokeWidth="2" className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24"
            >
              <div className="w-16 h-16 rounded-full bg-warm-sand/10 flex items-center justify-center mx-auto mb-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9b396" strokeWidth="1" className="opacity-60">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <p className="text-charcoal/45 text-sm tracking-wider uppercase mb-1.5">No products match your filters</p>
              <p className="text-xs text-charcoal/30 mb-8 max-w-xs mx-auto leading-relaxed">Try adjusting your selection to find what you&apos;re looking for.</p>
              <button
                onClick={() => { setSelectedRoom(null); setSelectedMaterial(null); setSelectedColor(null); setPriceRange([0, maxPrice]) }}
                className="px-6 py-2.5 bg-charcoal text-warm-white text-xs tracking-widest uppercase hover:bg-charcoal/90 transition-colors rounded-sm"
              >
                Clear All Filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
