"use client"

import { memo } from "react"
import { Handle, Position, type NodeProps } from "reactflow"
import { motion } from "framer-motion"
import { CheckCircle, Play } from "lucide-react"

interface PDAStateNodeData {
  label: string
  isAccepting: boolean
  isStart: boolean
  isActive: boolean
}

export const PDAStateNode = memo(({ data }: NodeProps<PDAStateNodeData>) => {
  return (
    <motion.div
      animate={{
        scale: data.isActive ? 1.15 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="relative"
    >
      <Handle type="target" position={Position.Top} className="w-2 h-2" />
      <Handle type="source" position={Position.Bottom} className="w-2 h-2" />
      <Handle type="target" position={Position.Left} className="w-2 h-2" />
      <Handle type="source" position={Position.Right} className="w-2 h-2" />

      <motion.div
        className={`
          w-16 h-16 rounded-full border-2 flex items-center justify-center font-mono text-sm font-semibold relative
          ${data.isActive ? "border-primary bg-primary/10 text-primary" : "border-muted-foreground bg-card text-foreground"}
          ${data.isAccepting ? "border-double border-4" : ""}
        `}
        animate={{
          boxShadow: data.isActive
            ? ["0 0 0 0 rgba(59, 130, 246, 0.4)", "0 0 0 10px rgba(59, 130, 246, 0)", "0 0 0 0 rgba(59, 130, 246, 0.4)"]
            : "0 2px 4px rgba(0,0,0,0.1)",
        }}
        transition={{
          duration: 1.5,
          repeat: data.isActive ? Number.POSITIVE_INFINITY : 0,
          ease: "easeInOut",
        }}
      >
        {data.label}

        {/* Start state indicator */}
        {data.isStart && (
          <motion.div
            className="absolute -left-8 top-1/2 transform -translate-y-1/2"
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Play className="w-4 h-4 text-primary fill-current" />
          </motion.div>
        )}

        {/* Accepting state indicator */}
        {data.isAccepting && (
          <motion.div
            className="absolute -top-2 -right-2"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              delay: 0.2,
            }}
          >
            <CheckCircle className="w-5 h-5 text-primary fill-current bg-white rounded-full" />
          </motion.div>
        )}

        {/* Active state glow effect */}
        {data.isActive && (
          <>
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-primary"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.8, 0, 0.8],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute inset-0 rounded-full bg-primary"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0, 0.3],
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.5,
              }}
            />
          </>
        )}
      </motion.div>
    </motion.div>
  )
})

PDAStateNode.displayName = "PDAStateNode"
