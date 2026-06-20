"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Product } from "@/lib/types"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { isWishlisted, addItem: addWishlist, removeItem: removeWishlist } = useWishlist()
  const { addItem } = useCart()
  const wishlisted = isWishlisted(product.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group"
    >
      <div className="relative aspect-[4/5] rounded-sm overflow-hidden mb-4 bg-border-light">
        <img
          src={product.images[0]}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute top-0 left-0 right-0 p-4 flex items-start justify-between z-10">
          {product.newArrival && (
            <span className="px-3 py-1 bg-warm-white/90 backdrop-blur-sm text-charcoal text-[10px] tracking-widest uppercase font-medium">
              New
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault()
              wishlisted ? removeWishlist(product.id) : addWishlist(product)
            }}
            className="ml-auto w-8 h-8 rounded-full bg-warm-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-warm-white transition-colors shadow-sm"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill={wishlisted ? "#2b2b2b" : "none"}
              stroke="#2b2b2b"
              strokeWidth="1.5"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>

        {!product.inStock && (
          <div className="absolute inset-0 bg-warm-white/60 backdrop-blur-[2px] flex items-center justify-center z-10">
            <span className="text-xs tracking-widest uppercase text-charcoal/60">Made to Order</span>
          </div>
        )}
      </div>

      <Link href={`/shop/${product.slug}`} className="block">
        <h3 className="font-heading text-base mb-0.5 group-hover:opacity-60 transition-opacity">
          {product.name}
        </h3>
        <p className="text-xs text-charcoal/50 tracking-wider uppercase mb-1.5">{product.tagline}</p>
        <div className="flex items-center gap-2">
          <p className="font-body text-sm">${product.price.toLocaleString()}</p>
          {product.compareAtPrice && (
            <p className="text-xs text-charcoal/40 line-through">${product.compareAtPrice.toLocaleString()}</p>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
