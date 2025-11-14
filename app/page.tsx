"use client"

import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Products } from "@/components/products"
import { Capabilities } from "@/components/capabilities"
import { Highlights } from "@/components/highlights"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="w-full bg-background">
      <Navigation />
      <Hero />
      <About />
      <Products />
      <Capabilities />
      <Highlights />
      <Contact />
    </main>
  )
}
