"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface TransitionTokenProps {
  isActive: boolean
  edgePath: string
  duration?: number
}

export function TransitionToken({ isActive, edgePath, duration = 2 }: TransitionTokenProps) {
  const [key, setKey] = useState(0)

  useEffect(() => {
    if (isActive) {
      setKey((prev) => prev + 1)
    }
  }, [isActive])

  if (!isActive) return null

  return (
    <motion.circle
      key={key}
      r="6"
      fill="#3b82f6"
      className="drop-shadow-lg"
      initial={{ offsetDistance: "0%" }}
      animate={{ offsetDistance: "100%" }}
      transition={{
        duration,
        ease: "easeInOut",
        repeat: 0,
      }}
      style={{
        offsetPath: `path('${edgePath}')`,
        filter: "drop-shadow(0 2px 4px rgba(59, 130, 246, 0.3))",
      }}
    />
  )
}
