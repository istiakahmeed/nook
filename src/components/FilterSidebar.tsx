"use client"

import { motion } from "framer-motion"
import { Product } from "@/lib/types"

interface FilterSidebarProps {
  products: Product[]
  selectedRoom: string | null
  setSelectedRoom: (room: string | null) => void
  selectedMaterial: string | null
  setSelectedMaterial: (material: string | null) => void
  selectedColor: string | null
  setSelectedColor: (color: string | null) => void
  priceRange: [number, number]
  setPriceRange: (range: [number, number]) => void
  roomTypes: string[]
  materials: string[]
  colors: string[]
  maxPrice: number
}

export default function FilterSidebar({
  selectedRoom,
  setSelectedRoom,
  selectedMaterial,
  setSelectedMaterial,
  selectedColor,
  setSelectedColor,
  priceRange,
  setPriceRange,
  roomTypes,
  materials,
  colors,
  maxPrice,
}: FilterSidebarProps) {
  const clearFilters = () => {
    setSelectedRoom(null)
    setSelectedMaterial(null)
    setSelectedColor(null)
    setPriceRange([0, maxPrice])
  }

  const hasFilters = selectedRoom || selectedMaterial || selectedColor

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full lg:w-64 flex-shrink-0"
    >
      <div className="sticky top-28 space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-xs tracking-widest uppercase text-charcoal/50">Filters</h3>
          {hasFilters && (
            <button onClick={clearFilters} className="text-[10px] tracking-widest uppercase text-charcoal/40 hover:text-charcoal transition-colors">
              Clear All
            </button>
          )}
        </div>

        <div>
          <h4 className="text-sm font-heading mb-4">Room Type</h4>
          <div className="flex flex-wrap gap-2">
            {roomTypes.map((room) => (
              <button
                key={room}
                onClick={() => setSelectedRoom(selectedRoom === room ? null : room)}
                className={`px-3 py-1.5 text-xs tracking-wider uppercase border transition-colors ${
                  selectedRoom === room
                    ? "bg-charcoal text-warm-white border-charcoal"
                    : "border-border-light text-charcoal/60 hover:border-charcoal/30"
                }`}
              >
                {room}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-heading mb-4">Material</h4>
          <div className="flex flex-wrap gap-2">
            {materials.map((material) => (
              <button
                key={material}
                onClick={() => setSelectedMaterial(selectedMaterial === material ? null : material)}
                className={`px-3 py-1.5 text-xs tracking-wider uppercase border transition-colors ${
                  selectedMaterial === material
                    ? "bg-charcoal text-warm-white border-charcoal"
                    : "border-border-light text-charcoal/60 hover:border-charcoal/30"
                }`}
              >
                {material}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-heading mb-4">Color</h4>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(selectedColor === color ? null : color)}
                className={`px-3 py-1.5 text-xs tracking-wider uppercase border transition-colors ${
                  selectedColor === color
                    ? "bg-charcoal text-warm-white border-charcoal"
                    : "border-border-light text-charcoal/60 hover:border-charcoal/30"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-heading mb-4">Price Range</h4>
          <div className="space-y-3">
            <input
              type="range"
              min={0}
              max={maxPrice}
              step={50}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full accent-charcoal"
            />
            <div className="flex justify-between text-xs text-charcoal/50">
              <span>${priceRange[0].toLocaleString()}</span>
              <span>${priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  )
}
