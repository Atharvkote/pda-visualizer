"use client"

import { memo } from "react"
import { type EdgeProps, getBezierPath, EdgeLabelRenderer } from "reactflow"
import { motion } from "framer-motion"

interface PDAEdgeData {
  read: string
  pop: string
  push: string
  isActive: boolean
}

export const PDAEdge = memo(
  ({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    data,
    markerEnd,
  }: EdgeProps<PDAEdgeData>) => {
    const [edgePath, labelX, labelY] = getBezierPath({
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
    })

    return (
      <>
        <motion.path
          id={id}
          style={{
            stroke: data?.isActive ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
            strokeWidth: data?.isActive ? 3 : 2,
          }}
          className="react-flow__edge-path"
          d={edgePath}
          markerEnd={markerEnd}
          animate={{
            stroke: data?.isActive ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
            strokeWidth: data?.isActive ? 3 : 2,
          }}
          transition={{ duration: 0.3 }}
        />

        <EdgeLabelRenderer>
          <motion.div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: "all",
            }}
            animate={{
              scale: data?.isActive ? 1.1 : 1,
              backgroundColor: data?.isActive ? "hsl(var(--primary) / 0.1)" : "hsl(var(--card))",
            }}
            transition={{ duration: 0.3 }}
            className="px-2 py-1 bg-card border border-border rounded text-xs font-mono shadow-sm"
          >
            <div className="text-center">
              <div className="flex items-center gap-1">
                <span className="text-accent">{data?.read}</span>
                <span className="text-muted-foreground">,</span>
                <span className="text-secondary-foreground">{data?.pop}</span>
                <span className="text-muted-foreground">→</span>
                <span className="text-accent-foreground">{data?.push}</span>
              </div>
            </div>
          </motion.div>
        </EdgeLabelRenderer>

        {/* Animated token for active transitions */}
        {data?.isActive && (
          <motion.circle
            r="4"
            fill="hsl(var(--primary))"
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{
              duration: 1,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            style={{
              offsetPath: `path('${edgePath}')`,
            }}
          />
        )}
      </>
    )
  },
)

PDAEdge.displayName = "PDAEdge"
