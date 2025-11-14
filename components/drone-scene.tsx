"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Bounds, useGLTF, AdaptiveDpr, Preload, Environment } from "@react-three/drei"
import { Box3, Vector3, Mesh, MeshStandardMaterial } from "three"
import type { Group } from "three"
import { Suspense, useEffect, useRef, useState } from "react"

type DroneModelProps = {
  modelPath: string
  autoRotateSpeed?: number
  scale?: [number, number, number]
  position?: [number, number, number]
  respectReducedMotion?: boolean
}

// Main model loader
function DroneModel({ modelPath, autoRotateSpeed = 0.1, scale = [1, 1, 1], position = [0, 0, 0], respectReducedMotion = true }: DroneModelProps) {
  const ref = useRef<Group | null>(null)
  const { scene } = useGLTF(modelPath)

  const [speed, setSpeed] = useState(autoRotateSpeed)

  // Normalize model: center at origin and scale to a consistent size
  useEffect(() => {
    try {
      const box = new Box3().setFromObject(scene as any)
      const size = new Vector3()
      box.getSize(size)
      const center = new Vector3()
      box.getCenter(center)
      scene.position.sub(center)
      const maxAxis = Math.max(size.x, size.y, size.z)
      const desired = 2.8 // world units to fit the hero nicely
      const factor = maxAxis > 0 ? desired / maxAxis : 1
      if (ref.current) {
        ref.current.scale.set(scale[0] * factor, scale[1] * factor, scale[2] * factor)
      }

      // Fallback material to guarantee visibility (non-destructive)
      scene.traverse((obj) => {
        const mesh = obj as unknown as Mesh
        if ((mesh as any).isMesh) {
          const m: any = mesh.material
          if (!m) {
            mesh.material = new MeshStandardMaterial({ color: 0xbadfff, metalness: 0.2, roughness: 0.6 })
          } else if (Array.isArray(m)) {
            m.forEach((mm: any, i: number) => {
              if (!mm) m[i] = new MeshStandardMaterial({ color: 0xbadfff, metalness: 0.2, roughness: 0.6 })
            })
          }
        }
      })
    } catch {}
  }, [scene, scale])

  useEffect(() => {
    if (!respectReducedMotion) return
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const handler = () => setSpeed(media.matches ? 0 : autoRotateSpeed)
    handler()
    media.addEventListener("change", handler)
    return () => media.removeEventListener("change", handler)
  }, [autoRotateSpeed, respectReducedMotion])

  // Subtle rotation animation
  useFrame((_, delta) => {
    if (ref.current && speed) ref.current.rotation.y += delta * speed
  })

  return (
    <group ref={ref} position={position}>
      <primitive object={scene} />
    </group>
  )
}

type BackgroundProps = {
  modelPath?: string
  cameraPosition?: [number, number, number]
  fov?: number
  scale?: [number, number, number]
  position?: [number, number, number]
  autoRotateSpeed?: number
}

// Background 3D scene wrapper
export function DroneSceneBackground({
  modelPath = "/models/buster_drone.glb",
  cameraPosition = [0, 1.2, 3.5],
  fov = 45,
  scale = [1, 1, 1],
  position = [0, 0, 0],
  autoRotateSpeed = 0.1,
}: BackgroundProps) {
  const [show3D, setShow3D] = useState(false)
  const [resolvedModel, setResolvedModel] = useState(modelPath)
  const [isMobile, setIsMobile] = useState(false)
  const [hadError, setHadError] = useState(false)

  // Avoid rendering 3D during SSR / hydrate phase
  useEffect(() => {
    let cancelled = false
    // Prefer optimized GLB if available, otherwise fallback
    const opt = modelPath.replace(/\.glb$/, "_opt.glb")

    async function chooseModel() {
      try {
        const res = await fetch(opt, { method: "HEAD" })
        if (cancelled) return
        setResolvedModel(res.ok ? opt : modelPath)
      } catch {
        if (cancelled) return
        setResolvedModel(modelPath)
      } finally {
        if (!cancelled) setShow3D(true)
      }
    }

    chooseModel()

    return () => {
      cancelled = true
    }
  }, [modelPath])

  // Detect mobile to reduce DPR and skip environment
  useEffect(() => {
    const check = () => setIsMobile(typeof window !== "undefined" && window.innerWidth < 640)
    check()
    window.addEventListener("resize", check)
    return () => window.removeEventListener("resize", check)
  }, [])

  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      {show3D && !hadError ? (
        <Canvas
          dpr={isMobile ? [1, 1.1] : [1, 1.25]}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
          camera={{ position: cameraPosition, fov }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0)
          }}
          style={{ background: "transparent" }}
        >
          <Suspense fallback={null}>
            <Bounds fit clip observe margin={1.2}>
              <DroneModel
                modelPath={resolvedModel}
                scale={scale}
                position={position}
                autoRotateSpeed={autoRotateSpeed}
                respectReducedMotion
              />
            </Bounds>
            {!isMobile && <Environment preset="studio" />}
            <Preload all />
          </Suspense>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 5]} intensity={1.4} />
          <AdaptiveDpr pixelated />
          {/* Optional fog for depth */}
          {/* <fog attach="fog" args={["#0d0d10", 10, 25]} /> */}
        </Canvas>
      ) : (
        <div className="w-full h-full bg-gradient-to-b from-orange-950 via-black to-black flex items-center justify-center">
          <span className="text-xs text-orange-300/80">3D background loading…</span>
        </div>
      )}
      {/* Gradient overlay to maintain readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/10 to-background/70" />
    </div>
  )
}

// Preload the models (optimized preferred)
useGLTF.preload("/models/buster_drone_opt.glb")
useGLTF.preload("/models/buster_drone.glb")

// Legacy export name (if something imports DroneScene)
export function DroneScene() {
  return <DroneSceneBackground />
}
