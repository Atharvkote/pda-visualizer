"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ToggleSlider } from "@/app/utils/toggle-slider"
import { ThemeToggle } from "@/components/theme-toggle"
import { PDADefinition } from "@/components/pda-definition"
import { PDAVisualizer } from "@/components/pda-visualizer"
import { StepPanel } from "@/components/step-panel"
import { FileManager } from "@/components/file-manager"
import { Settings2, PlayCircle, Folder } from "lucide-react"
import { usePDAStore } from "@/lib/pda-store"
import { useSearchParams } from "next/navigation"

export default function Page() {
  const [activeTab, setActiveTab] = useState("define")
  const { pda, isSimulating } = usePDAStore()
  const [searchParam] = useSearchParams();

  // useEffect(() => {
  //   cosnt data = searchParam.find('state');
  // }, [])
  

  const options = [
    { id: "define", label: "Define PDA", icon: <Settings2 className="h-4 w-4" />, disabled: false },
    { id: "simulate", label: "Simulate", icon: <PlayCircle className="h-4 w-4" />, disabled: !pda },
    { id: "files", label: "Files", icon: <Folder className="h-4 w-4" />, disabled: false },
  ]

  return (
    <div className="relative min-h-screen  bg-black">
      {/* Header */}
      <header className="top-0 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] shadow-lg shadow-[#3b82f6]/50">
                <span className="text-lg font-bold text-white">P</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">PDA Visualizer</h1>
                <p className="text-sm font-medium text-gray-400">Interactive Pushdown Automata Learning Tool</p>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent" />
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-8 bg-black">
        <div className="space-y-8">
          <div className="flex items-center justify-center bg-black max-w-4xl">
            <ToggleSlider options={options} value={activeTab} onChange={setActiveTab} />
          </div>

          {activeTab === "define" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="rounded-2xl border-2 bg-black border-gray-800 p-8 shadow-xl backdrop-blur"
            >
              <PDADefinition />
            </motion.div>
          )}

          {activeTab === "simulate" && (
            <>
              <div className="sr-only" aria-live="polite">
                {isSimulating ? "Simulation in progress" : "Simulation idle"}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="grid min-h-[70vh] grid-cols-1 gap-8 xl:grid-cols-10"
              >
                <div className="rounded-2xl border-2 border-gray-800 bg-black p-6 shadow-xl backdrop-blur xl:col-span-7">
                  <PDAVisualizer />
                </div>
                <div className="rounded-2xl border-2 border-gray-800 bg-black p-6 shadow-xl backdrop-blur xl:col-span-3">
                  <StepPanel />
                </div>
              </motion.div>
            </>
          )}

          {activeTab === "files" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="rounded-2xl border-2 border-gray-800 bg-black p-8 shadow-xl backdrop-blur"
            >
              <FileManager />
            </motion.div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mx-auto max-w-7xl px-6 pb-10">
        <div className="rounded-2xl border-2 border-gray-800 bg-gray-900/70 px-4 py-3 text-center text-sm text-gray-400 backdrop-blur">
          Built for learning PDAs. Switch theme for better contrast in your environment.
        </div>
      </footer>
    </div>
  )
}
