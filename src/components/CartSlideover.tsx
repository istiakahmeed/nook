"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useCart } from "@/lib/cart-context"
import Link from "next/link"

export default function CartSlideover() {
  const { state, toggleCart, removeItem, updateQuantity, totalPrice } = useCart()

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/20 z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-warm-white z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-border-light">
              <h2 className="font-heading text-lg">Cart ({state.items.length})</h2>
              <button onClick={toggleCart} className="text-sm tracking-widest uppercase text-charcoal/50 hover:text-charcoal transition-colors">
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {state.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d4b896" strokeWidth="1" className="mb-4">
                    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                  </svg>
                  <p className="text-charcoal/40 text-sm tracking-wider uppercase">Your cart is empty</p>
                  <Link
                    href="/shop"
                    onClick={toggleCart}
                    className="inline-block mt-6 px-8 py-3 bg-charcoal text-warm-white text-sm tracking-widest uppercase hover:bg-charcoal/90 transition-colors"
                  >
                    Shop Now
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {state.items.map((item) => (
                    <div key={item.product.id} className="flex gap-4 pb-5 border-b border-border-light">
                      <div className="w-20 h-24 bg-border-light rounded-sm flex-shrink-0 overflow-hidden relative">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="absolute inset-0 w-full h-full object-cover"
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
                          <p className="text-xs text-charcoal/40 mt-0.5">Finish: {item.selectedFinish}</p>
                        )}
                        <p className="text-sm mt-1">${item.product.price.toLocaleString()}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-border-light rounded">
                            <button
                              onClick={() => {
                                if (item.quantity <= 1) {
                                  removeItem(item.product.id)
                                } else {
                                  updateQuantity(item.product.id, item.quantity - 1)
                                }
                              }}
                              className="w-7 h-7 flex items-center justify-center text-xs hover:bg-border-light transition-colors"
                            >
                              -
                            </button>
                            <span className="w-7 text-center text-xs">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center text-xs hover:bg-border-light transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-xs text-charcoal/40 hover:text-charcoal transition-colors tracking-wider uppercase"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {state.items.length > 0 && (
              <div className="border-t border-border-light px-6 py-6 bg-warm-white">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-charcoal/60">Subtotal</span>
                  <span className="font-heading text-lg">${totalPrice.toLocaleString()}</span>
                </div>
                <p className="text-xs text-charcoal/40 mb-5">Shipping calculated at checkout</p>
                <Link
                  href="/checkout"
                  onClick={toggleCart}
                  className="block w-full py-3 bg-charcoal text-warm-white text-sm tracking-widest uppercase text-center hover:bg-charcoal/90 transition-colors"
                >
                  Checkout
                </Link>
                <Link
                  href="/cart"
                  onClick={toggleCart}
                  className="block w-full py-3 mt-2 text-sm tracking-widest uppercase text-center text-charcoal/50 hover:text-charcoal transition-colors border border-border-light hover:border-charcoal/30"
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
