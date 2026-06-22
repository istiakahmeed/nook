"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-border-light bg-warm-white mt-24">
      {/* Newsletter section */}
      <div className="border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 py-14 md:py-16">
          <div className="max-w-xl mx-auto text-center">
            <p className="text-[10px] tracking-[0.3em] uppercase text-warm-sand/70 mb-3">Stay Inspired</p>
            <h3 className="font-heading text-xl md:text-2xl text-charcoal mb-3">
              Join the Nook Journal
            </h3>
            <p className="text-sm text-charcoal/50 leading-relaxed mb-6">
              Quarterly stories on design, craftsmanship, and the art of living simply.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 text-sm border border-border-light bg-white outline-none focus:border-warm-sand/50 transition-colors duration-300 placeholder:text-charcoal/25"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-charcoal text-warm-white text-xs tracking-[0.15em] uppercase hover:bg-charcoal/90 transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <h3 className="font-heading text-lg text-charcoal mb-4 hover:opacity-70 transition-opacity">Nook</h3>
            </Link>
            <p className="text-sm text-charcoal/55 leading-relaxed max-w-xs">
              Premium home décor and furniture inspired by Japandi design philosophy.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-charcoal/40 mb-5">Shop</h4>
            <div className="flex flex-col gap-3">
              {["Living Room", "Bedroom", "Dining", "Kitchen"].map((room) => (
                <Link
                  key={room}
                  href={`/shop?room=${room.toLowerCase().replace(" ", "-")}`}
                  className="text-sm text-charcoal/55 hover:text-charcoal transition-colors duration-200"
                >
                  {room}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-charcoal/40 mb-5">Explore</h4>
            <div className="flex flex-col gap-3">
              <Link href="/rooms/living-room" className="text-sm text-charcoal/55 hover:text-charcoal transition-colors duration-200">
                Room Inspiration
              </Link>
              <Link href="/shop" className="text-sm text-charcoal/55 hover:text-charcoal transition-colors duration-200">
                New Arrivals
              </Link>
              <Link href="/wishlist" className="text-sm text-charcoal/55 hover:text-charcoal transition-colors duration-200">
                Wishlist
              </Link>
            </div>
          </div>
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-charcoal/40 mb-5">Support</h4>
            <div className="flex flex-col gap-3">
              <span className="text-sm text-charcoal/55 hover:text-charcoal transition-colors duration-200 cursor-default">Shipping & Returns</span>
              <span className="text-sm text-charcoal/55 hover:text-charcoal transition-colors duration-200 cursor-default">Contact</span>
              <span className="text-sm text-charcoal/55 hover:text-charcoal transition-colors duration-200 cursor-default">FAQ</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-charcoal/35">&copy; 2026 Nook. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-charcoal/30">Design in the spirit of Japandi</span>
            <span className="w-px h-3 bg-border-light" />
            <span className="text-xs text-charcoal/30">Quiet luxury for your home</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
