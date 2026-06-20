"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useWishlist } from "@/lib/wishlist-context"
import { useCart } from "@/lib/cart-context"

export default function WishlistPage() {
  const { items, removeItem } = useWishlist()
  const { addItem } = useCart()

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="mb-12"
      >
        <p className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-3">Your Collection</p>
        <h1 className="font-heading text-4xl md:text-5xl">Wishlist</h1>
        <p className="text-sm text-charcoal/40 mt-3">
          {items.length} saved piece{items.length !== 1 ? "s" : ""}
        </p>
      </motion.div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d4b896" strokeWidth="0.8" className="mx-auto mb-4">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <p className="text-charcoal/35 text-sm tracking-wider uppercase mb-6">Your wishlist is empty</p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-charcoal text-warm-white text-sm tracking-widest uppercase hover:bg-charcoal/90 transition-colors rounded-sm"
          >
            Discover Products
          </Link>
        </div>
      ) : (
        <div className="columns-2 md:columns-3 gap-5 space-y-5">
          {items.map((product, i) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
              className="break-inside-avoid"
            >
              <div className="bg-card-bg border border-border-light rounded-sm overflow-hidden group shadow-soft hover:shadow-card transition-shadow duration-300">
                {/* Image */}
                <div className="aspect-[4/5] bg-border-light relative overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Remove button */}
                  <button
                    onClick={() => removeItem(product.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-warm-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-warm-white transition-all shadow-sm hover:shadow-md opacity-0 group-hover:opacity-100"
                    aria-label="Remove from wishlist"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2b2b2b" strokeWidth="1.5">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>

                  {/* Mobile visible remove (always visible) */}
                  <button
                    onClick={() => removeItem(product.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-warm-white/90 flex items-center justify-center sm:hidden"
                    aria-label="Remove from wishlist"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2b2b2b" strokeWidth="1.5">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                {/* Info */}
                <div className="p-4">
                  <Link
                    href={`/shop/${product.slug}`}
                    className="font-heading text-sm hover:opacity-60 transition-opacity"
                  >
                    {product.name}
                  </Link>
                  <p className="text-[10px] text-charcoal/45 tracking-wider uppercase mt-0.5">
                    {product.tagline}
                  </p>
                  <p className="text-sm mt-2 font-medium">${product.price.toLocaleString()}</p>
                  <button
                    onClick={() => addItem(product)}
                    className="w-full mt-3 py-2.5 bg-charcoal text-warm-white text-[10px] tracking-[0.15em] uppercase hover:bg-charcoal/90 transition-colors rounded-sm"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
