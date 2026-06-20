"use client"

import { useState } from "react"
import { use } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import ProductCard from "@/components/ProductCard"
import { getProductBySlug, getRelatedProducts } from "@/lib/data"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const product = getProductBySlug(slug)
  const { addItem } = useCart()
  const { isWishlisted, addItem: addWishlist, removeItem: removeWishlist } = useWishlist()
  const [selectedFinish, setSelectedFinish] = useState(product?.finishes[0] ?? "")
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="font-heading text-3xl mb-4">Product not found</h1>
        <Link href="/shop" className="text-sm tracking-widest uppercase text-charcoal/50 hover:text-charcoal">
          Back to Shop
        </Link>
      </div>
    )
  }

  const related = getRelatedProducts(product)
  const wishlisted = isWishlisted(product.id)

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-xs tracking-widest uppercase text-charcoal/40 mb-8"
      >
        <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
        <span className="text-charcoal/20">/</span>
        <Link href="/shop" className="hover:text-charcoal transition-colors">Shop</Link>
        <span className="text-charcoal/20">/</span>
        <span className="text-charcoal/70">{product.name}</span>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="relative aspect-[4/5] bg-border-light rounded-sm overflow-hidden mb-4">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImage}
                src={product.images[selectedImage]}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
          </div>
          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`w-20 h-20 rounded-sm overflow-hidden border-2 transition-colors relative ${
                  selectedImage === i ? "border-charcoal" : "border-transparent hover:border-charcoal/30"
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-2">{product.category}</p>
          <h1 className="font-heading text-3xl md:text-4xl mb-2">{product.name}</h1>
          <p className="text-sm text-charcoal/50 tracking-wider uppercase mb-6">{product.tagline}</p>
          <p className="font-heading text-2xl mb-6">${product.price.toLocaleString()}</p>
          <p className="text-sm text-charcoal/60 leading-relaxed mb-8">{product.description}</p>

          {/* Finish Selector */}
          {product.finishes.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xs tracking-[0.15em] uppercase text-charcoal/50 mb-3">
                Finish: <span className="text-charcoal font-medium">{selectedFinish}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.finishes.map((finish) => (
                  <button
                    key={finish}
                    onClick={() => setSelectedFinish(finish)}
                    className={`px-4 py-2 text-xs tracking-wider uppercase border transition-all duration-200 ${
                      selectedFinish === finish
                        ? "bg-charcoal text-warm-white border-charcoal"
                        : "border-border-light text-charcoal/60 hover:border-charcoal/30"
                    }`}
                  >
                    {finish}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Dimensions Diagram */}
          <div className="mb-8 border border-border-light rounded-sm p-6">
            <h3 className="text-xs tracking-[0.15em] uppercase text-charcoal/50 mb-4">Dimensions</h3>
            <svg viewBox="0 0 200 120" className="w-full max-w-xs mx-auto">
              <rect x="20" y="10" width="160" height="100" fill="none" stroke="#2b2b2b" strokeWidth="1" rx="2" />
              <line x1="20" y1="5" x2="20" y2="115" stroke="#2b2b2b" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="180" y1="5" x2="180" y2="115" stroke="#2b2b2b" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="15" y1="10" x2="205" y2="10" stroke="#2b2b2b" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="15" y1="110" x2="205" y2="110" stroke="#2b2b2b" strokeWidth="0.5" strokeDasharray="3 3" />
              <text x="100" y="130" textAnchor="middle" fontSize="10" fill="#2b2b2b">
                {product.dimensions.w}cm
              </text>
              <text x="215" y="65" textAnchor="start" fontSize="10" fill="#2b2b2b" transform="rotate(90,215,65)">
                {product.dimensions.h}cm
              </text>
              <text x="100" y="-5" textAnchor="middle" fontSize="9" fill="#8a8a8a">Top View</text>
              <text x="195" y="35" textAnchor="start" fontSize="9" fill="#8a8a8a">D: {product.dimensions.d}cm</text>
            </svg>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="border border-border-light rounded-sm p-4">
              <p className="text-[10px] tracking-[0.15em] uppercase text-charcoal/40 mb-1">Material</p>
              <p className="text-sm">{product.material}</p>
            </div>
            <div className="border border-border-light rounded-sm p-4">
              <p className="text-[10px] tracking-[0.15em] uppercase text-charcoal/40 mb-1">Weight</p>
              <p className="text-sm">{(product.weight / 1000).toFixed(1)} kg</p>
            </div>
            <div className="border border-border-light rounded-sm p-4">
              <p className="text-[10px] tracking-[0.15em] uppercase text-charcoal/40 mb-1">Assembly</p>
              <p className="text-sm">{product.assemblyRequired ? "Required" : "Not required"}</p>
            </div>
            <div className="border border-border-light rounded-sm p-4">
              <p className="text-[10px] tracking-[0.15em] uppercase text-charcoal/40 mb-1">Stock</p>
              <p className="text-sm">{product.inStock ? "In Stock" : "Made to Order"}</p>
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center border border-border-light rounded">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center text-sm hover:bg-border-light transition-colors"
              >
                -
              </button>
              <span className="w-10 text-center text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center text-sm hover:bg-border-light transition-colors"
              >
                +
              </button>
            </div>
            <button
              onClick={() => addItem(product, quantity, selectedFinish)}
              className="flex-1 py-3 bg-charcoal text-warm-white text-sm tracking-[0.15em] uppercase hover:bg-charcoal/90 transition-colors"
            >
              Add to Cart
            </button>
            <button
              onClick={() => (wishlisted ? removeWishlist(product.id) : addWishlist(product))}
              className="w-10 h-10 border border-border-light rounded flex items-center justify-center hover:border-charcoal/30 transition-colors flex-shrink-0"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill={wishlisted ? "#2b2b2b" : "none"}
                stroke="#2b2b2b"
                strokeWidth="1.5"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
          </div>

          {/* Delivery Estimator */}
          <div className="border border-border-light rounded-sm p-4 bg-warm-white">
            <div className="flex items-start gap-3">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d4b896" strokeWidth="1.5" className="mt-0.5 flex-shrink-0">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="9" y1="21" x2="9" y2="9" />
              </svg>
              <div>
                <h3 className="text-xs tracking-[0.15em] uppercase text-charcoal/50 mb-1">Delivery Estimate</h3>
                <p className="text-sm text-charcoal/60">
                  {product.inStock
                    ? "Ships within 5\u20137 business days. White glove delivery available."
                    : "Handcrafted to order. Ships in 8\u201310 weeks."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-2xl md:text-3xl mb-8">Works With</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Room Preview */}
      <section className="mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-2xl md:text-3xl mb-8">In the Room</h2>
          <div className="aspect-[16/9] bg-border-light rounded-sm relative overflow-hidden">
            <img
              src={product.images[0]}
              alt={`${product.name} in situ`}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex items-end p-8">
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-white/60 mb-1">Room Preview</p>
                <p className="font-heading text-xl text-white">{product.name} in situ</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
