"use client"

import { motion } from "framer-motion"
import { useCart } from "@/lib/cart-context"
import Link from "next/link"

const steps = ["Contact", "Shipping", "Payment"]

export default function CheckoutPage() {
  const { totalPrice } = useCart()

  return (
    <div className="max-w-5xl mx-auto px-6 pt-20 pb-12 md:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="mb-12"
      >
        <p className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-3">Secure Checkout</p>
        <h1 className="font-heading text-4xl md:text-5xl">Checkout</h1>
      </motion.div>

      {/* Step indicator */}
      <div className="hidden sm:flex items-center justify-center gap-0 mb-14">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center">
            <div className={`flex items-center gap-2.5 px-5 py-2 rounded-full ${
              i <= 0 ? "bg-charcoal/5" : ""
            }`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium tracking-wider ${
                i < 0
                  ? "bg-charcoal text-warm-white"
                  : i === 0
                    ? "bg-charcoal text-warm-white"
                    : "bg-border-light text-charcoal/40"
              }`}>
                {i + 1}
              </span>
              <span className={`text-[11px] tracking-[0.15em] uppercase ${
                i === 0 ? "text-charcoal font-medium" : "text-charcoal/35"
              }`}>
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="w-12 h-px bg-border-light" />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3 space-y-10">
          {/* Contact */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="font-heading text-lg mb-5 pb-3 border-b border-border-subtle">Contact</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">Email address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25"
                />
              </div>
            </div>
          </motion.section>

          {/* Shipping */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h2 className="font-heading text-lg mb-5 pb-3 border-b border-border-subtle">Shipping</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">First name</label>
                  <input type="text" placeholder="First name" className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">Last name</label>
                  <input type="text" placeholder="Last name" className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
                </div>
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">Address</label>
                <input type="text" placeholder="Street address" className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">Apartment (optional)</label>
                <input type="text" placeholder="Apt, suite, unit, etc." className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">City</label>
                  <input type="text" placeholder="City" className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">State</label>
                  <input type="text" placeholder="State" className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">ZIP code</label>
                  <input type="text" placeholder="ZIP" className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
                </div>
              </div>
            </div>
          </motion.section>

          {/* Payment */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-heading text-lg mb-5 pb-3 border-b border-border-subtle">Payment</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">Card number</label>
                <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">Expiry date</label>
                  <input type="text" placeholder="MM / YY" className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-charcoal/50 mb-2">CVC</label>
                  <input type="text" placeholder="..." className="w-full px-4 py-3 border border-border-light bg-transparent text-sm rounded-sm focus:outline-none focus:border-charcoal/40 focus:ring-1 focus:ring-charcoal/10 transition-all placeholder:text-charcoal/25" />
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="sticky top-28"
          >
            <div className="border border-border-light rounded-sm p-6 shadow-soft">
              <h2 className="font-heading text-lg mb-6 pb-4 border-b border-border-subtle">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-charcoal/60">Subtotal</span>
                  <span className="font-medium">${totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal/60">Shipping</span>
                  <span className="text-charcoal/40 text-xs">Calculated at next step</span>
                </div>
                <div className="flex justify-between pt-3 mt-3 border-t border-border-subtle">
                  <span className="font-heading">Total</span>
                  <span className="font-heading text-lg">${totalPrice.toLocaleString()}</span>
                </div>
              </div>
              <button className="w-full mt-6 py-3.5 bg-charcoal text-warm-white text-sm tracking-[0.15em] uppercase hover:bg-charcoal/90 transition-colors rounded-sm">
                Place Order
              </button>
              <p className="text-[10px] text-charcoal/30 text-center mt-3 tracking-wider flex items-center justify-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
                Secured with SSL encryption
              </p>
              <Link
                href="/cart"
                className="block w-full mt-3 py-2.5 text-xs tracking-widest uppercase text-center text-charcoal/40 hover:text-charcoal transition-colors border border-transparent hover:border-border-light rounded-sm"
              >
                ← Back to Cart
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
