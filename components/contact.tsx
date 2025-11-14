"use client"

import type React from "react"
import { motion } from "framer-motion"
import { useState } from "react"

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    inquiryType: "general",
    question: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formState)
    setSubmitted(true)
    setFormState({
      name: "",
      email: "",
      phone: "",
      company: "",
      inquiryType: "general",
      question: "",
      message: "",
    })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const inquiryOptions = [
    { value: "general", label: "General Inquiry" },
    { value: "product", label: "Product Information" },
    { value: "demo", label: "Request Demo" },
    { value: "partnership", label: "Partnership Opportunity" },
    { value: "support", label: "Technical Support" },
  ]

  return (
    <section id="contact" className="py-20 sm:py-32 px-4 bg-background border-t border-cyan-400/10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-6">
            Learn More <span className="bg-gradient-to-r from-cyan-300 to-cyan-400 bg-clip-text text-transparent">About Us</span>
          </h2>
          <div className="max-w-3xl space-y-4 text-muted-foreground leading-relaxed font-light">
            <p>
              VyomGarud stands at the intersection of advanced robotics, artificial intelligence, and aerospace
              engineering. Our team of experts is dedicated to pushing the boundaries of autonomous drone technology to
              serve defense, disaster response, and critical infrastructure sectors.
            </p>
            <p>
              With a focus on innovation and reliability, we engineer systems that don't just fly—they think, learn, and
              adapt. Every system is built with military-grade precision and tested under the most demanding conditions.
            </p>
            <p>
              Have questions about our capabilities, want to schedule a demonstration, or interested in collaboration?
              Use the form below to share your inquiry, and our team will reach out to you promptly.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12"
        >
          {/* Left Column */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white">Your Information</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">Full Name *</label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="your name"
                  required
                  className="w-full px-4 py-3 bg-background border border-cyan-400/20 rounded-lg focus:border-cyan-400 focus:glow-cyan outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">Email Address *</label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 bg-background border border-cyan-400/20 rounded-lg focus:border-cyan-400 focus:glow-cyan outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">Phone Number</label>
                <input
                  type="tel"
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  placeholder="+91 XXXXXXXXXX"
                  className="w-full px-4 py-3 bg-background border border-cyan-400/20 rounded-lg focus:border-cyan-400 focus:glow-cyan outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">Company / Organization</label>
                <input
                  type="text"
                  value={formState.company}
                  onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                  placeholder="Your Company Name"
                  className="w-full px-4 py-3 bg-background border border-cyan-400/20 rounded-lg focus:border-cyan-400 focus:glow-cyan outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">Inquiry Type *</label>
                <select
                  value={formState.inquiryType}
                  onChange={(e) => setFormState({ ...formState, inquiryType: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-cyan-400/20 rounded-lg focus:border-cyan-400 focus:glow-cyan outline-none transition-all text-muted-foreground"
                >
                  {inquiryOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </form>
          </div>

          {/* Right Column */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white">Your Questions</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">What would you like to know? *</label>
                <textarea
                  value={formState.question}
                  onChange={(e) => setFormState({ ...formState, question: e.target.value })}
                  placeholder="e.g., What are your drone's flight endurance limits? Can they operate in adverse weather?"
                  rows={3}
                  required
                  className="w-full px-4 py-3 bg-background border border-cyan-400/20 rounded-lg focus:border-cyan-400 focus:glow-cyan outline-none transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-muted-foreground">Additional Details</label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell us more about your requirements, use case, or any specific concerns..."
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-cyan-400/20 rounded-lg focus:border-cyan-400 focus:glow-cyan outline-none transition-all resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-background rounded-lg font-semibold hover:shadow-lg glow-cyan transition-all"
              >
                {submitted ? "Message Sent!" : "Send Inquiry"}
              </motion.button>

              {submitted && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-cyan-400 text-sm text-center font-light">
                  Thank you! We'll get back to you soon.
                </motion.p>
              )}
            </form>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="p-6 glassmorphism border border-cyan-400/20 hover:border-cyan-400/50 transition-all glow-cyan hover:glow-cyan-lg">
            <h4 className="font-semibold text-white mb-2">Email</h4>
            <a href="mailto:info@vyomgarud.com" className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm">
              info@vyomgarud.com
            </a>
          </div>
          <div className="p-6 glassmorphism border border-cyan-400/20 hover:border-cyan-400/50 transition-all glow-cyan hover:glow-cyan-lg">
            <h4 className="font-semibold text-white mb-2">Phone</h4>
            <a href="tel:+918881444693" className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm">
              +91 8881444693
            </a>
          </div>
          <div className="p-6 glassmorphism border border-cyan-400/20 hover:border-cyan-400/50 transition-all glow-cyan hover:glow-cyan-lg">
            <h4 className="font-semibold text-white mb-2">Response Time</h4>
            <p className="text-muted-foreground text-sm">24-48 hours</p>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-cyan-400/10 text-center text-muted-foreground text-sm font-light"
        >
          <p>&copy; 2025 VyomGarud. Advanced Autonomous Drone Systems. All rights reserved.</p>
        </motion.div>
      </div>
    </section>
  )
}
