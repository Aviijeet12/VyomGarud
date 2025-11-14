"use client"

import { motion } from "framer-motion"

export function Highlights() {
  const highlights = [
    {
      stat: "99.8%",
      label: "Flight Accuracy",
      desc: "Military-grade precision and stability in all conditions",
      icon: "✓",
    },
    {
      stat: "256-bit",
      label: "Military Encryption",
      desc: "AES-256 encryption for all communications and data",
      icon: "▪",
    },
    {
      stat: "v4.0",
      label: "AI Control System",
      desc: "Advanced autonomous decision-making with machine learning",
      icon: "◆",
    },
  ]

  const CounterAnimation = ({ value }: { value: string }) => {
    const isNumeric = /^\d+/.test(value)

    if (!isNumeric) {
      return <span>{value}</span>
    }

    const numericPart = value.match(/\d+/)?.[0] || "0"

    return (
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
          viewport={{ once: true }}
        >
          {value}
        </motion.span>
      </motion.span>
    )
  }

  return (
    <section id="highlights" className="py-20 sm:py-32 px-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl animate-float-ambient" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6">
            Why Choose <span className="bg-gradient-to-r from-cyan-300 to-cyan-400 bg-clip-text text-transparent">VyomGarud</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-light">
            Proven excellence across critical performance metrics
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative p-8 sm:p-10 rounded-2xl border border-cyan-400/20 glassmorphism hover:border-cyan-400/50 transition-all duration-300 glow-cyan hover:glow-cyan-xl">
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative">
                  <div className="text-5xl mb-4 text-cyan-400 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>

                  <div className="text-6xl sm:text-7xl font-black mb-2 bg-gradient-to-r from-cyan-300 via-cyan-400 to-cyan-500 bg-clip-text text-transparent">
                    <CounterAnimation value={item.stat} />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">{item.label}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
