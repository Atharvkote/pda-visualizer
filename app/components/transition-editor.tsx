"use client"

import { useState } from "react"
import type { PDAState, PDATransition } from "@/lib/pda-store"

interface TransitionEditorProps {
  transitions: PDATransition[]
  onChange: (transitions: PDATransition[]) => void
  states: PDAState[]
  inputAlphabet: string[]
  stackAlphabet: string[]
}

export function TransitionEditor({
  transitions,
  onChange,
  states,
  inputAlphabet,
  stackAlphabet,
}: TransitionEditorProps) {
  const [fromState, setFromState] = useState("")
  const [toState, setToState] = useState("")
  const [readSymbol, setReadSymbol] = useState("")
  const [popSymbol, setPopSymbol] = useState("")
  const [pushString, setPushString] = useState("")

  const addTransition = () => {
    if (!fromState || !toState || !readSymbol || !popSymbol || !pushString) {
      return
    }

    const newTransition: PDATransition = {
      id: `t-${Date.now()}`,
      from: fromState,
      to: toState,
      read: readSymbol,
      pop: popSymbol,
      push: pushString,
    }

    onChange([...transitions, newTransition])

    setFromState("")
    setToState("")
    setReadSymbol("")
    setPopSymbol("")
    setPushString("")
  }

  const removeTransition = (id: string) => {
    onChange(transitions.filter((t) => t.id !== id))
  }

  const allSymbols = [...inputAlphabet, "ε"]
  const allStackSymbols = [...stackAlphabet, "ε"]

  return (
    <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] rounded-xl overflow-hidden hover:border-[#06b6d4]/30 transition-all duration-300 shadow-lg">
      <div className="p-6 border-b border-[#2a2a2a]">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#10b981] flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white">Transitions</h3>
        </div>
        <p className="text-sm text-[#a1a1a1] ml-[52px]">
          Define transitions in the format: δ(state, input, pop) → (state, push)
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Add New Transition */}
        <div className="p-5 border-2 border-dashed border-[#2a2a2a] rounded-xl bg-[#0f0f0f] hover:border-[#06b6d4]/50 transition-all duration-300">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#e5e5e5]">From State</label>
              <select
                value={fromState}
                onChange={(e) => setFromState(e.target.value)}
                className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-transparent transition-all"
              >
                <option value="">Select</option>
                {states.map((state) => (
                  <option key={state.name} value={state.name}>
                    {state.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#e5e5e5]">Read</label>
              <select
                value={readSymbol}
                onChange={(e) => setReadSymbol(e.target.value)}
                className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-transparent transition-all"
              >
                <option value="">Symbol</option>
                {allSymbols.map((symbol) => (
                  <option key={symbol} value={symbol}>
                    {symbol}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#e5e5e5]">Pop</label>
              <select
                value={popSymbol}
                onChange={(e) => setPopSymbol(e.target.value)}
                className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-transparent transition-all"
              >
                <option value="">Symbol</option>
                {allStackSymbols.map((symbol) => (
                  <option key={symbol} value={symbol}>
                    {symbol}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#e5e5e5]">To State</label>
              <select
                value={toState}
                onChange={(e) => setToState(e.target.value)}
                className="w-full px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-transparent transition-all"
              >
                <option value="">Select</option>
                {states.map((state) => (
                  <option key={state.name} value={state.name}>
                    {state.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#e5e5e5]">Push</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pushString}
                  onChange={(e) => setPushString(e.target.value)}
                  placeholder="String"
                  className="flex-1 px-3 py-2 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg text-white text-sm placeholder:text-[#525252] focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-transparent transition-all"
                />
                <button
                  onClick={addTransition}
                  disabled={!fromState || !toState || !readSymbol || !popSymbol || !pushString}
                  className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#06b6d4] to-[#10b981] text-white flex items-center justify-center hover:shadow-lg hover:shadow-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Transitions List */}
        <div className="space-y-3">
          {transitions.length === 0 ? (
            states.length === 0 ? (
              <div className="text-center py-8 border-2 border-dashed border-[#2a2a2a] rounded-lg bg-[#0f0f0f]">
                <p className="text-[#a1a1a1]">Define states first before adding transitions</p>
              </div>
            ) : (
              <div className="text-center py-12 border-2 border-dashed border-[#2a2a2a] rounded-lg">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#171717] flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#525252]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
                <p className="text-[#a1a1a1] font-medium">No transitions defined yet</p>
                <p className="text-sm text-[#525252] mt-1">Add transitions using the form above</p>
              </div>
            )
          ) : (
            transitions.map((transition) => (
              <div
                key={transition.id}
                className="group flex items-center justify-between p-4 border border-[#2a2a2a] rounded-lg bg-[#0f0f0f] hover:border-[#06b6d4]/50 hover:bg-[#171717] transition-all duration-200 animate-in fade-in slide-in-from-left duration-300"
              >
                <div className="font-mono text-sm flex items-center gap-2 flex-wrap">
                  <span className="text-[#a1a1a1]">δ(</span>
                  <span className="px-2 py-1 bg-[#8b5cf6]/10 text-[#c4b5fd] rounded border border-[#8b5cf6]/20 font-semibold">
                    {transition.from}
                  </span>
                  <span className="text-[#a1a1a1]">,</span>
                  <span className="px-2 py-1 bg-[#3b82f6]/10 text-[#60a5fa] rounded border border-[#3b82f6]/20 font-semibold">
                    {transition.read}
                  </span>
                  <span className="text-[#a1a1a1]">,</span>
                  <span className="px-2 py-1 bg-[#f59e0b]/10 text-[#fbbf24] rounded border border-[#f59e0b]/20 font-semibold">
                    {transition.pop}
                  </span>
                  <span className="text-[#a1a1a1]">) →</span>
                  <span className="text-[#a1a1a1]">(</span>
                  <span className="px-2 py-1 bg-[#8b5cf6]/10 text-[#c4b5fd] rounded border border-[#8b5cf6]/20 font-semibold">
                    {transition.to}
                  </span>
                  <span className="text-[#a1a1a1]">,</span>
                  <span className="px-2 py-1 bg-[#10b981]/10 text-[#6ee7b7] rounded border border-[#10b981]/20 font-semibold">
                    {transition.push}
                  </span>
                  <span className="text-[#a1a1a1]">)</span>
                </div>

                <button
                  onClick={() => removeTransition(transition.id)}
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
            ))
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#a1a1a1]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] animate-pulse"></div>
          <span>
            {transitions.length} transition{transitions.length !== 1 ? "s" : ""} defined
          </span>
        </div>
      </div>
    </div>
  )
}
