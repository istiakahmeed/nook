"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Product } from "@/lib/types"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const { isWishlisted, addItem: addWishlist, removeItem: removeWishlist } = useWishlist()
  const { addItem } = useCart()
  const wishlisted = isWishlisted(product.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.25, 0.1, 0.25, 1] }}
      className="group"
    >
      <div className="relative aspect-[4/5] rounded-sm overflow-hidden mb-4 bg-border-light shadow-soft hover:shadow-card transition-shadow duration-500">
        {/* Skeleton loader */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-border-light">
            <div className="absolute inset-0 animate-shimmer" />
          </div>
        )}

        {/* Image */}
        {!imageError && (
          <img
            src={product.images?.[0] || ""}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => { setImageLoaded(true); setImageError(true); }}
          />
        )}

        {/* Fallback if image fails */}
        {imageError && (
          <div className="absolute inset-0 flex items-center justify-center bg-border-light">
            <div className="text-center">
              <svg className="mx-auto mb-2 text-charcoal/20" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
              <span className="text-[10px] text-charcoal/25 tracking-wider uppercase">{product.name}</span>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Top badges row */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-start justify-between z-10">
          <div className="flex gap-2">
            {product.newArrival && (
              <span className="px-3 py-1 bg-warm-white/95 backdrop-blur-sm shadow-xs text-charcoal text-[10px] tracking-[0.15em] uppercase font-medium rounded-sm">
                New
              </span>
            )}
            {!product.inStock && (
              <span className="px-3 py-1 bg-charcoal/80 backdrop-blur-sm text-warm-white text-[10px] tracking-[0.15em] uppercase rounded-sm">
                Pre-Order
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault()
              if (wishlisted) { removeWishlist(product.id) } else { addWishlist(product) }
            }}
            className="w-9 h-9 rounded-full bg-warm-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-warm-white transition-all duration-200 shadow-sm hover:shadow-md"
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill={wishlisted ? "#2b2b2b" : "none"}
              stroke="#2b2b2b"
              strokeWidth="1.5"
              className="transition-transform duration-200 group-hover:scale-110"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>

        {/* Quick shop overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <button
            onClick={(e) => {
              e.preventDefault()
              addItem(product)
            }}
            className="w-full py-2.5 bg-charcoal/90 backdrop-blur-sm text-warm-white text-[10px] tracking-[0.2em] uppercase hover:bg-charcoal transition-colors rounded-sm"
          >
            Quick Add
          </button>
        </div>
      </div>

      <Link href={`/shop/${product.slug}`} className="block group/link">
        <h3 className="font-heading text-sm md:text-base mb-0.5 group-hover/link:opacity-60 transition-opacity duration-200">
          {product.name}
        </h3>
        <p className="text-[11px] text-charcoal/45 tracking-[0.12em] uppercase mb-1.5">{product.tagline}</p>
        <div className="flex items-center gap-2.5">
          <p className="font-body text-sm font-medium">${product.price.toLocaleString()}</p>
          {product.compareAtPrice && (
            <p className="text-xs text-charcoal/35 line-through">${product.compareAtPrice.toLocaleString()}</p>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
