"use client"

import { motion } from "framer-motion"

interface FilterSidebarProps {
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

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="pb-6 border-b border-border-subtle last:border-0 last:pb-0">
      <h4 className="text-[10px] tracking-[0.25em] uppercase text-charcoal/45 mb-4">{label}</h4>
      {children}
    </div>
  )
}

function FilterChip({
  selected,
  onClick,
  children,
}: {
  selected: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-1.5 text-[11px] tracking-wider uppercase border transition-all duration-200 rounded-sm ${
        selected
          ? "bg-charcoal text-warm-white border-charcoal shadow-sm"
          : "border-border-light text-charcoal/55 hover:border-charcoal/30 hover:text-charcoal/80 bg-transparent"
      }`}
    >
      {children}
    </button>
  )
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

  const hasFilters = selectedRoom || selectedMaterial || selectedColor || priceRange[1] < maxPrice

  return (
    <motion.aside
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="w-full lg:w-64 flex-shrink-0"
    >
      <div className="sticky top-28 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-border-subtle">
          <div>
            <h3 className="text-[11px] tracking-[0.2em] uppercase text-charcoal/50">Filters</h3>
            {hasFilters && (
              <p className="text-[10px] text-charcoal/25 mt-0.5">Active filters applied</p>
            )}
          </div>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="text-[10px] tracking-[0.15em] uppercase text-charcoal/35 hover:text-charcoal transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Room Type */}
        <FilterGroup label="Room Type">
          <div className="flex flex-wrap gap-2">
            {roomTypes.map((room) => (
              <FilterChip
                key={room}
                selected={selectedRoom === room}
                onClick={() => setSelectedRoom(selectedRoom === room ? null : room)}
              >
                {room}
              </FilterChip>
            ))}
          </div>
        </FilterGroup>

        {/* Material */}
        <FilterGroup label="Material">
          <div className="flex flex-wrap gap-2">
            {materials.map((material) => (
              <FilterChip
                key={material}
                selected={selectedMaterial === material}
                onClick={() => setSelectedMaterial(selectedMaterial === material ? null : material)}
              >
                {material}
              </FilterChip>
            ))}
          </div>
        </FilterGroup>

        {/* Color */}
        <FilterGroup label="Color">
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <FilterChip
                key={color}
                selected={selectedColor === color}
                onClick={() => setSelectedColor(selectedColor === color ? null : color)}
              >
                {color}
              </FilterChip>
            ))}
          </div>
        </FilterGroup>

        {/* Price Range */}
        <FilterGroup label={`Price Range`}>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-charcoal/70 font-medium">${priceRange[1].toLocaleString()}</span>
              <span className="text-[10px] text-charcoal/30">Max ${maxPrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={0}
              max={maxPrice}
              step={50}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full accent-charcoal cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-charcoal/30">
              <span>$0</span>
              <span>${maxPrice.toLocaleString()}</span>
            </div>
          </div>
        </FilterGroup>
      </div>
    </motion.aside>
  )
}
