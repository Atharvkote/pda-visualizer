"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Slack as Stack } from "lucide-react"

interface StackVisualizationProps {
  stack: string[]
  isSimulating: boolean
}

export function StackVisualization({ stack, isSimulating }: StackVisualizationProps) {
  return (
    <div className="rounded-xl border-2 border-[#8b5cf6]/20 bg-black p-4 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <motion.div
          animate={{
            rotate: isSimulating ? [0, 5, -5, 0] : 0,
          }}
          transition={{
            duration: 2,
            repeat: isSimulating ? Number.POSITIVE_INFINITY : 0,
            repeatDelay: 1,
          }}
          className="p-2 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4]"
        >
          <Stack className="w-4 h-4 text-white" />
        </motion.div>
        <h3 className="text-sm font-semibold text-white">Stack</h3>
      </div>

      <div className="space-y-2">
        <motion.div
          className="text-xs text-gray-400 text-center mb-2"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{
            duration: 2,
            repeat: isSimulating ? Number.POSITIVE_INFINITY : 0,
            repeatDelay: 1,
          }}
        >
          Top
        </motion.div>

        <div className="min-h-[200px] flex flex-col-reverse gap-1 p-2 border-2 border-dashed border-[#8b5cf6]/30 rounded-lg bg-black/20 relative overflow-hidden">
          <AnimatePresence mode="popLayout">
            {stack.map((symbol, index) => (
              <motion.div
                key={`${symbol}-${index}-${stack.length}`}
                layout
                initial={{
                  opacity: 0,
                  y: 30,
                  scale: 0.8,
                  rotateX: -90,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  rotateX: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -30,
                  scale: 0.8,
                  rotateX: 90,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                  duration: 0.4,
                }}
                className="flex justify-center"
              >
                <motion.div
                  animate={{
                    scale: index === stack.length - 1 && isSimulating ? [1, 1.05, 1] : 1,
                    boxShadow:
                      index === stack.length - 1 && isSimulating
                        ? [
                            "0 0 0 0 rgba(139, 92, 246, 0.4)",
                            "0 0 0 4px rgba(139, 92, 246, 0.2)",
                            "0 0 0 0 rgba(139, 92, 246, 0.4)",
                          ]
                        : "none",
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: index === stack.length - 1 && isSimulating ? Number.POSITIVE_INFINITY : 0,
                    ease: "easeInOut",
                  }}
                >
                  <span
                    className={`inline-flex items-center justify-center font-mono text-sm px-3 py-1 min-w-[2rem] rounded ${
                      index === stack.length - 1
                        ? "bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] text-white font-bold"
                        : "bg-gray-800 text-gray-300 border border-gray-700"
                    }`}
                  >
                    {symbol}
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isSimulating && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="absolute top-2 right-2 w-2 h-2 bg-[#8b5cf6] rounded-full"
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatDelay: 2,
                }}
              />
            </motion.div>
          )}
        </div>

        <div className="text-xs text-gray-400 text-center">Bottom</div>

        {stack.length === 0 && (
          <motion.div
            className="text-center text-gray-400 text-xs py-4"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            Stack is empty
          </motion.div>
        )}
      </div>
    </div>
  )
}
