"use client"

import { useEffect, useRef, useState } from "react"

export type VideoBackgroundProps = {
  src?: string
  poster?: string
  className?: string
}

export function VideoBackground({ src = "/videos/hero.mp4", poster, className = "" }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [canPlay, setCanPlay] = useState(true)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onError = () => setCanPlay(false)
    v.addEventListener("error", onError)
    return () => v.removeEventListener("error", onError)
  }, [])

  if (!canPlay) return null

  return (
    <div className={`absolute inset-0 -z-20 ${className}`} aria-hidden="true">
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={poster}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  )
}
