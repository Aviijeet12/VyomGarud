"use client"

import { motion } from "framer-motion"
import { DroneSceneBackground } from "./drone-scene"

export function Hero() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden pt-20 flex items-center justify-center">
      {/* 3D Background only - ensures the model is visible */}
      <DroneSceneBackground />

      {/* Content */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="space-y-8">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }}>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-4">
              <span className="text-white">Vyom</span>
              <motion.span
                className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-cyan-500 bg-clip-text text-transparent animate-gradient ml-2"
                animate={{ opacity: [1, 0.8, 1] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              >
                Garud
              </motion.span>
            </h1>
          </motion.div>

          <motion.p
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white bg-gradient-to-r from-cyan-300 to-cyan-400 bg-clip-text text-transparent mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Redefining Aerial Supremacy
          </motion.p>

          <motion.p
            className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Military-grade autonomous drone systems engineered for precision, reliability, and intelligence. From tactical
            surveillance to autonomous logistics—VyomGarud powers the future of aerial operations.
          </motion.p>

          <motion.div
            className="flex gap-4 justify-center flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-background rounded-xl font-bold hover:shadow-lg glow-cyan transition-all duration-300 transform"
            >
              Explore Systems
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 rounded-xl font-bold hover:bg-cyan-400/10 transition-all duration-300 hover:glow-cyan backdrop-blur-sm"
            >
              Request Demo
            </motion.button>
          </motion.div>

          <motion.div
            className="grid grid-cols-3 gap-6 mt-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {[
              { label: "Flight Hours", value: "10K+" },
              { label: "Success Rate", value: "99.8%" },
              { label: "Global Reach", value: "50+" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="p-4 glassmorphism hover:border-cyan-400/50 border border-cyan-400/20 transition-all duration-300 group glow-cyan hover:glow-cyan-lg"
                whileHover={{ y: -5 }}
              >
                <p className="text-2xl font-bold bg-gradient-to-r from-cyan-300 to-cyan-400 bg-clip-text text-transparent group-hover:animate-shimmer">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
      >
        <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex items-center justify-center glow-cyan">
          <motion.div className="w-1 h-2 bg-cyan-400 rounded-full" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }} />
        </div>
      </motion.div>
    </section>
  )
}
