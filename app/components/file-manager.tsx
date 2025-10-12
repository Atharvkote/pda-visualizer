"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Download, FileText, Trash2, Edit3, Play, FolderOpen, Plus, BookOpen } from "lucide-react"
import { usePDAStore, type PDA } from "@/lib/pda-store"
import { AnimatedButton } from "@/components/animated-button"
import { examplePDAs } from "@/lib/example-pdas"
import {toast} from "sonner"

export function FileManager() {
  const { savedPDAs, savePDA, loadPDA, deletePDA, setPDA } = usePDAStore()
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [editingName, setEditingName] = useState<string | null>(null)
  const [newName, setNewName] = useState("")
  const [dragOver, setDragOver] = useState(false)

  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const pdaData = JSON.parse(e.target?.result as string) as PDA
          if (pdaData.states && pdaData.transitions && pdaData.startState) {
            savePDA(pdaData)
          } else {
            toast.error("Invalid PDA file format")
          }
        } catch (error) {
          toast.error("Error reading file: " + (error as Error).message)
        }
      }
      reader.readAsText(file)
      event.target.value = ""
    },
    [savePDA],
  )

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      setDragOver(false)

      const file = event.dataTransfer.files[0]
      if (!file || !file.name.endsWith(".json")) {
        toast.info("Please drop a JSON file")
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const pdaData = JSON.parse(e.target?.result as string) as PDA
          if (pdaData.states && pdaData.transitions && pdaData.startState) {
            savePDA(pdaData)
          } else {
           toast.error("Invalid PDA file format")
          }
        } catch (error) {
          toast.error("Error reading file: " + (error as Error).message)
        }
      }
      reader.readAsText(file)
    },
    [savePDA],
  )

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    setDragOver(true)
  }, [])

  const handleDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    setDragOver(false)
  }, [])

  const exportPDA = (pda: PDA) => {
    const dataStr = JSON.stringify(pda, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${pda.name.replace(/\s+/g, "_")}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const startRename = (pda: PDA) => {
    setEditingName(pda.id)
    setNewName(pda.name)
  }

  const saveRename = (pda: PDA) => {
    if (newName.trim()) {
      savePDA({ ...pda, name: newName.trim() })
    }
    setEditingName(null)
    setNewName("")
  }

  const cancelRename = () => {
    setEditingName(null)
    setNewName("")
  }

  const loadExamplePDA = (example: PDA) => {
    const pdaWithNewId = {
      ...example,
      id: `example-${Date.now()}`,
    }
    savePDA(pdaWithNewId)
    setPDA(pdaWithNewId)
  }

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="rounded-xl bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6]">
            <Upload className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-lg font-bold text-white">Import PDA</h2>
        </div>

        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragOver ? "border-[#3b82f6] bg-black" : "border-gray-600"
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <motion.div
            animate={{
              scale: dragOver ? 1.05 : 1,
              y: dragOver ? -5 : 0,
            }}
            transition={{ duration: 0.2 }}
          >
            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-lg font-medium mb-2 text-white">Drop PDA files here</p>
            <p className="text-sm text-gray-400 mb-4">or click to browse</p>
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" id="file-upload" />
            <AnimatedButton asChild>
              <label htmlFor="file-upload" className="cursor-pointer inline-flex items-center gap-2">
                <FolderOpen className="w-4 h-4" />
                Browse Files
              </label>
            </AnimatedButton>
          </motion.div>
        </div>
      </div>

      {/* Example PDAs */}
      <div className="rounded-xl bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4]">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-lg font-bold text-white">Example PDAs</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {examplePDAs.map((example) => (
            <motion.div
              key={example.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              className="border-2 border-gray-700 flex flex-col rounded-lg p-4 bg-black hover:border-[#8b5cf6] transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium text-white">{example.name}</h4>
                  <p className="text-sm text-gray-400 mt-1">{example.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                <span className="px-2 py-1 rounded border border-gray-600 bg-gray-700/50">
                  {example.states.length} states
                </span>
                <span className="px-2 py-1 rounded border border-gray-600 bg-gray-700/50">
                  {example.transitions.length} transitions
                </span>
              </div>

              <AnimatedButton size="sm" onClick={() => loadExamplePDA(example)} className="w-1/2 h-10  cursor-pointer">
                <Plus className="w-3 h-3 mr-1" />
                Load Example
              </AnimatedButton>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Saved PDAs */}
      <div className="rounded-xl bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#10b981]">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-white">Saved PDAs ({savedPDAs.length})</h2>
          </div>
        </div>

        {savedPDAs.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="font-medium">No saved PDAs</p>
            <p className="text-sm">Import a PDA file or load an example to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {savedPDAs.map((pda) => (
                <motion.div
                  key={pda.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  whileHover={{ x: 4 }}
                  className={`border-2 rounded-lg p-4 transition-all cursor-pointer ${
                    selectedFile === pda.id
                      ? "border-[#06b6d4] bg-black"
                      : "border-gray-700 bg-gray-800/50 hover:bg-gray-800"
                  }`}
                  onClick={() => setSelectedFile(selectedFile === pda.id ? null : pda.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      {editingName === pda.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") saveRename(pda)
                              if (e.key === "Escape") cancelRename()
                            }}
                            className="flex-1 px-3 py-1.5 bg-gray-700 border-2 border-gray-600 rounded-lg text-white focus:outline-none focus:border-[#3b82f6]"
                            autoFocus
                          />
                          <button
                            onClick={() => saveRename(pda)}
                            className="px-3 py-1.5 bg-[#3b82f6] text-white rounded-lg text-sm font-medium hover:bg-[#2563eb]"
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelRename}
                            className="px-3 py-1.5 bg-gray-700 text-white rounded-lg text-sm font-medium hover:bg-gray-600"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div>
                          <h4 className="font-medium text-white">{pda.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs px-2 py-0.5 rounded border border-gray-600 bg-gray-700/50 text-gray-300">
                              {pda.states.length} states
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded border border-gray-600 bg-gray-700/50 text-gray-300">
                              {pda.transitions.length} transitions
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded border border-gray-600 bg-gray-700/50 text-gray-300">
                              Start: {pda.startState}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {editingName !== pda.id && (
                      <div className="flex items-center gap-1">
                        <AnimatedButton
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation()
                            loadPDA(pda.id)
                          }}
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Load
                        </AnimatedButton>

                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            exportPDA(pda)
                          }}
                          className="p-2 rounded-lg border-2 border-[#3b82f6]/30 text-[#3b82f6] hover:bg-[#3b82f6]/10 transition-colors"
                        >
                          <Download className="w-3 h-3" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            startRename(pda)
                          }}
                          className="p-2 rounded-lg border-2 border-[#3b82f6]/30 text-[#3b82f6] hover:bg-[#3b82f6]/10 transition-colors"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            if (confirm(`Are you sure you want to delete "${pda.name}"?`)) {
                              deletePDA(pda.id)
                            }
                          }}
                          className="p-2 rounded-lg border-2 border-red-500/30 text-red-500 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  <AnimatePresence>
                    {selectedFile === pda.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-4 pt-4 border-t-2 border-gray-700"
                      >
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <label className="font-medium text-gray-300">Input Alphabet</label>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {pda.inputAlphabet.map((symbol, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-0.5 rounded bg-gray-700 border border-gray-600 text-xs font-mono text-gray-300"
                                >
                                  {symbol}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label className="font-medium text-gray-300">Stack Alphabet</label>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {pda.stackAlphabet.map((symbol, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-0.5 rounded border-2 border-gray-600 text-xs font-mono text-gray-300"
                                >
                                  {symbol}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="h-px bg-gray-700 my-3" />

                        <div>
                          <label className="font-medium text-gray-300">States</label>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {pda.states.map((state) => (
                              <span
                                key={state.name}
                                className={`px-2 py-0.5 rounded text-xs ${
                                  state.name === pda.startState
                                    ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white font-semibold"
                                    : "bg-gray-700 border border-gray-600 text-gray-300"
                                }`}
                              >
                                {state.name}
                                {state.isAccepting && " ✓"}
                                {state.name === pda.startState && " →"}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
