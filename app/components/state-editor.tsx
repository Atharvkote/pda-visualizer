"use client"

import type React from "react"
import { useState } from "react"
import type { PDAState } from "@/lib/pda-store"

interface StateEditorProps {
  states: PDAState[]
  onChange: (states: PDAState[]) => void
  startState: string
  onStartStateChange: (state: string) => void
}

export function StateEditor({ states, onChange, startState, onStartStateChange }: StateEditorProps) {
  const [newStateName, setNewStateName] = useState("")

  const addState = () => {
    const name = newStateName.trim()
    if (name && !states.find((s) => s.name === name)) {
      const newState: PDAState = {
        name,
        isAccepting: false,
      }
      onChange([...states, newState])
      setNewStateName("")

      if (states.length === 0) {
        onStartStateChange(name)
      }
    }
  }

  const removeState = (stateName: string) => {
    onChange(states.filter((s) => s.name !== stateName))
    if (startState === stateName) {
      onStartStateChange(states.length > 1 ? states.find((s) => s.name !== stateName)?.name || "" : "")
    }
  }

  const toggleAccepting = (stateName: string) => {
    onChange(states.map((s) => (s.name === stateName ? { ...s, isAccepting: !s.isAccepting } : s)))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addState()
    }
  }

  return (
    <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] rounded-xl overflow-hidden hover:border-[#8b5cf6]/30 transition-all duration-300 shadow-lg">
      <div className="p-6 border-b border-[#2a2a2a]">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center shadow-lg shadow-purple-500/20">
            <div className="w-5 h-5 rounded-full border-2 border-white"></div>
          </div>
          <h3 className="text-lg font-semibold text-white">States</h3>
        </div>
        <p className="text-sm text-[#a1a1a1] ml-[52px]">
          Define the states of your PDA. Mark accepting states and choose a start state.
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Add New State */}
        <div className="flex gap-3">
          <input
            type="text"
            value={newStateName}
            onChange={(e) => setNewStateName(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="State name (e.g., q0, q1)"
            className="flex-1 px-4 py-2.5 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-white placeholder:text-[#525252] focus:outline-none focus:ring-2 focus:ring-[#8b5cf6] focus:border-transparent transition-all"
          />
          <button
            onClick={addState}
            disabled={!newStateName.trim() || states.some((s) => s.name === newStateName.trim())}
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] text-white font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add State
          </button>
        </div>

        {/* Start State Selection */}
        {states.length > 0 && (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-[#e5e5e5]">Start State</label>
            <select
              value={startState}
              onChange={(e) => onStartStateChange(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#8b5cf6] focus:border-transparent transition-all"
            >
              <option value="">Select start state</option>
              {states.map((state) => (
                <option key={state.name} value={state.name}>
                  ▶ {state.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* States List */}
        <div className="space-y-3">
          {states.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-[#2a2a2a] rounded-lg">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#171717] flex items-center justify-center">
                <svg className="w-8 h-8 text-[#525252]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <p className="text-[#a1a1a1] font-medium">No states defined yet</p>
              <p className="text-sm text-[#525252] mt-1">Add your first state using the input above</p>
            </div>
          ) : (
            states.map((state) => (
              <div
                key={state.name}
                className="group flex items-center justify-between p-4 border border-[#2a2a2a] rounded-lg bg-[#0f0f0f] hover:border-[#8b5cf6]/50 hover:bg-[#171717] transition-all duration-200 animate-in fade-in slide-in-from-left duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div
                      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-mono font-semibold transition-all duration-200 ${
                        state.isAccepting
                          ? "border-[#10b981] bg-[#10b981]/10 text-[#10b981] shadow-lg shadow-green-500/20"
                          : "border-[#525252] text-[#a1a1a1]"
                      } ${startState === state.name ? "ring-4 ring-[#8b5cf6]/30" : ""}`}
                    >
                      {state.name}
                    </div>
                    {startState === state.name && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#8b5cf6] rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      {startState === state.name && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#8b5cf6]/20 border border-[#8b5cf6]/30 rounded text-xs text-[#c4b5fd]">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                          Start
                        </span>
                      )}
                      {state.isAccepting && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#10b981]/20 border border-[#10b981]/30 rounded text-xs text-[#6ee7b7]">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Accept
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={state.isAccepting}
                      onChange={() => toggleAccepting(state.name)}
                      className="w-4 h-4 rounded border-[#525252] bg-[#0f0f0f] text-[#10b981] focus:ring-2 focus:ring-[#10b981] focus:ring-offset-0 cursor-pointer"
                    />
                    <span className="text-sm text-[#e5e5e5]">Accepting</span>
                  </label>

                  <button
                    onClick={() => removeState(state.name)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-[#ef4444]/10 hover:text-[#ef4444] text-[#a1a1a1]"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#a1a1a1]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-pulse"></div>
          <span>
            {states.length} state{states.length !== 1 ? "s" : ""} defined
          </span>
        </div>
      </div>
    </div>
  )
}
