"use client"

import { useState } from "react"
import { use } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import ProductCard from "@/components/ProductCard"
import { getProductBySlug, getRelatedProducts, roomScenes } from "@/lib/data"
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
  const [activeTab, setActiveTab] = useState<"details" | "shipping">("details")

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        <h1 className="font-heading text-3xl mb-4">Product not found</h1>
        <Link href="/shop" className="text-sm tracking-widest uppercase text-charcoal/50 hover:text-charcoal link-underline">
          Back to Shop
        </Link>
      </div>
    )
  }

  const related = getRelatedProducts(product)
  const wishlisted = isWishlisted(product.id)
  const inRoomImage = roomScenes.find((s) =>
    s.hotspots.some((h) => h.productId === product.id)
  )?.image ?? product.images[product.images.length - 1]

  return (
    <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2.5 text-[11px] tracking-widest uppercase text-charcoal/35 mb-10">
        <Link href="/" className="hover:text-charcoal/70 transition-colors">Home</Link>
        <span className="text-charcoal/15">/</span>
        <Link href="/shop" className="hover:text-charcoal/70 transition-colors">Shop</Link>
        <span className="text-charcoal/15">/</span>
        <span className="text-charcoal/60 truncate">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-[4/5] bg-border-light rounded-sm overflow-hidden shadow-card">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImage}
                src={product.images[selectedImage]}
                alt={product.name}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/8 to-transparent pointer-events-none" />

            {product.newArrival && (
              <span className="absolute top-5 left-5 px-3 py-1.5 bg-warm-white/95 backdrop-blur-sm text-charcoal text-[10px] tracking-[0.15em] uppercase font-medium rounded-sm shadow-xs">
                New Arrival
              </span>
            )}

            {!product.inStock && (
              <span className="absolute top-5 right-5 px-3 py-1.5 bg-charcoal/80 backdrop-blur-sm text-warm-white text-[10px] tracking-[0.15em] uppercase rounded-sm">
                Made to Order
              </span>
            )}
          </div>

          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`w-20 h-20 rounded-sm overflow-hidden border-2 transition-all duration-200 relative flex-shrink-0 ${
                  selectedImage === i
                    ? "border-charcoal shadow-sm"
                    : "border-transparent hover:border-charcoal/20"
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
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-3">{product.category}</p>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl mb-2 leading-tight">{product.name}</h1>
            <p className="text-sm text-charcoal/45 tracking-wider uppercase mb-6">{product.tagline}</p>

            <div className="flex items-baseline gap-3 mb-8">
              <p className="font-heading text-2xl">${product.price.toLocaleString()}</p>
              {product.compareAtPrice && (
                <p className="text-sm text-charcoal/35 line-through">${product.compareAtPrice.toLocaleString()}</p>
              )}
            </div>

            <p className="text-sm text-charcoal/60 leading-relaxed mb-10">{product.description}</p>
          </motion.div>

          {/* Finish Selector */}
          {product.finishes.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-8"
            >
              <h3 className="text-xs tracking-[0.2em] uppercase text-charcoal/50 mb-3.5">
                Finish: <span className="text-charcoal font-medium">{selectedFinish}</span>
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {product.finishes.map((finish) => (
                  <button
                    key={finish}
                    onClick={() => setSelectedFinish(finish)}
                    className={`px-4 py-2 text-xs tracking-wider uppercase border transition-all duration-200 rounded-sm ${
                      selectedFinish === finish
                        ? "bg-charcoal text-warm-white border-charcoal shadow-sm"
                        : "border-border-light text-charcoal/55 hover:border-charcoal/30 hover:text-charcoal/80 bg-transparent"
                    }`}
                  >
                    {finish}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Dimensions & Specs Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mb-8"
          >
            <div className="flex gap-0 border-b border-border-light">
              <button
                onClick={() => setActiveTab("details")}
                className={`relative px-6 py-3 text-[11px] tracking-[0.2em] uppercase transition-colors ${
                  activeTab === "details" ? "text-charcoal" : "text-charcoal/40 hover:text-charcoal/70"
                }`}
              >
                Details
                {activeTab === "details" && (
                  <motion.span layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-px bg-charcoal" />
                )}
              </button>
              <button
                onClick={() => setActiveTab("shipping")}
                className={`relative px-6 py-3 text-[11px] tracking-[0.2em] uppercase transition-colors ${
                  activeTab === "shipping" ? "text-charcoal" : "text-charcoal/40 hover:text-charcoal/70"
                }`}
              >
                Shipping
                {activeTab === "shipping" && (
                  <motion.span layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-px bg-charcoal" />
                )}
              </button>
            </div>

            <div className="border-x border-border-light border-b rounded-b-sm">
              <AnimatePresence mode="wait">
                {activeTab === "details" ? (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-5 space-y-4"
                  >
                    <svg viewBox="0 0 200 110" className="w-full max-w-[200px] mx-auto mb-4">
                      <rect x="20" y="10" width="160" height="90" fill="none" stroke="#2b2b2b" strokeWidth="0.8" rx="2" />
                      <line x1="20" y1="5" x2="20" y2="105" stroke="#2b2b2b" strokeWidth="0.4" strokeDasharray="2 3" />
                      <line x1="180" y1="5" x2="180" y2="105" stroke="#2b2b2b" strokeWidth="0.4" strokeDasharray="2 3" />
                      <line x1="15" y1="10" x2="205" y2="10" stroke="#2b2b2b" strokeWidth="0.4" strokeDasharray="2 3" />
                      <line x1="15" y1="100" x2="205" y2="100" stroke="#2b2b2b" strokeWidth="0.4" strokeDasharray="2 3" />
                      <text x="100" y="120" textAnchor="middle" fontSize="9" fill="#2b2b2b">{product.dimensions.w}cm</text>
                      <text x="215" y="60" textAnchor="start" fontSize="9" fill="#2b2b2b" transform="rotate(90,215,60)">{product.dimensions.h}cm</text>
                      <text x="100" y="-5" textAnchor="middle" fontSize="8" fill="#8a8a8a">Top View</text>
                      <text x="195" y="35" textAnchor="start" fontSize="8" fill="#8a8a8a">D: {product.dimensions.d}cm</text>
                    </svg>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center justify-between py-2 border-b border-border-subtle">
                        <span className="text-charcoal/50 text-xs">Material</span>
                        <span className="text-xs font-medium text-right">{product.material}</span>
                      </div>
                      <div className="flex items-center justify-between py-2 border-b border-border-subtle">
                        <span className="text-charcoal/50 text-xs">Weight</span>
                        <span className="text-xs font-medium">{(product.weight / 1000).toFixed(1)} kg</span>
                      </div>
                      <div className="flex items-center justify-between py-2 border-b border-border-subtle">
                        <span className="text-charcoal/50 text-xs">Assembly</span>
                        <span className="text-xs font-medium">{product.assemblyRequired ? "Required" : "Not required"}</span>
                      </div>
                      <div className="flex items-center justify-between py-2 border-b border-border-subtle">
                        <span className="text-charcoal/50 text-xs">Stock</span>
                        <span className="text-xs font-medium">{product.inStock ? "In Stock" : "Made to Order"}</span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="shipping"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-5"
                  >
                    <div className="space-y-4 text-sm">
                      <div className="flex gap-3">
                        <div className="w-9 h-9 rounded-full bg-warm-sand/10 flex items-center justify-center flex-shrink-0">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9b396" strokeWidth="1.5">
                            <rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-medium mb-0.5">Delivery</p>
                          <p className="text-xs text-charcoal/50">
                            {product.inStock
                              ? "Ships within 5–7 business days via white glove delivery."
                              : "Handcrafted to order. Ships in 8–10 weeks."}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-9 h-9 rounded-full bg-warm-sand/10 flex items-center justify-center flex-shrink-0">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9b396" strokeWidth="1.5">
                            <path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z" /><circle cx="12" cy="10" r="3" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-medium mb-0.5">White Glove</p>
                          <p className="text-xs text-charcoal/50">In-room delivery, assembly, and packaging removal included.</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="w-9 h-9 rounded-full bg-warm-sand/10 flex items-center justify-center flex-shrink-0">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9b396" strokeWidth="1.5">
                            <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-medium mb-0.5">Returns</p>
                          <p className="text-xs text-charcoal/50">Free returns within 30 days of delivery.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Quantity & Add to Cart */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-stretch gap-3 mb-4"
          >
            <div className="flex items-center border border-border-light rounded-sm">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-11 h-11 flex items-center justify-center text-sm hover:bg-border-light transition-colors"
              >
                −
              </button>
              <span className="w-10 text-center text-sm font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-11 h-11 flex items-center justify-center text-sm hover:bg-border-light transition-colors"
              >
                +
              </button>
            </div>
            <button
              onClick={() => addItem(product, quantity, selectedFinish)}
              className="flex-1 py-3 bg-charcoal text-warm-white text-sm tracking-[0.15em] uppercase hover:bg-charcoal/90 transition-colors rounded-sm"
            >
              Add to Cart — ${(product.price * quantity).toLocaleString()}
            </button>
            <button
              onClick={() => (wishlisted ? removeWishlist(product.id) : addWishlist(product))}
              className="w-11 h-11 border border-border-light rounded-sm flex items-center justify-center hover:border-charcoal/30 transition-all flex-shrink-0"
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill={wishlisted ? "#2b2b2b" : "none"}
                stroke="#2b2b2b"
                strokeWidth="1.5"
                className="transition-transform duration-200 hover:scale-110"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
          </motion.div>

          {/* Trust markers */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-charcoal/40 tracking-wider uppercase"
          >
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9b396" strokeWidth="1.5" className="flex-shrink-0">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Free shipping over $500
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9b396" strokeWidth="1.5" className="flex-shrink-0">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              30-day returns
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9b396" strokeWidth="1.5" className="flex-shrink-0">
                <path d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z" />
              </svg>
              White glove delivery
            </span>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-3">Companion Pieces</p>
                <h2 className="font-heading text-2xl md:text-3xl">Works With</h2>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Room Preview */}
      <section className="mt-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="mb-8">
            <p className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-3">Visualize</p>
            <h2 className="font-heading text-2xl md:text-3xl">In the Room</h2>
          </div>
          <div className="aspect-[16/9] bg-border-light rounded-sm relative overflow-hidden shadow-card">
            <img
              src={inRoomImage}
              alt={`${product.name} in situ`}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
              <p className="text-xs tracking-[0.2em] uppercase text-white/50 mb-1">Room Preview</p>
              <p className="font-heading text-xl md:text-2xl text-white">{product.name} in situ</p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
