"use client"

import { motion, AnimatePresence } from "framer-motion"
import { usePDAStore } from "@/lib/pda-store"
import { CheckCircle2, XCircle, Circle } from "lucide-react"

export function StepPanel() {
  const { isSimulating, executionSteps, currentStep } = usePDAStore()

  if (!isSimulating) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <div className="text-center">
          <Circle className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="font-medium">No Simulation Running</p>
          <p className="text-sm">Start a simulation to see execution steps</p>
        </div>
      </div>
    )
  }

  const finalStep = executionSteps[executionSteps.length - 1]
  const isAccepted = finalStep?.accepted

  return (
    <div className="space-y-4 max-h-fit overflow-y-auto p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">Execution Steps</h3>
        {currentStep === executionSteps.length - 1 && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {isAccepted ? (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-green-500/20 border-2 border-green-500 text-green-400 text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                Accepted
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-red-500/20 border-2 border-red-500 text-red-400 text-sm font-semibold">
                <XCircle className="w-4 h-4" />
                Rejected
              </span>
            )}
          </motion.div>
        )}
      </div>

      <div className="space-y-2 overflow-y-auto pr-2">
        <AnimatePresence mode="popLayout">
          {executionSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.05 }}
              className={`p-3 rounded-lg border-2 transition-all ${
                index === currentStep
                  ? "bg-gradient-to-r from-[#3b82f6]/20 to-[#8b5cf6]/20 border-[#3b82f6] shadow-lg shadow-[#3b82f6]/20"
                  : index < currentStep
                    ? "bg-gray-800/50 border-gray-700 opacity-60"
                    : "bg-gray-800/30 border-gray-700/50 opacity-40"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-gray-400">Step {index + 1}</span>
                {index === currentStep && (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                    className="w-2 h-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]"
                  />
                )}
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">State:</span>
                  <span className="font-mono font-semibold text-white">{step.currentState}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Input:</span>
                  <span className="font-mono text-gray-300">{step.remainingInput || "ε"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Stack:</span>
                  <span className="font-mono text-gray-300">[{step.stack.join(", ")}]</span>
                </div>
                {step.transition && (
                  <div className="mt-2 pt-2 border-t border-gray-700">
                    <span className="text-gray-400">Transition:</span>
                    <div className="font-mono text-xs text-[#3b82f6] mt-1">
                      {step.transition.from} → {step.transition.to}
                      <br />
                      <span className="text-gray-400">
                        Read: {step.transition.read}, Pop: {step.transition.pop}, Push: {step.transition.push}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
