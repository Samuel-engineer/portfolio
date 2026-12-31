"use client"
import type { ReactNode } from "react"
import { LazyMotion, domAnimation } from "framer-motion"

// Charge uniquement les fonctions d'animation utilisées (animate, hover, inView) : bundle plus léger que `motion`.
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  )
}
