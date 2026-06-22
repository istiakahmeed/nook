"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import Link from "next/link"
import { products } from "@/lib/data"
import { getMaterialImage } from "@/lib/images"

const materials = [
  {
    label: "Solid Oak",
    desc: "Sustainably sourced from Japan's ancient forests",
    detail: "Each plank is hand-selected for grain character, then cerused for a smooth, tactile finish that deepens with age.",
    product: products.find((p) => p.material.toLowerCase().includes("oak") && p.category === "Tables"),
    image: products.find((p) => p.material.toLowerCase().includes("oak"))?.images[0],
    slug: "/shop?material=oak",
  },
  {
    label: "Linen Blend",
    desc: "Premium European flax, woven in Kyoto",
    detail: "A proprietary weave that combines the breathability of linen with the durability of cotton. Naturally wrinkle-resistant.",
    product: products.find((p) => p.material.toLowerCase().includes("linen")),
    image: products.find((p) => p.material.toLowerCase().includes("linen"))?.images[0],
    slug: "/shop?material=linen",
  },
  {
    label: "Stoneware",
    desc: "Hand-thrown in Tokoname, Japan",
    detail: "Fired at 1280°C for three days, each piece develops unique glaze patterns. No two are exactly alike.",
    product: products.find((p) => p.category === "Decor" && p.material.toLowerCase().includes("ceramic")),
    image: products.find((p) => p.category === "Decor")?.images[0],
    slug: "/shop?material=stoneware&category=Decor",
  },
  {
    label: "Bouclé",
    desc: "Plush textured weave from Italy",
    detail: "A looped yarn technique creates dimension without weight. Soft to the touch yet structured enough for daily life.",
    product: products.find((p) => p.material.toLowerCase().includes("bouclé")),
    image: products.find((p) => p.material.toLowerCase().includes("bouclé"))?.images[0],
    slug: "/shop?material=boucle",
  },
]

export default function Craftsmanship() {
  const router = useRouter()
  return (
    <section className="py-28 md:py-36 relative overflow-hidden">
      <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-warm-sand/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] tracking-[0.25em] uppercase text-warm-sand mb-4"
          >
            Craftsmanship
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight"
          >
            Materials that
            <br />
            <span className="text-warm-sand">tell a story</span>
          </motion.h2>
        </motion.div>

        {/* Materials grid */}
        <div className="grid md:grid-cols-2 gap-5 md:gap-6 mb-16 lg:mb-20">
          {materials.map((mat, i) => (
            <motion.div
              key={mat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group"
            >
              <div
                onClick={() => router.push(mat.slug)}
                role="link"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter") router.push(mat.slug) }}
                className="block cursor-pointer"
              >
                <div className="relative rounded-sm overflow-hidden bg-border-light">
                  <div className="aspect-[16/9] md:aspect-[5/3] relative">
                    {/* Material image */}
                    <img
                      src={mat.image || getMaterialImage()}
                      alt={mat.label}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="noise-overlay absolute inset-0 opacity-20" />

                    {/* Product example thumbnail */}
                    {mat.product && (
                      <div className="absolute top-4 right-4 w-14 h-14 md:w-16 md:h-16 rounded-sm overflow-hidden border-2 border-white/20 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <img
                          src={mat.product.images[0]}
                          alt={mat.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Content overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                      <p className="font-heading text-lg md:text-xl text-white mb-1">{mat.label}</p>
                      <p className="text-[11px] md:text-xs text-white/50 tracking-wider uppercase leading-relaxed max-w-xs">
                        {mat.desc}
                      </p>
                    </div>
                  </div>

                  {/* Expanded detail panel */}
                  <div className="px-5 md:px-6 py-4 bg-warm-white border-x border-b border-border-light">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-charcoal/55 leading-relaxed line-clamp-2">
                          {mat.detail}
                        </p>
                      </div>
                      {mat.product && (
                        <div className="shrink-0 text-right hidden sm:block">
                          <p className="text-[10px] text-charcoal/35 tracking-wider uppercase">Featured</p>
                          <p className="text-xs font-heading text-charcoal/70">{mat.product.name}</p>
                          <p className="text-[11px] text-charcoal/40">${mat.product.price.toLocaleString()}</p>
                        </div>
                      )}
                    </div>
                    <div className="mt-3 pt-3 border-t border-border-subtle flex items-center justify-between">
                      <span className="text-[10px] tracking-[0.2em] uppercase text-charcoal/30 group-hover:text-charcoal/60 transition-colors">
                        Browse {mat.label} →
                      </span>
                      {mat.product && (
                        <Link
                          href={`/shop/${mat.product.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="text-[10px] tracking-[0.15em] uppercase text-charcoal/40 hover:text-charcoal transition-colors sm:hidden"
                        >
                          Shop {mat.product.name}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom editorial section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative grid md:grid-cols-3 gap-6 md:gap-8 items-center p-8 md:p-10 rounded-sm bg-warm-sand/5 border border-border-subtle"
        >
          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.3em] uppercase text-warm-sand mb-3">The Nook Difference</p>
            <p className="font-heading text-xl md:text-2xl leading-tight text-charcoal">
              Every piece is designed with intention.
              <br />
              <span className="text-charcoal/50">Every material chosen with care.</span>
            </p>
          </div>
          <div className="md:text-right">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2.5 px-6 py-3 bg-charcoal text-warm-white text-xs tracking-[0.15em] uppercase hover:bg-charcoal/90 transition-colors rounded-[2px]"
            >
              Explore Everything
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
