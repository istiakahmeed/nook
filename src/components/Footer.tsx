import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-border-light bg-warm-white mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h3 className="font-heading text-lg mb-4">Nook</h3>
            <p className="text-sm text-charcoal/60 leading-relaxed">
              Premium home décor and furniture inspired by Japandi design philosophy.
            </p>
          </div>
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-4 text-charcoal/50">Shop</h4>
            <div className="flex flex-col gap-2">
              {["Living Room", "Bedroom", "Dining Room", "Kitchen"].map((room) => (
                <Link
                  key={room}
                  href={`/shop?room=${room.toLowerCase().replace(" ", "-")}`}
                  className="text-sm text-charcoal/60 hover:text-charcoal transition-colors"
                >
                  {room}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-4 text-charcoal/50">Explore</h4>
            <div className="flex flex-col gap-2">
              <Link href="/rooms/living-room" className="text-sm text-charcoal/60 hover:text-charcoal transition-colors">
                Room Inspiration
              </Link>
              <Link href="/shop" className="text-sm text-charcoal/60 hover:text-charcoal transition-colors">
                New Arrivals
              </Link>
              <Link href="/wishlist" className="text-sm text-charcoal/60 hover:text-charcoal transition-colors">
                Wishlist
              </Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-4 text-charcoal/50">Support</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-charcoal/60">Shipping & Returns</span>
              <span className="text-sm text-charcoal/60">Contact</span>
              <span className="text-sm text-charcoal/60">FAQ</span>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border-light flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-charcoal/40">&copy; 2026 Nook. All rights reserved.</p>
          <p className="text-xs text-charcoal/40">Designed in the spirit of Japandi.</p>
        </div>
      </div>
    </footer>
  )
}
