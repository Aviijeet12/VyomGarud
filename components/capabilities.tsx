"use client"

import { motion } from "framer-motion"

export function Capabilities() {
  const capabilities = [
    {
      title: "Tactical Surveillance",
      desc: "Real-time reconnaissance with thermal and multi-spectral imaging. Extended range, low-noise operation.",
    },
    {
      title: "Autonomous Logistics",
      desc: "Fully autonomous cargo delivery systems with adaptive routing and obstacle avoidance.",
    },
    {
      title: "Swarm Operations",
      desc: "Multi-drone coordinated operations for large-scale coverage and distributed intelligence.",
    },
    {
      title: "Extended Range",
      desc: "Beyond-visual-line-of-sight (BVLOS) capabilities with redundant communication systems.",
    },
  ]

  return (
    <section id="capabilities" className="py-20 sm:py-32 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Core <span className="text-cyan-400">Capabilities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive solutions engineered for mission-critical performance
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 border border-cyan-400/20 rounded-lg hover:border-cyan-400/50 hover:bg-background/50 transition-all duration-300 group"
            >
              <h3 className="text-2xl font-semibold mb-3">{cap.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{cap.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
