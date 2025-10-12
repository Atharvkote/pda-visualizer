"use client"

import { toast } from "sonner"
import { useState } from "react"
import { usePDAStore, type PDA, type PDAState, type PDATransition } from "@/lib/pda-store"
import { StateEditor } from "@/components/state-editor"
import { TransitionEditor } from "@/components/transition-editor"
import { AlphabetEditor } from "@/components/alphabet-editor"

export function PDADefinition() {
  const { pda, setPDA } = usePDAStore()
  const [pdaName, setPdaName] = useState(pda?.name || "New PDA")
  const [states, setStates] = useState<PDAState[]>(pda?.states || [])
  const [inputAlphabet, setInputAlphabet] = useState<string[]>(pda?.inputAlphabet || [])
  const [stackAlphabet, setStackAlphabet] = useState<string[]>(pda?.stackAlphabet || [])
  const [transitions, setTransitions] = useState<PDATransition[]>(pda?.transitions || [])
  const [startState, setStartState] = useState(pda?.startState || "")
  const [startStackSymbol, setStartStackSymbol] = useState(pda?.startStackSymbol || "Z")
  const [activeTab, setActiveTab] = useState("alphabets")

  const handleSavePDA = () => {
    if (!startState || states.length === 0) {
      toast.info("Please define at least one state and set a start state")
      return
    }

    const newPDA: PDA = {
      id: pda?.id || `pda-${Date.now()}`,
      name: pdaName,
      states,
      inputAlphabet,
      stackAlphabet,
      transitions,
      startState,
      startStackSymbol,
    }

    setPDA(newPDA)
    toast.success("PDA saved successfully!")
  }

  const isValid = states.length > 0 && startState && inputAlphabet.length > 0 && stackAlphabet.length > 0

  return (
    <div className="min-h-screen bg-black p-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3b82f6] via-[#8b5cf6] to-[#06b6d4] flex items-center justify-center shadow-2xl shadow-blue-500/30">
            <span className="text-2xl font-bold text-white">PDA</span>
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Pushdown Automaton Editor</h1>
            <p className="text-[#a1a1a1] mt-1">Design and configure your PDA with an intuitive interface</p>
          </div>
        </div>
      </div>

      {/* PDA Name Card */}
      <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] rounded-xl overflow-hidden hover:border-[#3b82f6]/30 transition-all duration-300 shadow-lg">
        <div className="p-6 border-b border-[#2a2a2a]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white">PDA Configuration</h3>
          </div>
          <p className="text-sm text-[#a1a1a1] ml-[52px]">
            Define your Pushdown Automaton by specifying states, alphabets, and transitions
          </p>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="pda-name" className="block text-sm font-medium text-[#e5e5e5]">
                PDA Name
              </label>
              <input
                id="pda-name"
                type="text"
                value={pdaName}
                onChange={(e) => setPdaName(e.target.value)}
                placeholder="Enter PDA name"
                className="w-full px-4 py-2.5 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-white placeholder:text-[#525252] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-all"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="start-stack" className="block text-sm font-medium text-[#e5e5e5]">
                Start Stack Symbol
              </label>
              <input
                id="start-stack"
                type="text"
                value={startStackSymbol}
                onChange={(e) => setStartStackSymbol(e.target.value)}
                placeholder="Z"
                maxLength={1}
                className="w-full px-4 py-2.5 bg-[#0f0f0f] border border-[#2a2a2a] rounded-lg text-white placeholder:text-[#525252] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-6">
        {/* Tab List */}
        <div className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl p-1.5 grid grid-cols-4 gap-1.5">
          <button
            onClick={() => setActiveTab("alphabets")}
            className={`px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === "alphabets"
                ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-lg shadow-blue-500/30"
                : "text-[#a1a1a1] hover:text-white hover:bg-[#1a1a1a]"
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
              />
            </svg>
            Alphabets
          </button>
          <button
            onClick={() => setActiveTab("states")}
            className={`px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === "states"
                ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-lg shadow-blue-500/30"
                : "text-[#a1a1a1] hover:text-white hover:bg-[#1a1a1a]"
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            States
          </button>
          <button
            onClick={() => setActiveTab("transitions")}
            className={`px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === "transitions"
                ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-lg shadow-blue-500/30"
                : "text-[#a1a1a1] hover:text-white hover:bg-[#1a1a1a]"
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            Transitions
          </button>
          <button
            onClick={() => setActiveTab("summary")}
            className={`px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${activeTab === "summary"
                ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-lg shadow-blue-500/30"
                : "text-[#a1a1a1] hover:text-white hover:bg-[#1a1a1a]"
              }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            Summary
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "alphabets" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
            <AlphabetEditor
              title="Input Alphabet"
              description="Symbols that can be read from the input string"
              alphabet={inputAlphabet}
              onChange={setInputAlphabet}
              placeholder="a, b, c"
            />
            <AlphabetEditor
              title="Stack Alphabet"
              description="Symbols that can be stored on the stack"
              alphabet={stackAlphabet}
              onChange={setStackAlphabet}
              placeholder="A, B, Z"
            />
          </div>
        )}

        {activeTab === "states" && (
          <div className="animate-in fade-in duration-300">
            <StateEditor
              states={states}
              onChange={setStates}
              startState={startState}
              onStartStateChange={setStartState}
            />
          </div>
        )}

        {activeTab === "transitions" && (
          <div className="animate-in fade-in duration-300">
            <TransitionEditor
              transitions={transitions}
              onChange={setTransitions}
              states={states}
              inputAlphabet={inputAlphabet}
              stackAlphabet={stackAlphabet}
            />
          </div>
        )}

        {activeTab === "summary" && (
          <div className="animate-in fade-in duration-300">
            <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] rounded-xl overflow-hidden shadow-lg">
              <div className="p-6 border-b border-[#2a2a2a]">
                <h3 className="text-lg font-semibold text-white">PDA Summary</h3>
                <p className="text-sm text-[#a1a1a1] mt-1">Review your PDA definition before saving</p>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-[#0f0f0f] rounded-lg border border-[#2a2a2a]">
                    <h4 className="font-semibold mb-3 text-[#e5e5e5]">Basic Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#a1a1a1]">Name:</span>
                        <span className="text-white font-medium">{pdaName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#a1a1a1]">States:</span>
                        <span className="text-white font-medium">{states.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#a1a1a1]">Start State:</span>
                        <span className="text-white font-medium">{startState || "Not set"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#a1a1a1]">Start Stack:</span>
                        <span className="text-white font-medium">{startStackSymbol}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-[#0f0f0f] rounded-lg border border-[#2a2a2a]">
                    <h4 className="font-semibold mb-3 text-[#e5e5e5]">Alphabets</h4>
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm text-[#a1a1a1] mb-2 block">Input Alphabet:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {inputAlphabet.length === 0 ? (
                            <span className="text-xs text-[#525252] italic">None defined</span>
                          ) : (
                            inputAlphabet.map((symbol, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center px-2 py-1 bg-gradient-to-r from-[#3b82f6]/20 to-[#8b5cf6]/20 border border-[#3b82f6]/30 rounded text-xs font-mono text-[#60a5fa]"
                              >
                                {symbol}
                              </span>
                            ))
                          )}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-[#a1a1a1] mb-2 block">Stack Alphabet:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {stackAlphabet.length === 0 ? (
                            <span className="text-xs text-[#525252] italic">None defined</span>
                          ) : (
                            stackAlphabet.map((symbol, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center px-2 py-1 bg-[#8b5cf6]/10 border border-[#8b5cf6]/30 rounded text-xs font-mono text-[#c4b5fd]"
                              >
                                {symbol}
                              </span>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-[#2a2a2a] to-transparent"></div>

                <div>
                  <h4 className="font-semibold mb-3 text-[#e5e5e5]">Transitions ({transitions.length})</h4>
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                    {transitions.length === 0 ? (
                      <div className="text-center py-8 border-2 border-dashed border-[#2a2a2a] rounded-lg">
                        <p className="text-sm text-[#525252]">No transitions defined</p>
                      </div>
                    ) : (
                      transitions.map((t, i) => (
                        <div key={i} className="text-sm font-mono bg-[#0f0f0f] p-3 rounded-lg border border-[#2a2a2a]">
                          <span className="text-[#a1a1a1]">δ(</span>
                          <span className="text-[#8b5cf6]">{t.from}</span>
                          <span className="text-[#a1a1a1]">, </span>
                          <span className="text-[#3b82f6]">{t.read}</span>
                          <span className="text-[#a1a1a1]">, </span>
                          <span className="text-[#f59e0b]">{t.pop}</span>
                          <span className="text-[#a1a1a1]">) → (</span>
                          <span className="text-[#8b5cf6]">{t.to}</span>
                          <span className="text-[#a1a1a1]">, </span>
                          <span className="text-[#10b981]">{t.push}</span>
                          <span className="text-[#a1a1a1]">)</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleSavePDA}
          disabled={!isValid}
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white font-medium flex items-center gap-2 hover:shadow-lg hover:shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
            />
          </svg>
          Save PDA
        </button>

        {pda && (
          <button className="px-6 py-3 rounded-lg bg-[#0f0f0f] border border-[#2a2a2a] text-white font-medium flex items-center gap-2 hover:bg-[#1a1a1a] hover:border-[#3b82f6]/50 transition-all duration-200">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Test PDA
          </button>
        )}
      </div>

      {/* Validation Status */}
      {!isValid && (
        <div className="bg-[#ef4444]/5 border border-[#ef4444]/30 rounded-xl overflow-hidden animate-in fade-in duration-300">
          <div className="p-5">
            <h4 className="font-semibold mb-3 text-[#ef4444] flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              Validation Errors
            </h4>
            <ul className="text-sm space-y-1.5 text-[#fca5a5]">
              {states.length === 0 && <li>• At least one state is required</li>}
              {!startState && <li>• Start state must be selected</li>}
              {inputAlphabet.length === 0 && <li>• Input alphabet cannot be empty</li>}
              {stackAlphabet.length === 0 && <li>• Stack alphabet cannot be empty</li>}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
