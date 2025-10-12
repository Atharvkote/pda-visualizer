"use client"

import { motion } from "framer-motion"
import { FileText } from "lucide-react"

interface InputTapeVisualizationProps {
  inputString: string
  currentPosition: number
  isSimulating: boolean
}

export function InputTapeVisualization({ inputString, currentPosition, isSimulating }: InputTapeVisualizationProps) {
  const symbols = inputString.split("")

  return (
    <div className="rounded-xl border-2 border-[#3b82f6]/20 bg-black p-4 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <motion.div
          animate={{
            x: isSimulating ? [0, 2, 0] : 0,
          }}
          transition={{
            duration: 1,
            repeat: isSimulating ? Number.POSITIVE_INFINITY : 0,
            repeatDelay: 1,
          }}
          className="p-2 rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6]"
        >
          <FileText className="w-4 h-4 text-white" />
        </motion.div>
        <h3 className="text-sm font-semibold text-white">Input Tape</h3>
      </div>

      <div className="space-y-3">
        {inputString ? (
          <div className="flex flex-wrap gap-1 p-2 border-2 border-dashed border-[#3b82f6]/30 rounded-lg bg-black/20 relative">
            {symbols.map((symbol, index) => (
              <motion.div
                key={index}
                animate={{
                  scale: isSimulating && index === currentPosition ? [1, 1.15, 1] : 1,
                  y: isSimulating && index === currentPosition ? [0, -2, 0] : 0,
                }}
                transition={{
                  duration: 0.8,
                  repeat: isSimulating && index === currentPosition ? Number.POSITIVE_INFINITY : 0,
                  ease: "easeInOut",
                }}
              >
                <motion.div
                  animate={{
                    boxShadow:
                      isSimulating && index === currentPosition
                        ? [
                            "0 0 0 0 rgba(59, 130, 246, 0.4)",
                            "0 0 0 3px rgba(59, 130, 246, 0.2)",
                            "0 0 0 0 rgba(59, 130, 246, 0.4)",
                          ]
                        : "none",
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: isSimulating && index === currentPosition ? Number.POSITIVE_INFINITY : 0,
                    ease: "easeInOut",
                  }}
                  className="rounded"
                >
                  <span
                    className={`inline-flex items-center justify-center font-mono text-sm px-2 py-1 min-w-[1.5rem] rounded ${
                      isSimulating
                        ? index < currentPosition
                          ? "bg-gray-700 text-gray-400 border border-gray-600"
                          : index === currentPosition
                            ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white font-bold"
                            : "bg-gray-800 text-gray-300 border border-gray-700"
                        : "bg-gray-800 text-gray-300 border border-gray-700"
                    }`}
                  >
                    {symbol}
                  </span>
                </motion.div>
              </motion.div>
            ))}

            {isSimulating && (
              <motion.div
                className="absolute -top-1 h-1 w-6 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]"
                animate={{
                  x: currentPosition * 32 + 4,
                  opacity: [1, 0.3, 1],
                }}
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                }}
              />
            )}
          </div>
        ) : (
          <div className="text-center text-gray-400 text-xs py-4 border-2 border-dashed border-gray-700 rounded-lg">
            No input string
          </div>
        )}

        {isSimulating && (
          <motion.div
            className="text-xs text-gray-400 space-y-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div>Position: {currentPosition}</div>
            <div>Remaining: "{inputString.slice(currentPosition) || "ε"}"</div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
