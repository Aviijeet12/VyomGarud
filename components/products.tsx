"use client"

import { motion } from "framer-motion"

export function Products() {
  const products = [
    {
      name: "Reconnaissance Drones",
      tagline: "High-altitude surveillance",
      desc: "Long-endurance surveillance systems with thermal and multi-spectral imaging for comprehensive reconnaissance.",
      image: "/military-surveillance-drone-reconnaissance.jpg",
      specs: ["50km Range", "4hr Flight", "360° Imaging"],
    },
    {
      name: "Tactical UAV Systems",
      tagline: "Combat-ready precision",
      desc: "Advanced tactical systems built for precision operations with real-time targeting and autonomous navigation.",
      image: "/tactical-military-drone-system.jpg",
      specs: ["Modular Design", "Real-time Analytics", "Encrypted Comms"],
    },
    {
      name: "Autonomous Logistics",
      tagline: "Intelligent delivery systems",
      desc: "Fully autonomous cargo delivery with adaptive routing, obstacle avoidance, and real-time tracking.",
      image: "/autonomous-cargo-delivery-drone.jpg",
      specs: ["Payload: 50kg", "Auto-routing", "100% Autonomous"],
    },
    {
      name: "Swarm Operations",
      tagline: "Multi-drone coordination",
      desc: "Coordinate multiple drones for large-scale operations with distributed intelligence and synchronized missions.",
      image: "/drone-swarm-formation-flight.jpg",
      specs: ["Up to 50 Drones", "Mesh Network", "AI Coordination"],
    },
  ]

  return (
    <section id="products" className="py-20 sm:py-32 px-4 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6">
            Our <span className="bg-gradient-to-r from-cyan-300 to-cyan-400 bg-clip-text text-transparent">Products</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-light">
            Comprehensive drone solutions engineered for every mission profile
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group glassmorphism overflow-hidden border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 glow-cyan hover:glow-cyan-lg"
              whileHover={{ y: -12 }}
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden bg-background">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              </div>

              {/* Product Info */}
              <div className="p-6 sm:p-8">
                <div className="mb-4">
                  <p className="text-cyan-400 text-sm font-semibold mb-2 tracking-widest uppercase">{product.tagline}</p>
                  <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-light">{product.desc}</p>

                {/* Specs */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.specs.map((spec, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-cyan-400/5 border border-cyan-400/30 text-cyan-300 text-xs font-medium rounded-lg hover:bg-cyan-400/10 transition-colors"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <button className="w-full px-4 py-3 bg-gradient-to-r from-cyan-400/10 to-cyan-600/10 border border-cyan-400/30 text-cyan-400 rounded-lg font-semibold hover:from-cyan-400/20 hover:to-cyan-600/20 hover:border-cyan-400/60 transition-all duration-300 glow-cyan">
                  Explore Product
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
