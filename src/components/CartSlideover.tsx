"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useCart } from "@/lib/cart-context"
import Link from "next/link"

const FREE_SHIPPING_THRESHOLD = 500

export default function CartSlideover() {
  const { state, toggleCart, removeItem, updateQuantity, totalPrice } = useCart()
  const remainingForFree = FREE_SHIPPING_THRESHOLD - totalPrice
  const progress = Math.min((totalPrice / FREE_SHIPPING_THRESHOLD) * 100, 100)

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-warm-white z-50 shadow-elevated flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 h-20 border-b border-border-light flex-shrink-0">
              <h2 className="font-heading text-lg">
                Cart
                {state.items.length > 0 && (
                  <span className="text-sm font-body text-charcoal/40 ml-1.5">({state.items.length})</span>
                )}
              </h2>
              <button
                onClick={toggleCart}
                className="text-xs tracking-[0.15em] uppercase text-charcoal/40 hover:text-charcoal transition-colors"
              >
                Close
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {state.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <div className="w-14 h-14 rounded-full bg-warm-sand/10 flex items-center justify-center mb-4">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9b396" strokeWidth="0.8">
                      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                    </svg>
                  </div>
                  <p className="text-charcoal/35 text-sm tracking-wider uppercase mb-6">Your cart is empty</p>
                  <Link
                    href="/shop"
                    onClick={toggleCart}
                    className="px-8 py-3 bg-charcoal text-warm-white text-xs tracking-[0.15em] uppercase hover:bg-charcoal/90 transition-colors rounded-sm"
                  >
                    Shop Now
                  </Link>
                </div>
              ) : (
                <>
                  {/* Free shipping progress */}
                  <div className="bg-warm-sand/5 border border-warm-sand/15 rounded-sm p-3.5 mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] tracking-wider uppercase text-charcoal/50">
                        {remainingForFree > 0
                          ? <>Add <span className="text-charcoal/70 font-medium">${remainingForFree.toLocaleString()}</span> for free shipping</>
                          : <span className="text-charcoal/70 font-medium">You get free shipping!</span>}
                      </span>
                    </div>
                    <div className="w-full h-1 bg-warm-sand/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-warm-sand/50 rounded-full"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    {state.items.map((item) => (
                      <div key={item.product.id} className="flex gap-4 pb-4 border-b border-border-subtle group">
                        <div className="w-20 h-24 rounded-sm flex-shrink-0 overflow-hidden relative bg-border-light shadow-soft">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/shop/${item.product.slug}`}
                            onClick={toggleCart}
                            className="font-heading text-sm hover:opacity-60 transition-opacity"
                          >
                            {item.product.name}
                          </Link>
                          {item.selectedFinish && (
                            <p className="text-[11px] text-charcoal/35 mt-0.5">Finish: {item.selectedFinish}</p>
                          )}
                          <p className="text-sm mt-1.5 font-medium">${item.product.price.toLocaleString()}</p>
                          <div className="flex items-center gap-3 mt-2.5">
                            <div className="flex items-center border border-border-light rounded-sm">
                              <button
                                onClick={() => {
                                  if (item.quantity <= 1) removeItem(item.product.id)
                                  else updateQuantity(item.product.id, item.quantity - 1)
                                }}
                                className="w-7 h-7 flex items-center justify-center text-xs hover:bg-border-light transition-colors"
                              >
                                −
                              </button>
                              <span className="w-7 text-center text-xs font-medium">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center text-xs hover:bg-border-light transition-colors"
                              >
                                +
                              </button>
                            </div>
                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="text-[11px] text-charcoal/35 hover:text-charcoal transition-colors tracking-wider uppercase"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            {state.items.length > 0 && (
              <div className="border-t border-border-light px-6 py-6 bg-warm-white flex-shrink-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-charcoal/60">Subtotal</span>
                  <span className="font-heading text-lg">${totalPrice.toLocaleString()}</span>
                </div>
                <p className="text-xs text-charcoal/30 mb-5">Shipping and taxes calculated at checkout</p>
                <Link
                  href="/checkout"
                  onClick={toggleCart}
                  className="block w-full py-3.5 bg-charcoal text-warm-white text-sm tracking-[0.15em] uppercase text-center hover:bg-charcoal/90 transition-colors rounded-sm"
                >
                  Checkout
                </Link>
                <Link
                  href="/cart"
                  onClick={toggleCart}
                  className="block w-full py-3 mt-2 text-sm tracking-[0.15em] uppercase text-center text-charcoal/45 hover:text-charcoal transition-colors border border-border-light hover:border-charcoal/20 rounded-sm"
                >
                  View Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
