"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Pause, SkipForward, SkipBack, RotateCcw, Zap } from "lucide-react"
import { usePDAStore } from "@/lib/pda-store"
import { PDAGraph } from "@/components/pda-graph"
import { StackVisualization } from "@/components/stack-visualization"
import { InputTapeVisualization } from "@/components/input-tape-visualization"
import { AnimatedButton } from "@/components/animated-button"
import { LoadingSpinner } from "@/components/loading-spinner"

export function PDAVisualizer() {
  const {
    pda,
    isSimulating,
    currentStep,
    executionSteps,
    isPlaying,
    playSpeed,
    startSimulation,
    stopSimulation,
    stepForward,
    stepBackward,
    togglePlay,
    setPlaySpeed,
  } = usePDAStore()

  const [inputString, setInputString] = useState("")
  const [isStarting, setIsStarting] = useState(false)

  const handleStartSimulation = async () => {
    if (inputString.trim()) {
      setIsStarting(true)
      await new Promise((resolve) => setTimeout(resolve, 500))
      startSimulation(inputString.trim())
      setIsStarting(false)
    }
  }

  const currentStepData = isSimulating ? executionSteps[currentStep] : null

  if (!pda) {
    return (
      <div className="rounded-xl border-2 border-[#3b82f6]/20 bg-black p-8">
        <div className="flex items-center justify-center h-96">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-gray-400"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
              }}
              className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center"
            >
              <Play className="w-6 h-6" />
            </motion.div>
            <p className="text-lg font-medium">No PDA Defined</p>
            <p className="text-sm">Define a PDA first to start visualization</p>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Simulation Controls */}
      <div className="rounded-xl border-2 border-[#3b82f6]/20 bg-black p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-6">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 2, repeat: isPlaying ? Number.POSITIVE_INFINITY : 0, ease: "linear" }}
            className="p-2 rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6]"
          >
            <Zap className="w-5 h-5 text-white" />
          </motion.div>
          <h2 className="text-lg font-bold text-white">Simulation Controls</h2>
        </div>

        <div className="space-y-4">
          <div className="flex gap-4 items-end">
            <div className="flex-1 space-y-2">
              <label htmlFor="input-string" className="text-sm font-medium text-gray-300">
                Input String
              </label>
              <input
                id="input-string"
                type="text"
                value={inputString}
                onChange={(e) => setInputString(e.target.value)}
                placeholder="Enter input string (e.g., aabb)"
                disabled={isSimulating}
                className="w-full px-3 py-2 bg-black border-2 border-gray-700 rounded-lg text-white font-mono placeholder-gray-500 focus:outline-none focus:border-[#3b82f6] transition-colors disabled:opacity-50"
              />
            </div>
            <AnimatedButton
              onClick={handleStartSimulation}
              disabled={!inputString.trim() || isSimulating || isStarting}
              className="min-w-[140px]"
            >
              {isStarting ? (
                <div className="flex items-center gap-2">
                  <LoadingSpinner size="sm" />
                  Starting...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Start Simulation
                </div>
              )}
            </AnimatedButton>
          </div>

          <AnimatePresence>
            {isSimulating && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 pt-4 border-t-2 border-gray-700"
              >
                <div className="flex items-center gap-2">
                  <AnimatedButton variant="outline" size="icon" onClick={stepBackward} disabled={currentStep === 0}>
                    <SkipBack className="w-4 h-4" />
                  </AnimatedButton>

                  <AnimatedButton variant="outline" size="icon" onClick={togglePlay}>
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </AnimatedButton>

                  <AnimatedButton
                    variant="outline"
                    size="icon"
                    onClick={stepForward}
                    disabled={currentStep >= executionSteps.length - 1}
                  >
                    <SkipForward className="w-4 h-4" />
                  </AnimatedButton>

                  <AnimatedButton variant="outline" size="icon" onClick={stopSimulation}>
                    <RotateCcw className="w-4 h-4" />
                  </AnimatedButton>

                  <div className="flex items-center gap-2 ml-4">
                    <motion.div
                      key={currentStep}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span className="inline-flex items-center px-2 py-1 rounded-md border-2 border-[#3b82f6]/30 text-xs font-medium text-gray-300">
                        Step {currentStep + 1} / {executionSteps.length}
                      </span>
                    </motion.div>
                    {currentStepData && (
                      <motion.div
                        key={currentStepData.configuration}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="inline-flex items-center px-2 py-1 rounded-md bg-gray-800 border border-gray-700 text-xs font-mono text-gray-300">
                          {currentStepData.configuration}
                        </span>
                      </motion.div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium text-gray-300">Speed:</label>
                  <div className="flex-1 max-w-48">
                    <input
                      type="range"
                      value={2100 - playSpeed}
                      onChange={(e) => setPlaySpeed(2100 - Number(e.target.value))}
                      min={100}
                      max={2000}
                      step={100}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#3b82f6]"
                    />
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded-md border-2 border-[#3b82f6]/30 text-xs font-medium text-gray-300 min-w-[60px] text-center">
                    {playSpeed <= 500 ? "Fast" : playSpeed <= 1000 ? "Normal" : "Slow"}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="rounded-xl border-2 border-[#3b82f6]/20 bg-black p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <motion.div
                animate={{
                  scale: isSimulating ? [1, 1.1, 1] : 1,
                }}
                transition={{
                  duration: 1,
                  repeat: isSimulating ? Number.POSITIVE_INFINITY : 0,
                  repeatDelay: 1,
                }}
                className="w-3 h-3 bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] rounded-full"
              />
              <h2 className="text-lg font-bold text-white">State Diagram</h2>
            </div>
            <PDAGraph />
          </div>
        </div>

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <InputTapeVisualization
            inputString={inputString}
            currentPosition={currentStepData ? inputString.length - currentStepData.remainingInput.length : 0}
            isSimulating={isSimulating}
          />

          <StackVisualization
            stack={currentStepData?.stack || (pda ? [pda.startStackSymbol] : [])}
            isSimulating={isSimulating}
          />
        </motion.div>
      </div>
    </div>
  )
}
