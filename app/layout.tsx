import type React from "react"
import type { Metadata } from "next"
import { Poppins, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
})

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "VyomGarud - Redefining Aerial Supremacy",
  description: "Military-grade autonomous drone systems for precision, surveillance, and aerial innovation",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-background text-foreground`}>
        {/* Preload optimized GLB if present; harmless if 404 */}
        <link rel="preload" as="fetch" href="/models/buster_drone_opt.glb" crossOrigin="anonymous" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
