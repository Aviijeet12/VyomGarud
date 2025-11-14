"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Highlights", href: "#highlights" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-cyan-400/10 bg-background/50 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="flex-shrink-0">
            <a href="#" className="text-2xl font-black">
              <span className="text-white">Vyom</span>
              <span className="bg-gradient-to-r from-cyan-300 to-cyan-400 bg-clip-text text-transparent">Garud</span>
            </a>
          </motion.div>

          {/* Desktop Menu */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="hidden md:flex gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-muted-foreground hover:text-cyan-400 hover:bg-cyan-400/5 rounded-lg transition-all duration-200 text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-4 px-4 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-background rounded-lg text-sm font-semibold hover:shadow-lg glow-cyan transition-all"
            >
              Get Demo
            </motion.button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            <div className="space-y-1">
              <div className={`w-6 h-0.5 bg-foreground transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
              <div className={`w-6 h-0.5 bg-foreground ${isOpen ? "opacity-0" : ""}`} />
              <div className={`w-6 h-0.5 bg-foreground transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="md:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-2 text-muted-foreground hover:text-cyan-400 hover:bg-cyan-400/5 rounded-lg transition-all duration-200 text-sm"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button className="w-full mt-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-background rounded-lg text-sm font-semibold hover:shadow-lg glow-cyan transition-all">
              Get Demo
            </button>
          </motion.div>
        )}
      </div>
    </nav>
  )
}
