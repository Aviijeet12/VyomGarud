"use client"

import { motion } from "framer-motion"

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-32 px-4 bg-background overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl animate-float-ambient" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6">
            About <span className="bg-gradient-to-r from-cyan-300 to-cyan-400 bg-clip-text text-transparent">VyomGarud</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glassmorphism p-8 sm:p-12 mb-12 border-l-4 border-cyan-400 glow-cyan hover:glow-cyan-lg transition-all duration-300"
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-white">Our Mission</h3>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
            At VyomGarud, we engineer next-generation UAV systems that deliver intelligence, autonomy, and
            reliability—built for defense, disaster response, and aerial innovation.
          </p>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Every drone we build represents years of research, military-grade engineering, and an unwavering commitment
            to precision. We don't just create technology; we create solutions that matter.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "▹",
              title: "Precision Engineering",
              desc: "Military-grade accuracy and stability across all operational environments",
            },
            {
              icon: "◆",
              title: "Advanced Autonomy",
              desc: "AI-driven autonomous flight systems with self-learning capabilities",
            },
            {
              icon: "▪",
              title: "Uncompromising Reliability",
              desc: "99.9% uptime assurance for mission-critical operations",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glassmorphism p-8 hover:border-cyan-400/50 border border-cyan-400/20 transition-all duration-300 group glow-cyan hover:glow-cyan-lg"
              whileHover={{ y: -8 }}
            >
              <div className="text-4xl mb-4 text-cyan-400 group-hover:scale-125 transition-transform duration-300">{item.icon}</div>
              <h4 className="text-xl font-bold mb-3 text-white">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
