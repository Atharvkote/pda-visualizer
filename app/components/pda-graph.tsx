"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { usePDAStore } from "@/lib/pda-store"

interface NodePosition {
  x: number
  y: number
}

interface GraphNode {
  id: string
  label: string
  isAccepting: boolean
  isStart: boolean
  isActive: boolean
  position: NodePosition
}

interface GraphEdge {
  id: string
  from: string
  to: string
  read: string
  pop: string
  push: string
  isActive: boolean
}

export function PDAGraph() {
  const { pda, isSimulating, currentStep, executionSteps } = usePDAStore()
  const [nodes, setNodes] = useState<GraphNode[]>([])
  const [edges, setEdges] = useState<GraphEdge[]>([])
  const svgRef = useRef<SVGSVGElement>(null)

  // Convert PDA to graph nodes and edges
  useEffect(() => {
    if (!pda) return

    // Create nodes with automatic positioning
    const graphNodes: GraphNode[] = pda.states.map((state, index) => ({
      id: state.name,
      label: state.name,
      isAccepting: state.isAccepting,
      isStart: state.name === pda.startState,
      isActive: isSimulating && executionSteps[currentStep]?.currentState === state.name,
      position: {
        x: 150 + (index % 3) * 200,
        y: 100 + Math.floor(index / 3) * 150,
      },
    }))

    // Create edges
    const graphEdges: GraphEdge[] = pda.transitions.map((transition) => ({
      id: transition.id,
      from: transition.from,
      to: transition.to,
      read: transition.read,
      pop: transition.pop,
      push: transition.push,
      isActive: isSimulating && executionSteps[currentStep]?.transition?.id === transition.id,
    }))

    setNodes(graphNodes)
    setEdges(graphEdges)
  }, [pda, isSimulating, currentStep, executionSteps])

  const getNodePosition = (nodeId: string): NodePosition => {
    const node = nodes.find((n) => n.id === nodeId)
    return node?.position || { x: 0, y: 0 }
  }

  const calculateEdgePath = (fromId: string, toId: string): string => {
    const from = getNodePosition(fromId)
    const to = getNodePosition(toId)

    if (fromId === toId) {
      // Self-loop
      const loopRadius = 40
      const startX = from.x + 30
      const startY = from.y - 30
      return `M ${startX} ${startY} 
              A ${loopRadius} ${loopRadius} 0 1 1 ${startX + 1} ${startY}
              L ${from.x + 25} ${from.y - 25}`
    }

    // Calculate control points for curved edge
    const midX = (from.x + to.x) / 2
    const midY = (from.y + to.y) / 2
    const offset = 30

    // Perpendicular offset for curve
    const dx = to.x - from.x
    const dy = to.y - from.y
    const length = Math.sqrt(dx * dx + dy * dy)
    const unitX = -dy / length
    const unitY = dx / length

    const controlX = midX + unitX * offset
    const controlY = midY + unitY * offset

    return `M ${from.x} ${from.y} Q ${controlX} ${controlY} ${to.x} ${to.y}`
  }

  const calculateLabelPosition = (fromId: string, toId: string): NodePosition => {
    const from = getNodePosition(fromId)
    const to = getNodePosition(toId)

    if (fromId === toId) {
      return { x: from.x + 40, y: from.y - 50 }
    }

    const midX = (from.x + to.x) / 2
    const midY = (from.y + to.y) / 2
    const offset = 20

    const dx = to.x - from.x
    const dy = to.y - from.y
    const length = Math.sqrt(dx * dx + dy * dy)
    const unitX = -dy / length
    const unitY = dx / length

    return {
      x: midX + unitX * offset,
      y: midY + unitY * offset,
    }
  }

  if (!pda) {
    return (
      <div className="flex items-center justify-center h-96 text-black">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-dashed border-muted-foreground/50 flex items-center justify-center">
            <span className="text-2xl">📊</span>
          </div>
          <p>No PDA to visualize</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-96 border rounded-lg bg-background overflow-hidden">
      <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 800 400" className="w-full h-full">
        {/* Grid background */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1" />
          </pattern>

          {/* Arrow marker */}
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
          </marker>
        </defs>

        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Edges */}
        {edges.map((edge) => {
          const path = calculateEdgePath(edge.from, edge.to)
          const labelPos = calculateLabelPosition(edge.from, edge.to)

          return (
            <g key={edge.id}>
              {/* Edge path */}
              <motion.path
                d={path}
                fill="none"
                stroke={edge.isActive ? "#3b82f6" : "#6b7280"}
                strokeWidth={edge.isActive ? 3 : 2}
                markerEnd="url(#arrowhead)"
                animate={{
                  stroke: edge.isActive ? "#3b82f6" : "#6b7280",
                  strokeWidth: edge.isActive ? 3 : 2,
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Edge label */}
              <motion.g
                animate={{
                  scale: edge.isActive ? 1.1 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                <rect
                  x={labelPos.x - 25}
                  y={labelPos.y - 10}
                  width="50"
                  height="20"
                  fill={edge.isActive ? "#dbeafe" : "white"}
                  stroke="#000000"
                  rx="4"
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y + 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill="#00000"
                >
                  {edge.read},{edge.pop}→{edge.push}
                </text>
              </motion.g>

              {/* Animated token for active transitions */}
              {edge.isActive && (
                <motion.circle
                  r="4"
                  fill="#3b82f6"
                  initial={{ offsetDistance: "0%" }}
                  animate={{ offsetDistance: "100%" }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                  style={{
                    offsetPath: `path('${path}')`,
                  }}
                />
              )}
            </g>
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            {/* Start state arrow */}
            {node.isStart && (
              <motion.g initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <path
                  d={`M ${node.position.x - 50} ${node.position.y} L ${node.position.x - 35} ${node.position.y}`}
                  stroke="#00000"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
                <text x={node.position.x - 87} y={node.position.y + 4} fontSize="12" fill="currentColor">
                  Start
                </text>
              </motion.g>
            )}

            {/* Node circle */}
            <motion.circle
              cx={node.position.x}
              cy={node.position.y}
              r="30"
              fill={node.isActive ? "#dbeafe" : "#0a0a0a"}
              stroke={node.isActive ? "#3b82f6" : "#6b7280"}
              strokeWidth={node.isAccepting ? 4 : 2}
              animate={{
                scale: node.isActive ? 1.15 : 1,
                fill: node.isActive ? "#dbeafe" : "white",
                stroke: node.isActive ? "#3b82f6" : "#6b7280",
              }}
              transition={{ duration: 0.3 }}
            />

            {/* Double circle for accepting states */}
            {node.isAccepting && (
              <circle
                cx={node.position.x}
                cy={node.position.y}
                r="24"
                fill="none"
                stroke={node.isActive ? "#3b82f6" : "#6b7280"}
                strokeWidth="2"
              />
            )}

            {/* Node label */}
            <text
              x={node.position.x}
              y={node.position.y + 4}
              textAnchor="middle"
              fontSize="14"
              fontWeight="bold"
              fontFamily="monospace"
              fill="#00000"
            >
              {node.label}
            </text>

            {/* Active state glow */}
            {node.isActive && (
              <motion.circle
                cx={node.position.x}
                cy={node.position.y}
                r="35"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                opacity="0.5"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  )
}
